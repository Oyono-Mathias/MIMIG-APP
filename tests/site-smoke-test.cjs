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
        stylesheets: Array.from(document.styleSheets).map(x => x.href).filter(Boolean),
        manifest: document.querySelector('link[rel="manifest"]')?.getAttribute("href") || null
      }));

      if (!result.bodyVisible) throw new Error("Le corps de la page est masqué.");
      if (result.bodyText.length < 80) throw new Error("Page presque vide : seulement " + result.bodyText.length + " caractères.");
      if (!result.h1.length || !result.h1.some(x => x.length > 5)) throw new Error("Titre principal H1 absent.");
      if (result.documentWidth > result.viewportWidth + 8) throw new Error("Débordement horizontal sur écran " + result.viewportWidth + "px.");
      if (pageErrors.length) throw new Error("Erreur JavaScript : " + pageErrors.join(" | "));
      if (!url.includes("espace-client") && !result.manifest) throw new Error("Le manifest PWA est absent de la page publique.");
      if (!url.includes("espace-client")) {
        const pwa = await page.evaluate(async () => {
          const manifestUrl = document.querySelector('link[rel="manifest"]').href;
          const manifest = await fetch(manifestUrl).then(response => response.json());
          const icons = await Promise.all(manifest.icons.map(async icon => ({sizes:icon.sizes,ok:(await fetch(new URL(icon.src,manifestUrl))).ok})));
          return {name:manifest.name,shortName:manifest.short_name,display:manifest.display,theme:manifest.theme_color,icons};
        });
        if (pwa.name !== "MIMIG" || pwa.shortName !== "MIMIG" || pwa.display !== "standalone" || pwa.theme !== "#090909" || !pwa.icons?.some(icon => icon.sizes === "192x192") || !pwa.icons?.some(icon => icon.sizes === "512x512") || pwa.icons.some(icon => !icon.ok)) throw new Error("Le manifest PWA ne contient pas la configuration Android attendue.");
      }

      if (url.includes("espace-client")) {
        if (!(await page.locator("#login-form").isVisible())) throw new Error("Le formulaire de connexion n'est pas visible.");
        if (!(await page.locator("#email").isVisible()) || !(await page.locator("#password").isVisible())) throw new Error("Les champs de connexion sont absents.");
        for (const selector of ["#screen-home", "#screen-guides", "#screen-announcements", "#screen-photos", "#guide-form", "#announcement-form", "#photo-form", "#guide-list", "#announcement-list", "#photo-list", "#bottom-admin-nav", "button[data-nav-screen='home']", "button[data-nav-screen='guides']", "button[data-nav-screen='announcements']", "button[data-nav-screen='photos']", "#photo-file", "#photo-preview", "#photo-title", "#photo-description", "#photo-category"]) {
          if (!(await page.locator(selector).count())) throw new Error("Élément de l'interface actuelle absent : " + selector);
        }
      } else if (url === base) {
        if (!(await page.getByRole("heading", { name: /Mission Internationale/i }).first().isVisible())) throw new Error("Le titre MIMIG de l'accueil n'est pas visible.");
        if (!(await page.locator(".home-activities").isVisible())) throw new Error("La section Activités ne s'affiche pas.");
        if (!(await page.locator("#home-announcements").evaluate(el => el.previousElementSibling?.classList.contains("home-hero") && el.nextElementSibling?.classList.contains("home-activities")))) throw new Error("La section Annonces n'est pas entre la bannière et Nos Activités.");
      } else {
        if (!(await page.locator(".main-nav .menu-link.is-current[aria-current='page']").count())) throw new Error("La page publique n'identifie pas son entrée de menu active.");
        if (await page.locator(".main-nav > .menu-link").count() !== 8) throw new Error("Le menu public ne contient pas les 8 pages attendues.");
        if (!(await page.locator(".mimig-unified-footer").count())) throw new Error("Le pied de page unifié est absent.");
        if (await page.locator(".mimig-footer-links a").count() !== 5) throw new Error("Les 5 liens du pied de page sont absents.");
        if (!(await page.locator(".whatsapp-float[href='https://wa.me/23675866706']").count())) throw new Error("Le bouton WhatsApp flottant n'utilise pas le numéro officiel.");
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
  for (const [slug, label] of [["presentation", "presentation"], ["activites", "activites"], ["guides", "guides"], ["photos", "photos"], ["horaires", "horaires"], ["contacts", "contacts"], ["dons", "dons"]]) {
    await inspect(label + "-mobile", new URL(slug + ".html", base).href, true);
  }
  await inspect("espace-client-mobile", new URL("espace-client.html", base).href, true);
  await inspect("espace-client-ordinateur", new URL("espace-client.html", base).href, false);

  fs.writeFileSync(path.join(out, "resultats.json"), JSON.stringify({ base, checks, failures }, null, 2));
  console.log(JSON.stringify({ checks, failures }, null, 2));

  const announcementPage=await browser.newPage();
  await announcementPage.route("https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js",route=>route.fulfill({contentType:"text/javascript",headers:{"access-control-allow-origin":"*"},body:"export function initializeApp(config,name){return {config,name};}"}));
  await announcementPage.route("https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js",route=>route.fulfill({contentType:"text/javascript",headers:{"access-control-allow-origin":"*"},body:"export const getFirestore=app=>({app}); export const initializeFirestore=(app,opts)=>({app,opts}); export const persistentLocalCache=opts=>({opts}); export const persistentMultipleTabManager=()=>({}); export const getDocsFromCache=async q=>({docs:[]}); export const collection=(db,name)=>name; export const where=(field,op,value)=>({field,op,value}); export const query=(collection,condition)=>({collection,condition}); export const getDocs=async q=>({docs:[{id:'ann-test',data:()=>({status:'published',title:'Annonce test automatique',text:'Cette annonce est active aujourd’hui.',startAt:{toDate:()=>new Date(Date.now()-3600000)},endAt:{toDate:()=>new Date(Date.now()+86400000)}})}]});"}));
  await announcementPage.route("**/announcements.js*",route=>route.fulfill({contentType:"text/javascript",body:fs.readFileSync(path.join(process.cwd(),"site/announcements.js"),"utf8")}));
  await announcementPage.route("**/engagement.js*",route=>route.fulfill({contentType:"text/javascript",body:"export const addEngagementBar=()=>document.createElement('div'); export const directUrl=(type,id)=>'https://example.test/'+type+'/'+id;"}));
  await announcementPage.goto(base,{waitUntil:"domcontentloaded"});

  await announcementPage.waitForFunction(()=>!document.querySelector("#home-announcements").hidden);
  if (!(await announcementPage.getByRole("heading",{name:"Annonce test automatique"}).isVisible())) throw new Error("Une annonce publiée active ne s'affiche pas dans le test simulé.");
  await announcementPage.close();

  const photosPage=await browser.newPage();
  await photosPage.route("**/photos.html",route=>route.fulfill({contentType:"text/html",body:'<section class="public-photo-section"><p id="public-photos-message"></p><div id="public-photos-list"></div></section><dialog id="photo-lightbox"><button class="photo-lightbox-close"></button><img class="photo-lightbox-image"><figcaption class="photo-lightbox-title"></figcaption></dialog><script type="module" src="photos.js"></script>'}));
  await photosPage.route("**/photos.js*",route=>route.fulfill({contentType:"text/javascript",body:fs.readFileSync(path.join(process.cwd(),"site/photos.js"),"utf8")}));
  await photosPage.route("**/engagement.js*",route=>route.fulfill({contentType:"text/javascript",body:"export const addEngagementBar=()=>document.createElement('div'); export const directUrl=(type,id)=>'https://example.test/'+type+'/'+id; export const focusDirectItem=()=>{};"}));
  await photosPage.route("https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js",route=>route.fulfill({contentType:"text/javascript",headers:{"access-control-allow-origin":"*"},body:"export function initializeApp(config,name){return {config,name};}"}));
  await photosPage.route("https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js",route=>route.fulfill({contentType:"text/javascript",headers:{"access-control-allow-origin":"*"},body:'export const getFirestore=app=>({app}); export const initializeFirestore=(app,opts)=>({app,opts}); export const persistentLocalCache=opts=>({opts}); export const persistentMultipleTabManager=()=>({}); export const getDocsFromCache=async q=>({docs:[]}); export const collection=(db,name)=>name; export const where=(field,op,value)=>({field,op,value}); export const query=(collection,condition)=>({collection,condition}); export const getDocs=async q=>{if(q.condition.field!=="status"||q.condition.value!=="published")throw Error("La galerie doit filtrer les photos publiées.");return {docs:[{data:()=>({status:"published",title:"Photo publique de test",category:"Communion",optimizedUrl:"https://res.cloudinary.com/demo/image/upload/f_auto,q_auto,w_1000,c_limit/mimig/photos/test.webp",publishedAt:{toMillis:()=>Date.now()}})}]};};'}));
  await photosPage.goto(base+"photos.html",{waitUntil:"domcontentloaded"});
  await photosPage.waitForFunction(()=>document.querySelector("#public-photos-message")?.textContent.includes("photo publiée"));
  if (!(await photosPage.getByRole("heading",{name:"Photo publique de test"}).isVisible())) throw new Error("La photo publiée simulée n'apparaît pas dans la galerie.");
  if ((await photosPage.locator(".public-photo-image").getAttribute("loading"))!=="lazy") throw new Error("Le chargement paresseux des photos est absent.");
  await photosPage.close();

  await browser.close();
  if (failures.length) process.exit(1);
})().catch(error => { console.error(error); process.exit(1); });
