import {addEngagementBar,directUrl} from "./engagement.js?v=56";
const config={apiKey:"AIzaSyAYN8fUCcSHlr30KPWhSygg4k8qGHulk18",authDomain:"studio-7350049333-61c31.firebaseapp.com",projectId:"studio-7350049333-61c31",storageBucket:"studio-7350049333-61c31.firebasestorage.app",messagingSenderId:"401053589774",appId:"1:401053589774:web:72c079db32e61f2f76f75f"};
const section=document.getElementById("home-announcements"),msg=document.getElementById("public-announcements-message"),list=document.getElementById("public-announcements-list");
const node=(tag,cls,value)=>{const el=document.createElement(tag);if(cls)el.className=cls;if(value!==undefined)el.textContent=value;return el};
const isAnnouncementActive=(a,now)=>{const start=a.startAt?.toDate?.(),end=a.endAt?.toDate?.();return start instanceof Date&&!Number.isNaN(start.getTime())&&end instanceof Date&&!Number.isNaN(end.getTime())&&start.getTime()<=now.getTime()&&end.getTime()>=now.getTime()};
function renderAnnouncements(snap){
 const now=new Date(),targetId=new URLSearchParams(location.search).get("announcement");
 const active=snap.docs.filter(item=>isAnnouncementActive(item.data(),now)||item.id===targetId);list.replaceChildren();
 if(!active.length){section.hidden=true;return}
 for(const item of active){
  const a=item.data(),card=node("article","announcement-card");card.id="content-"+item.id;
  card.append(node("h3","",a.title||"Annonce MIMIG"),node("p","announcement-text",a.text||""),node("small","announcement-dates","Du "+a.startAt.toDate().toLocaleDateString("fr-FR")+" au "+a.endAt.toDate().toLocaleDateString("fr-FR")));
  if(a.buttonLabel&&a.buttonUrl){const link=node("a","button button-gold",a.buttonLabel);link.href=a.buttonUrl;link.target="_blank";link.rel="noopener noreferrer";card.append(link)}
  card.append(addEngagementBar({type:"announcement",id:item.id,title:a.title||"Annonce MIMIG",url:directUrl("announcement",item.id)}));list.append(card);
 }
 section.hidden=false;
 if(location.hash==="#home-announcements"){section.scrollIntoView({behavior:"smooth",block:"start"});document.querySelectorAll(".mimig-bottom-nav a").forEach(link=>{if(link.textContent.trim()==="Annonces")link.setAttribute("aria-current","page");else link.removeAttribute("aria-current")})}
 msg.textContent=active.length+" annonce"+(active.length>1?"s":"")+" en cours.";
 if(targetId){const target=document.getElementById("content-"+targetId);if(target){target.scrollIntoView({behavior:"smooth",block:"center"});target.classList.add("mimig-direct-highlight")}}
}
(async()=>{
 try{
  const appSdk=await import("https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js"),fs=await import("https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js");
  const app=appSdk.initializeApp(config,"mimig-public-announcements");let db;try{db=fs.initializeFirestore(app,{localCache:fs.persistentLocalCache({tabManager:fs.persistentMultipleTabManager()})})}catch{db=fs.getFirestore(app)}
  const q=fs.query(fs.collection(db,"announcements"),fs.where("status","==","published"));
  const cached=await fs.getDocsFromCache(q).catch(()=>null);
  if(cached&&!cached.empty){renderAnnouncements(cached);fs.getDocs(q).then(renderAnnouncements).catch(error=>console.warn("Mise à jour des annonces indisponible hors ligne.",error));return}
  renderAnnouncements(await fs.getDocs(q));
 }catch(error){console.error("Chargement des annonces publiques impossible :",error);section.hidden=true}
})();