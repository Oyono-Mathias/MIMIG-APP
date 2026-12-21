import {initializeApp,getApps} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import {initializeFirestore,getFirestore,doc,runTransaction,onSnapshot,persistentLocalCache,persistentMultipleTabManager} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

const config={apiKey:"AIzaSyAYN8fUCcSHlr30KPWhSygg4k8qGHulk18",authDomain:"studio-7350049333-61c31.firebaseapp.com",projectId:"studio-7350049333-61c31",storageBucket:"studio-7350049333-61c31.firebasestorage.app",messagingSenderId:"401053589774",appId:"1:401053589774:web:72c079db32e61f2f76f75f"};
const app=getApps().find(item=>item.name==="mimig-public-engagement")||initializeApp(config,"mimig-public-engagement");
let db;
try{db=initializeFirestore(app,{localCache:persistentLocalCache({tabManager:persistentMultipleTabManager()})})}
catch(error){console.warn("Cache Firestore persistant indisponible, mode standard utilisé.",error);db=getFirestore(app)}

const QUEUE_PREFIX="mimig-pending-engagement-event-";
let memoryQueue=[];
function readQueue(){
 const found=[];
 try{
  for(let i=0;i<localStorage.length;i++){
   const key=localStorage.key(i);
   if(key&&key.startsWith(QUEUE_PREFIX)){
    try{const item=JSON.parse(localStorage.getItem(key)||"null");if(item&&item.id)found.push(item)}catch{}
   }
  }
 }catch{}
 for(const item of memoryQueue)if(!found.some(entry=>entry.id===item.id))found.push(item);
 return found;
}
function enqueue(counterId,kind,delta){
 const item={id:eventId(),counterId,kind,delta};
 try{localStorage.setItem(QUEUE_PREFIX+item.id,JSON.stringify(item))}
 catch(error){memoryQueue.push(item);console.error("File locale MIMIG indisponible",error)}
 window.dispatchEvent(new CustomEvent("mimig-engagement-queue"));
 flushQueue();
}
function removeQueuedEvent(id){
 try{localStorage.removeItem(QUEUE_PREFIX+id)}catch{}
 memoryQueue=memoryQueue.filter(item=>item.id!==id);
}
function notify(message){
 const toast=document.getElementById("toast");
 if(toast){toast.textContent=message;toast.classList.add("show");setTimeout(()=>toast.classList.remove("show"),2600)}
}
function eventId(){
 return globalThis.crypto?.randomUUID?.()||("mimig-"+Date.now()+"-"+Math.random().toString(36).slice(2));
}
function enqueue(counterId,kind,delta){
 const queue=readQueue();
 queue.push({id:eventId(),counterId,kind,delta});
 writeQueue(queue);
 window.dispatchEvent(new CustomEvent("mimig-engagement-queue"));
 flushQueue();
}
async function commitEvent(item){
 await runTransaction(db,async tx=>{
  const eventRef=doc(db,"publicEngagementEvents",item.id);
  const counterRef=doc(db,"publicEngagement",item.counterId);
  const eventSnap=await tx.get(eventRef);
  if(eventSnap.exists())return;
  const counterSnap=await tx.get(counterRef);
  if(!counterSnap.exists()&&item.delta<0){
   tx.set(eventRef,{counterId:item.counterId,kind:item.kind,delta:item.delta});
   return;
  }
  const current=counterSnap.exists()?{...zero(),...counterSnap.data()}:zero();
  const next=Math.max(0,Number(current[item.kind]||0)+item.delta);
  if(!counterSnap.exists()){
   const initial=zero();initial[item.kind]=next;
   tx.set(counterRef,initial);
  }else{
   tx.update(counterRef,{[item.kind]:next});
  }
  tx.set(eventRef,{counterId:item.counterId,kind:item.kind,delta:item.delta});
 });
}
let flushing=false;
async function flushQueue(){
 if(flushing||!navigator.onLine)return;
 flushing=true;
 try{
  while(navigator.onLine){
   const queue=readQueue();
   if(!queue.length)break;
   const item=queue[0];
   try{await commitEvent(item)}
   catch(error){console.warn("Action MIMIG conservée en attente de connexion ou de règles Firestore.",error);break}
   removeQueuedEvent(item.id);
   window.dispatchEvent(new CustomEvent("mimig-engagement-queue"));
  }
 }finally{
  flushing=false;
  if(navigator.onLine&&readQueue().length)setTimeout(flushQueue,8000);
 }
}
window.addEventListener("online",flushQueue);\nwindow.addEventListener("focus",flushQueue);\ndocument.addEventListener("visibilitychange",()=>{if(!document.hidden)flushQueue()});
window.addEventListener("mimig-engagement-queue",()=>{});
window.addEventListener("storage",event=>{if(event.key?.startsWith(QUEUE_PREFIX))window.dispatchEvent(new CustomEvent("mimig-engagement-queue"))});
setTimeout(flushQueue,1200);

