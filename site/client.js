if("serviceWorker" in navigator)navigator.serviceWorker.register("./sw.js").catch(e=>console.warn("Cache hors ligne MIMIG :",e));
const ADMIN_EMAILS=["oyonomathias@gmail.com","mimigmission@gmail.com"];
const isAdminEmail=value=>ADMIN_EMAILS.includes((value||"").trim().toLowerCase());
const firebaseConfig={apiKey:"AIzaSyAYN8fUCcSHlr30KPWhSygg4k8qGHulk18",authDomain:"studio-7350049333-61c31.firebaseapp.com",projectId:"studio-7350049333-61c31",storageBucket:"studio-7350049333-61c31.firebasestorage.app",messagingSenderId:"401053589774",appId:"1:401053589774:web:72c079db32e61f2f76f75f"};
const $=id=>document.getElementById(id);
function withPhotoTimeout(promise,ms,message){let timer;return Promise.race([Promise.resolve(promise),new Promise((_,reject)=>{timer=setTimeout(()=>reject(new Error(message)),ms)})]).finally(()=>clearTimeout(timer))}
async function photoFetchJson(url,options,ms,message){const controller=new AbortController();const timer=setTimeout(()=>controller.abort(),ms);try{const response=await fetch(url,{...options,signal:controller.signal});return {response,data:await response.json().catch(()=>({}))}}catch(error){if(error?.name==="AbortError")throw new Error(message);if(!navigator.onLine)throw new Error("Connexion Internet indisponible. La photo est conservée sur ce téléphone.");throw error}finally{clearTimeout(timer)}}
const form=$("login-form"),panel=$("login-panel"),dash=$("dashboard"),msg=$("login-message"),loginBtn=$("login-button"),email=$("email"),password=$("password"),loginLoader=$("mimig-login-loading");
let auth=null,db=null,authSdk=null,store=null;
const say=(id,text)=>{const el=$(id);if(!el)return;el.textContent=text;const value=String(text||"").toLowerCase();el.dataset.state=!value?"":/(impossible|échoué|échec|erreur|refusé|incorrect|vérifiez|vérifie|pas autorisé|ne répond pas)/.test(value)?"error":/(publié|publiée|supprimé|supprimée|enregistré|enregistrée|envoyé|envoyée|réussi)/.test(value)?"success":"info"};

