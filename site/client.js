const ADMIN_EMAILS=["oyonomathias@gmail.com","mimigmission@gmail.com"];
const isAdminEmail=value=>ADMIN_EMAILS.includes((value||"").trim().toLowerCase());
const firebaseConfig={apiKey:"AIzaSyAYN8fUCcSHlr30KPWhSygg4k8qGHulk18",authDomain:"studio-7350049333-61c31.firebaseapp.com",projectId:"studio-7350049333-61c31",storageBucket:"studio-7350049333-61c31.firebasestorage.app",messagingSenderId:"401053589774",appId:"1:401053589774:web:72c079db32e61f2f76f75f"};
const $=id=>document.getElementById(id);
const form=$("login-form"),panel=$("login-panel"),dash=$("dashboard"),msg=$("login-message"),loginBtn=$("login-button"),email=$("email"),password=$("password"),loginLoader=$("mimig-login-loading");
let auth=null,db=null,authSdk=null,store=null;
const say=(id,text)=>{const el=$(id);if(!el)return;el.textContent=text;const value=String(text||"").toLowerCase();el.dataset.state=!value?"":/(impossible|échoué|échec|erreur|refusé|incorrect|vérifiez|vérifie|pas autorisé|ne répond pas)/.test(value)?"error":/(publié|publiée|supprimé|supprimée|enregistré|enregistrée|envoyé|envoyée|réussi)/.test(value)?"success":"info"};
let actionBusy=false;
const setLoaderText=value=>{const node=$("mimig-loading-status");if(node)node.textContent=value};
function hideActionLoader(){if(loginLoader)loginLoader.hidden=true;document.body.classList.remove("is-login-loading");actionBusy=false}
function showActionLoader(value){if(actionBusy)return false;actionBusy=true;setLoaderText(value);if(loginLoader)loginLoader.hidden=false;document.body.classList.add("is-login-loading");return true}
const hideLoginLoader=()=>{hideActionLoader();if(dash.hidden)panel.hidden=false};
const showLoginLoader=()=>{actionBusy=true;setLoaderText("Connexion en cours...");if(loginLoader)loginLoader.hidden=false;document.body.classList.add("is-login-loading");panel.hidden=true;if(msg)msg.textContent=""};
const show=user=>{hideLoginLoader();panel.hidden=true;dash.hidden=false;$("signed-email").textContent=user.email||""};
const showLogin=()=>{hideLoginLoader();dash.hidden=true;panel.hidden=false};
let selectedGuideCover=null,guideCoverPreviewUrl=null,guideCoverExisting=null,guideCoverRemoved=false;
function showGuideCoverPreview(url){const wrap=$("guide-cover-preview-wrap"),img=$("guide-cover-preview");if(guideCoverPreviewUrl){URL.revokeObjectURL(guideCoverPreviewUrl);guideCoverPreviewUrl=null}if(url){img.src=url;wrap.hidden=false}else{img.removeAttribute("src");wrap.hidden=true}}
function resetGuideCover(){if(guideCoverPreviewUrl){URL.revokeObjectURL(guideCoverPreviewUrl);guideCoverPreviewUrl=null}selectedGuideCover=null;guideCoverExisting=null;guideCoverRemoved=false;$("guide-cover-file").value="";showGuideCoverPreview("")}
$("guide-cover-choose").addEventListener("click",()=>$("guide-cover-file").click());
$("guide-cover-change").addEventListener("click",()=>$("guide-cover-file").click());
$("guide-cover-remove").addEventListener("click",()=>{if(guideCoverPreviewUrl){URL.revokeObjectURL(guideCoverPreviewUrl);guideCoverPreviewUrl=null}selectedGuideCover=null;$("guide-cover-file").value="";showGuideCoverPreview("");guideCoverRemoved=true;say("guide-message","La couverture sera retirée lorsque vous enregistrerez le guide.")});
$("guide-cover-file").addEventListener("change",()=>{const file=$("guide-cover-file").files?.[0];if(!file)return;if(!["image/jpeg","image/png","image/webp"].includes(file.type)||file.size>10*1024*1024){say("guide-message","Choisissez une image JPG, PNG ou WebP de 10 Mo maximum.");$("guide-cover-file").value="";return}selectedGuideCover=file;guideCoverRemoved=false;if(guideCoverPreviewUrl)URL.revokeObjectURL(guideCoverPreviewUrl);guideCoverPreviewUrl=URL.createObjectURL(file);$("guide-cover-preview").src=guideCoverPreviewUrl;$("guide-cover-preview-wrap").hidden=false;say("guide-message","Aperçu de la couverture prêt.")});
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
   if(g.coverImageUrl){const cover=document.createElement("img");cover.className="guide-admin-cover";cover.src=g.coverImageUrl;cover.alt="Couverture — "+(g.title||"guide");cover.loading="lazy";cover.decoding="async";article.append(cover)}
   const summary=document.createElement("p");summary.textContent=g.summary||"";const priceValue=Number(g.price);let price=null;if(Number.isFinite(priceValue)&&priceValue>0){price=document.createElement("p");price.className="guide-admin-price";price.textContent="Prix : "+new Intl.NumberFormat("fr-FR",{maximumFractionDigits:0}).format(priceValue)+" FCFA"}
   const actions=document.createElement("div");actions.className="guide-item-actions";
   const edit=document.createElement("button");edit.type="button";edit.textContent="Modifier";edit.addEventListener("click",()=>editGuide(g));
   const del=document.createElement("button");del.type="button";del.className="danger";del.textContent="Supprimer";del.addEventListener("click",()=>deleteGuide(g.id,g.title));
   actions.append(edit,del);article.append(top,title,summary);if(price)article.append(price);article.append(actions);list.append(article);
  }
 }catch(e){list.textContent="Impossible de charger les guides. Vérifie la connexion et les règles Firestore.";}
}
function editGuide(g){resetGuideCover();guideCoverExisting=g.coverImageUrl?{imageUrl:g.coverImageUrl,optimizedUrl:g.coverImageUrl,publicId:g.coverPublicId||null}:null;if(guideCoverExisting)showGuideCoverPreview(guideCoverExisting.imageUrl);$("guide-id").value=g.id;$("guide-title").value=g.title||"";$("guide-period").value=g.period||"";$("guide-summary").value=g.summary||"";$("guide-price").value=g.price??"";$("guide-content").value=g.content||"";$("guide-form-title").textContent="Modifier le guide";$("guide-cancel").hidden=false;$("guide-form").scrollIntoView({behavior:"smooth",block:"start"});}
async function deleteGuide(id,title){
 const ok=await window.mimigConfirm({title:"Supprimer ce guide ?",message:"« "+(title||"sans titre")+" » sera supprimé définitivement. Cette action ne peut pas être annulée."});if(!ok)return;
 if(!showActionLoader("Suppression en cours..."))return;
 try{await store.deleteDoc(store.doc(db,"guides",id));say("guide-message","Guide supprimé.");await loadGuides()}
 catch(e){console.error(e);say("guide-message","Suppression impossible. Vérifiez votre connexion et vos autorisations.")}
 finally{hideActionLoader()}
}
function resetGuide(){$("guide-form").reset();resetGuideCover();$("guide-id").value="";$("guide-form-title").textContent="Ajouter un guide de méditation";$("guide-cancel").hidden=true;}
(async()=>{
 try{
  const appSdk=await import("https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js");
  authSdk=await import("https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js");
  store=await import("https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js");
  const app=appSdk.initializeApp(firebaseConfig);auth=authSdk.getAuth(app);db=store.getFirestore(app);
  authSdk.onAuthStateChanged(auth,async user=>{
   if(!user){showLogin();return}
   if(!isAdminEmail(user.email)){await authSdk.signOut(auth);showLogin();say("login-message","Accès refusé : cette adresse e-mail n'est pas autorisée.");return}
   show(user);await loadGuides();await loadAnnouncements();await loadPhotos();
  });
 }catch(e){say("login-message","Firebase ne répond pas. Vérifie Internet puis réessaie.");}
})();
form.addEventListener("submit",async e=>{
 e.preventDefault();if(!auth){say("login-message","Firebase est indisponible. Réessaie lorsque la connexion fonctionne.");return}
 loginBtn.disabled=true;showLoginLoader();
 try{const loginEmail=email.value.trim().toLowerCase();const c=await authSdk.signInWithEmailAndPassword(auth,loginEmail,password.value);if(!isAdminEmail(c.user.email)){await authSdk.signOut(auth);say("login-message","Connexion réussie, mais accès refusé : cette adresse e-mail n'est pas autorisée comme administrateur.");}else{password.value="";show(c.user);await loadGuides();}}
 catch(e){const m={"auth/wrong-password":"Le mot de passe est incorrect. Vérifiez-le puis réessayez.","auth/user-not-found":"Aucun compte Firebase ne correspond à cette adresse e-mail.","auth/invalid-email":"L'adresse e-mail n'est pas valide. Vérifiez-la puis réessayez.","auth/invalid-credential":"Firebase n'a pas pu vérifier ces identifiants. Le mot de passe peut être incorrect ou le compte introuvable. Vérifiez l'adresse et le mot de passe, puis réessayez.","auth/invalid-login-credentials":"Firebase n'a pas pu vérifier ces identifiants. Le mot de passe peut être incorrect ou le compte introuvable. Vérifiez l'adresse et le mot de passe, puis réessayez.","auth/user-disabled":"Ce compte Firebase est désactivé. Contactez l'administrateur.","auth/too-many-requests":"Trop de tentatives. Attendez quelques minutes avant de réessayer.","auth/network-request-failed":"Connexion Internet impossible. Vérifiez votre réseau puis réessayez.","auth/timeout":"La connexion prend trop de temps. Vérifiez Internet puis réessayez.","auth/unauthorized-domain":"Ce site n'est pas autorisé dans Firebase Authentication. Contactez l'administrateur.","auth/operation-not-allowed":"La connexion par e-mail et mot de passe n'est pas activée dans Firebase Authentication."};say("login-message",m[e.code]||"Connexion impossible (code : "+(e.code||"inconnu")+"). Vérifiez Internet ou contactez l'administrateur.");}
 finally{loginBtn.disabled=false;if(dash.hidden)hideLoginLoader();}
});
$("forgot-button").addEventListener("click",async()=>{if(!auth){say("login-message","Firebase est indisponible.");return}if(!email.value.trim()){say("login-message","Saisis d'abord ton adresse e-mail.");return}try{await authSdk.sendPasswordResetEmail(auth,email.value.trim());say("login-message","Si ce compte existe, un e-mail de réinitialisation a été envoyé.");}catch(e){say("login-message","Impossible d'envoyer l'e-mail. Vérifie Internet et réessaie.");}});
$("logout-button").addEventListener("click",async()=>{if(!auth||!showActionLoader("Déconnexion en cours..."))return;try{await authSdk.signOut(auth);say("login-message","")}catch(e){hideActionLoader();say("login-message","Déconnexion impossible. Vérifiez votre connexion puis réessayez.")}});
$("guide-cancel").addEventListener("click",resetGuide);
$("guide-refresh").addEventListener("click",async()=>{if(!showActionLoader("Chargement en cours..."))return;try{await loadGuides()}finally{hideActionLoader()}});
$("guide-form").addEventListener("submit",async e=>{
 e.preventDefault();const status=e.submitter?.dataset.status;if(!["draft","published"].includes(status))return;
 const buttons=$("guide-form").querySelectorAll('button[type="submit"]');const id=$("guide-id").value;const loaderText=status==="published"?"Publication en cours...":(id?"Enregistrement en cours...":"Enregistrement du brouillon...");if(!showActionLoader(loaderText))return;buttons.forEach(b=>b.disabled=true);
 const oldCover=guideCoverExisting,removeCover=guideCoverRemoved;let uploadedCover=null;
 try{if(selectedGuideCover)uploadedCover=await uploadPhotoToCloudinary(selectedGuideCover);const coverData=uploadedCover||(removeCover?null:oldCover);const data={title:$("guide-title").value.trim(),period:$("guide-period").value.trim(),summary:$("guide-summary").value.trim(),price:$("guide-price").value.trim()===""?null:Number($("guide-price").value),content:$("guide-content").value.trim(),coverImageUrl:coverData?.optimizedUrl||coverData?.imageUrl||null,coverPublicId:coverData?.publicId||null,status,updatedAt:store.serverTimestamp(),publishedAt:status==="published"?store.serverTimestamp():null};if(id){await store.updateDoc(store.doc(db,"guides",id),data)}else{data.createdAt=store.serverTimestamp();await store.addDoc(store.collection(db,"guides"),data)}if((removeCover||uploadedCover)&&oldCover?.publicId){try{await destroyCloudinaryPhoto(oldCover.publicId)}catch(cleanupError){console.error("Ancienne couverture non supprimée de Cloudinary :",cleanupError)}}resetGuide();say("guide-message",status==="published"?"Guide publié. Il sera visible sur le site public.":"Brouillon enregistré. Il reste privé.");await loadGuides();
 }catch(e){console.error("Enregistrement guide :",e);if(uploadedCover)try{await destroyCloudinaryPhoto(uploadedCover.publicId)}catch(cleanupError){console.error("Nettoyage de la nouvelle couverture :",cleanupError)}say("guide-message","L’enregistrement ou l’envoi de la couverture a échoué. Vérifiez votre connexion, puis réessayez. Vos textes et votre sélection restent dans le formulaire.");}
 finally{buttons.forEach(b=>b.disabled=false);hideActionLoader();}
});


