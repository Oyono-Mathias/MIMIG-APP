const config={apiKey:"AIzaSyAYN8fUCcSHlr30KPWhSygg4k8qGHulk18",authDomain:"studio-7350049333-61c31.firebaseapp.com",projectId:"studio-7350049333-61c31",storageBucket:"studio-7350049333-61c31.firebasestorage.app",messagingSenderId:"401053589774",appId:"1:401053589774:web:72c079db32e61f2f76f75f"};
const section=document.getElementById("home-announcements");
const msg=document.getElementById("public-announcements-message");
const list=document.getElementById("public-announcements-list");
const node=(tag,cls,value)=>{const el=document.createElement(tag);if(cls)el.className=cls;if(value!==undefined)el.textContent=value;return el};
(async()=>{
 try{
  const appSdk=await import("https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js");
  const fs=await import("https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js");
  const db=fs.getFirestore(appSdk.initializeApp(config,"mimig-public-announcements"));
  // Une seule condition Firestore : status == published. Pas de filtre de date ni d'index composé.
  const q=fs.query(fs.collection(db,"announcements"),fs.where("status","==","published"));
  const snap=await fs.getDocs(q);
  const now=new Date();
  const active=snap.docs.filter(doc=>{
   const a=doc.data();
   const start=a.startAt?.toDate?.();
   const end=a.endAt?.toDate?.();
   return start instanceof Date && end instanceof Date && start<=now && end>=now;
  });
  list.replaceChildren();
  if(!active.length){section.hidden=true;return}
  section.hidden=false;
  for(const doc of active){
   const a=doc.data(),card=node("article","announcement-card");
   card.append(node("h3","",a.title||"Annonce MIMIG"),node("p","announcement-text",a.text||""),node("small","announcement-dates","Du "+a.startAt.toDate().toLocaleDateString("fr-FR")+" au "+a.endAt.toDate().toLocaleDateString("fr-FR")));
   if(a.buttonLabel&&a.buttonUrl){
    const link=node("a","button button-gold",a.buttonLabel);
    link.href=a.buttonUrl;link.target="_blank";link.rel="noopener noreferrer";card.append(link);
   }
   list.append(card);
  }
  msg.textContent=active.length+" annonce"+(active.length>1?"s":"")+" en cours.";
 }catch(error){
  console.error("Chargement des annonces publiques impossible :",error);
  section.hidden=true;
 }
})();