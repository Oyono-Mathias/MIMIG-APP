const firebaseConfig={apiKey:"AIzaSyAYN8fUCcSHlr30KPWhSygg4k8qGHulk18",authDomain:"studio-7350049333-61c31.firebaseapp.com",projectId:"studio-7350049333-61c31",storageBucket:"studio-7350049333-61c31.firebasestorage.app",messagingSenderId:"401053589774",appId:"1:401053589774:web:72c079db32e61f2f76f75f"};
const message=document.getElementById("public-guides-message"),list=document.getElementById("public-guides-list");
const make=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e};
function coverImage(url,title,extraClass=""){if(!url)return null;const img=make("img","guide-cover-image "+extraClass);img.src=url;img.alt="Couverture du guide "+(title||"de méditation");img.loading="lazy";img.decoding="async";return img}
(async()=>{try{
 const appSdk=await import("https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js");
 const fs=await import("https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js");
 const app=appSdk.initializeApp(firebaseConfig,"mimig-public-guides");const db=fs.getFirestore(app);
 const q=fs.query(fs.collection(db,"guides"),fs.where("status","==","published"));
 const snap=await fs.getDocs(q);const guides=snap.docs.map(d=>d.data()).sort((a,b)=>(b.publishedAt?.toMillis?.()||0)-(a.publishedAt?.toMillis?.()||0));
 list.replaceChildren();
 if(!guides.length){message.textContent="Aucun guide n'est publié pour le moment. Revenez bientôt.";return}
 message.textContent=guides.length+" guide"+(guides.length>1?"s":"")+" disponible"+(guides.length>1?"s":"")+".";
 for(const g of guides){const article=make("article","guide-card"),top=make("div","guide-card-top");top.append(make("span","tag-example","MIMIG"),make("span","muted",g.period||"Guide de méditation"));article.append(top);const cardCover=coverImage(g.coverImageUrl,g.title,"guide-card-cover");if(cardCover)article.append(cardCover);article.append(make("h2","",g.title||"Guide de méditation"),make("p","guide-summary",g.summary||""));
  const details=make("details"),body=make("div","guide-text");details.append(make("summary","","Lire le guide complet"));const readerCover=coverImage(g.coverImageUrl,g.title,"guide-reader-cover");if(readerCover)body.append(readerCover);
  String(g.content||"").split(/\n{2,}/).forEach(p=>body.append(make("p","",p)));details.append(body);article.append(details);list.append(article);}
 }catch(e){console.error("Guides publics :",e);message.textContent="Les guides ne peuvent pas être chargés pour le moment. Vérifiez votre connexion Internet et revenez plus tard."}})();
