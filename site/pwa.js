(() => {
  const isAdmin = /\/espace-client\.html$/.test(location.pathname);
  if (isAdmin || !("serviceWorker" in navigator)) return;

  const hadController = !!navigator.serviceWorker.controller;
  let refreshing = false;
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (hadController && !refreshing) { refreshing = true; location.reload(); }
  });
  const base = new URL("./", location.href);
  navigator.serviceWorker.register(new URL("sw.js", base), {scope: base.pathname})
    .then(registration => {
      if (registration.waiting) registration.waiting.postMessage("SKIP_WAITING");
      registration.addEventListener("updatefound", () => {
        const worker = registration.installing;
        if (!worker) return;
        worker.addEventListener("statechange", () => {
          if (worker.state === "installed" && navigator.serviceWorker.controller) {
            worker.postMessage("SKIP_WAITING");
          }
        });
      });
    })
    .catch(error => console.warn("PWA MIMIG : service worker indisponible", error));

  let banner, installEvent;
  const dismissedKey = "mimig-pwa-install-dismissed-until";
  const canShow = () => {
    try { return Number(localStorage.getItem(dismissedKey) || 0) < Date.now(); }
    catch { return true; }
  };
  const makeBanner = () => {
    if (banner || !canShow()) return;
    banner = document.createElement("aside");
    banner.className = "mimig-pwa-install";
    banner.setAttribute("aria-label", "Installer l'application MIMIG");
    banner.innerHTML = '<span><strong>Installer l’application MIMIG</strong><small>Accès rapide depuis votre téléphone</small></span><button type="button" class="mimig-pwa-install-action">Installer l’application</button><button type="button" class="mimig-pwa-install-close" aria-label="Fermer">×</button>';
    document.body.append(banner);
    banner.querySelector(".mimig-pwa-install-close").addEventListener("click", () => {
      try { localStorage.setItem(dismissedKey, String(Date.now() + 7 * 86400000)); } catch {}
      banner.remove(); banner = null;
    });
    banner.querySelector(".mimig-pwa-install-action").addEventListener("click", async () => {
      if (!installEvent) return;
      installEvent.prompt();
      await installEvent.userChoice;
      installEvent = null;
      banner?.remove(); banner = null;
    });
  };
  window.addEventListener("beforeinstallprompt", event => {
    event.preventDefault();
    installEvent = event;
    makeBanner();
  });
  window.addEventListener("appinstalled", () => { banner?.remove(); banner = null; });
  if (!navigator.onLine) showOffline();
  window.addEventListener("offline", showOffline);
  window.addEventListener("online", hideOffline);

  let offlineBadge;
  function showOffline() {
    if (!offlineBadge) {
      offlineBadge = document.createElement("div");
      offlineBadge.className = "mimig-offline-badge";
      offlineBadge.setAttribute("role", "status");
      offlineBadge.textContent = "Hors ligne, vous voyez la dernière version";
      document.body.append(offlineBadge);
    }
  }
  function hideOffline() { offlineBadge?.remove(); offlineBadge = null; }
})();