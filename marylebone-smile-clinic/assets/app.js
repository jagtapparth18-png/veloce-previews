const wide=matchMedia('(min-width:921px)'), reduced=matchMedia('(prefers-reduced-motion: reduce)');
const menu=document.querySelector('.menu'),nav=document.querySelector('#primary');
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',open)});
const drops=[...nav.querySelectorAll('.has-drop')];function drop(el,open){el.classList.toggle('open',open);el.querySelector('button').setAttribute('aria-expanded',open)}
for(const el of drops){const b=el.querySelector('button');b.addEventListener('click',()=>{const on=!el.classList.contains('open');drops.forEach(x=>drop(x,x===el&&on));if(!on)b.blur()});el.addEventListener('pointerenter',()=>{if(wide.matches)drops.forEach(x=>drop(x,x===el))});el.addEventListener('pointerleave',()=>{if(wide.matches&&!el.contains(document.activeElement))drop(el,false)})}
document.addEventListener('keydown',e=>{if(e.key==='Escape'){const focused=drops.find(x=>x.contains(document.activeElement));drops.forEach(x=>drop(x,false));nav.classList.remove('open');menu.setAttribute('aria-expanded','false');if(!wide.matches)menu.focus();else if(focused)focused.querySelector('a').focus()}});
document.addEventListener('click',e=>{if(!e.target.closest('header'))drops.forEach(x=>drop(x,false))});
if(window.gsap&&!reduced.matches){
 const ob=new IntersectionObserver(list=>list.forEach(({target,isIntersecting})=>{if(!isIntersecting)return;gsap.to(target.querySelectorAll('.clip-unit>span'),{yPercent:0,stagger:.032,ease:'power3.out',duration:.76});target.dataset.revealed='true';ob.unobserve(target)}),{threshold:.12});
 for(const el of document.querySelectorAll('[data-chars],[data-words]')){
  const text=el.textContent.trim(),sr=document.createElement('span'),vis=document.createElement('span');sr.className='sr';sr.textContent=text;vis.setAttribute('aria-hidden','true');
  function unit(s){const wrap=document.createElement('span'),x=document.createElement('span');wrap.className='clip-unit';x.textContent=s;wrap.append(x);return wrap}
  text.split(' ').forEach((w,i)=>{if(i)vis.append(document.createTextNode(' '));if(el.hasAttribute('data-chars')&&wide.matches){const word=document.createElement('span');word.className='clip-word';[...w].forEach(c=>word.append(unit(c)));vis.append(word)}else vis.append(unit(w))});
  el.replaceChildren(sr,vis);gsap.set(el.querySelectorAll('.clip-unit>span'),{yPercent:114});ob.observe(el);
 }
 const box=document.querySelector('.hero-media'),lens=document.querySelector('.lens');
 if(box&&lens&&wide.matches){gsap.fromTo(box,{clipPath:'inset(0 0 12% 0)',scale:1.045,y:-9},{clipPath:'inset(0 0 0% 0)',scale:1,y:0,duration:.95,ease:'power3.out'});const hero=document.querySelector('.hero');hero.addEventListener('pointermove',e=>{const b=box.getBoundingClientRect();if(!wide.matches)return;lens.style.setProperty('--mx',e.clientX-b.left+'px');lens.style.setProperty('--my',e.clientY-b.top+'px');gsap.to(lens,{opacity:1,overwrite:true,duration:.2})});hero.addEventListener('pointerleave',()=>gsap.to(lens,{opacity:0,overwrite:true,duration:.2}))}
}
let current=0,seq;
const picks=[...document.querySelectorAll('[data-scene]')],panels=[...document.querySelectorAll('[data-plate]')];
function pick(n){if(!wide.matches||current===n)return;const last=panels[current],next=panels[n];seq?.kill();current=n;
 picks.forEach((x,i)=>x.setAttribute('aria-pressed',String(i===n)));
 panels.forEach((x,i)=>{if(x===last||x===next)return;x.classList.remove('current');x.inert=true;if(window.gsap)gsap.set(x,{clearProps:'all'})});
 next.classList.add('current');next.inert=false;last.inert=true;
 if(!window.gsap||reduced.matches){last.classList.remove('current');return;}
 seq=gsap.timeline({onComplete:()=>{last.classList.remove('current');gsap.set([last,next],{clearProps:'all'});}});
 seq.to(last,{scale:.82,z:-92,rotationY:-6,opacity:0,clipPath:'inset(8% 8% 8% 8%)',duration:.43,ease:'power2.inOut'},0)
    .fromTo(next,{scale:.87,z:-78,rotationY:6,opacity:0,clipPath:'inset(12% 0 7% 0)'},{scale:1,z:0,rotationY:0,opacity:1,clipPath:'inset(0% 0 0% 0)',duration:.64,ease:'power3.out'},.12);
}
for(const [n,b] of picks.entries()){b.addEventListener('pointerenter',()=>{if(matchMedia('(pointer:fine)').matches)pick(n)});b.addEventListener('click',()=>pick(n));}
function inert(){for(const [n,p] of panels.entries())p.inert=wide.matches&&n!==current}wide.addEventListener('change',inert);inert();
const fields=['topic','travel','format','window'].map(id=>document.getElementById(id));
if(fields[0]){const out=document.querySelector('#brief'),reset=document.querySelector('#reset');
 document.querySelector('#make').addEventListener('click',()=>{const [topic,travel,format,window]=fields.map(e=>e.value);const next=travel==='Outside the UK'?'Ask which visits require the London clinic, what can begin virtually, and when follow-ups could affect travel.':'Ask who will lead your assessment, how to prepare, and what follow-up may be needed.';out.textContent=['Your private visit brief',topic+' · '+travel,format+' · '+window,next,'No information was sent. No consultation was booked.'].join('\n');reset.hidden=false});
 reset.addEventListener('click',()=>{fields.forEach(e=>e.selectedIndex=0);out.textContent='';reset.hidden=true;fields[0].focus()});
}
// Veloce offer art enters once on touch screens without hiding content.
{
 const art=document.querySelector('.veloce-studio-card figure img');
 if(art && 'IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches){
  const observer=new IntersectionObserver(entries=>{
   if(entries.some(e=>e.isIntersecting)){art.classList.add('veloce-offer-enter');observer.disconnect();}
  },{threshold:.28});
  observer.observe(art);
 }
}