async function loadAnnouncements(){
 const list=$("announcement-list");if(!list||!store||!db)return;list.textContent="Chargement des annonces…";
 try{
  const snap=await store.getDocs(store.collection(db,"announcements"));
  const docs=snap.docs.map(d=>({id:d.id,...d.data()})).sort((a,b)=>(b.updatedAt?.toMillis?.()||0)-(a.updatedAt?.toMillis?.()||0));
  list.replaceChildren();if(!docs.length){list.textContent="Aucune annonce pour le moment.";return}
  for(const a of docs){
   const item=document.createElement("article");item.className="guide-admin-item";
   const badge=document.createElement("span");badge.className="guide-status "+(a.status==="published"?"is-published":"is-draft");badge.textContent=a.status==="published"?"Publié":"Brouillon";
   const title=document.createElement("h3");title.textContent=a.title||"Sans titre";
   const body=document.createElement("p");body.textContent=a.text||"";
   const dates=document.createElement("small");dates.textContent=(a.startAt?.toDate?.().toLocaleDateString("fr-FR")||"Date de début manquante")+" → "+(a.endAt?.toDate?.().toLocaleDateString("fr-FR")||"Date de fin manquante");
   const actions=document.createElement("div");actions.className="guide-item-actions";
   const edit=document.createElement("button");edit.type="button";edit.textContent="Modifier";edit.onclick=()=>editAnnouncement(a);
   if(a.status!=="published"){const publish=document.createElement("button");publish.type="button";publish.className="publish-inline";publish.textContent="Publier";publish.onclick=()=>publishAnnouncement(a.id,publish);actions.append(publish)}
   const del=document.createElement("button");del.type="button";del.className="danger";del.textContent="Supprimer";del.onclick=()=>deleteAnnouncement(a.id,a.title);
   actions.append(edit,del);item.append(badge,dates,title,body,actions);list.append(item);
  }
 }catch(e){console.error("Mes annonces :",e);list.textContent="Impossible de charger les annonces. Vérifie la connexion et les règles Firestore."}
}
function editAnnouncement(a){
 $("announcement-id").value=a.id;$("announcement-title").value=a.title||"";$("announcement-text").value=a.text||"";
 $("announcement-button-label").value=a.buttonLabel||"";$("announcement-button-url").value=a.buttonUrl||"";
 $("announcement-start").value=toDateInput(a.startAt);$("announcement-end").value=toDateInput(a.endAt);
 $("announcement-form-title").textContent="Modifier l'annonce";$("announcement-cancel").hidden=false;
 say("announcement-message","Vérifie les dates, puis appuie sur Publier ou Enregistrer comme brouillon.");
 $("announcement-form").scrollIntoView({behavior:"smooth",block:"start"});
}
function toDateInput(t){if(!t?.toDate)return"";const d=t.toDate();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")}
function resetAnnouncement(){$("announcement-form").reset();$("announcement-id").value="";$("announcement-form-title").textContent="Ajouter une annonce";$("announcement-cancel").hidden=true}
async function publishAnnouncement(id,button){
 if(button?.disabled)return;
 if(!await window.mimigConfirm({kind:"publish",title:"Publier cette annonce ?",message:"Elle sera visible sur l'accueil pendant ses dates de diffusion.",confirmLabel:"Oui, publier",cancelLabel:"Non, annuler"}))return;
 if(!showActionLoader("Publication en cours..."))return;
 if(button)button.disabled=true;
 try{await store.updateDoc(store.doc(db,"announcements",id),{status:"published",publishedAt:store.serverTimestamp(),updatedAt:store.serverTimestamp()});say("announcement-list-message","Annonce publiée. Elle est visible sur l'accueil selon ses dates de diffusion.");await loadAnnouncements();$("announcement-list").scrollIntoView({behavior:"smooth",block:"start"})}
 catch(e){console.error(e);say("announcement-list-message","La publication a échoué. Vérifiez votre connexion et vos autorisations.");if(button)button.disabled=false}
 finally{hideActionLoader()}
}
async function deleteAnnouncement(id,title){
 if(!await window.mimigConfirm({title:"Supprimer cette annonce ?",message:"« "+(title||"sans titre")+" » sera supprimée définitivement. Cette action ne peut pas être annulée."}))return;
 if(!showActionLoader("Suppression en cours..."))return;
 try{await store.deleteDoc(store.doc(db,"announcements",id));say("announcement-list-message","Annonce supprimée.");await loadAnnouncements()}
 catch(e){say("announcement-list-message","Suppression impossible. Vérifiez votre connexion et vos autorisations.")}
 finally{hideActionLoader()}
}
const af=$("announcement-form");
if(af){
 af.querySelectorAll('button[type="submit"]').forEach(b=>b.addEventListener("click",()=>{af.dataset.requestedStatus=b.dataset.status}));
 af.addEventListener("submit",async e=>{
  e.preventDefault();const status=e.submitter?.dataset.status||af.dataset.requestedStatus;af.dataset.requestedStatus="";
  if(!["draft","published"].includes(status))return;
  const title=$("announcement-title").value.trim(),textValue=$("announcement-text").value.trim(),start=$("announcement-start").value,end=$("announcement-end").value;
  if(!title||!textValue){say("announcement-message","Renseigne le titre et le texte de l'annonce.");return}
  if(!start||!end){say("announcement-message","Renseigne la date de début et la date de fin avant d'enregistrer.");return}
  if(Number.isNaN(Date.parse(start+"T12:00:00"))||Number.isNaN(Date.parse(end+"T12:00:00"))){say("announcement-message","Une date n'est pas valide. Choisis à nouveau les deux dates.");return}
  if(end<start){say("announcement-message","La date de fin doit être égale ou postérieure à la date de début.");return}
  const label=$("announcement-button-label").value.trim(),url=$("announcement-button-url").value.trim();
  if(Boolean(label)!==Boolean(url)){say("announcement-message","Renseigne le texte et le lien du bouton, ou laisse les deux vides.");return}
  if(url){try{const u=new URL(url);if(!["http:","https:"].includes(u.protocol))throw Error()}catch(e){say("announcement-message","Le lien doit commencer par http:// ou https://.");return}}
  const buttons=af.querySelectorAll('button[type="submit"]');const id=$("announcement-id").value;if(!showActionLoader(status==="published"?"Publication en cours...":(id?"Enregistrement en cours...":"Enregistrement du brouillon...")))return;buttons.forEach(b=>b.disabled=true);
  const [sy,sm,sd]=start.split("-").map(Number),[ey,em,ed]=end.split("-").map(Number);
  const data={title,text:textValue,buttonLabel:label||null,buttonUrl:url||null,startAt:store.Timestamp.fromDate(new Date(sy,sm-1,sd,0,0,0,0)),endAt:store.Timestamp.fromDate(new Date(ey,em-1,ed,23,59,59,999)),status,updatedAt:store.serverTimestamp(),publishedAt:status==="published"?store.serverTimestamp():null};
  try{
   if(id)await store.updateDoc(store.doc(db,"announcements",id),data);else{data.createdAt=store.serverTimestamp();await store.addDoc(store.collection(db,"announcements"),data)}
   resetAnnouncement();
   if(status==="published"){say("announcement-list-message","Annonce publiée. Elle est visible sur l'accueil si sa date de début est aujourd'hui ou passée et si elle n'est pas expirée.");await loadAnnouncements();$("announcement-list").scrollIntoView({behavior:"smooth",block:"start"})}
   else{say("announcement-message","Brouillon enregistré. Il reste privé.");say("announcement-list-message","Brouillon enregistré. Tu peux le publier directement depuis Mes annonces.");await loadAnnouncements();$("announcement-list").scrollIntoView({behavior:"smooth",block:"start"})}
  }catch(e){console.error("Enregistrement de l'annonce impossible :",e);say("announcement-message","Enregistrement impossible. Rien n'a été confirmé. Vérifie Internet et ton compte administrateur.")}
  finally{buttons.forEach(b=>b.disabled=false);hideActionLoader()}
 });
}
$("announcement-cancel").addEventListener("click",resetAnnouncement);$("announcement-refresh").addEventListener("click",async()=>{if(!showActionLoader("Chargement en cours..."))return;try{await loadAnnouncements()}finally{hideActionLoader()}});


/* Gestion des photos MIMIG : Cloudinary signé par le Worker, métadonnées dans Firestore. */
const PHOTO_WORKER_URL="https://mimig-photo-signature.oyonomathias.workers.dev";
const PHOTO_CLOUDINARY_FOLDER="mimig/photos";
let selectedPhotoFile=null,photoPreviewUrl=null,photoExisting=null;
const photoForm=$("photo-form");
function showPhotoPreview(url){
 const wrap=$("photo-preview-wrap"),img=$("photo-preview");
 if(photoPreviewUrl){URL.revokeObjectURL(photoPreviewUrl);photoPreviewUrl=null}
 if(url){img.src=url;wrap.hidden=false}else{img.removeAttribute("src");wrap.hidden=true}
}
function resetPhoto(){
 if(photoPreviewUrl){URL.revokeObjectURL(photoPreviewUrl);photoPreviewUrl=null}
 photoForm.reset();$("photo-id").value="";$("photo-file").required=true;
 selectedPhotoFile=null;photoExisting=null;showPhotoPreview("");
 $("photo-form-title").textContent="Ajouter une photo";$("photo-cancel").hidden=true;
}
$("photo-file").addEventListener("change",()=>{
 const file=$("photo-file").files?.[0];selectedPhotoFile=file||null;
 if(!file){if(photoExisting)showPhotoPreview(photoExisting.optimizedUrl||photoExisting.imageUrl);else showPhotoPreview("");return}
 if(!["image/jpeg","image/png","image/webp"].includes(file.type)||file.size>10*1024*1024){
  say("photo-message","Choisis une image JPG, PNG ou WebP de 10 Mo maximum.");$("photo-file").value="";selectedPhotoFile=null;return;
 }
 if(photoPreviewUrl)URL.revokeObjectURL(photoPreviewUrl);
 photoPreviewUrl=URL.createObjectURL(file);$("photo-preview").src=photoPreviewUrl;$("photo-preview-wrap").hidden=false;
});
async function preparePhotoBlob(file){
 try{
  const bitmap=await createImageBitmap(file),max=1600,scale=Math.min(1,max/Math.max(bitmap.width,bitmap.height));
  const canvas=document.createElement("canvas");canvas.width=Math.max(1,Math.round(bitmap.width*scale));canvas.height=Math.max(1,Math.round(bitmap.height*scale));
  const ctx=canvas.getContext("2d",{alpha:false});ctx.drawImage(bitmap,0,0,canvas.width,canvas.height);bitmap.close?.();
  const blob=await new Promise(resolve=>canvas.toBlob(resolve,"image/webp",0.82));
  return blob||file;
 }catch(error){return file}
}
async function requestPhotoSignature(action,publicId){
 const user=auth?.currentUser;
 if(!user||!isAdminEmail(user.email))throw new Error("Connecte-toi avec le compte administrateur autorisé.");
 const idToken=await user.getIdToken();
 const response=await fetch(PHOTO_WORKER_URL,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({idToken,...(action==="destroy"?{action:"destroy",publicId}:{})})});
 const data=await response.json().catch(()=>({}));
 if(!response.ok)throw new Error(data.error||"Le serveur de signature a refusé la demande.");
 return data;
}
function optimizedCloudinaryUrl(secureUrl){
 return secureUrl.replace("/image/upload/","/image/upload/f_auto,q_auto,w_1000,c_limit/");
}
async function uploadPhotoToCloudinary(file){
 const blob=await preparePhotoBlob(file),signature=await requestPhotoSignature("upload");
 const formData=new FormData();formData.append("file",blob,"mimig-photo.webp");
 formData.append("api_key",signature.apiKey);formData.append("timestamp",String(signature.timestamp));
 formData.append("folder",signature.folder);formData.append("signature",signature.signature);
 const response=await fetch("https://api.cloudinary.com/v1_1/"+encodeURIComponent(signature.cloudName)+"/image/upload",{method:"POST",body:formData});
 const result=await response.json().catch(()=>({}));
 if(!response.ok||!result.secure_url||!result.public_id)throw new Error(result.error?.message||"Cloudinary n'a pas accepté la photo.");
 return {imageUrl:result.secure_url,optimizedUrl:optimizedCloudinaryUrl(result.secure_url),publicId:result.public_id,bytes:result.bytes||blob.size,width:result.width||null,height:result.height||null,format:result.format||"webp"};
}
async function destroyCloudinaryPhoto(publicId){
 if(!publicId)return;
 const signature=await requestPhotoSignature("destroy",publicId);
 const formData=new FormData();formData.append("public_id",signature.publicId);
 formData.append("api_key",signature.apiKey);formData.append("timestamp",String(signature.timestamp));formData.append("signature",signature.signature);
 const response=await fetch("https://api.cloudinary.com/v1_1/"+encodeURIComponent(signature.cloudName)+"/image/destroy",{method:"POST",body:formData});
 const result=await response.json().catch(()=>({}));
 if(!response.ok||!["ok","not found"].includes(result.result))throw new Error(result.error?.message||"La suppression du fichier Cloudinary a échoué.");
}
async function loadPhotos(){
 const list=$("photo-list");if(!list||!store||!db)return;list.textContent="Chargement des photos…";
 try{
  const snap=await store.getDocs(store.collection(db,"photos"));
  const docs=snap.docs.map(d=>({id:d.id,...d.data()})).sort((a,b)=>(b.updatedAt?.toMillis?.()||0)-(a.updatedAt?.toMillis?.()||0));
  list.replaceChildren();if(!docs.length){list.textContent="Aucune photo pour le moment.";return}
  for(const photo of docs){
   const item=document.createElement("article");item.className="guide-admin-item photo-admin-item";
   const img=document.createElement("img");img.className="photo-admin-thumb";img.src=photo.optimizedUrl||photo.imageUrl||"";img.alt=photo.title||"Photo MIMIG";img.loading="lazy";img.decoding="async";
   const details=document.createElement("div");details.className="photo-admin-details";
   const badge=document.createElement("span");badge.className="guide-status "+(photo.status==="published"?"is-published":"is-draft");badge.textContent=photo.status==="published"?"Publié":"Brouillon";
   const title=document.createElement("h3");title.textContent=photo.title||"Sans titre";
   const category=document.createElement("small");category.textContent=photo.category||"Sans catégorie";
   const photoDate=photo.updatedAt?.toDate?.()||photo.createdAt?.toDate?.();const dateLabel=document.createElement("small");dateLabel.className="photo-admin-date";dateLabel.textContent=photoDate?photoDate.toLocaleDateString("fr-FR"):"";
   const actions=document.createElement("div");actions.className="guide-item-actions";
   const edit=document.createElement("button");edit.type="button";edit.textContent="Modifier";edit.onclick=()=>editPhoto(photo);
   actions.append(edit);
   if(photo.status!=="published"){const publish=document.createElement("button");publish.type="button";publish.className="publish-inline";publish.textContent="Publier";publish.onclick=()=>publishPhoto(photo.id,publish);actions.append(publish)}
   const del=document.createElement("button");del.type="button";del.className="danger";del.textContent="Supprimer";del.onclick=()=>deletePhoto(photo.id,photo.title,photo.publicId);actions.append(del);
   details.append(badge,dateLabel,title,category,actions);item.append(img,details);list.append(item);
  }
 }catch(error){console.error("Mes photos :",error);list.textContent="Impossible de charger les photos. Vérifie les règles Firestore et Internet."}
}
function editPhoto(photo){
 $("photo-id").value=photo.id;$("photo-title").value=photo.title||"";$("photo-description").value=photo.description||"";$("photo-category").value=photo.category||"";
 $("photo-form-title").textContent="Modifier la photo";$("photo-cancel").hidden=false;$("photo-file").required=false;
 selectedPhotoFile=null;photoExisting=photo;showPhotoPreview(photo.optimizedUrl||photo.imageUrl);
 say("photo-message","Tu peux modifier les informations ou choisir une nouvelle photo.");$("photo-form").scrollIntoView({behavior:"smooth",block:"start"});
}
async function publishPhoto(id,button){
 if(button?.disabled)return;
 if(!await window.mimigConfirm({kind:"publish",title:"Publier cette photo ?",message:"Elle apparaîtra dans la galerie publique MIMIG.",confirmLabel:"Oui, publier",cancelLabel:"Non, annuler"}))return;
 if(!showActionLoader("Publication en cours..."))return;
 button.disabled=true;
 try{await store.updateDoc(store.doc(db,"photos",id),{status:"published",publishedAt:store.serverTimestamp(),updatedAt:store.serverTimestamp()});say("photo-list-message","Photo publiée. Elle est maintenant visible dans la galerie publique.");await loadPhotos();$("photo-list").scrollIntoView({behavior:"smooth",block:"start"})}
 catch(error){console.error(error);say("photo-list-message","Publication impossible. Vérifiez votre connexion et vos autorisations.");button.disabled=false}
 finally{hideActionLoader()}
}
async function deletePhoto(id,title,publicId){
 if(!await window.mimigConfirm({title:"Supprimer cette photo ?",message:"« "+(title||"sans titre")+" » sera supprimée définitivement. Cette action ne peut pas être annulée."}))return;
 if(!showActionLoader("Suppression en cours..."))return;
 try{await store.deleteDoc(store.doc(db,"photos",id));let cleanup="";try{await destroyCloudinaryPhoto(publicId)}catch(error){console.error("Nettoyage Cloudinary :",error);cleanup=" Le fichier image reste à nettoyer dans Cloudinary."}say("photo-list-message","Photo supprimée de la galerie et de Mes photos."+cleanup);await loadPhotos()}
 catch(error){console.error(error);say("photo-list-message","Suppression impossible. Vérifiez votre connexion et vos autorisations.")}
 finally{hideActionLoader()}
}
if(photoForm){
 photoForm.querySelectorAll('button[type="submit"]').forEach(button=>button.addEventListener("click",()=>{photoForm.dataset.requestedStatus=button.dataset.status}));
 photoForm.addEventListener("submit",async event=>{
  event.preventDefault();const status=event.submitter?.dataset.status||photoForm.dataset.requestedStatus;photoForm.dataset.requestedStatus="";
  if(!["draft","published"].includes(status))return;
  const title=$("photo-title").value.trim(),description=$("photo-description").value.trim(),category=$("photo-category").value,id=$("photo-id").value;
  if(!title||!category){say("photo-message","Renseigne le titre et choisis une catégorie.");return}
  if(!selectedPhotoFile&&!photoExisting){say("photo-message","Choisis d'abord une photo dans ton téléphone.");return}
  const buttons=photoForm.querySelectorAll('button[type="submit"]');if(!showActionLoader("Envoi de la photo en cours..."))return;buttons.forEach(button=>button.disabled=true);
  let uploaded=null;
  try{
   if(selectedPhotoFile)uploaded=await uploadPhotoToCloudinary(selectedPhotoFile);
   const imageData=uploaded||photoExisting;
   const data={title,description:description||"",category,imageUrl:imageData.imageUrl,optimizedUrl:imageData.optimizedUrl||optimizedCloudinaryUrl(imageData.imageUrl),publicId:imageData.publicId,bytes:imageData.bytes||null,width:imageData.width||null,height:imageData.height||null,format:imageData.format||null,status,updatedAt:store.serverTimestamp(),publishedAt:status==="published"?store.serverTimestamp():(photoExisting?.publishedAt||null)};
   if(id)await store.updateDoc(store.doc(db,"photos",id),data);else{data.createdAt=store.serverTimestamp();await store.addDoc(store.collection(db,"photos"),data)}
   if(uploaded&&photoExisting?.publicId&&photoExisting.publicId!==uploaded.publicId){try{await destroyCloudinaryPhoto(photoExisting.publicId)}catch(error){console.error("Ancienne image non supprimée :",error)}}
   resetPhoto();say("photo-list-message",status==="published"?"Photo publiée. Elle est visible dans la galerie publique.":"Brouillon enregistré. Il reste privé.");await loadPhotos();$("photo-list").scrollIntoView({behavior:"smooth",block:"start"});
  }catch(error){
   console.error("Enregistrement photo :",error);
   if(uploaded)try{await destroyCloudinaryPhoto(uploaded.publicId)}catch(cleanupError){console.error("Nettoyage du nouvel upload :",cleanupError)}
   say("photo-message","Envoi impossible. Vérifiez votre connexion et les informations du formulaire, puis réessayez.");
  }finally{buttons.forEach(button=>button.disabled=false);hideActionLoader()}
 });
}
$("photo-cancel").addEventListener("click",resetPhoto);$("photo-refresh").addEventListener("click",async()=>{if(!showActionLoader("Chargement en cours..."))return;try{await loadPhotos()}finally{hideActionLoader()}});
