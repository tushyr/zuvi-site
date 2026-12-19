(()=>{
const section=document.getElementById('decision'),finish=section.querySelector('.finish'),canvas=section.querySelector('canvas'),c=canvas.getContext('2d'),title=section.querySelector('h2'),button=section.querySelector('#get-zuvi'),invite=section.querySelector('.invitation'),modal=document.getElementById('get-app');
const mobile=matchMedia('(max-width:760px),(max-aspect-ratio:4/5)'),still=matchMedia('(prefers-reduced-motion:reduce)');
const mix=(a,b,t)=>a+(b-a)*t,clamp=t=>Math.min(1,Math.max(0,t)),ease=t=>clamp(t)**2*(3-2*clamp(t));
const frames=['dogwalk','/world/ember','singularity'].map(name=>{const image=new Image();image.src=name+'.webp';return image});
let w,h,m,p,queued=false,key='',lit=0,target=0,hoverFrame=0;
const phase=(a,b)=>ease((p-a)/(b-a));
function ramp(x,y,X,Y,colors){
 const g=c.createLinearGradient(x,y,X,Y);
 colors.forEach((s,j)=>g.addColorStop(j/(colors.length-1),s));return g
}
function light(x,y,rx,ry,from,to){
 c.save();c.translate(x,y);c.scale(rx,ry);
 const g=c.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,from);g.addColorStop(1,to);
 c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore()
}
function box(x,y,W,H,color,r=0){
 c.fillStyle=color;c.beginPath();c.roundRect(x,y,W,H,r);c.fill()
}
function ribbon(split,art){
 const top=title.offsetTop+title.offsetHeight,low=invite.offsetTop;
 const n=m?Math.min((low-top)*.94,w*.8):Math.min(w*.378,h*.685);
 const cx=m?w*.5:w*.75,cy=m?(top+low)/2:h*.49;
 const transit=phase(0,m?.595:.49),lock=phase(.32,.925);
 const names=['Picture','Sound','Subtitles'];
 const shades=[['#ffe4be','#ffbc84','#db865e'],['#371573','#9553ea','#432389'],['#5820ac','#9955f3','#7440cc']];
 const rootY=art?Math.max(art.top,0):0;
 const ah=art?art.height:h*.5;
 if(lock){
  c.save();c.globalAlpha=lock;light(cx,cy+n*.407,n*.49,n*.088,'#40167831','#40167800');c.restore()
 }
 function strip(j){
  const sign=j-1;
  const lift=m?phase(.087,.248):phase(.055+.025*j,.54+.021*j);
  const fold=phase(.325+j*.037,.834+j*.04);
  const initialX=w*((m?.36:.403)+sign*(m?.03:.055));
  const initialY=rootY+ah*(.49+sign*.313);
  const endX=cx+sign*(-.002)*n;
  // Sweep sideways before crossing the editorial baseline.
  const X=mix(initialX,endX,phase(0,m?.275:.315));
  const Y=mix(initialY,cy+sign*n*mix(.245,.335,fold),lift);
  const L=mix(w*(m?.592:.64),n*(j===1?1.11:.88),transit);
  const H=mix(ah*.245,n*.194,transit);
  const film=phase(.045,.68),turn=mix(-.027,j===1?-.728:j===0?.092:-.078,fold)-.019*lit;
  const appear=ease((split-j*.095)/.81);
  if(!appear)return;
  c.save();c.translate(X,Y);c.rotate(turn);
  c.scale(1,mix(.48,1,appear));c.globalAlpha=appear;
  const radius=mix(3,H*.446,film);
  c.beginPath();c.roundRect(-L/2,-H/2,L,H,radius);
  c.fillStyle=ramp(-L/2,0,L/2,0,shades[j]);
  c.shadowColor='rgba(31,8,72,'+.32*film+')';c.shadowBlur=H*.208;c.shadowOffsetY=H*.136;
  c.fill();c.shadowColor='transparent';c.clip();
  const gutter=H*.155*film,ih=H-2*gutter;
  const pitch=mix(L,H*1.27,film);
  const offset=(1-fold)*pitch*.63*film+lit*pitch*.21;
  const count=Math.ceil((L/pitch+1)/2)+1;
  for(let i=-count;i<=count;i++){
   const mid=i*pitch+offset,l=mid-pitch*.48;
   const im=frames[((i+j+12)%3+3)%3];
   if(Math.abs(mid)>L/2+pitch/2||!im.naturalWidth)continue;
   const width=pitch*(1-.045*film),scale=Math.max(width/im.naturalWidth,ih/im.naturalHeight);
   c.save();c.globalAlpha*=1-.595*film+.17*lit;
   c.beginPath();c.roundRect(mid-width/2,-ih/2,width,ih,film*H*.024);c.clip();
   c.drawImage(im,mid-im.naturalWidth*scale/2,-im.naturalHeight*scale/2,im.naturalWidth*scale,im.naturalHeight*scale);c.restore()
  }
  if(film){
   const step=H*.192;
   c.save();c.globalAlpha*=film;
   for(let k=-Math.ceil(L/step);k<=Math.ceil(L/step);k++)
    for(let side of [-1,1])box(k*step+offset%step,side*.418*H-.032*H,.095*H,.064*H,'#fff7e5c9',H*.014);
   c.restore()
  }
  box(-L/2,-H/2,L,H,ramp(0,-H/2,0,H/2,['#fff8ee36','#ffffff00','#24153912','#24083846']));
  if(lock){
   c.save();c.globalAlpha*=lock*.85;
   const shine=L*((j===1?.25:-.29)+lit*.36);
   box(-L/2,-H/2,L,H,ramp(shine-H*.89,-H/2,shine+H*.89,H/2,['#ffffff00','#fff9ee4d','#ffffff00']));
   if(j===1)box(-L/2,-H/2,L,H,ramp(-L/2,0,L/2,0,['#210637ac','#21063700','#21063700','#21063700','#210637aa']));
   c.restore()
  }
  c.restore();
  const tag=appear>.7&&p<.085?1:0;
  if(tag){
   c.save();c.globalAlpha=tag;c.fillStyle='#fff3df';c.font='500 '+(m?14:Math.min(24,w*.017))+'px Instrument,Arial';c.textBaseline='middle';
   const edge=X+L/2;
   box(edge-10,Y, m?18:45,1,'#fce4bc');c.fillText(names[j],edge+(m?14:55),Y);c.restore()
  }
 }
 strip(1);strip(0);strip(2)
}
function paint(){
 queued=false;
 const r=finish.getBoundingClientRect();
 w=canvas.clientWidth;h=canvas.clientHeight;m=mobile.matches;
 const total=section.offsetHeight;
 p=still.matches?1:clamp((innerHeight-r.top)/Math.min(innerHeight,total));
 if(total>innerHeight+8)p=still.matches?1:clamp((innerHeight-r.top)/Math.min(innerHeight*.94,h*.78));
 const under=document.querySelector('#under'),art=under.querySelector('.film-art').getBoundingClientRect();
 const moving=under.classList.contains('moving')&&!still.matches;
 const pinH=under.querySelector('.film-pin').offsetHeight;
 const raw=1-(r.top-pinH)/Math.max(1,under.offsetHeight-pinH);
 const split=moving?ease((raw*4.22-.11-3.17)/.72):1;
 const carry=moving&&r.top>=0;
 if(!moving)p=1;
 // A transparent viewport-sized canvas must not follow the opening or the table.
 if(!split||(!moving&&r.top>innerHeight*1.5)){
  if(key!=='idle'){
   canvas.style.visibility='hidden';
   canvas.style.translate='none';
   key='idle';
  }
  return;
 }
 canvas.style.visibility='visible';
 canvas.style.translate='0 '+(carry?-r.top:0)+'px';
 if(carry)p=clamp(1-r.top/pinH);
 const signature=[w,h,p,split,lit,m,still.matches,devicePixelRatio,carry,title.offsetHeight,invite.offsetTop].join();
 if(key===signature||!w||!h)return;key=signature;
 const scale=Math.min(devicePixelRatio,2,Math.sqrt(2400000/(w*h)));
 if(canvas.width!==Math.round(w*scale)||canvas.height!==Math.round(h*scale)){
  canvas.width=Math.round(w*scale);canvas.height=Math.round(h*scale)
 }
 c.setTransform(scale,0,0,scale,0,0);c.clearRect(0,0,w,h);
 const close=phase(.045,.68);
 section.style.setProperty('--margin',(1-close)*5+'%');
 section.style.setProperty('--radius',(1-close)*42+'px');
 
 
 const phone=m&&moving&&carry;
 const lift=carry?(m?phase(.095,.254):phase(.155,.53))*Math.max(0,r.top):0;
 const paperTop=r.top-lift;
 const startInvite=phone?Math.max(paperTop+24,invite.offsetTop+(1-phase(.149,.356))*h*.039):invite.offsetTop;
 section.style.setProperty('--margin',(1-(m?phase(.09,.28):close))*5+'%');
 section.style.setProperty('--lift',lift+'px');
 const inset=carry&&!m?Math.max(0,title.offsetTop-40)*(1-phase(.21,.49)):0;
 title.style.translate='0 '+(-lift-inset)+'px';
 if(split>0)ribbon(split,carry?art:null);else key="idle";
 
 
 for(let j=0;j<2;j++){
  const el=title.children[j],q=m?phase(.212+j*.024,.346+.035*j):phase(.066+j*.076,.28+j*.075);
  el.style.clipPath='inset(-18% -14% -18% -14%)';el.style.visibility=q===0?'hidden':'visible';el.style.opacity=q===0?0:1;
  el.style.transform='translateY('+(1-q)*10+'%) scale('+(1+(1-q)*-.052)+')'
 }
 const reveal=m?phase(.14,.45):phase(.4,.69);
 invite.style.translate='0 '+(phone?startInvite-r.top-invite.offsetTop:(1-reveal)*22-lift*phase(.39,.568))+'px';
 button.style.transformOrigin=m?'center':'left';button.style.transform='translateY('+(1-reveal)*13+'px) scale('+(0.91+.09*reveal)+')';
}
function queue(){Motion.request()}
function glow(){
 hoverFrame=0;
 lit+=.18*(target-lit);if(Math.abs(target-lit)<.006)lit=target;
 paint();if(lit!==target)hoverFrame=requestAnimationFrame(glow)
}
for(const event of ['pointerenter','pointerleave','pointerdown','pointerup','pointercancel','focus','blur']){
 button.addEventListener(event,e=>{
  if(still.matches)return;
  target=['pointerenter','pointerdown','focus'].includes(e.type)?1:0;
  if(!hoverFrame)hoverFrame=requestAnimationFrame(glow)
 })
}
Motion.add(paint);addEventListener('resize',queue);
new ResizeObserver(queue).observe(finish);
// Keep a direct closing link in view when the preceding film finishes decoding.
if(location.hash==='#decision'&&!Motion.resume){
 const under=document.getElementById('under');
 const observer=new MutationObserver(()=>{
  if(under.classList.contains('moving')){
   if(location.hash==='#decision')section.scrollIntoView({behavior:'instant'});
   observer.disconnect()
  }
 });
 if(!under.classList.contains('moving')&&!still.matches)observer.observe(under,{attributes:true,attributeFilter:['class']});
 const stop=()=>observer.disconnect();
 for(const event of ['wheel','keydown','touchstart','pointerdown'])addEventListener(event,stop,{once:true,passive:true});
 setTimeout(stop,4500)
}
still.addEventListener('change',queue);
Promise.all([...frames.map(i=>i.decode()),document.fonts.ready]).then(()=>{key='';queue()});
button.onfocus=()=>{if(p<.92)section.scrollIntoView({block:'end',behavior:'instant'})};
button.onclick=()=>{modal.querySelector('output').textContent='getzuvi.in/download/';modal.showModal()};
modal.onclick=e=>{const b=modal.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)modal.close()};
modal.querySelector('#send-link').onclick=async()=>{
 const link='https://getzuvi.in/download/',out=modal.querySelector('output');
 try{await navigator.clipboard.writeText(link);out.textContent='Link copied · getzuvi.in/download/'}
 catch{out.textContent=link;const range=document.createRange();range.selectNodeContents(out);getSelection().removeAllRanges();getSelection().addRange(range)}
};
paint()
})();


