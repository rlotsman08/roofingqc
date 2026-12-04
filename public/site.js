
'use strict';
const menu=document.querySelector('.menu'),nav=document.querySelector('nav');menu?.addEventListener('click',()=>menu.setAttribute('aria-expanded',String(nav.classList.toggle('open'))));
const video=document.querySelector('.roof-video65');if(video){video.muted=true;const motion=matchMedia('(prefers-reduced-motion: reduce)');const sync=()=>{if(motion.matches)video.pause();else video.play().catch(()=>{});};motion.addEventListener('change',sync);sync();}

// Contact panel: delegated events also work for dynamically selected material/service details.
const sheet=document.getElementById('contact-sheet');let callOrigin=null;
if(sheet){document.addEventListener('click',event=>{const trigger=event.target.closest('[data-call-panel]');if(!trigger||typeof sheet.showModal!=='function')return;event.preventDefault();callOrigin=trigger;if(!sheet.open)sheet.showModal();});sheet.querySelector('.contact-close621').addEventListener('click',()=>sheet.close());sheet.addEventListener('click',event=>{if(event.target===sheet)sheet.close()});sheet.addEventListener('close',()=>{if(callOrigin?.isConnected)callOrigin.focus()});}
