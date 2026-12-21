import {initializeApp,getApps} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import {getFirestore,doc,runTransaction,onSnapshot} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

const config={apiKey:"AIzaSyAYN8fUCcSHlr30KPWhSygg4k8qGHulk18",authDomain:"studio-7350049333-61c31.firebaseapp.com",projectId:"studio-7350049333-61c31",storageBucket:"studio-7350049333-61c31.firebasestorage.app",messagingSenderId:"401053589774",appId:"1:401053589774:web:72c079db32e61f2f76f75f"};
const app=getApps().find(item=>item.name==="mimig-public-engagement")||initializeApp(config,"mimig-public-engagement");
const db=getFirestore(app);
const zero=()=>({likes:0,comments:0,shares:0});
function notify(message){const toast=document.getElementById("toast");if(toast){toast.textContent=message;toast.classList.add("show");setTimeout(()=>toast.classList.remove("show"),2600)}else window.alert(message)}
async function changeCount(ref,kind,delta){
 return runTransaction(db,async tx=>{
  const snap=await tx.get(ref),current=snap.exists()?{...zero(),...snap.data()}:zero();
  const next={...current,[kind]:Math.max(0,Number(current[kind]||0)+delta)};
  if(!snap.exists())tx.set(ref,next);else tx.update(ref,next);
  return next;
 });
}
export function addEngagementBar({type,id,title,url}){
 const row=document.createElement("div");row.className="mimig-engagement";row.setAttribute("aria-label","Interactions");
 const ref=doc(db,"publicEngagement",type+"_"+id);
 const label=type==="guide"?"guide":type==="photo"?"photo":"annonce";
 const key="mimig-liked-"+type+"-"+id;
 const getLiked=()=>{try{return localStorage.getItem(key)==="1"}catch{return false}};
 let liked=getLiked(),likeBusy=false;
 const makeButton=(kind,icon,text)=>{const b=document.createElement("button");b.type="button";b.className="mimig-engagement-button mimig-"+kind;b.setAttribute("aria-label",text);const glyph=document.createElement("span");glyph.className="mimig-engagement-icon";glyph.textContent=icon;const count=document.createElement("span");count.className="mimig-engagement-count";count.textContent="0";b.append(glyph,count);return {button:b,count,glyph}};
 const like=makeButton("like","♡","Aimer");const comment=makeButton("comment","☏","Commenter");const share=makeButton("share","↗","Partager");
 row.append(like.button,comment.button,share.button);row.addEventListener("click",event=>event.stopPropagation());
 const paint=()=>{like.button.classList.toggle("is-liked",liked);like.glyph.textContent=liked?"♥":"♡";like.button.setAttribute("aria-pressed",String(liked))};
 paint();
 const unsubscribe=onSnapshot(ref,snap=>{const data=snap.exists()?snap.data():zero();like.count.textContent=String(data.likes||0);comment.count.textContent=String(data.comments||0);share.count.textContent=String(data.shares||0)},error=>console.warn("Compteurs MIMIG indisponibles",error));

 like.button.addEventListener("click",async()=>{
  if(likeBusy)return;likeBusy=true;
  const nextLiked=!liked;
  try{await changeCount(ref,"likes",nextLiked?1:-1);liked=nextLiked;try{if(liked)localStorage.setItem(key,"1");else localStorage.removeItem(key)}catch{}paint()}
  catch(error){console.error(error);notify("Impossible d'enregistrer ce J'aime. Réessaie.")}finally{likeBusy=false}
 });
 comment.button.addEventListener("click",()=>{
  const message="Bonjour MIMIG, je commente votre "+label+" : "+title+"\n"+url;
  const target="https://wa.me/23675866706?text="+encodeURIComponent(message);
  const popup=window.open(target,"_blank","noopener,noreferrer");
  changeCount(ref,"comments",1).catch(error=>{console.error(error);notify("Le compteur Commenter n'a pas pu être enregistré.")});
  if(!popup)window.location.href=target;
 });
 share.button.addEventListener("click",()=>{
  const payload={title:"MIMIG — "+title,text:"Découvrez "+label+" : "+title,url};
  changeCount(ref,"shares",1).catch(error=>{console.error(error);notify("Le compteur Partager n'a pas pu être enregistré.")});
  if(navigator.share){navigator.share(payload).catch(error=>{if(error?.name!=="AbortError")console.warn("Partage annulé ou indisponible",error)})}
  else if(navigator.clipboard?.writeText){navigator.clipboard.writeText(url).then(()=>notify("Lien copié")).catch(()=>fallbackCopy(url))}
  else fallbackCopy(url);
 });
 return row;
}
function fallbackCopy(value){const field=document.createElement("textarea");field.value=value;field.style.position="fixed";field.style.opacity="0";document.body.append(field);field.select();try{document.execCommand("copy");notify("Lien copié")}catch{notify("Copie impossible : "+value)}field.remove()}
export function directUrl(type,id){
 const base=location.origin+location.pathname.replace(/[^/]*$/,"");
 if(type==="guide")return base+"guides.html?id="+encodeURIComponent(id);
 if(type==="photo")return base+"photos.html?id="+encodeURIComponent(id);
 return base+"index.html?announcement="+encodeURIComponent(id)+"#home-announcements";
}
export function focusDirectItem(id,{open}={}){
 if(!id)return;
 const find=()=>{const target=document.getElementById("content-"+id);if(!target)return false;target.scrollIntoView({behavior:"smooth",block:"center"});target.classList.add("mimig-direct-highlight");if(open)open();return true};
 let attempts=0;const timer=setInterval(()=>{attempts++;if(find()||attempts>=25)clearInterval(timer)},180);
}