const PENDING_DB="mimig-admin-publications-v1",PENDING_STORE="publications";let pendingDbPromise=null,pendingSyncRunning=false;
function openPendingDb(){if(!("indexedDB" in window))return Promise.reject(new Error("Le stockage hors ligne n'est pas disponible sur ce téléphone."));if(!pendingDbPromise)pendingDbPromise=new Promise((resolve,reject)=>{const q=indexedDB.open(PENDING_DB,2);q.onupgradeneeded=()=>{const d=q.result;if(!d.objectStoreNames.contains(PENDING_STORE))d.createObjectStore(PENDING_STORE,{keyPath:"id"});if(!d.objectStoreNames.contains("snapshots"))d.createObjectStore("snapshots",{keyPath:"type"})};q.onsuccess=()=>resolve(q.result);q.onerror=()=>reject(q.error||new Error("Ouverture du stockage hors ligne impossible."))});return pendingDbPromise}
async function pendingAll(){const d=await openPendingDb();return new Promise((resolve,reject)=>{const q=d.transaction(PENDING_STORE,"readonly").objectStore(PENDING_STORE).getAll();q.onsuccess=()=>resolve(q.result||[]);q.onerror=()=>reject(q.error)})}
async function pendingPut(x){const d=await openPendingDb();return new Promise((resolve,reject)=>{const tx=d.transaction(PENDING_STORE,"readwrite");tx.objectStore(PENDING_STORE).put(x);tx.oncomplete=()=>resolve(x);tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error)})}
function cacheEncode(value){if(value&&typeof value.toMillis==="function")return {$mimigTimestamp:value.toMillis()};if(Array.isArray(value))return value.map(cacheEncode);if(value&&typeof value==="object"){const out={};for(const [k,v] of Object.entries(value))out[k]=cacheEncode(v);return out}return value}
function cacheDecode(value){if(Array.isArray(value))return value.map(cacheDecode);if(value&&typeof value==="object"){if(Number.isFinite(value.$mimigTimestamp))return store.Timestamp.fromMillis(value.$mimigTimestamp);const out={};for(const [k,v] of Object.entries(value))out[k]=cacheDecode(v);return out}return value}
async function saveAdminSnapshot(type,docs){const d=await openPendingDb();return new Promise((resolve,reject)=>{const tx=d.transaction("snapshots","readwrite");tx.objectStore("snapshots").put({type,docs:cacheEncode(docs),savedAt:Date.now()});tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error)})}
async function readAdminSnapshot(type){const d=await openPendingDb();return new Promise((resolve,reject)=>{const q=d.transaction("snapshots","readonly").objectStore("snapshots").get(type);q.onsuccess=()=>resolve(q.result?.docs?cacheDecode(q.result.docs):null);q.onerror=()=>reject(q.error)})}
function setOfflineListNote(type,offline){const ids={guides:"guide-list",announcements:"announcement-list",photos:"photo-list"},list=$(ids[type]);if(!list?.parentElement)return;let note=list.parentElement.querySelector(".offline-list-note");if(offline){if(!note){note=document.createElement("p");note.className="offline-list-note";note.setAttribute("role","status");list.parentElement.insertBefore(note,list)}note.textContent="Hors ligne : vous voyez les contenus gardés dans ce téléphone."}else if(note)note.remove()}
function showListRecordsEmpty(list){if(!list.querySelector(".guide-admin-item"))list.textContent="Aucune publication pour le moment."}
async function pendingDelete(id){const d=await openPendingDb();return new Promise((resolve,reject)=>{const tx=d.transaction(PENDING_STORE,"readwrite");tx.objectStore(PENDING_STORE).delete(id);tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error)})}
function newPendingId(){return crypto.randomUUID?crypto.randomUUID():"mimig-"+Date.now().toString(36)+"-"+Math.random().toString(36).slice(2)+Math.random().toString(36).slice(2)}
function pendingBadge(x){const b=document.createElement("span");b.className="guide-status is-pending";b.textContent=x.state==="sending"?"Publication en cours…":"En attente de connexion";return b}
async function cancelPending(id){const x=(await pendingAll()).find(v=>v.id===id);if(!x||x.state==="sending")return;if(!await window.mimigConfirm({title:"Annuler cette publication ?",message:"Cette publication et son image en attente seront supprimées de ce téléphone.",confirmLabel:"Oui, annuler",cancelLabel:"Garder"}))return;await pendingDelete(id);await refreshPendingLists()}
async function renderPending(type){const list=$(({guides:"guide-list",announcements:"announcement-list",photos:"photo-list"})[type]);if(!list)return;list.querySelectorAll(".pending-admin-item img").forEach(im=>{if(im.src.startsWith("blob:"))URL.revokeObjectURL(im.src)});list.querySelectorAll(".pending-admin-item").forEach(el=>el.remove());let records=[];try{records=(await pendingAll()).filter(x=>x.type===type).sort((a,b)=>b.createdLocal-a.createdLocal)}catch(e){console.error(e);return}for(const r of records){const card=document.createElement("article");card.className="guide-admin-item pending-admin-item";if(type==="photos"&&r.fileBlob){const im=document.createElement("img");im.className="photo-admin-thumb";im.alt=r.payload.title||"Photo en attente";im.src=URL.createObjectURL(r.fileBlob);card.append(im)}const body=document.createElement("div");body.className=type==="photos"?"photo-admin-details":"";const top=document.createElement("div");top.className="guide-admin-item-top";top.append(pendingBadge(r));const title=document.createElement("h3");title.textContent=r.payload.title||"Sans titre";const detail=document.createElement("p");detail.textContent=type==="guides"?(r.payload.period||"Guide"):type==="announcements"?(r.payload.startDate+" → "+r.payload.endDate):(r.payload.category||"Photo");body.append(top,title,detail);if(r.error){const err=document.createElement("p");err.className="pending-error";err.textContent="Envoi non terminé : "+r.error+" La publication est conservée sur ce téléphone.";body.append(err)}if(r.state!=="sending"){const actions=document.createElement("div");actions.className="guide-item-actions";if(r.error){const retry=document.createElement("button");retry.type="button";retry.textContent="Réessayer";retry.onclick=async()=>{const latest=(await pendingAll()).find(v=>v.id===r.id);if(latest)await pendingPut({...latest,state:"pending",error:""});await refreshPendingLists();if(navigator.onLine)syncPendingPublications();else say("photo-message","La photo est conservée. Réessaie lorsque la connexion sera revenue.")};actions.append(retry)}const cancel=document.createElement("button");cancel.type="button";cancel.className="danger";cancel.textContent="Annuler la publication";cancel.onclick=()=>cancelPending(r.id);actions.append(cancel);body.append(actions)}card.append(body);list.append(card)}showListRecordsEmpty(list)}
async function refreshPendingLists(){await Promise.all([renderPending("guides"),renderPending("announcements"),renderPending("photos")]);updatePendingCounts()}
async function updatePendingCounts(){try{const all=await pendingAll();for(const [type,id] of [["guides","guide-count"],["announcements","announcement-count"],["photos","photo-count"]]){const el=$(id);if(el)el.dataset.pendingCount=String(all.filter(x=>x.type===type).length)}}catch(e){console.warn(e)}}
function pendingErrorMessage(e){const m=String(e?.message||"");if(/too large|large|bytes|413/i.test(m))return "L'image est trop lourde. Choisis une image de 10 Mo maximum.";if(/network|fetch|offline|internet|connexion|Failed to fetch/i.test(m))return "Connexion Internet indisponible.";if(/signature|serveur|worker|cloudinary/i.test(m))return "Le service d'envoi de l'image ne répond pas. Réessaie quand Internet sera revenu.";return m.slice(0,180)||"Une erreur temporaire est survenue."}
async function queuePublication(type,payload,fileBlob,status){const id=newPendingId();await pendingPut({id,type,status,payload,fileBlob:fileBlob||null,media:null,state:"pending",error:"",createdLocal:Date.now(),adminEmail:auth?.currentUser?.email||""});await refreshPendingLists();if(navigator.onLine)syncPendingPublications();return id}
async function syncPendingPublications(){if(pendingSyncRunning||!navigator.onLine||!auth?.currentUser||!isAdminEmail(auth.currentUser.email)||!store||!db)return;pendingSyncRunning=true;try{const records=(await pendingAll()).sort((a,b)=>a.createdLocal-b.createdLocal);let completedAny=false;for(const original of records){if(!navigator.onLine)break;let item=original;if(item.state==="sending"){item={...item,state:"pending"};await pendingPut(item)}item={...item,state:"sending",error:""};await pendingPut(item);await refreshPendingLists();try{if(item.fileBlob&&!item.media){const file=new File([item.fileBlob],item.type==="guides"?"couverture-mimig.webp":"photo-mimig.webp",{type:item.fileBlob.type||"image/webp"});item={...item,media:await uploadPhotoToCloudinary(file,item.id)};await pendingPut(item)}const data={...item.payload,status:item.status,createdAt:store.serverTimestamp(),updatedAt:store.serverTimestamp(),publishedAt:item.status==="published"?store.serverTimestamp():null};if(item.type==="announcements"){const [sy,sm,sd]=item.payload.startDate.split("-").map(Number),[ey,em,ed]=item.payload.endDate.split("-").map(Number);data.startAt=store.Timestamp.fromDate(new Date(sy,sm-1,sd,0,0,0,0));data.endAt=store.Timestamp.fromDate(new Date(ey,em-1,ed,23,59,59,999));delete data.startDate;delete data.endDate}if(item.type==="guides"){data.coverImageUrl=item.media?.optimizedUrl||null;data.coverPublicId=item.media?.publicId||null}if(item.type==="photos"){if(!item.media)throw Error("La photo choisie est introuvable dans le stockage du téléphone.");Object.assign(data,{imageUrl:item.media.imageUrl,optimizedUrl:item.media.optimizedUrl,publicId:item.media.publicId,bytes:item.media.bytes||null,width:item.media.width||null,height:item.media.height||null,format:item.media.format||null})}await withPhotoTimeout(store.setDoc(store.doc(db,item.type,item.id),data),30000,"L’enregistrement dans Firebase dépasse 30 secondes. La publication reste en attente et pourra être réessayée.");await pendingDelete(item.id);completedAny=true}catch(error){console.error("Synchronisation publication "+item.id,error);const latest=(await pendingAll()).find(x=>x.id===item.id)||item;await pendingPut({...latest,state:"pending",error:pendingErrorMessage(error)})}await refreshPendingLists()}if(completedAny&&navigator.onLine)await Promise.all([loadGuides(),loadAnnouncements(),loadPhotos()])}catch(e){console.error("File des publications MIMIG :",e)}finally{pendingSyncRunning=false;await refreshPendingLists()}}
window.addEventListener("online",()=>{syncPendingPublications();if(auth?.currentUser&&isAdminEmail(auth.currentUser.email))Promise.all([loadGuides(),loadAnnouncements(),loadPhotos()])});window.addEventListener("focus",()=>{syncPendingPublications();if(navigator.onLine&&auth?.currentUser&&isAdminEmail(auth.currentUser.email))Promise.all([loadGuides(),loadAnnouncements(),loadPhotos()])});document.addEventListener("visibilitychange",()=>{if(!document.hidden)syncPendingPublications()});

