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
 const makeButton=(kind,text)=>{const b=document.createElement("button");b.type="button";b.className="mimig-engagement-button mimig-"+kind;b.setAttribute("aria-label",text);const top=document.createElement("span");top.className="mimig-engagement-top";const glyph=document.createElementNS("http://www.w3.org/2000/svg","svg");glyph.classList.add("mimig-engagement-icon");glyph.setAttribute("viewBox","0 0 24 24");glyph.setAttribute("aria-hidden","true");glyph.setAttribute("focusable","false");const path=document.createElementNS("http://www.w3.org/2000/svg","path");const paths={like:"M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78Z",comment:"M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z",share:"M14 3h7v7 M10 14 21 3 M21 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5"};path.setAttribute("d",paths[kind]);path.setAttribute("fill","none");path.setAttribute("stroke","currentColor");path.setAttribute("stroke-width","1.7");path.setAttribute("stroke-linecap","round");path.setAttribute("stroke-linejoin","round");glyph.append(path);const count=document.createElement("span");count.className="mimig-engagement-count";count.textContent="0";const word=document.createElement("span");word.className="mimig-engagement-word";word.textContent=text;top.append(glyph,count);b.append(top,word);return {button:b,count,glyph,path}};
 const like=makeButton("like","J'aime");const comment=makeButton("comment","Commenter");const share=makeButton("share","Partager");
 row.append(like.button,comment.button,share.button);row.addEventListener("click",event=>event.stopPropagation());
 const paint=()=>{like.button.classList.toggle("is-liked",liked);like.path.setAttribute("fill",liked?"currentColor":"none");like.button.setAttribute("aria-pressed",String(liked))};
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