export function addEngagementBar({type,id,title,url}){
 const row=document.createElement("div");row.className="mimig-engagement";row.setAttribute("aria-label","Interactions");
 const counterId=type+"_"+id,ref=doc(db,"publicEngagement",counterId);
 const label=type==="guide"?"guide":type==="photo"?"photo":"annonce";
 const key="mimig-liked-"+type+"-"+id;
 const getLiked=()=>{try{return localStorage.getItem(key)==="1"}catch{return false}};
 let liked=getLiked(),likeBusy=false,base=zero();
 const makeButton=(kind,text)=>{
  const b=document.createElement("button");b.type="button";b.className="mimig-engagement-button mimig-"+kind;b.setAttribute("aria-label",text);
  const top=document.createElement("span");top.className="mimig-engagement-top";
  const glyph=document.createElementNS("http://www.w3.org/2000/svg","svg");glyph.classList.add("mimig-engagement-icon");glyph.setAttribute("viewBox","0 0 24 24");glyph.setAttribute("aria-hidden","true");glyph.setAttribute("focusable","false");
  const path=document.createElementNS("http://www.w3.org/2000/svg","path");
  const paths={like:"M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78Z",comment:"M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z",share:"M14 7l5 5-5 5 M19 12H8a4 4 0 0 0-4 4v2"};
  path.setAttribute("d",paths[kind]);path.setAttribute("fill","none");path.setAttribute("stroke","currentColor");path.setAttribute("stroke-width","1.7");path.setAttribute("stroke-linecap","round");path.setAttribute("stroke-linejoin","round");glyph.append(path);
  const count=document.createElement("span");count.className="mimig-engagement-count";count.textContent="0";top.append(glyph,count);b.append(top);return{button:b,count,path};
 };
 const like=makeButton("like","J'aime"),comment=makeButton("comment","Commenter"),share=makeButton("share","Partager");
 row.append(like.button,comment.button,share.button);row.addEventListener("click",event=>event.stopPropagation());
 const renderCounts=()=>{
  const pending=readQueue().filter(item=>item.counterId===counterId).reduce((sum,item)=>{sum[item.kind]=(sum[item.kind]||0)+item.delta;return sum},{likes:0,comments:0,shares:0});
  like.count.textContent=String(Math.max(0,Number(base.likes||0)+pending.likes));
  comment.count.textContent=String(Math.max(0,Number(base.comments||0)+pending.comments));
  share.count.textContent=String(Math.max(0,Number(base.shares||0)+pending.shares));
 };
 const paint=()=>{like.button.classList.toggle("is-liked",liked);like.path.setAttribute("fill",liked?"currentColor":"none");like.button.setAttribute("aria-pressed",String(liked));};
 paint();renderCounts();
 const unsubscribe=onSnapshot(ref,snap=>{base=snap.exists()?{...zero(),...snap.data()}:zero();renderCounts()},error=>console.warn("Compteurs MIMIG indisponibles",error));
 window.addEventListener("mimig-engagement-queue",renderCounts);
 like.button.addEventListener("click",()=>{
  if(likeBusy)return;likeBusy=true;
  liked=!liked;
  try{if(liked)localStorage.setItem(key,"1");else localStorage.removeItem(key)}catch{}
  paint();enqueue(counterId,"likes",liked?1:-1);likeBusy=false;
 });
 comment.button.addEventListener("click",()=>{
  enqueue(counterId,"comments",1);
  const message="Bonjour MIMIG, je commente votre "+label+" : "+title+"\n"+url;
  const target="https://wa.me/23675866706?text="+encodeURIComponent(message);
  const popup=window.open(target,"_blank","noopener,noreferrer");if(!popup)window.location.href=target;
 });
 share.button.addEventListener("click",()=>{
  enqueue(counterId,"shares",1);
  const payload={title:"MIMIG — "+title,text:"Découvrez "+label+" : "+title,url};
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
