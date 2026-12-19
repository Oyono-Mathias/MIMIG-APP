
(function(){
 const menu=document.querySelector('.menu-toggle');
 const nav=document.querySelector('.main-nav');
 if(menu&&nav){menu.addEventListener('click',function(){const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});}
 document.querySelectorAll('[data-year]').forEach(function(el){el.textContent=String(new Date().getFullYear());});
 const toast=document.getElementById('toast');
 let toastTimer;
 function notify(message){if(!toast)return;toast.textContent=message;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),2600);}
 document.querySelectorAll('[data-copy]').forEach(function(button){
  button.addEventListener('click',async function(){
   const value=button.getAttribute('data-copy')||'';
   try{if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(value);}else{const input=document.createElement('textarea');input.value=value;input.style.position='fixed';input.style.opacity='0';document.body.appendChild(input);input.select();document.execCommand('copy');input.remove();}notify('Numéro copié : '+value);}
   catch(error){notify('Copie impossible. Numéro : '+value);}
  });
 });
 document.querySelectorAll('[data-facebook-placeholder]').forEach(function(link){
  link.addEventListener('click',function(event){event.preventDefault();notify('Le lien officiel de la page Facebook sera ajouté dès réception.');});
 });
})();
