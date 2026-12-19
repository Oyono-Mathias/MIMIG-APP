const ADMIN_EMAIL="oyonomathias@gmail.com";
const firebaseConfig={apiKey:"AIzaSyAYN8fUCcSHlr30KPWhSygg4k8qGHulk18",authDomain:"studio-7350049333-61c31.firebaseapp.com",projectId:"studio-7350049333-61c31",storageBucket:"studio-7350049333-61c31.firebasestorage.app",messagingSenderId:"401053589774",appId:"1:401053589774:web:72c079db32e61f2f76f75f"};
const $=id=>document.getElementById(id);
const form=$("login-form"),panel=$("login-panel"),dash=$("dashboard"),msg=$("login-message"),loginBtn=$("login-button"),email=$("email"),password=$("password");
let auth=null,db=null,authSdk=null,store=null;
const say=(id,text)=>{const el=$(id);if(el)el.textContent=text};
const show=user=>{panel.hidden=true;dash.hidden=false;$("signed-email").textContent=user.email||""};
const showLogin=()=>{dash.hidden=true;panel.hidden=false};
async function loadGuides(){
 const list=$("guide-list");list.textContent="Chargement des guides…";
 try{
  const snap=await store.getDocs(store.collection(db,"guides"));
  const docs=snap.docs.map(d=>({id:d.id,...d.data()})).sort((a,b)=>(b.updatedAt?.toMillis?.()||0)-(a.updatedAt?.toMillis?.()||0));
  list.replaceChildren();
  if(!docs.length){list.textContent="Aucun guide pour le moment. Tu peux créer le premier ci-dessus.";return}
  for(const g of docs){
   const article=document.createElement("article");article.className="guide-admin-item";
   const top=document.createElement("div");top.className="guide-admin-item-top";
   const badge=document.createElement("span");badge.className="guide-status "+(g.status==="published"?"is-published":"is-draft");badge.textContent=g.status==="published"?"Publié":"Brouillon";
   const period=document.createElement("small");period.textContent=g.period||"";
   top.append(badge,period);
   const title=document.createElement("h3");title.textContent=g.title||"Sans titre";
   const summary=document.createElement("p");summary.textContent=g.summary||"";
   const actions=document.createElement("div");actions.className="guide-item-actions";
   const edit=document.createElement("button");edit.type="button";edit.textContent="Modifier";edit.addEventListener("click",()=>editGuide(g));
   const del=document.createElement("button");del.type="button";del.className="danger";del.textContent="Supprimer";del.addEventListener("click",()=>deleteGuide(g.id,g.title));
   actions.append(edit,del);article.append(top,title,summary,actions);list.append(article);
  }
 }catch(e){list.textContent="Impossible de charger les guides. Vérifie la connexion et les règles Firestore.";}
}
function editGuide(g){$("guide-id").value=g.id;$("guide-title").value=g.title||"";$("guide-period").value=g.period||"";$("guide-summary").value=g.summary||"";$("guide-content").value=g.content||"";$("guide-form-title").textContent="Modifier le guide";$("guide-cancel").hidden=false;$("guide-form").scrollIntoView({behavior:"smooth",block:"start"});}
async function deleteGuide(id,title){if(!confirm("Supprimer définitivement le guide « "+(title||"sans titre")+" » ?"))return;try{await store.deleteDoc(store.doc(db,"guides",id));say("guide-message","Guide supprimé.");await loadGuides()}catch(e){say("guide-message","Suppression impossible. Vérifie les règles Firestore et Internet.");}}
function resetGuide(){$("guide-form").reset();$("guide-id").value="";$("guide-form-title").textContent="Ajouter un guide de méditation";$("guide-cancel").hidden=true;}
(async()=>{
 try{
  const appSdk=await import("https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js");
  authSdk=await import("https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js");
  store=await import("https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js");
  const app=appSdk.initializeApp(firebaseConfig);auth=authSdk.getAuth(app);db=store.getFirestore(app);
  authSdk.onAuthStateChanged(auth,async user=>{
   if(!user){showLogin();return}
   if((user.email||"").trim().toLowerCase()!==ADMIN_EMAIL){await authSdk.signOut(auth);showLogin();say("login-message","Accès refusé : cette adresse e-mail n'est pas autorisée.");return}
   show(user);await loadGuides();await loadAnnouncements();
  });
  say("login-message","Page prête. Connexion sécurisée disponible.");
 }catch(e){say("login-message","Firebase ne répond pas. Vérifie Internet puis réessaie.");}
})();
form.addEventListener("submit",async e=>{
 e.preventDefault();if(!auth){say("login-message","Firebase est indisponible. Réessaie lorsque la connexion fonctionne.");return}
 loginBtn.disabled=true;say("login-message","Connexion en cours…");
 try{const c=await authSdk.signInWithEmailAndPassword(auth,email.value.trim(),password.value);if((c.user.email||"").trim().toLowerCase()!==ADMIN_EMAIL){await authSdk.signOut(auth);say("login-message","Accès refusé : cette adresse e-mail n'est pas autorisée.");}else{password.value="";show(c.user);await loadGuides();}}
 catch(e){const m={"auth/invalid-credential":"E-mail ou mot de passe incorrect.","auth/too-many-requests":"Trop de tentatives. Réessaie plus tard.","auth/network-request-failed":"Internet est indisponible.","auth/unauthorized-domain":"Ce domaine doit être autorisé dans Firebase Authentication."};say("login-message",m[e.code]||"Connexion impossible. Vérifie Internet et la configuration Firebase.");}
 finally{loginBtn.disabled=false;}
});
$("forgot-button").addEventListener("click",async()=>{if(!auth){say("login-message","Firebase est indisponible.");return}if(!email.value.trim()){say("login-message","Saisis d'abord ton adresse e-mail.");return}try{await authSdk.sendPasswordResetEmail(auth,email.value.trim());say("login-message","Si ce compte existe, un e-mail de réinitialisation a été envoyé.");}catch(e){say("login-message","Impossible d'envoyer l'e-mail. Vérifie Internet et réessaie.");}});
$("logout-button").addEventListener("click",async()=>{if(auth)try{await authSdk.signOut(auth)}catch(e){}showLogin();say("login-message","Tu es déconnecté.");});
$("guide-cancel").addEventListener("click",resetGuide);
$("guide-refresh").addEventListener("click",loadGuides);
$("guide-form").addEventListener("submit",async e=>{
 e.preventDefault();const status=e.submitter?.dataset.status;if(!["draft","published"].includes(status))return;
 const buttons=$("guide-form").querySelectorAll('button[type="submit"]');buttons.forEach(b=>b.disabled=true);say("guide-message","Enregistrement en cours…");
 const id=$("guide-id").value;
 const data={title:$("guide-title").value.trim(),period:$("guide-period").value.trim(),summary:$("guide-summary").value.trim(),content:$("guide-content").value.trim(),status,updatedAt:store.serverTimestamp(),publishedAt:status==="published"?store.serverTimestamp():null};
 try{if(id){await store.updateDoc(store.doc(db,"guides",id),data)}else{data.createdAt=store.serverTimestamp();await store.addDoc(store.collection(db,"guides"),data)}
 resetGuide();say("guide-message",status==="published"?"Guide publié. Il sera visible sur le site public.":"Brouillon enregistré. Il reste privé.");await loadGuides();
 }catch(e){say("guide-message","Enregistrement impossible. Vérifie les règles Firestore et ton compte administrateur.");}
 finally{buttons.forEach(b=>b.disabled=false);}
});


