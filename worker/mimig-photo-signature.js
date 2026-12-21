/**
 * MIMIG — Cloudinary photo signing Worker
 *
 * Deploy target: Cloudflare Workers
 * Required bindings:
 *   FIREBASE_PROJECT_ID = studio-7350049333-61c31
 *   CLOUDINARY_CLOUD_NAME = dk3gqt62e
 *   CLOUDINARY_API_KEY = (public API key from Cloudinary dashboard)
 *   CLOUDINARY_API_SECRET = (Secret; add directly in Cloudflare, never GitHub)
 *
 * Request: POST application/json { "idToken": "<Firebase ID token>" }
 * Upload request: { idToken }
 * Delete request: { idToken, action: "destroy", publicId }
 * The caller transfers files directly to Cloudinary; this Worker never receives image bytes.
 * Uploads and deletions are restricted to the fixed folder "mimig/photos".
 */

const ALLOWED_ORIGIN = "https://oyono-mathias.github.io";
const ADMIN_EMAILS = new Set(["oyonomathias@gmail.com", "mimigmission@gmail.com"]);
const CLOUDINARY_FOLDER = "mimig/photos";
const FIREBASE_JWKS_URL = "https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com";

function json(data, status = 200, origin = ALLOWED_ORIGIN) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "Access-Control-Allow-Origin": origin,
      "Vary": "Origin"
    }
  });
}

function base64UrlToBytes(value) {
  const padded = value.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((value.length + 3) % 4);
  const binary = atob(padded);
  return Uint8Array.from(binary, c => c.charCodeAt(0));
}

function decodeJwtPart(value) {
  return JSON.parse(new TextDecoder().decode(base64UrlToBytes(value)));
}

async function verifyFirebaseIdToken(token, projectId) {
  if (typeof token !== "string" || token.length > 10000) {
    throw new Error("Jeton Firebase manquant ou invalide.");
  }

  const parts = token.split(".");
  if (parts.length !== 3) throw new Error("Jeton Firebase invalide.");

  const header = decodeJwtPart(parts[0]);
  const claims = decodeJwtPart(parts[1]);

  if (header.alg !== "RS256" || !header.kid) {
    throw new Error("Signature du jeton non acceptée.");
  }

  const now = Math.floor(Date.now() / 1000);
  if (
    claims.aud !== projectId ||
    claims.iss !== `https://securetoken.google.com/${projectId}` ||
    typeof claims.sub !== "string" ||
    claims.sub.length === 0 ||
    claims.sub.length > 128 ||
    claims.exp <= now ||
    claims.iat > now + 60 ||
    claims.auth_time > now + 60
  ) {
    throw new Error("Jeton Firebase expiré ou destiné à un autre projet.");
  }

  const keysResponse = await fetch(FIREBASE_JWKS_URL, {
    headers: { "Accept": "application/json" },
    cf: { cacheTtl: 300, cacheEverything: true }
  });
  if (!keysResponse.ok) throw new Error("Vérification Firebase temporairement indisponible.");

  const keySet = await keysResponse.json();
  const jwk = keySet.keys?.find(key => key.kid === header.kid);
  if (!jwk) throw new Error("Clé de signature Firebase inconnue.");

  const publicKey = await crypto.subtle.importKey(
    "jwk",
    jwk,
    { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" },
    false,
    ["verify"]
  );

  const valid = await crypto.subtle.verify(
    "RSASSA-PKCS1-v1_5",
    publicKey,
    base64UrlToBytes(parts[2]),
    new TextEncoder().encode(parts[0] + "." + parts[1])
  );
  if (!valid) throw new Error("Signature du jeton Firebase incorrecte.");

  if (!ADMIN_EMAILS.has((claims.email || "").trim().toLowerCase())) {
    throw new Error("Ce compte n'est pas autorisé à envoyer des photos.");
  }

  return claims;
}

async function makeCloudinarySignature(params, apiSecret) {
  const canonical = Object.keys(params)
    .filter(key => params[key] !== undefined && params[key] !== null && params[key] !== "")
    .sort()
    .map(key => `${key}=${params[key]}`)
    .join("&");

  const bytes = new TextEncoder().encode(canonical + apiSecret);
  const digest = await crypto.subtle.digest("SHA-1", bytes);
  return Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, "0")).join("");
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin");

    if (origin !== ALLOWED_ORIGIN) {
      return json({ error: "Origine non autorisée." }, 403);
    }

    if (request.method === "OPTIONS") {
      return new Response(null, {
        status: 204,
        headers: {
          "Access-Control-Allow-Origin": ALLOWED_ORIGIN,
          "Access-Control-Allow-Methods": "POST, OPTIONS",
          "Access-Control-Allow-Headers": "Content-Type",
          "Access-Control-Max-Age": "86400",
          "Vary": "Origin"
        }
      });
    }

    if (request.method !== "POST") {
      return json({ error: "Méthode non autorisée." }, 405);
    }

    if (!request.headers.get("Content-Type")?.toLowerCase().includes("application/json")) {
      return json({ error: "Format de demande non accepté." }, 415);
    }

    if (
      !env.FIREBASE_PROJECT_ID ||
      !env.CLOUDINARY_CLOUD_NAME ||
      !env.CLOUDINARY_API_KEY ||
      !env.CLOUDINARY_API_SECRET
    ) {
      return json({ error: "Le serveur n'est pas encore configuré." }, 503);
    }

    try {
      const body = await request.json();
      await verifyFirebaseIdToken(body.idToken, env.FIREBASE_PROJECT_ID);

      const timestamp = Math.floor(Date.now() / 1000);

      if (body.action === "destroy") {
        const publicId = typeof body.publicId === "string" ? body.publicId : "";
        if (!publicId.startsWith(CLOUDINARY_FOLDER + "/") || publicId.length > 255) {
          return json({ error: "Photo à supprimer non autorisée." }, 400);
        }
        const signedParams = {
          public_id: publicId,
          timestamp: String(timestamp)
        };
        const signature = await makeCloudinarySignature(signedParams, env.CLOUDINARY_API_SECRET);
        return json({
          action: "destroy",
          cloudName: env.CLOUDINARY_CLOUD_NAME,
          apiKey: env.CLOUDINARY_API_KEY,
          timestamp,
          publicId,
          signature
        });
      }

      const uploadPublicId = typeof body.uploadPublicId === "string" ? body.uploadPublicId : "";
      if (uploadPublicId && !/^[a-zA-Z0-9_-]{16,80}$/.test(uploadPublicId)) {
        return json({ error: "Identifiant de photo invalide." }, 400);
      }
      const signedParams = {
        folder: CLOUDINARY_FOLDER,
        ...(uploadPublicId ? { public_id: uploadPublicId, overwrite: "true" } : {}),
        timestamp: String(timestamp)
      };
      const signature = await makeCloudinarySignature(signedParams, env.CLOUDINARY_API_SECRET);

      return json({
        action: "upload",
        cloudName: env.CLOUDINARY_CLOUD_NAME,
        apiKey: env.CLOUDINARY_API_KEY,
        timestamp,
        folder: CLOUDINARY_FOLDER,
        ...(uploadPublicId ? { publicId: uploadPublicId } : {}),
        signature
      });
    } catch (error) {
      return json({
        error: error instanceof Error ? error.message : "Demande refusée."
      }, 401);
    }
  }
};
