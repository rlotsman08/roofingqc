// Delegated interactions support dynamically rendered dashboard/catalog controls.
(()=>{
 const selector='button,a[href],summary,input[type=submit],input[type=button],input[type=reset]';
 const active=new Map(), timers=new WeakMap();
 const control=e=>{const n=e.target instanceof Element?e.target.closest(selector):null;return n&&!n.matches(':disabled,[aria-disabled=true]')?n:null};
 function press(n,key){if(!n)return;clearTimeout(timers.get(n));n.classList.remove('is-released');n.classList.add('is-pressed');active.set(key,n)}
 function release(key,animate=true){const n=active.get(key);if(!n)return;active.delete(key);if([...active.values()].includes(n))return;n.classList.remove('is-pressed');if(!animate||!n.isConnected)return;n.classList.remove('is-released');void n.offsetWidth;n.classList.add('is-released');timers.set(n,setTimeout(()=>n.classList.remove('is-released'),290))}
 document.addEventListener('pointerdown',e=>{if(e.button===0)press(control(e),e.pointerId)},{passive:true});
 window.addEventListener('pointerup',e=>release(e.pointerId),{passive:true});
 window.addEventListener('pointercancel',e=>release(e.pointerId,false),{passive:true});
 document.addEventListener('keydown',e=>{if(!e.repeat&&['Enter',' '].includes(e.key))press(control(e),'keyboard')});
 document.addEventListener('keyup',e=>{if(['Enter',' '].includes(e.key))release('keyboard')});
 window.addEventListener('blur',()=>{for(const key of active.keys())release(key,false)});
})();
