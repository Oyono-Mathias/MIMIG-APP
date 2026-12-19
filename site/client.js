import{initializeApp}from"https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";import{getAuth,signInWithEmailAndPassword,signOut,sendPasswordResetEmail,onAuthStateChanged}from"https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
const ADMIN_EMAIL="oyonomathias@gmail.com";
const firebaseConfig={
  apiKey:"AIzaSyAYN8fUCcSHlr30KPWhSygg4k8qGHulk18",
  authDomain:"studio-7350049333-61c31.firebaseapp.com",
  projectId:"studio-7350049333-61c31",
  storageBucket:"studio-7350049333-61c31.firebasestorage.app",
  messagingSenderId:"401053589774",
  appId:"1:401053589774:web:72c079db32e61f2f76f75f"
};
const form=document.getElementById("login-form"),panel=document.getElementById("login-panel"),dash=document.getElementById("dashboard"),msg=document.getElementById("login-message"),btn=document.getElementById("login-button"),email=document.getElementById("email"),password=document.getElementById("password");
let auth=null;
const say=t=>msg.textContent=t;
const show=user=>{panel.hidden=true;dash.hidden=false;document.getElementById("signed-email").textContent=user.email||""};
const login=()=>{dash.hidden=true;panel.hidden=false};
try{
  auth=getAuth(initializeApp(firebaseConfig));
  onAuthStateChanged(auth,async user=>{
    if(!user){login();return}
    if((user.email||"").trim().toLowerCase()!==ADMIN_EMAIL){
      await signOut(auth);login();say("Accès refusé : cette adresse e-mail n'est pas autorisée.");return;
    }
    show(user);
  });
}catch(error){say("Impossible d'initialiser Firebase. Vérifie la configuration du projet.");btn.disabled=true}
form.addEventListener("submit",async event=>{
  event.preventDefault();if(!auth)return;
  btn.disabled=true;say("Connexion en cours…");
  try{
    const credential=await signInWithEmailAndPassword(auth,email.value.trim(),password.value);
    if((credential.user.email||"").trim().toLowerCase()!==ADMIN_EMAIL){
      await signOut(auth);say("Accès refusé : cette adresse e-mail n'est pas autorisée.");
    }else{password.value="";show(credential.user)}
  }catch(error){
    const messages={"auth/invalid-credential":"E-mail ou mot de passe incorrect.","auth/too-many-requests":"Trop de tentatives. Réessaie plus tard.","auth/network-request-failed":"Connexion Internet indisponible.","auth/unauthorized-domain":"Ce domaine doit être autorisé dans Firebase Authentication."};
    say(messages[error.code]||"Connexion impossible. Vérifie l'adresse et le mot de passe.");
  }finally{btn.disabled=false}
});
document.getElementById("forgot-button").addEventListener("click",async()=>{
  if(!auth){say("Firebase n'est pas disponible.");return}
  if(!email.value.trim()){say("Saisis d'abord ton adresse e-mail.");return}
  try{await sendPasswordResetEmail(auth,email.value.trim());say("Si ce compte existe, un e-mail de réinitialisation a été envoyé.")}
  catch(error){say("Impossible d'envoyer l'e-mail de réinitialisation.")}
});
document.getElementById("logout-button").addEventListener("click",async()=>{if(auth)await signOut(auth);login();say("Tu es déconnecté.")});
document.querySelectorAll("[data-action]").forEach(button=>button.addEventListener("click",()=>{
  const names={guide:"Ajouter un guide",annonce:"Ajouter une annonce",photo:"Ajouter une photo"};
  document.getElementById("coming-message").textContent=names[button.dataset.action]+" : formulaire à activer à l'étape suivante.";
}));