let actionBusy=false;
const setLoaderText=value=>{const node=$("mimig-loading-status");if(node)node.textContent=value};
function hideActionLoader(){if(loginLoader)loginLoader.hidden=true;document.body.classList.remove("is-login-loading");actionBusy=false}
function showActionLoader(value){if(actionBusy)return false;actionBusy=true;setLoaderText(value);if(loginLoader)loginLoader.hidden=false;document.body.classList.add("is-login-loading");return true}
const hideLoginLoader=()=>{hideActionLoader();if(dash.hidden)panel.hidden=false};
const showLoginLoader=()=>{actionBusy=true;setLoaderText("Connexion en cours...");if(loginLoader)loginLoader.hidden=false;document.body.classList.add("is-login-loading");panel.hidden=true;if(msg)msg.textContent=""};
const show=user=>{hideLoginLoader();panel.hidden=true;dash.hidden=false;$("signed-email").textContent=user.email||"";document.body.classList.add("is-authenticated");syncPendingPublications();refreshPendingLists()};
const showLogin=()=>{hideLoginLoader();dash.hidden=true;panel.hidden=false;document.body.classList.remove("is-authenticated")};
let selectedGuideCover=null,guideCoverPreviewUrl=null,guideCoverExisting=null,guideCoverRemoved=false;
function showGuideCoverPreview(url){const wrap=$("guide-cover-preview-wrap"),img=$("guide-cover-preview");if(guideCoverPreviewUrl){URL.revokeObjectURL(guideCoverPreviewUrl);guideCoverPreviewUrl=null}if(url){img.src=url;wrap.hidden=false}else{img.removeAttribute("src");wrap.hidden=true}}
function resetGuideCover(){if(guideCoverPreviewUrl){URL.revokeObjectURL(guideCoverPreviewUrl);guideCoverPreviewUrl=null}selectedGuideCover=null;guideCoverExisting=null;guideCoverRemoved=false;$("guide-cover-file").value="";showGuideCoverPreview("")}
$("guide-cover-choose").addEventListener("click",()=>$("guide-cover-file").click());
$("guide-cover-change").addEventListener("click",()=>$("guide-cover-file").click());
$("guide-cover-remove").addEventListener("click",()=>{if(guideCoverPreviewUrl){URL.revokeObjectURL(guideCoverPreviewUrl);guideCoverPreviewUrl=null}selectedGuideCover=null;$("guide-cover-file").value="";showGuideCoverPreview("");guideCoverRemoved=true;say("guide-message","La couverture sera retirée lorsque vous enregistrerez le guide.")});
$("guide-cover-file").addEventListener("change",()=>{const file=$("guide-cover-file").files?.[0];if(!file)return;if(!["image/jpeg","image/png","image/webp"].includes(file.type)){say("guide-message","Choisissez une image JPG, PNG ou WebP.");$("guide-cover-file").value="";return}selectedGuideCover=file;guideCoverRemoved=false;if(guideCoverPreviewUrl)URL.revokeObjectURL(guideCoverPreviewUrl);guideCoverPreviewUrl=URL.createObjectURL(file);$("guide-cover-preview").src=guideCoverPreviewUrl;$("guide-cover-preview-wrap").hidden=false;say("guide-message","Aperçu de la couverture prêt.")});
async function loadGuides(){const list=$("guide-list");if(!list||!store||!db)return;list.textContent="Chargement des guides…";try{const snap=await store.getDocs(store.collection(db,"guides"));const docs=snap.docs.map(d=>({id:d.id,...d.data()})).sort((a,b)=>(b.updatedAt?.toMillis?.()||0)-(a.updatedAt?.toMillis?.()||0));await saveAdminSnapshot("guides",docs);renderGuidesList(docs);setOfflineListNote("guides",false)}catch(e){console.warn("Guides réseau indisponibles :",e);const cached=await readAdminSnapshot("guides").catch(()=>null);list.replaceChildren();if(cached)renderGuidesList(cached);setOfflineListNote("guides",!navigator.onLine);if(!cached)list.textContent=navigator.onLine?"Impossible de charger la liste. Réessaie lorsque la connexion sera stable.":"Aucune copie locale disponible. Connecte-toi une fois avec Internet pour garder les contenus sur ce téléphone."}finally{await renderPending("guides")}}
function renderGuidesList(docs){const list=$("guide-list");list.replaceChildren();for(const g of docs){const article=document.createElement("article");article.className="guide-admin-item";const top=document.createElement("div");top.className="guide-admin-item-top";const badge=document.createElement("span");badge.className="guide-status "+(g.status==="published"?"is-published":"is-draft");badge.textContent=g.status==="published"?"Publié":"Brouillon";const period=document.createElement("small");period.textContent=g.period||"";top.append(badge,period);const title=document.createElement("h3");title.textContent=g.title||"Sans titre";if(g.coverImageUrl){const cover=document.createElement("img");cover.className="guide-admin-cover";cover.src=g.coverImageUrl;cover.alt="Couverture — "+(g.title||"guide");cover.loading="lazy";cover.decoding="async";article.append(cover)}const summary=document.createElement("p");summary.textContent=g.summary||"";const pv=Number(g.price);let price=null;if(Number.isFinite(pv)&&pv>0){price=document.createElement("p");price.className="guide-admin-price";price.textContent="Prix : "+new Intl.NumberFormat("fr-FR",{maximumFractionDigits:0}).format(pv)+" FCFA"}const actions=document.createElement("div");actions.className="guide-item-actions";const edit=document.createElement("button");edit.type="button";edit.textContent="Modifier";edit.onclick=()=>editGuide(g);const del=document.createElement("button");del.type="button";del.className="danger";del.textContent="Supprimer";del.onclick=()=>deleteGuide(g.id,g.title);actions.append(edit,del);article.append(top,title,summary);if(price)article.append(price);article.append(actions);list.append(article)}showListRecordsEmpty(list)}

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
 try{const guidePayload={title:$("guide-title").value.trim(),period:$("guide-period").value.trim(),summary:$("guide-summary").value.trim(),price:$("guide-price").value.trim()===""?null:Number($("guide-price").value),content:$("guide-content").value.trim()};if(!id){await queuePublication("guides",guidePayload,selectedGuideCover,status);resetGuide();say("guide-message",navigator.onLine?"Guide ajouté à la file de publication.":"Guide conservé sur ce téléphone. Il sera envoyé dès le retour d'Internet.");await loadGuides();return}if(selectedGuideCover)uploadedCover=await uploadPhotoToCloudinary(selectedGuideCover);const coverData=uploadedCover||(removeCover?null:oldCover);const data={...guidePayload,coverImageUrl:coverData?.optimizedUrl||coverData?.imageUrl||null,coverPublicId:coverData?.publicId||null,status,updatedAt:store.serverTimestamp(),publishedAt:status==="published"?store.serverTimestamp():null};if(id){await store.updateDoc(store.doc(db,"guides",id),data)}if((removeCover||uploadedCover)&&oldCover?.publicId){try{await destroyCloudinaryPhoto(oldCover.publicId)}catch(cleanupError){console.error("Ancienne couverture non supprimée de Cloudinary :",cleanupError)}}resetGuide();say("guide-message",status==="published"?"Guide publié. Il sera visible sur le site public.":"Brouillon enregistré. Il reste privé.");await loadGuides();
 }catch(e){console.error("Enregistrement guide :",e);if(uploadedCover)try{await destroyCloudinaryPhoto(uploadedCover.publicId)}catch(cleanupError){console.error("Nettoyage de la nouvelle couverture :",cleanupError)}say("guide-message","L’enregistrement ou l’envoi de la couverture a échoué. Vérifiez votre connexion, puis réessayez. Vos textes et votre sélection restent dans le formulaire.");}
 finally{buttons.forEach(b=>b.disabled=false);hideActionLoader();}
});


