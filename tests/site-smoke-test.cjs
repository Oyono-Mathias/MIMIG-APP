const { chromium, devices } = require("playwright");
const fs = require("node:fs");
const path = require("node:path");

const base = process.env.SITE_URL || "https://oyono-mathias.github.io/MIMIG-APP/";
const out = path.join(process.cwd(), "test-results");
fs.mkdirSync(out, { recursive: true });

(async () => {
  const browser = await chromium.launch({ headless: true });
  const failures = [];
  const checks = [];

  async function inspect(label, url, mobile) {
    const context = await browser.newContext(mobile
      ? { ...devices["Pixel 7"], viewport: { width:  AndroidWidth(), height: 915 } }
      : { viewport: { width: 1365, height: 900 } });
    const page = await context.newPage();
    const pageErrors = [];
    page.on("pageerror", error => pageErrors.push(error.message));

    try {
      const response = await page.goto(url, { waitUntil: "domcontentloaded", timeout: 45000 });
      if (!response || !response.ok()) throw new Error("Réponse HTTP absente ou invalide : " + (response && response.status()));
      await page.waitForTimeout(2500);

      const result = await page.evaluate(() => ({
        title: document.title,
        bodyText: (document.body.innerText || "").trim(),
        bodyVisible: !!document.body && getComputedStyle(document.body).display !== "none" && getComputedStyle(document.body).visibility !== "hidden",
        viewportWidth: innerWidth,
        documentWidth: document.documentElement.scrollWidth,
        h1: Array.from(document.querySelectorAll("h1")).map(x => x.innerText.trim()),
        stylesheets: Array.from(document.styleSheets).map(x => x.href).filter(Boolean)
      }));

      if (!result.bodyVisible) throw new Error("Le corps de la page est masqué.");
      if (result.bodyText.length < 80) throw new Error("Page presque vide : seulement " + result.bodyText.length + " caractères.");
      if (!result.h1.length || !result.h1.some(x => x.length > 5)) throw new Error("Titre principal H1 absent.");
      if (result.documentWidth > result.viewportWidth + 8) throw new Error("Débordement horizontal sur écran " + result.viewportWidth + "px.");
      if (pageErrors.length) throw new Error("Erreur JavaScript : " + pageErrors.join(" | "));

      if (url.includes("espace-client")) {
        if (!(await page.locator("#login-form").isVisible())) throw new Error("Le formulaire de connexion n'est pas visible.");
        if (!(await page.locator("#email").isVisible()) || !(await page.locator("#password").isVisible())) throw new Error("Les champs de connexion sont absents.");
      } else {
        if (!(await page.getByRole("heading", { name: /Mission Internationale/i }).first().isVisible())) throw new Error("Le titre MIMIG de l'accueil n'est pas visible.");
        if (!(await page.locator(".home-activities").isVisible())) throw new Error("La section Activités ne s'affiche pas.");
      }

      await page.screenshot({ path: path.join(out, label + ".png"), fullPage: true });
      checks.push({ page: label, status: "OK", http: response.status(), viewport: result.viewportWidth, textCharacters: result.bodyText.length, title: result.title });
    } catch (error) {
      failures.push(label + " : " + error.message);
      await page.screenshot({ path: path.join(out, label + "-ECHEC.png"), fullPage: true }).catch(() => {});
    } finally {
      await context.close();
    }
  }

  function AndroidWidth() { return 393; }

  await inspect("accueil-mobile", base, true);
  await inspect("accueil-ordinateur", base, false);
  await inspect("espace-client-mobile", new URL("espace-client.html", base).href, true);
  await inspect("espace-client-ordinateur", new URL("espace-client.html", base).href, false);

  fs.writeFileSync(path.join(out, "resultats.json"), JSON.stringify({ base, checks, failures }, null, 2));
  console.log(JSON.stringify({ checks, failures }, null, 2));
  await browser.close();
  if (failures.length) process.exit(1);
})().catch(error => { console.error(error); process.exit(1); });
