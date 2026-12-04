'use strict';
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
function attachImages(root){for(const img of root.querySelectorAll('img.material-photo613')){const fail=()=>{const a=img.closest('article, .flow-material-detail')?.querySelector('.material-credit613');if(a){const link=a.cloneNode(true);link.className='material-external613';link.textContent='View reference photograph ↗';img.replaceWith(link);}};img.addEventListener('error',fail,{once:true});if(img.complete&&!img.naturalWidth)fail();}for(const img of root.querySelectorAll('img[data-fallback]')){const fail=()=>{img.src=img.dataset.fallback};img.addEventListener('error',fail,{once:true});if(img.complete&&!img.naturalWidth)fail();}}
for(const group of document.querySelectorAll('.flow-group')){
 const track=group.querySelector('.flow-track'), originals=[...track.querySelectorAll('.flow-card')],prev=group.querySelector('.prev'),next=group.querySelector('.next'),toggle=group.querySelector('.flow-toggle'),details=group.querySelector('.flow-details');
 if(!originals.length)continue;
 let paused=reduced.matches,hover=false,focus=false,visible=false,last=0,carry=0,manualUntil=0,period=0,selected=null,anim=null;
 const looping=originals.length>1;
 function clone(c){const n=c.cloneNode(true);n.tabIndex=-1;n.setAttribute('aria-hidden','true');return n;}
 if(looping){const before=originals.map(clone),after=originals.map(clone);track.prepend(...before);track.append(...after);}
 const cards=[...track.querySelectorAll('.flow-card')];attachImages(track);
 function normalize(x){return period?period+((x-period)%period+period)%period:x;}
 function measure(){if(looping){const nextPeriod=originals[0].offsetLeft-cards[0].offsetLeft;if(nextPeriod>0&&Math.abs(nextPeriod-period)>.5){const old=period;period=nextPeriod;track.scrollLeft=old?normalize(track.scrollLeft/old*period):period;}}prev.disabled=next.disabled=!looping;toggle.hidden=!looping;}
 function sync(){toggle.textContent=paused?'Resume movement':'Pause movement';toggle.setAttribute('aria-pressed',String(paused));}
 function select(card,center=false){selected=card.dataset.item;cards.forEach(c=>c.setAttribute('aria-pressed',String(c.dataset.item===selected)));const t=[...group.querySelectorAll('template[data-detail]')].find(t=>t.dataset.detail===selected);if(t){details.replaceChildren(t.content.cloneNode(true));attachImages(details);}if(center&&period){const target=card.offsetLeft+card.offsetWidth/2-track.clientWidth/2;go(target);}}
 function go(target){manualUntil=performance.now()+3500;carry=0;anim={from:track.scrollLeft,to:target,start:performance.now()};if(reduced.matches){track.scrollLeft=normalize(target);anim=null;}}
 function move(dir){if(!period)return;const step=originals[0].getBoundingClientRect().width+parseFloat(getComputedStyle(track).gap);go(track.scrollLeft+dir*step);}
 cards.forEach(c=>c.addEventListener('click',()=>select(c,true)));
 prev.addEventListener('click',()=>move(-1));next.addEventListener('click',()=>move(1));toggle.addEventListener('click',()=>{paused=!paused;sync()});
 track.addEventListener('pointerenter',()=>hover=true);track.addEventListener('pointerleave',()=>hover=false);track.addEventListener('focusin',()=>focus=true);track.addEventListener('focusout',e=>{focus=track.contains(e.relatedTarget)});track.addEventListener('pointerdown',()=>{anim=null;manualUntil=performance.now()+3500});track.addEventListener('wheel',()=>{anim=null;manualUntil=performance.now()+3500},{passive:true});
 reduced.addEventListener('change',()=>{paused=reduced.matches;sync()});new ResizeObserver(measure).observe(track);new IntersectionObserver(([entry])=>{visible=entry.isIntersecting}).observe(track);
 function tick(now){const dt=last?Math.min(50,now-last):0;last=now;if(period){if(anim){const t=Math.min(1,(now-anim.start)/420),e=1-Math.pow(1-t,3);track.scrollLeft=normalize(anim.from+(anim.to-anim.from)*e);if(t===1)anim=null;}else{if(track.scrollLeft<period-1||track.scrollLeft>=period*2)track.scrollLeft=normalize(track.scrollLeft);if(visible&&!paused&&!hover&&!focus&&!document.hidden&&now>manualUntil){carry+=dt*.018;if(carry>=1){const step=Math.floor(carry);carry-=step;track.scrollLeft=normalize(track.scrollLeft+step);}}}}requestAnimationFrame(tick);}
 sync();measure();select(originals[0]);requestAnimationFrame(tick);
}
