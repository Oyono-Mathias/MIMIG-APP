import {addEngagementBar,directUrl,focusDirectItem} from "./engagement.js?v=56";
const firebaseConfig={apiKey:"AIzaSyAYN8fUCcSHlr30KPWhSygg4k8qGHulk18",authDomain:"studio-7350049333-61c31.firebaseapp.com",projectId:"studio-7350049333-61c31",storageBucket:"studio-7350049333-61c31.firebasestorage.app",messagingSenderId:"401053589774",appId:"1:401053589774:web:72c079db32e61f2f76f75f"};
const list=document.getElementById("public-photos-list"),message=document.getElementById("public-photos-message");
const lightbox=document.getElementById("photo-lightbox"),lightboxImage=lightbox.querySelector(".photo-lightbox-image"),lightboxTitle=lightbox.querySelector(".photo-lightbox-title"),closeLightbox=lightbox.querySelector(".photo-lightbox-close");
function openPhoto(photo){lightboxImage.src=photo.optimizedUrl||photo.imageUrl;lightboxImage.alt=photo.title||"Photo MIMIG";lightboxTitle.textContent=photo.title||"Photo MIMIG";if(!lightbox.open)lightbox.showModal()}
function closePhoto(){if(lightbox.open)lightbox.close();lightboxImage.removeAttribute("src")}
closeLightbox.addEventListener("click",closePhoto);
lightbox.addEventListener("click",event=>{if(event.target===lightbox)closePhoto()});
lightbox.addEventListener("close",()=>lightboxImage.removeAttribute("src"));
const node=(tag,className,text)=>{const el=document.createElement(tag);if(className)el.className=className;if(text!==undefined)el.textContent=text;return el};
function renderPhotos(snap){
 message.classList.remove("mimig-loading");
 list.replaceChildren();
 const photos=snap.docs.map(doc=>({...doc.data(),id:doc.id})).filter(photo=>photo.imageUrl||photo.optimizedUrl);
 if(!photos.length){message.textContent="Aucune photo publiée pour le moment.";return}
 photos.sort((a,b)=>(b.publishedAt?.toMillis?.()||0)-(a.publishedAt?.toMillis?.()||0));
 for(const photo of photos){
  const card=node("article","public-photo-card");card.id="content-"+photo.id;card.addEventListener("click",event=>{if(!event.target.closest(".mimig-engagement"))openPhoto(photo)});
  const img=node("img","public-photo-image");img.src=photo.optimizedUrl||photo.imageUrl;img.alt=photo.title||"Photo MIMIG";img.tabIndex=0;img.setAttribute("role","button");img.setAttribute("aria-label","Ouvrir la photo en grand : "+(photo.title||"Photo MIMIG"));img.addEventListener("keydown",event=>{if(event.key==="Enter"||event.key===" "){event.preventDefault();openPhoto(photo)}});img.loading="lazy";img.decoding="async";
  const body=node("div","public-photo-body");
  body.append(node("span","public-photo-category",photo.category||"MIMIG"),node("h3","",photo.title||"Photo MIMIG"));
  if(photo.description)body.append(node("p","",photo.description));
  card.append(img,body);card.append(addEngagementBar({type:"photo",id:photo.id,title:photo.title||"Photo MIMIG",url:directUrl("photo",photo.id)}));list.append(card);
 }
 message.textContent=photos.length+" photo"+(photos.length>1?"s":"")+" publiée"+(photos.length>1?"s":"")+".";
 const targetId=new URLSearchParams(location.search).get("id");focusDirectItem(targetId,{open:()=>{const target=document.getElementById("content-"+targetId);if(target){const image=target.querySelector(".public-photo-image");if(image)image.click();else openPhoto(photos.find(item=>item.id===targetId))}}});
}
(async()=>{
 try{
  const appSdk=await import("https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js");
  const fs=await import("https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js");
  const app=appSdk.initializeApp(firebaseConfig,"mimig-public-photos");let db;try{db=fs.initializeFirestore(app,{localCache:fs.persistentLocalCache({tabManager:fs.persistentMultipleTabManager()})})}catch{db=fs.getFirestore(app)}
  const q=fs.query(fs.collection(db,"photos"),fs.where("status","==","published"));
  const cached=await fs.getDocsFromCache(q).catch(()=>null);
  if(cached&&!cached.empty){renderPhotos(cached);fs.getDocs(q).then(renderPhotos).catch(error=>console.warn("Mise à jour de la galerie indisponible hors ligne.",error));return}
  renderPhotos(await fs.getDocs(q));
 }catch(error){message.classList.remove("mimig-loading");console.error("Galerie photos MIMIG :",error);message.textContent="La galerie est momentanément indisponible. Réessaie plus tard."}
})();