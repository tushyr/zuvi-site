const Motion=(()=>{
 const resume=['reload','back_forward'].includes(performance.getEntriesByType('navigation')[0]?.type)&&history.state?.zuvi;
 const queue=new Set(),reduced=matchMedia('(prefers-reduced-motion:reduce)');
 const curve='cubic-bezier(.2,.78,.18,1)';
 let raf=0;
 function request(){
  if(!raf)raf=requestAnimationFrame(()=>{raf=0;for(const fn of queue)fn()})
 }
 function add(fn){queue.add(fn);request()}
 function shift(el,from,duration=235){
  if(!el||reduced.matches)return;
  el.getAnimations().filter(a=>a.id==='moment').forEach(a=>a.cancel());
  el.animate([from,{}],{duration,easing:curve,id:'moment'})
 }
 addEventListener('scroll',request,{passive:true});addEventListener('resize',request);
 addEventListener('pageshow',request);reduced.addEventListener('change',request);
 addEventListener('DOMContentLoaded',()=>{
  const q=s=>document.querySelector(s),intro=q('#opening'),compare=q('#compare'),art=q('.pairing');
  const clamp=x=>Math.max(0,Math.min(1,x)),ease=t=>clamp(t)**2*(3-2*clamp(t));
  let previous='';
  add(()=>{
   const r=compare.getBoundingClientRect();
   const t=reduced.matches?1:ease((innerHeight-r.top)/(innerHeight*.46));
   const depart=reduced.matches?0:ease(-intro.getBoundingClientRect().top/Math.max(1,intro.offsetHeight));
   const k=t+'/'+depart;
   if(k===previous)return;previous=k;
   art.style.setProperty('--retreat',depart);
   compare.style.setProperty('--approach',1-t)
  });
  new ResizeObserver(request).observe(compare);
  q('#theme').addEventListener('click',()=>{
   shift(q('.front .plate'),{translate:'0 4px',scale:'.987'},300);
   shift(q('#theme i'),{scale:'.65'},270)
  });
  q('#captions').addEventListener('click',()=>shift(q('.front .words'),{translate:'0 5px',clipPath:'inset(0 22% 0 0)'},230));
  const introHash=location.hash;
  if(!resume&&introHash&&['#opening','#compare','#decision','#under'].includes(introHash)){
   const anchor=q(introHash);
   let cancel=false;
   for(const ev of ['wheel','touchstart','keydown','pointerdown'])addEventListener(ev,()=>cancel=true,{once:true,passive:true});
   const reset=()=>{if(!cancel&&location.hash===introHash)anchor.scrollIntoView({behavior:'instant'})};
   const obs=new ResizeObserver(reset);obs.observe(compare);obs.observe(q('#under'));
   setTimeout(()=>obs.disconnect(),2600)
  }
 });
 function remember(){
  history.replaceState({...history.state,zuvi:{y:scrollY,current,full,topic,returnPoint,details:[...document.querySelectorAll('.inline:not([hidden])')].map(e=>e.parentElement.id)}},'')
 }
 // Save the active entry before the browser snapshots a reload or history traversal.
 addEventListener('DOMContentLoaded',()=>{
  let timer;
  const schedule=()=>{clearTimeout(timer);timer=setTimeout(remember,100)};
  addEventListener('scroll',schedule,{passive:true});
  addEventListener('scrollend',remember);
  addEventListener('hashchange',schedule);
  document.addEventListener('click',e=>{if(e.target.closest('#compare button'))remember()});
  document.addEventListener('keydown',schedule);
  addEventListener('pagehide',()=>clearTimeout(timer))
 });
 if(resume){
  let cancelled=false;
  const stop=()=>cancelled=true;
  for(const ev of ['wheel','touchstart','pointerdown','keydown'])addEventListener(ev,stop,{once:true,passive:true});
  addEventListener('DOMContentLoaded',()=>{
   const reset=()=>{if(!cancelled){scrollTo(0,resume.y);request()}};
   const observer=new ResizeObserver(reset);
   observer.observe(document.querySelector('#under'));observer.observe(document.querySelector('#compare'));
   reset();setTimeout(()=>observer.disconnect(),1800)
  })
 }
 return {request,add,shift,curve,resume}
})();