async function loadAnnouncements(){const list=$("announcement-list");if(!list||!store||!db)return;list.textContent="Chargement des annonces…";try{const snap=await store.getDocs(store.collection(db,"announcements"));const docs=snap.docs.map(d=>({id:d.id,...d.data()})).sort((a,b)=>(b.updatedAt?.toMillis?.()||0)-(a.updatedAt?.toMillis?.()||0));await saveAdminSnapshot("announcements",docs);renderAnnouncementsList(docs);setOfflineListNote("announcements",false)}catch(e){console.warn("Annonces réseau indisponibles :",e);const cached=await readAdminSnapshot("announcements").catch(()=>null);list.replaceChildren();if(cached)renderAnnouncementsList(cached);setOfflineListNote("announcements",!navigator.onLine);if(!cached)list.textContent=navigator.onLine?"Impossible de charger la liste. Réessaie lorsque la connexion sera stable.":"Aucune copie locale disponible. Connecte-toi une fois avec Internet pour garder les contenus sur ce téléphone."}finally{await renderPending("announcements")}}
function renderAnnouncementsList(docs){const list=$("announcement-list");list.replaceChildren();for(const a of docs){const item=document.createElement("article");item.className="guide-admin-item";const badge=document.createElement("span");badge.className="guide-status "+(a.status==="published"?"is-published":"is-draft");badge.textContent=a.status==="published"?"Publié":"Brouillon";const title=document.createElement("h3");title.textContent=a.title||"Sans titre";const body=document.createElement("p");body.textContent=a.text||"";const dates=document.createElement("small");dates.textContent=(a.startAt?.toDate?.().toLocaleDateString("fr-FR")||"Date de début manquante")+" → "+(a.endAt?.toDate?.().toLocaleDateString("fr-FR")||"Date de fin manquante");const actions=document.createElement("div");actions.className="guide-item-actions";const edit=document.createElement("button");edit.type="button";edit.textContent="Modifier";edit.onclick=()=>editAnnouncement(a);if(a.status!=="published"){const publish=document.createElement("button");publish.type="button";publish.className="publish-inline";publish.textContent="Publier";publish.onclick=()=>publishAnnouncement(a.id,publish);actions.append(publish)}const del=document.createElement("button");del.type="button";del.className="danger";del.textContent="Supprimer";del.onclick=()=>deleteAnnouncement(a.id,a.title);actions.append(edit,del);item.append(badge,dates,title,body,actions);list.append(item)}showListRecordsEmpty(list)}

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
   if(!id){const payload={title,text:textValue,buttonLabel:label||null,buttonUrl:url||null,startDate:start,endDate:end};await queuePublication("announcements",payload,null,status);resetAnnouncement();say("announcement-message",navigator.onLine?"Annonce ajoutée à la file de publication.":"Annonce conservée sur ce téléphone. Elle sera envoyée dès le retour d'Internet.");await loadAnnouncements();return}
   if(id)await store.updateDoc(store.doc(db,"announcements",id),data)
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
 if(!["image/jpeg","image/png","image/webp"].includes(file.type)){
  say("photo-message","Choisis une image JPG, PNG ou WebP.");$("photo-file").value="";selectedPhotoFile=null;return;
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
async function requestPhotoSignature(action,publicId,uploadPublicId){
 const user=auth?.currentUser;
 if(!user||!isAdminEmail(user.email))throw new Error("Connecte-toi avec le compte administrateur autorisé.");
 const idToken=await withPhotoTimeout(user.getIdToken(),20000,"La connexion au service de signature prend trop de temps. Réessaie.");
 const {response,data}=await photoFetchJson(PHOTO_WORKER_URL,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({idToken,...(action==="destroy"?{action:"destroy",publicId}:uploadPublicId?{uploadPublicId}:{})})},20000,"Le serveur de signature ne répond pas après 20 secondes. Vérifie Internet puis réessaie.");
 if(!response.ok)throw new Error(data.error||"Le serveur de signature a refusé la demande.");
 return data;
}
function optimizedCloudinaryUrl(secureUrl){
 return secureUrl.replace("/image/upload/","/image/upload/f_auto,q_auto,w_1000,c_limit/");
}
async function uploadPhotoToCloudinary(file,stableId){
 const blob=await withPhotoTimeout(preparePhotoBlob(file),25000,"La préparation de l’image prend trop de temps. Vérifie le format de la photo puis réessaie.");if(blob.size>10*1024*1024)throw new Error("L’image reste trop lourde après compression. Limite : 10 Mo.");const signature=await requestPhotoSignature("upload",null,stableId);
 const formData=new FormData();formData.append("file",blob,"mimig-photo.webp");
 formData.append("api_key",signature.apiKey);formData.append("timestamp",String(signature.timestamp));
 formData.append("folder",signature.folder);if(signature.publicId){formData.append("public_id",signature.publicId);formData.append("overwrite","true")}formData.append("signature",signature.signature);
 const {response,data:result}=await photoFetchJson("https://api.cloudinary.com/v1_1/"+encodeURIComponent(signature.cloudName)+"/image/upload",{method:"POST",body:formData},90000,"L’envoi vers Cloudinary dépasse 90 secondes. La photo est conservée : vérifie Internet puis réessaie.");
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
async function loadPhotos(){const list=$("photo-list");if(!list||!store||!db)return;list.textContent="Chargement des photos…";try{const snap=await store.getDocs(store.collection(db,"photos"));const docs=snap.docs.map(d=>({id:d.id,...d.data()})).sort((a,b)=>(b.updatedAt?.toMillis?.()||0)-(a.updatedAt?.toMillis?.()||0));await saveAdminSnapshot("photos",docs);renderPhotosList(docs);setOfflineListNote("photos",false)}catch(e){console.warn("Photos réseau indisponibles :",e);const cached=await readAdminSnapshot("photos").catch(()=>null);list.replaceChildren();if(cached)renderPhotosList(cached);setOfflineListNote("photos",!navigator.onLine);if(!cached)list.textContent=navigator.onLine?"Impossible de charger la liste. Réessaie lorsque la connexion sera stable.":"Aucune copie locale disponible. Connecte-toi une fois avec Internet pour garder les contenus sur ce téléphone."}finally{await renderPending("photos")}}
function renderPhotosList(docs){const list=$("photo-list");list.replaceChildren();for(const photo of docs){const item=document.createElement("article");item.className="guide-admin-item photo-admin-item";const img=document.createElement("img");img.className="photo-admin-thumb";img.src=photo.optimizedUrl||photo.imageUrl||"";img.alt=photo.title||"Photo MIMIG";img.loading="lazy";img.decoding="async";const details=document.createElement("div");details.className="photo-admin-details";const badge=document.createElement("span");badge.className="guide-status "+(photo.status==="published"?"is-published":"is-draft");badge.textContent=photo.status==="published"?"Publié":"Brouillon";const title=document.createElement("h3");title.textContent=photo.title||"Sans titre";const category=document.createElement("small");category.textContent=photo.category||"Sans catégorie";const date=photo.updatedAt?.toDate?.()||photo.createdAt?.toDate?.();const dateLabel=document.createElement("small");dateLabel.className="photo-admin-date";dateLabel.textContent=date?date.toLocaleDateString("fr-FR"):"";const actions=document.createElement("div");actions.className="guide-item-actions";const edit=document.createElement("button");edit.type="button";edit.textContent="Modifier";edit.onclick=()=>editPhoto(photo);actions.append(edit);if(photo.status!=="published"){const publish=document.createElement("button");publish.type="button";publish.className="publish-inline";publish.textContent="Publier";publish.onclick=()=>publishPhoto(photo.id,publish);actions.append(publish)}const del=document.createElement("button");del.type="button";del.className="danger";del.textContent="Supprimer";del.onclick=()=>deletePhoto(photo.id,photo.title,photo.publicId);actions.append(del);details.append(badge,dateLabel,title,category,actions);item.append(img,details);list.append(item)}showListRecordsEmpty(list)}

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
   if(!id){const payload={title,description:description||"",category};await queuePublication("photos",payload,selectedPhotoFile,status);resetPhoto();say("photo-message",navigator.onLine?"Photo enregistrée sur ce téléphone. L’envoi se poursuit en arrière-plan.":"Photo et informations conservées sur ce téléphone. Envoi automatique au retour d’Internet.");return}
   if(selectedPhotoFile)uploaded=await uploadPhotoToCloudinary(selectedPhotoFile,id);
   const imageData=uploaded||photoExisting;
   const data={title,description:description||"",category,imageUrl:imageData.imageUrl,optimizedUrl:imageData.optimizedUrl||optimizedCloudinaryUrl(imageData.imageUrl),publicId:imageData.publicId,bytes:imageData.bytes||null,width:imageData.width||null,height:imageData.height||null,format:imageData.format||null,status,updatedAt:store.serverTimestamp(),publishedAt:status==="published"?store.serverTimestamp():(photoExisting?.publishedAt||null)};
   if(id)await withPhotoTimeout(store.updateDoc(store.doc(db,"photos",id),data),30000,"L’enregistrement dans Firebase dépasse 30 secondes. Le formulaire est conservé pour réessayer.");else{data.createdAt=store.serverTimestamp();await withPhotoTimeout(store.addDoc(store.collection(db,"photos"),data),30000,"L’enregistrement dans Firebase dépasse 30 secondes. Le formulaire est conservé pour réessayer.")}
   if(uploaded&&photoExisting?.publicId&&photoExisting.publicId!==uploaded.publicId){destroyCloudinaryPhoto(photoExisting.publicId).catch(error=>console.error("Ancienne image non supprimée :",error))}
   resetPhoto();say("photo-list-message",status==="published"?"Photo publiée. Elle est visible dans la galerie publique.":"Brouillon enregistré. Il reste privé.");loadPhotos();$("photo-list").scrollIntoView({behavior:"smooth",block:"start"});
  }catch(error){
   console.error("Enregistrement photo :",error);
   /* Ne pas supprimer le média ici : si Firestore a répondu tardivement, la sauvegarde peut avoir réussi. Garder le formulaire et le fichier pour une reprise sûre. */
   say("photo-message","Envoi impossible : "+pendingErrorMessage(error)+" Votre photo et les informations du formulaire sont conservées. Corrigez le problème puis touchez Publier à nouveau.");
  }finally{buttons.forEach(button=>button.disabled=false);hideActionLoader()}
 });
}
$("photo-cancel").addEventListener("click",resetPhoto);$("photo-refresh").addEventListener("click",async()=>{if(!showActionLoader("Chargement en cours..."))return;try{await loadPhotos()}finally{hideActionLoader()}});