async function loadAnnouncements(){const list=$("announcement-list");if(!list||!store||!db)return;list.textContent="Chargement…";try{const snap=await store.getDocs(store.collection(db,"announcements"));const docs=snap.docs.map(d=>({id:d.id,...d.data()})).sort((a,b)=>(b.updatedAt?.toMillis?.()||0)-(a.updatedAt?.toMillis?.()||0));list.replaceChildren();if(!docs.length){list.textContent="Aucune annonce pour le moment.";return}for(const a of docs){const item=document.createElement("article");item.className="guide-admin-item";const badge=document.createElement("span");badge.className="guide-status "+(a.status==="published"?"is-published":"is-draft");badge.textContent=a.status==="published"?"Publié":"Brouillon";const title=document.createElement("h3");title.textContent=a.title||"Sans titre";const body=document.createElement("p");body.textContent=a.text||"";const dates=document.createElement("small");dates.textContent=(a.startAt?.toDate?.().toLocaleDateString("fr-FR")||"")+" → "+(a.endAt?.toDate?.().toLocaleDateString("fr-FR")||"");const actions=document.createElement("div");actions.className="guide-item-actions";const edit=document.createElement("button");edit.type="button";edit.textContent="Modifier";edit.onclick=()=>editAnnouncement(a);const del=document.createElement("button");del.type="button";del.className="danger";del.textContent="Supprimer";del.onclick=()=>deleteAnnouncement(a.id,a.title);actions.append(edit,del);item.append(badge,dates,title,body,actions);list.append(item)}}catch(e){list.textContent="Impossible de charger les annonces. Vérifie les règles Firestore."}}
function editAnnouncement(a){$("announcement-id").value=a.id;$("announcement-title").value=a.title||"";$("announcement-text").value=a.text||"";$("announcement-button-label").value=a.buttonLabel||"";$("announcement-button-url").value=a.buttonUrl||"";$("announcement-start").value=toDateInput(a.startAt);$("announcement-end").value=toDateInput(a.endAt);$("announcement-form-title").textContent="Modifier l'annonce";$("announcement-cancel").hidden=false;$("announcement-form").scrollIntoView({behavior:"smooth"})}
function toDateInput(t){if(!t?.toDate)return"";const d=t.toDate();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")}
function resetAnnouncement(){$("announcement-form").reset();$("announcement-id").value="";$("announcement-form-title").textContent="Ajouter une annonce";$("announcement-cancel").hidden=true}
async function deleteAnnouncement(id,title){if(!confirm("Supprimer définitivement l'annonce « "+(title||"sans titre")+" » ?"))return;try{await store.deleteDoc(store.doc(db,"announcements",id));say("announcement-message","Annonce supprimée.");await loadAnnouncements()}catch(e){say("announcement-message","Suppression impossible. Vérifie les règles Firestore.")}}
const af=$("announcement-form");if(af)af.addEventListener("submit",async e=>{e.preventDefault();const status=e.submitter?.dataset.status;if(!["draft","published"].includes(status))return;const start=$("announcement-start").value,end=$("announcement-end").value;if(end<start){say("announcement-message","La date de fin doit être égale ou postérieure à la date de début.");return}const label=$("announcement-button-label").value.trim(),url=$("announcement-button-url").value.trim();if(Boolean(label)!==Boolean(url)){say("announcement-message","Renseigne le texte et le lien du bouton, ou laisse les deux vides.");return}if(url){try{const u=new URL(url);if(!["http:","https:"].includes(u.protocol))throw Error()}catch(e){say("announcement-message","Le lien doit commencer par http:// ou https://.");return}}const buttons=af.querySelectorAll('button[type="submit"]');buttons.forEach(b=>b.disabled=true);say("announcement-message","Enregistrement…");const id=$("announcement-id").value;const data={title:$("announcement-title").value.trim(),text:$("announcement-text").value.trim(),buttonLabel:label||null,buttonUrl:url||null,startAt:store.Timestamp.fromDate(new Date(start+"T00:00:00")),endAt:store.Timestamp.fromDate(new Date(end+"T23:59:59.999")),status,updatedAt:store.serverTimestamp(),publishedAt:status==="published"?store.serverTimestamp():null};try{if(id)await store.updateDoc(store.doc(db,"announcements",id),data);else{data.createdAt=store.serverTimestamp();await store.addDoc(store.collection(db,"announcements"),data)}resetAnnouncement();say("announcement-message",status==="published"?"Annonce publiée.":"Brouillon enregistré et privé.");await loadAnnouncements()}catch(e){say("announcement-message","Enregistrement impossible. Vérifie les règles Firestore.")}finally{buttons.forEach(b=>b.disabled=false)}});
$("announcement-cancel").addEventListener("click",resetAnnouncement);$("announcement-refresh").addEventListener("click",loadAnnouncements);
