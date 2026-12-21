import {addEngagementBar,directUrl} from "./engagement.js?v=55";
const config={apiKey:"AIzaSyAYN8fUCcSHlr30KPWhSygg4k8qGHulk18",authDomain:"studio-7350049333-61c31.firebaseapp.com",projectId:"studio-7350049333-61c31",storageBucket:"studio-7350049333-61c31.firebasestorage.app",messagingSenderId:"401053589774",appId:"1:401053589774:web:72c079db32e61f2f76f75f"};
const section=document.getElementById("home-announcements"),msg=document.getElementById("public-announcements-message"),list=document.getElementById("public-announcements-list");
const node=(tag,cls,value)=>{const el=document.createElement(tag);if(cls)el.className=cls;if(value!==undefined)el.textContent=value;return el};
const isAnnouncementActive=(a,now)=>{const start=a.startAt?.toDate?.(),end=a.endAt?.toDate?.();return start instanceof Date&&!Number.isNaN(start.getTime())&&end instanceof Date&&!Number.isNaN(end.getTime())&&start.getTime()<=now.getTime()&&end.getTime()>=now.getTime()};
(async()=>{
 try{
  const appSdk=await import("https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js"),fs=await import("https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js");
  const app=appSdk.initializeApp(config,"mimig-public-announcements");let db;try{db=fs.initializeFirestore(app,{localCache:fs.persistentLocalCache({tabManager:fs.persistentMultipleTabManager()})})}catch{db=fs.getFirestore(app)}
  const q=fs.query(fs.collection(db,"announcements"),fs.where("status","==","published"));let snap;try{snap=await fs.getDocs(q)}catch(networkError){snap=await fs.getDocsFromCache(q);if(!snap.docs.length)throw networkError}const now=new Date();
  const targetId=new URLSearchParams(location.search).get("announcement");
  const active=snap.docs.filter(doc=>isAnnouncementActive(doc.data(),now)||doc.id===targetId);list.replaceChildren();
  if(!active.length){section.hidden=true;return}
  for(const doc of active){const a=doc.data(),card=node("article","announcement-card");card.id="content-"+doc.id;card.append(node("h3","",a.title||"Annonce MIMIG"),node("p","announcement-text",a.text||""),node("small","announcement-dates","Du "+a.startAt.toDate().toLocaleDateString("fr-FR")+" au "+a.endAt.toDate().toLocaleDateString("fr-FR")));if(a.buttonLabel&&a.buttonUrl){const link=node("a","button button-gold",a.buttonLabel);link.href=a.buttonUrl;link.target="_blank";link.rel="noopener noreferrer";card.append(link)}card.append(addEngagementBar({type:"announcement",id:doc.id,title:a.title||"Annonce MIMIG",url:directUrl("announcement",doc.id)}));list.append(card)}
  section.hidden=false;if(location.hash==="#home-announcements"){section.scrollIntoView({behavior:"smooth",block:"start"});document.querySelectorAll(".mimig-bottom-nav a").forEach(link=>{if(link.textContent.trim()==="Annonces")link.setAttribute("aria-current","page");else link.removeAttribute("aria-current")})}msg.textContent=active.length+" annonce"+(active.length>1?"s":"")+" en cours.";
  if(targetId){const target=document.getElementById("content-"+targetId);if(target){target.scrollIntoView({behavior:"smooth",block:"center"});target.classList.add("mimig-direct-highlight")}}
 }catch(error){console.error("Chargement des annonces publiques impossible :",error);section.hidden=true}
})();