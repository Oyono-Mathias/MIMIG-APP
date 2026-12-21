import {addEngagementBar,directUrl,focusDirectItem} from "./engagement.js?v=56";
const firebaseConfig={apiKey:"AIzaSyAYN8fUCcSHlr30KPWhSygg4k8qGHulk18",authDomain:"studio-7350049333-61c31.firebaseapp.com",projectId:"studio-7350049333-61c31",storageBucket:"studio-7350049333-61c31.firebasestorage.app",messagingSenderId:"401053589774",appId:"1:401053589774:web:72c079db32e61f2f76f75f"};
const message=document.getElementById("public-guides-message"),list=document.getElementById("public-guides-list");
const make=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e};
function coverImage(url,title,extraClass=""){if(!url)return null;const img=make("img","guide-cover-image "+extraClass);img.src=url;img.alt="Couverture du guide "+(title||"de méditation");img.loading="lazy";img.decoding="async";return img}
function formatPrice(value){const amount=Number(value);return Number.isFinite(amount)&&amount>0?new Intl.NumberFormat("fr-FR",{maximumFractionDigits:0}).format(amount)+" FCFA":""}
function orderLink(title){const text="Bonjour, je veux commander le guide "+String(title||"de méditation")+".";
 const a=make("a","guide-order");a.href="https://wa.me/23675866706?text="+encodeURIComponent(text);a.target="_blank";a.rel="noopener noreferrer";a.setAttribute("aria-label","Commander "+String(title||"ce guide")+" sur WhatsApp");
 const icon=document.createElementNS("http://www.w3.org/2000/svg","svg");icon.setAttribute("viewBox","0 0 24 24");icon.setAttribute("aria-hidden","true");
 const path=document.createElementNS("http://www.w3.org/2000/svg","path");path.setAttribute("d","M12.04 2a9.9 9.9 0 0 0-8.48 15.02L2.2 22l5.1-1.34A9.95 9.95 0 1 0 12.04 2Zm0 18.1a8.1 8.1 0 0 1-4.13-1.13l-.3-.18-3.02.8.81-2.94-.2-.31A8.1 8.1 0 1 1 12.04 20.1Zm4.45-6.07c-.24-.12-1.42-.7-1.64-.78-.22-.08-.38-.12-.54.12-.16.24-.62.78-.76.94-.14.16-.28.18-.52.06-.24-.12-1.01-.37-1.93-1.18-.71-.63-1.19-1.41-1.33-1.65-.14-.24-.02-.37.1-.49.1-.1.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.2-.47-.4-.4-.54-.4h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.69 2.58 4.1 3.62.57.25 1.02.4 1.37.51.58.18 1.1.16 1.52.1.47-.07 1.42-.58 1.62-1.14.2-.56.2-1.04.14-1.14-.06-.1-.22-.16-.46-.28Z");icon.append(path);
 a.append(icon,document.createTextNode("Commander sur WhatsApp"));return a}
function renderGuides(snap){
 message.classList.remove("mimig-loading");
 const guides=snap.docs.map(d=>({...d.data(),id:d.id})).sort((a,b)=>(b.publishedAt?.toMillis?.()||0)-(a.publishedAt?.toMillis?.()||0));
 list.replaceChildren();
 if(!guides.length){message.textContent="Aucun guide n'est publié pour le moment. Revenez bientôt.";return}
 message.remove();
 for(const g of guides){
  const article=make("article","guide-card"),cardCover=coverImage(g.coverImageUrl,g.title,"guide-card-cover");article.id="content-"+g.id;
  if(cardCover)article.append(cardCover);
  article.append(make("span","guide-period",g.period||"Toujours disponible"));
  article.append(make("h2","",g.title||"Guide de méditation"));
  article.append(make("p","guide-summary",g.summary||""));
  const price=formatPrice(g.price);if(price){const p=make("p","guide-price","Prix : ");p.append(make("strong","",price));article.append(p)}
  article.append(orderLink(g.title));
  const details=make("details","guide-presentation"),body=make("div","guide-text"),toggle=make("summary","","Voir la présentation");
  details.append(toggle);
  String(g.content||"").split(/\\n{2,}/).forEach(p=>body.append(make("p","",p)));
  body.append(orderLink(g.title));details.append(body);
  details.addEventListener("toggle",()=>{toggle.textContent=details.open?"Fermer la présentation":"Voir la présentation"});
  article.append(details);article.append(addEngagementBar({type:"guide",id:g.id,title:g.title||"Guide de méditation",url:directUrl("guide",g.id)}));list.append(article);
 }
 focusDirectItem(new URLSearchParams(location.search).get("id"));
}
(async()=>{try{
 const appSdk=await import("https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js");
 const fs=await import("https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js");
 const app=appSdk.initializeApp(firebaseConfig,"mimig-public-guides");let db;try{db=fs.initializeFirestore(app,{localCache:fs.persistentLocalCache({tabManager:fs.persistentMultipleTabManager()})})}catch{db=fs.getFirestore(app)}
 const q=fs.query(fs.collection(db,"guides"),fs.where("status","==","published"));
 const cached=await fs.getDocsFromCache(q).catch(()=>null);
 if(cached&&!cached.empty){renderGuides(cached);fs.getDocs(q).then(renderGuides).catch(error=>console.warn("Mise à jour des guides indisponible hors ligne.",error));return}
 renderGuides(await fs.getDocs(q));
 }catch(e){message.classList.remove("mimig-loading");console.error("Guides publics :",e);message.textContent="Les guides ne peuvent pas être chargés pour le moment. Vérifiez votre connexion Internet et revenez plus tard."}})();