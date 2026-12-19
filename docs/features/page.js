(()=>{
let forceEnd=false;
'use strict';
const chapters={},controllers={},motion=matchMedia('(prefers-reduced-motion: reduce)');
const get=id=>document.getElementById(id),cap=t=>Math.max(0,Math.min(1,t));
// Browser font preferences can change without a viewport resize.
// Ignore notifications caused solely by our own reflow.
function onFontChange(el,fit){
 let size=getComputedStyle(el).fontSize;
 new ResizeObserver(()=>{
  const next=getComputedStyle(el).fontSize;
  if(next!==size){size=next;fit()}
 }).observe(el)
}
function start(){
 let scheduled=0,prior={},phone=matchMedia('(max-aspect-ratio:1/1)');
 const reel=get('cinema'),hold=reel.firstElementChild,frame=get('frame'),screen=get('credits');
 const article=screen.querySelector('article'),tools=screen.querySelector('.tools');
 let reading=0;
 const screeningY=()=>reel.offsetTop+hold.offsetHeight*(phone.matches?1.10:.99);
 function fitScreen(){
  const focused=screen.contains(document.activeElement);
  reel.classList.remove('reading');
  reel.style.minHeight=article.style.translate='';
  reading=0;
  const text=tools.getBoundingClientRect();
  const bottom=sel=>screen.querySelector(sel).getBoundingClientRect().bottom;
  if(text.top<Math.max(bottom('h2'),bottom('.story'))-1||text.bottom>bottom('article')+1){
   const base=reel.offsetHeight;
   reel.classList.add('reading');
   reading=Math.max(0,article.offsetHeight-hold.offsetHeight);
   reel.style.minHeight=base+reading+'px'
  }
  if(focused)scrollTo(0,screeningY()+(document.activeElement===creditsLink?0:reading));
  request()
 }
 function tick(){
  scheduled=0;
  const y=scrollY,h=hold.offsetHeight||innerHeight;
  let local=y-reel.offsetTop,length=reel.offsetHeight-h-reading,travel=h*(phone.matches?.84:.72);
  let fade=h*(phone.matches?.26:.27),p=cap(local/travel),cut=cap((local-travel)/fade),q=cap((local-travel-fade-reading)/Math.max(1,length-travel-fade));
  // Traverse the extra rows at the start of the screening, before advancing q.
  if(reading)article.style.translate='0 '+(-Math.min(reading,Math.max(0,local-travel-fade)))+'px';
  if(motion.matches)cut=+(cut>.5);
  if(prior.cut!==cut){
   let v=cut*cut*(3-2*cut);
   // Dip to a dim cut, never through an empty frame. Match the original
   // curve and slope above 60% strength. Only one chapter carries the image.
   const strength=Math.abs(1-2*v);
   const light=strength<.6?.30+strength*strength/1.2:strength;
   frame.style.opacity=v<.5?light:0;screen.style.opacity=v>=.5?light:0;
   frame.style.visibility=cut===1?'hidden':'';screen.style.visibility=cut===0?'hidden':'';
   const leaving=v>=.5?frame:screen;
   const handoff=!leaving.inert&&leaving.contains(document.activeElement)&&document.activeElement.matches(':focus-visible');
   frame.inert=v>=.5;screen.inert=v<.5;
   if(handoff)(v>=.5?creditsLink:frameLink).focus({preventScroll:true});
   screen.style.transform='translateY('+(1-v)*3+'%)';
   prior.cut=cut
  }
  for(let id of ['hero','lines','frame','credits','finale']){
   const root=get(id),shared=root===frame||root===screen,box=shared?reel:root;
   const relative=y-box.offsetTop;
   const remaining=box.offsetHeight-relative;
   let visible=relative>-h&&remaining>0&&!document.hidden;
   if(id==='frame')visible=visible&&relative>-.60*h&&cut<.52;
   if(id==='credits')visible=visible&&cut>.63&&remaining>.39*h;
   // Preserve the original finale preparation point, outside the added reading interval.
   const lead=id==='finale'?reading:0;
   if(!controllers[id]&&relative>-h*1.65-lead){
    if(id==='credits')for(const img of root.querySelectorAll('img[loading=lazy]'))img.loading='eager';
    for(let v of root.querySelectorAll('video[data-src]')){v.muted=true;if(v.dataset.poster)v.poster=v.dataset.poster;v.preload=motion.matches&&id==='lines'?(v.closest('#recall')?'metadata':v.closest('.eye')?'none':'auto'):'auto';v.src=v.dataset.src}
    controllers[id]=chapters[id](root)
   }
   if(!controllers[id])continue;
   let point=id==='frame'?p:id==='credits'?q:relative;
   if(visible||prior[id]!==visible)controllers[id](point,visible);
   prior[id]=visible
  }
 }
 function request(){if(!scheduled)scheduled=requestAnimationFrame(tick)}
 for(let e of ['scroll','resize','pageshow','hashchange'])addEventListener(e,request,{passive:true});
 document.addEventListener('visibilitychange',request);motion.addEventListener('change',request);
 new ResizeObserver(request).observe(get('features'));
 // Native Tab cannot cross an inert sticky chapter. At its edges only,
 // activate the destination at a settled scroll position before focusing it.
 const frameLink=frame.querySelector('a'),film=frame.querySelector('button');
 const creditsLink=screen.querySelector('a'),lastLine=get('lines').querySelector('footer a');
 document.addEventListener('keydown',e=>{
  if(e.key!=='Tab'||e.defaultPrevented||e.altKey||e.ctrlKey||e.metaKey)return;
  const from=e.target,back=e.shiftKey;
  function enter(y,control){
   e.preventDefault();
   window.scrollTo({top:y,behavior:'instant'});
   tick();
   control.focus({preventScroll:true})
  }
  const frameY=reel.offsetTop;
  const creditsY=screeningY();
  if(reading&&!back&&from===creditsLink)return enter(creditsY+reading,get('toggle'));
  if(reading&&back&&from===get('toggle'))return enter(creditsY,creditsLink);
  if(!back&&from===lastLine)enter(frameY,frameLink);
  else if(!back&&(from===film||from===frameLink&&film.disabled))enter(creditsY,creditsLink);
  else if(back&&from===creditsLink)enter(frameY,motion.matches?frameLink:film);
  else if(!back&&from===get('way'))jumpEnd(e);
  else if(back&&from===get('download'))enter(creditsY+reading,get('way'));
  else if(back&&(from===get('replay')||motion.matches&&from===get('lines').querySelector('.stamp'))){
   enter(0,get('hero').querySelector('.credit'))
  }
 });
 addEventListener('resize',fitScreen);
 document.fonts.ready.then(fitScreen);
 onFontChange(tools,fitScreen);
 const land=()=>{if(location.hash==='#credits')scrollTo(0,reel.offsetTop+hold.offsetHeight*(phone.matches?1.10:.99))};
 addEventListener('hashchange',land);document.fonts.ready.then(()=>{land();request()});
 tick()
}

chapters.hero=function(root){
let showing=true;
const $=s=>root.querySelector(s),main=$('.chapter-main'),art=$('.art'),copy=$('.copy'),header=$('header');
const clamp=x=>Math.max(0,Math.min(1,x)),mix=(a,b,p)=>a+(b-a)*p;
function smooth(a,b,p){let t=clamp((p-a)/(b-a));return t*t*(3-2*t)}
function keys(t,points){let i=1;while(i<points.length-1&&t>points[i][0])i++;
let [a,x]=points[i-1],[b,y]=points[i];return mix(x,y,smooth(a,b,t))}
let w,h,phone,dist,render,dirty=false,progress=0;
const quiet=matchMedia('(prefers-reduced-motion:reduce)');
function layout(){
 w=main.clientWidth;h=main.clientHeight;phone=w<=740||w/h<=.9;
 dist=Math.max(1,root.offsetHeight-main.offsetHeight);
 render=setup();update()
}
function update(){
 dirty=false;if(!showing)return;progress=quiet.matches?0:clamp((scrollY-root.offsetTop)/dist);
 header.style.opacity=1-smooth(.035,.19,progress);
 header.inert=progress>.19;if(header.inert)close();
 render(progress)
}
function queue(){if(!dirty){dirty=true;requestAnimationFrame(update)}}
function init(){
 addEventListener('resize',layout);quiet.onchange=()=>{if(!quiet.matches)shots.forEach((im,j)=>{if(!im.src)im.src='hero/media/flight/'+j+'.webp'});layout()};
 onFontChange($('p'),layout);
 layout();document.fonts.ready.then(layout);addEventListener('pageshow',layout)
}

const plane=$('.plane'),roof=$('.roof'),watcher=$('.watcher'),city=$('.city'),wind=$('.wind');
const world=document.createElement('canvas');world.className='world';city.after(world);
const ink=document.createElement('canvas');ink.className='lines';world.after(ink);
const pen=ink.getContext('2d'),source=new Image();
const sky=document.createElement('div');sky.style.cssText='inset:0;background:radial-gradient(ellipse at 50% 50%,#fff6dc 8%,#ffdbab 41%,#f39c83 72%,#9d5575);';city.before(sky);
const shot=document.createElement('canvas');shot.width=1280;shot.height=536;sky.after(shot);
const sc=shot.getContext('2d'),shots=Array.from({length:36},(_,j)=>{const im=new Image();im.onload=()=>{if(progress)queue()};if(!quiet.matches)im.src='hero/media/flight/'+j+'.webp';return im});
shot.style.cssText='position:absolute;top:49%;left:50%;height:91%;width:auto;transform:translate(-50%,-50%);mask-image:radial-gradient(ellipse closest-side,#000 58%,transparent 100%);opacity:0';
const gl=world.getContext('webgl2',{alpha:true,premultipliedAlpha:false,preserveDrawingBuffer:true});
let ready=false;
function shader(type,code){
 const s=gl.createShader(type);gl.shaderSource(s,'#version 300 es\n'+code);gl.compileShader(s);
 if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));return s
}
function build(){
 const prog=gl.createProgram()
 gl.attachShader(prog,shader(gl.VERTEX_SHADER,`out vec2 uv;
 void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);uv=vec2(p.x,1.-p.y);gl_Position=vec4(2.*p-1.,0.,1.);}`))
 gl.attachShader(prog,shader(gl.FRAGMENT_SHADER,`precision highp float;
 in vec2 uv;out vec4 frag;uniform sampler2D tex;uniform vec4 scene;
 void main(){
 float t=scene.x,roll=scene.y,m=scene.z,aspect=scene.w;
 float sx=mix(1.,mix(.85,.85,m),t);
 float sy=mix(1.,mix(1.,1.02,m),t);
 float radius=1./max(.001,t*mix(3.08,3.55,m));
 vec2 d=(uv-.5)*vec2(sx,sy);
 d.y+=radius-mix(.05+.09*m,radius*t,t);
 float v=length(d)-radius;
 float a=atan(d.x,d.y);
 float u=a*radius+.5+roll;
 float turns=2.;
 float closed=(a/6.2831853)*turns+.5+roll;
 u=mix(u,closed,smoothstep(.21,.47,t));
 float cell=abs(fract(u*.5)*2.-1.);
 float z=clamp(v/mix(.49,mix(.43,.39,m),t),0.,1.);
 vec2 st=vec2(1.-cell,z);
 vec3 col=texture(tex,st).rgb;
 float edge=smoothstep(.0,mix(.52,.125,t),z);
 col=mix(vec3(1.,.694,.48),col,smoothstep(.0,.32,z));
 float rim=smoothstep(-.074,0.,v)*(1.-smoothstep(.0,.085,v));
 col+=vec3(.12,.079,.035)*rim;
 frag=vec4(col,edge);
 }`))
 gl.linkProgram(prog);gl.useProgram(prog)
 gl.bindTexture(gl.TEXTURE_2D,gl.createTexture())
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,source)
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.generateMipmap(gl.TEXTURE_2D);
 const loc=gl.getUniformLocation(prog,'scene')
 ready=(bend,turn)=>{gl.viewport(0,0,world.width,world.height);gl.uniform4f(loc,bend,turn,phone?1:0,w/h);gl.drawArrays(gl.TRIANGLES,0,3)}
}
source.onload=()=>{if(gl)build();else fallback();queue()};source.src='hero/media/H33-33.033.jpg';
function fallback(){
 const g=world.getContext('2d');
 ready=(t,roll)=>{
 const W=world.width,H=world.height,radius=1/Math.max(.001,t*(phone?3.55:3.08)),sx=mix(1,.85,t),sy=mix(1,phone?1.02:1,t);
 const y=.5-(radius-mix(phone?.14:.05,radius*t,t))/sy,depth=mix(.49,phone?.39:.43,t);
 g.clearRect(0,0,W,H);g.save();g.setTransform(W/sx,0,0,H/sy,W*.5,H*y);
 const max=Math.min(Math.PI,1.6/radius),step=2*max/650;
 for(let j=0;j<650;j++){
 let a=-max+j*step,tx=mix(a*radius,a/Math.PI,smooth(.21,.47,t))+.5+roll,xx=1-Math.abs(((tx%2+2)%2)-1)
 g.save();g.rotate(-a);g.drawImage(source,Math.floor(xx*(source.width-3)),0,3,source.height,-.5*radius*step,radius,step*(radius+depth)*1.15,depth);g.restore()
 }
 g.restore()
 }
}
function curve(points,p){
 let i=0;while(i<points.length-2&&p>points[i+1][0])i++;
 const a=points[Math.max(0,i-1)],b=points[i],c=points[i+1],d=points[Math.min(points.length-1,i+2)],k=c[0]-b[0],u=clamp((p-b[0])/k);
 return b.slice(1).map((x,j)=>{let n=j+1;return mix(x,c[n],u*u*(3-2*u))+k*u*(1-u)*((1-u)*(c[n]-a[n])/(c[0]-a[0])-u*(d[n]-x)/(d[0]-b[0]))})
}
function setup(){
 const r=Math.min(devicePixelRatio,1.5,1850/Math.max(w,h));
 for(const c of [world,ink]){c.width=w*r;c.height=h*r}
 pen.setTransform(r,0,0,r,0,0);
 plane.style.transform='none';copy.style.transform='';copy.style.opacity=1;
 let box=plane.getBoundingClientRect(),start=copy.getBoundingClientRect(),title=$('h1'),th=title.offsetHeight;
 const origin=main.getBoundingClientRect();
 const left=box.left-origin.left+box.width/2,top=box.top-origin.top+box.height/2;
 const first=[0,left/w,top/h,1,-13];
 const path=phone?[first,[.16,.45,.49,1.22,-29],[.32,.28,.36,1.76,-52],[.43,-1.32,.07,2.77,-73],[.58,-.45,.56,.13,20],[.64,.92,.29,.1,30],[.76,.53,.33,.29,10],[.88,.25,.50,.37,-58],[1,.51,.68,.74,-13]]:
 [first,[.14,.61,.43,1.25,-24],[.28,.38,.55,2.02,-39],[.418,-.84,.87,3.1,-51],[.56,-.5,.32,.14,36],[.62,1.18,.39,.12,42],[.7,.72,.32,.24,25],[.81,.41,.25,.35,-12],[.9,.26,.46,.46,-50],[1,.43,.737,.73,-19]];
 // Only change the approach if the rotated opening aircraft reaches the paragraph.
 const paragraph=$('.copy p').getBoundingClientRect(),angle=13*Math.PI/180;
 const span=box.width*Math.cos(angle)+box.height*Math.sin(angle);
 const rise=box.height*Math.cos(angle)+box.width*Math.sin(angle);
 let approach=null;
 if(phone&&paragraph.bottom-origin.top>top-rise/2){
  const floor=paragraph.bottom-origin.top+6,credit=$('.credit'),range=document.createRange();
  range.selectNodeContents(credit);
  const label=range.getBoundingClientRect();
  const room=label.top-origin.top-floor-6;
  // In a shallow opening use the free space beside the credit instead.
  const edge=label.right-origin.left+6;
  const beside=Math.min(1,(w-edge-6)/span,(h-floor-5)/rise);
  const scale=Math.max(.1,Math.min(1,Math.max(room/rise,beside)));
  approach=[(beside>room/rise?edge+(w-edge-6)/2:left)/w,(floor+rise*scale/2)/h,scale,-13]
 }
 function flight(t){
  const point=curve(path,t);
  if(!approach||t>=.32)return point;
  const join=smooth(.105,.32,t);
  return point.map((v,i)=>mix(approach[i],v,join))
 }
 const ends=phone?.70:.72;
 return p=>{
 const t=smooth(.062,.77,p),turn=.11*smooth(.04,.3,p)+.71*smooth(.26,1,p),go=smooth(.06,.4,p);
 let windowAlpha=smooth(.265,.43,p)*(1-smooth(.595,.695,p));
 shot.style.opacity=windowAlpha;
 if(windowAlpha){
 const time=clamp((p-.33)/.327),idx=Math.round(time*35),im=shots[idx];
 shot.style.height=phone?'67%':'91%';
 shot.style.left=(phone?mix(42,49,time):50)+'%';
 shot.style.transform='translate(-50%,-50%) rotate('+mix(-12,5,time)+'deg) scale('+(1+.12*smooth(.49,.65,p))+')';
 if(im.naturalWidth)sc.drawImage(im,0,0)
 }
 const alpha=ready?smooth(.06,.205,p):0;
 if(ready&&p>.05)ready(t,turn)
 world.style.opacity=alpha;sky.style.opacity=t;city.style.opacity=1-alpha;
 wind.style.transform='rotate('+(-24*go)+'deg) translateY('+(-go*22)+'%)';wind.style.opacity=1-go;
 watcher.style.transform='translate('+go*72+'%,'+go*80+'%) scale('+(1+go*.58)+') rotate('+go*22+'deg)';
 roof.style.transform='translate('+(-go*44)+'%,'+go*88+'%) rotate('+(-go*23)+'deg)';
 const fade=smooth(.04,.255,p),settle=smooth(phone?.818:.675,.955,p);
 copy.style.opacity=1-fade+settle;
 if(p<.5)copy.style.transform='translate('+(-w*.19*fade)+'px,'+((phone?0:-start.height/2)-fade*h*.08)+'px) rotate('+(-7*fade)+'deg)'
 else copy.style.transform='translate('+(w*.5-start.left-title.offsetWidth*ends*.5)+'px,'+((phone?.45:.47)*h-start.top+origin.top-(phone?0:start.height/2)-th*ends/2+45*(1-settle))+'px) scale('+ends+')';
 $('p').style.opacity=1-fade;
 let [x,y,s,angle]=flight(p);
 plane.style.opacity=1-smooth(.38,.44,p)+smooth(.63,.69,p);
 plane.style.transform='translate('+(x*w-left)+'px,'+(y*h-top)+'px) rotate('+angle+'deg) scale('+s+')';
 pen.clearRect(0,0,w,h);
 function streak(from,to,opacity,sz){
  for(let i=-1;i<=1;i++){
   pen.beginPath();
   for(let j=0;j<=90;j++){
    let [u,v,q,a]=flight(mix(from,to,j/90));
    pen.lineTo(u*w+i*q*box.width*.101*Math.sin(a*Math.PI/180),v*h-i*q*box.width*.101*Math.cos(a*Math.PI/180))
   }
   pen.lineWidth=(i?1.15:4)*sz;pen.strokeStyle='rgba(255,255,236,'+opacity+')';pen.stroke()
  }
 }
 if(p<.58)streak(0,Math.min(p,.45),smooth(.01,.21,p)*(1-smooth(.38,.56,p))*.9,1.45)
 if(p>.64)streak(.64,p,smooth(.64,.83,p)*.9,phone?.58:1.15);
 }
}
init()


function close(){
 if(header.querySelector('#zuvi-header')?.shadowRoot?.querySelector('dialog[open]')){
  header.dispatchEvent(new Event('dismiss-navigation'))
 }
}
return (y,visible)=>{showing=visible;if(visible)queue();else close()}

};
chapters.lines=function(root){
const $=s=>root.querySelector(s),all=s=>Array.from(root.querySelectorAll(s));
const reduced=matchMedia('(prefers-reduced-motion: reduce)'), params=new URLSearchParams(location.search);
const say=s=>$('.sr[role=status]').textContent=s;
const print=$('.print'),chat=$('.thread'),rows=all('.thread .bubble'),stamp=$('.stamp'),jump=$('#jump'),pause=$('#pause');
const movies=[$('#look'),$('#laugh')],eyes=all('.eye'),loops=eyes.map(e=>e.querySelector('video'));
const clip=$('#recall video');
const permitted=()=>params.get('media')!=='earlier'&&(params.get('control')!=='host'||params.get('role')==='host');
const ready=()=>clip.readyState>=1&&clip.duration>4;
function permissions(){
 const ok=permitted()&&ready();
 stamp.disabled=!ok;stamp.tabIndex=ok?0:-1;stamp.setAttribute('aria-disabled',String(!ok));
 stamp.title=ok?'Show jump action for 0:04':params.get('media')==='earlier'?'Scene from an earlier video':!permitted()?'Host controls playback':'Waiting for the film';
 stamp.setAttribute('aria-label',stamp.title);
 $('.caption span').textContent=ok?'Select 0:04, then confirm to rewind together.':stamp.title+'.';
 if(!ok)cancel()
}
function cancel(focus=false){jump.hidden=true;stamp.setAttribute('aria-expanded','false');if(focus)stamp.focus({preventScroll:true})}
clip.addEventListener('loadedmetadata',permissions);
function setSceneEnd(){
 if(!reduced.matches&&ready()&&!$('#recall').open&&!clip.currentTime){
  clip.currentTime=6.9
 }
}
clip.addEventListener('loadedmetadata',setSceneEnd);
setSceneEnd();permissions();
function placeJump(){
 if(jump.hidden)return;
 const rect=stamp.parentElement.getBoundingClientRect(),view=window.visualViewport;
 const start=view?.offsetTop||0,end=start+(view?.height||innerHeight);
 const below=end-rect.bottom,above=rect.top-start;
 const flip=below<jump.offsetHeight+8&&above>below;
 jump.style.top=flip?'auto':'';
 jump.style.bottom=flip?'calc(100% + 4px)':'';
}
window.addEventListener('scroll',placeJump,{passive:true});
window.addEventListener('resize',placeJump);
window.visualViewport?.addEventListener('resize',placeJump);
window.visualViewport?.addEventListener('scroll',placeJump);
stamp.onclick=()=>{
 if(!permitted()||!ready())return;
 if(!jump.hidden)return cancel(true);
 const top=stamp.getBoundingClientRect().top;
 jump.hidden=false;stamp.setAttribute('aria-expanded','true');
 // Expanding the thread can move its anchor above the visual viewport.
 const moved=stamp.getBoundingClientRect().top,start=window.visualViewport?.offsetTop||0;
 if(moved<start&&moved<top)window.scrollBy({top:moved-Math.max(start,top),behavior:'instant'});
 placeJump()
};
document.addEventListener('click',e=>{if(!e.target.closest('.thread .by'))cancel()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!jump.hidden)cancel(true)});
document.addEventListener('focusin',e=>{if(e.target!==stamp&&e.target!==jump)cancel()});
jump.onclick=()=>{
 if(!permitted()||!ready()||jump.hidden)return;
 cancel(true);clip.pause();clip.currentTime=4;
 $('#recall').showModal();syncMotion()
};
$('#expand').onclick=()=>{$('#photo').showModal();syncMotion()};
all('dialog').forEach(d=>{
 d.querySelector('button').onclick=()=>d.close();
 d.onclick=e=>{if(e.target===d)d.close()};
 d.onclose=syncMotion
});
let paused=false,elapsed=reduced.matches?7:0,prev=0,raf=0,inView=false;
const ease=(a,b,t)=>{let f=Math.max(0,Math.min(1,(t-a)/(b-a)));return f*f*(3-2*f)};
let showing=false;const stopped=()=>!showing||paused||document.hidden||!!$('dialog[open]');
function visible(el,t,dy=0){
 el.style.opacity=t;el.style.visibility=t?'visible':'hidden';
 if(dy)el.style.transform='translateY('+dy*(1-t)+'px) scale('+(1-(1-t)*.015)+')'
}
function paint(t){
 print.style.setProperty('--gap',ease(.15,1.04,t));
 visible($('.left'),ease(.94,1.1,t));visible($('.right'),ease(3.54,3.76,t));
 rows.forEach((el,i)=>{let a=[1.08,2.31,3.73,5.34][i];visible(el,ease(a,a+(i<2?.16:.185),t),i<2?4:10)});
 visible($('.right small'),ease(5.73,5.97,t));
 movies.forEach((v,i)=>{
 const start=i?5.29:.32,len=i?1.32:2.36,pos=Math.max(0,Math.min(t-start,len));
 if(!v.readyState)return;
 const move=t>start&&t<start+len&&!stopped()&&!reduced.matches;
 if(!move)v.pause();
 if(!v.seeking&&Math.abs(v.currentTime-pos)>(move?.22:.018))v.currentTime=pos;
 if(move&&v.paused)v.play().catch(()=>{})
 })
}
function step(now){
 raf=0;if(stopped())return;
 if(elapsed>=7)return;if(prev)elapsed=Math.min(7,elapsed+(now-prev)/1000);prev=now;paint(elapsed);
 if(elapsed<7)raf=requestAnimationFrame(step)
}
function syncMotion(){
 cancelAnimationFrame(raf);prev=0;
 pause.textContent=paused?'▶':'Ⅱ';pause.title=paused?'Resume motion':'Pause motion';pause.setAttribute('aria-label',pause.title);
 for(const v of loops){
 if(inView&&!stopped()&&!reduced.matches)v.play().catch(()=>{});else v.pause()
 }
 paint(elapsed);
 if(!stopped()&&elapsed<7)raf=requestAnimationFrame(step);
 root.getAnimations({subtree:true}).filter(a=>a.effect.target.closest('.aside,.voice')).forEach(a=>{if(stopped())a.pause();else if(a.playState==='paused')a.play()})
}
// A fast keyboard pass can arrive before the first chat line is visible.
pause.addEventListener('keydown',e=>{
 if(e.key==='Tab'&&!e.shiftKey&&elapsed<1.1&&permitted()){
  elapsed=1.1;paint(elapsed)
 }
});
pause.onclick=()=>{paused=!paused;syncMotion()};
$('#replay').onclick=()=>{cancel();elapsed=0;paused=false;syncMotion()};
function preference(){
 if(reduced.matches)elapsed=7;
 pause.hidden=$('#replay').hidden=reduced.matches;
 syncMotion()
}
reduced.onchange=preference;document.addEventListener('visibilitychange',syncMotion);
movies.forEach(v=>v.onloadeddata=()=>paint(elapsed));preference();
// The keyboard focus ring must not wait behind a delayed photo or GIF reveal.
root.addEventListener('focusin',e=>{
 if(!e.target.matches(':focus-visible'))return;
 const item=e.target.closest('.photo,.eye');
 if(item)for(const animation of item.getAnimations())if(animation.id==='chat-entry')animation.finish()
});
if(window.IntersectionObserver){ const observe=new IntersectionObserver(entries=>entries.forEach(e=>{
 if(e.target===$('.faces')){inView=e.isIntersecting;syncMotion()}
 if(e.isIntersecting&&!e.target.dataset.shown){
  e.target.dataset.shown='yes';
  if(!reduced.matches&&!paused){
   const targets=e.target.matches('.faces')?all('.title em,.word span,.eye'): [e.target];
   targets.forEach((node,i)=>!node.matches(':focus-visible,:has(:focus-visible)')&&node.animate([{opacity:0,translate:'0 24px'},{opacity:1,translate:'0 0'}],{id:'chat-entry',duration:550,delay:55*i,easing:'cubic-bezier(.17,.8,.25,1)',fill:'backwards'}))
  }
 }
}),{threshold:.18});
all('.photo,.faces,.choice,.speakers,.voice h2,.voice p').forEach(el=>observe.observe(el));}else{inView=true;syncMotion()}
const chip=$('.reaction'),options=all('.tray button');
function react(button){
 const selected=button&&button.getAttribute('aria-pressed')!=='true'?button:null;
 options.forEach(b=>b.setAttribute('aria-pressed',String(b===selected)));
 chip.hidden=!selected;
 if(selected){
  chip.textContent=selected.textContent+' 1';say(selected.ariaLabel+' added to Mira’s GIF');
  if(!reduced.matches&&!paused){
   const a=selected.getBoundingClientRect(),b=chip.getBoundingClientRect();
   chip.animate([{transform:'translate('+(a.left-b.left)+'px,'+(a.top-b.top)+'px) scale(.6)'},{transform:'translate(0,0) scale(1.15)',offset:.65},{transform:'scale(1)'}],{duration:430,easing:'ease-out'})
  }
 }else say('Reaction removed')
}
options.forEach(b=>b.onclick=()=>react(b));chip.onclick=()=>{options.find(b=>b.getAttribute('aria-pressed')==='true')?.focus({preventScroll:true});react(null)};
function swap(on){
 $('.title').hidden=$('.ask').hidden=on;
 $('.answer').hidden=$('.react').hidden=!on
}
eyes.forEach((eye,i)=>eye.onclick=()=>{
 const origins=loops.map(v=>v.getBoundingClientRect());swap(true);
 loops.forEach((v,j)=>{
 const dest=$(i===j?'.sent .slot':'.received .slot');dest.append(v);
 const x=dest.getBoundingClientRect(),o=origins[j];
 if(!reduced.matches&&!paused)v.animate([{transform:'translate('+(o.left+o.width/2-x.left-x.width/2)+'px,'+(o.top+o.height/2-x.top-x.height/2)+'px) scale('+o.width/x.width+')',borderRadius:'50%'},{transform:'none',borderRadius:'12%'}],{duration:480,delay:i===j?0:240,easing:'cubic-bezier(.2,.8,.21,1)',fill:'backwards'})
 });syncMotion();options[0].focus({preventScroll:true});say('Preview only. You sent a GIF and Mira replied. Choose a reaction.')
});
$('.again').onclick=()=>{
 loops.forEach((v,i)=>eyes[i].append(v));swap(false);chip.hidden=true;options.forEach(b=>b.setAttribute('aria-pressed','false'));eyes[0].focus({preventScroll:true});syncMotion();say('Pick a face.')
};

return (y,visible)=>{
 pause.classList.toggle("away",y>26);const next=visible&&y>-.67*innerHeight;
 const finish=y>.41*innerHeight&&!paused&&elapsed<7;
 if(finish)elapsed=7;
 if(next!==showing||finish){showing=next;syncMotion()}
}

};
chapters.frame=function(root){
let local=0,showing=false;
const $=s=>root.querySelector(s),all=s=>[...root.querySelectorAll(s)];
const page=$('.viewport'),rig=$('.rig'),space=$('.space'),film=$('.screen'),v=$('video'),button=$('button');
const quiet=matchMedia('(prefers-reduced-motion:reduce)'),phone=matchMedia('(max-aspect-ratio:1/1)');
const mix=(a,b,u)=>a+(b-a)*u,clamp=x=>Math.max(0,Math.min(1,x));
function ease(a,b,x){const u=clamp((x-a)/(b-a));return u*u*(3-2*u)}
function key(x,...stops){let n=2;while(n<stops.length-2&&x>stops[n])n+=2;return mix(stops[n-1],stops[n+1],ease(stops[n-2],stops[n],x))}
function css(el,k,v){el.style.setProperty('--'+k,v)}
function opacity(el,x){el.style.opacity=x}
function move(el,t){el.style.transform=t}
const threads=all('.thread'),flashes=all('.flash'),pin=$('.locus'),words=all('.copy p'),finishes=all('.finish span');
const leaves=all('.leaf').map(layer=>({layer,pane:layer.querySelector('.pane'),hinge:layer.querySelector('.hinge')}));
let w,h,m,span,raf=0,prev=-1,paused=false;
function measure(){
 w=space.offsetWidth;h=space.offsetHeight;m=phone.matches;span=$('.chapter-main').offsetHeight-page.offsetHeight;
 const factor=Math.max(w/1600,h/900),anchor=m?.56:.5;
 const x=w*anchor+(745-1600*anchor)*factor,y=h*475/900;
 pin.style.left=x+'px';pin.style.top=y+'px';
 const r=m?13:w*.012;
 // Split at the sample and finish on the two working hinges.
 const strokes=[
 'M'+x+' '+y+' C'+(x*.67)+' '+y+' 0 '+(y+2)+' 0 '+(y-31)+' V'+r+' Q0 0 '+r+' 0 H'+(w-r)+' Q'+w+' 0 '+w+' '+r+' V'+(h-r)+' Q'+w+' '+h+' '+(w-r)+' '+h,
 'M0 '+(y-28)+' V'+(h-r)+' Q0 '+h+' '+r+' '+h+' H'+(w-r)+' Q'+w+' '+h+' '+w+' '+(h-r)
 ];
 threads.forEach((path,i)=>{
  const hi=flashes[i];for(const line of [path,hi])line.setAttribute('d',strokes[i]);
  const len=path.getTotalLength();path.len=len;path.style.strokeDasharray=len;
  hi.style.strokeDasharray=(len*.115)+' '+(len*1.5)
 });
 prev=-1;draw()
}
function media(t){
 const active=t<.041&&!quiet.matches&&showing&&!document.hidden&&!paused;
 if(active&&v.paused&&!v.ended)v.play().catch(()=>{});
 if(!active&&!v.paused)v.pause();
 const visible=t<.055&&!quiet.matches;
 if(!visible&&button.matches(':focus-visible'))($('#zuvi-header').shadowRoot?.querySelector('a')||$('header a')).focus({preventScroll:true});
 button.style.visibility=visible?'visible':'hidden';button.disabled=!visible;
 const mode=v.ended?'Replay':paused?'Resume':'Pause';
 button.setAttribute('aria-label',mode+' film');
 button.querySelector('path').setAttribute('d',mode==='Pause'?'M4 3H7V15H4ZM11 3H14V15H11Z':'M5 2L16 9L5 16Z')
}
button.onclick=()=>{if(v.ended){paused=false;v.currentTime=0}else paused=!paused;media(prev)};
v.onended=()=>media(prev);document.addEventListener('visibilitychange',()=>media(prev));
function draw(){
 raf=0;const t=local;
 if(t===prev)return;
 if(t===0&&prev>0&&!paused&&!quiet.matches)v.currentTime=0;
 prev=t;media(t);
 const still=quiet.matches,u=still?1:t;
 const sample=ease(.02,.102,t),rise=ease(.195,.57,u),crest=Math.sin(rise*Math.PI),settle=ease(.79,1,u);
 const rose=still?+(t>.54&&t<.84):ease(.55,.675,t)*(1-ease(.77,.914,t)),tint=still?1:ease(.358,.51,t);
 const heat=still?.68:ease(.06,.345,t)*(.56+.44*crest);
 const rgb=[56,198,207].map((c,i)=>Math.round(mix(c,[240,160,185][i],rose))).join(',');
 css(page,'rgb',rgb);css(page,'heat',heat);css(page,'light',rise);css(page,'source',(46+22*crest-12*settle)+'%');
 css(page,'cool',tint*100+'%');css(page,'frost',rose*100+'%');page.dataset.skin=rose>=.5?'rose':tint>.5?'cool':'base';
 css(page,'dim',.55+.45*rose);css(page,'blur',((1-tint+rose)*(m?10:18))+'px');
 css(page,'reflect',.045+.24*crest+.09*rose);
 opacity($('.still'),still||t>.041?1:0);
 opacity(pin,still?0:sample*(1-ease(.166,.29,t)));move(pin,'scale('+(1+.64*(1-sample))+')');
 threads.forEach((path,i)=>{
  const f=i?ease(.133,.344,t):ease(.068,.353,t);
  const a=still?0:ease(0,.024,f)*(1-ease(.326,.54,t));
  path.style.strokeDashoffset=path.len*(1-f);opacity(path,a*.84);
  flashes[i].style.strokeDashoffset=path.len*(.115-f);opacity(flashes[i],a*.88);
 });
 const z=still?1:rise;
 const scale=m?1-.10*z-.073*crest+.008*settle:1-.165*z-.143*crest+.008*settle;
 const yaw=m?-7*z-13*crest+2*rose: -14*z-13*crest+23*rose-2*settle;
 const pitch=m?7*z+8*crest:10*z+9*crest;
 const roll=m?-4.5*z+3*rose:-2.5*z+5.5*rose-1.4*crest;
 const left=m?-4*z-4*crest:-3.8*z-2.8*crest+5*rose;
 const top=m?-3*z-1.2*crest:-2.7*z+1*rose;
 move(rig,'translate('+left+'%,'+top+'%) scale('+scale+') rotateZ('+roll+'deg) rotateX('+pitch+'deg) rotateY('+yaw+'deg)');
 move($('.floor'),'translate3d('+left+'%,'+(-8*crest)+'%,-85px) scaleX('+scale+') rotate('+roll+'deg)');
 const title=$('h2');move(title,'translateY('+(-.7*z)+'svh) scale('+(1-z*(m?.06:.11))+')');
 const c1=1-ease(.235,.264,t),c2=ease(.264,.297,t)*(1-ease(.75,.78,t)),c3=ease(.78,.81,t);
 [c1,c2,c3].forEach((a,i)=>{opacity(words[i],a);move(words[i],'translateY('+((1-a)*(i===0?-8:8))+'px)')});
 const labels=all('.subtitles span'),cap=ease(.37,.48,u);
 opacity(labels[0],cap*(1-ease(.29,.5,rose)));opacity(labels[1],ease(.5,.72,rose));
 opacity($('.start'),1-ease(.012,.062,t));opacity($('.colour'),ease(.062,.105,t));
 const warm=rose>=.5;
 css(page,'swatch',warm?'#8b3157':'#38c6cf');
 $('.colour b').textContent=warm?'#8B3157':'#38C6CF';$('.colour small').textContent=warm?'Theme accent':'From the frame';
 const finish=ease(.39,.5,u);
 opacity(finishes[0],finish*(1-ease(.33,.5,rose)));opacity(finishes[1],finish*ease(.5,.67,rose));
 leaves.forEach(({layer,pane,hinge},i)=>{
  const f=i?ease(.29,.531,u):ease(.248,.514,u);
  const k=Math.sin(f*Math.PI),lift=still?1:ease(.47,.68,u),swell=still?0:Math.sin(lift*Math.PI);
  opacity(layer,ease(0,.18,f));
  const loc=i?tint:1-tint;
  css(layer,'loc',(-8+116*loc)+'%');css(layer,'beam',Math.sin(Math.PI*tint)*.76);
  css(layer,'shine',(9+91*f-66*rose-26*settle)+'%');css(layer,'gloss',.095+.53*k+.19*swell);
  const dx=i?0:w*(m?.048:.074)*f;
  const dy=i?h*(m?.028:.048)*f:0;
  const depth=w*(i?(m?.12:.115):(m?.10:.09))*f*(1+.13*swell);
  const angle=i?(-89+68*f+2*rose-3*settle):(87-69*f-18*rose+9*settle);
  const unit=i?dy:dx;
  const size=Math.hypot(depth,unit);
  if(i){
   hinge.style.height=size+'px';move(hinge,'rotateX('+(-180+Math.atan2(depth,unit)*180/Math.PI)+'deg)');
  }else{
   hinge.style.width=size+'px';move(hinge,'rotateY('+(180-Math.atan2(depth,unit)*180/Math.PI)+'deg)');
  }
  move(pane,'translate3d('+dx+'px,'+dy+'px,'+depth+'px) '+(i?'rotateX(':'rotateY(')+angle+'deg)');
 });
}
function request(){if(!raf)raf=requestAnimationFrame(draw)}
addEventListener('resize',measure);quiet.onchange=measure;document.fonts.ready.then(measure);measure()

return (value,visible)=>{
 const changed=showing!==visible;showing=visible;local=value;
 if(changed)media(value);
 if(value!==prev)draw()
}

};
chapters.credits=function(root){
let showing=false;
const $=s=>root.querySelector(s), all=s=>[...root.querySelectorAll(s)];
const mobile=matchMedia('(max-aspect-ratio:1/1)'),quiet=matchMedia('(prefers-reduced-motion:reduce)');
const clamp=x=>Math.min(1,Math.max(0,x));
function E(a,b,t){const u=clamp((t-a)/(b-a));return u*u*(3-2*u)}
function op(e,x){e.style.opacity=x}
function tr(e,x){e.style.transform=x}
const stills=all('video'),words=all('.story p'),slider=$('input'),toggle=$('#toggle'),way=$('#way');
let pos=quiet.matches?0.48:0,dir=1,playing=false,last=0,req=0,goal=null;
const duration=13100;
function after(t){
 const m=mobile.matches,up=E(.21,.39,t),reveal=E(.665,.82,t),start=E(.778,.841,t),arrive=E(.07,.12,t);
 const exit=E(.26,.466,t);
 tr($('.roll'),'translateY('+(-116*t-63*exit)+'%)');
 op($('.credits'),1-(m?E(.138,.205,t):E(.22,.325,t)));
 const scene=$('.scene'),print=$('.print');
 tr(scene,'translateY('+(-9*up)+'%)');
 op(scene,1-E(.292,.421,t));
 print.style.width=m?'100%':(66+7*reveal)+'%';
 print.style.height=m?(30+.4*reveal)+'svh':'100%';
 const lip=100*(1-up);
 print.style.clipPath='inset('+lip+'% 0 0)';
 op(print,E(.21,.255,t));
 tr($('.art'),'translateY('+(lip)+'%) scale('+(1.025+.016*(1-up)-.025*E(.41,.82,t))+')');
 const mark=E(.316,.402,t);
 op($('.letter'),mark*(1-E(.674,.77,t)));
 tr($('.letter'),'translateY('+(34*(1-mark)-12*reveal)+'%)');
 op($('.list'),E(.336,.396,t)*(1-E(.666,.71,t)));
 tr($('.list'),'translateY('+(10*(1-up)-12*reveal)+'%)');
 $('.lead small').textContent=t<.54?'Up next':t<.61?'Switching video…':'Preparing…';
 op($('.thread'),arrive);op($('.answer'),E(.156,.206,t));op($('.notice'),E(.817,.864,t));
 tr($('.ask'),'translateY('+((1-arrive)*20)+'px)');
 tr($('.answer'),'translateY('+((1-E(.156,.206,t))*18)+'px)');
 const lift=1-up+E(.711,.86,t);
 tr($('.thread'),m?'translate('+(-36*reveal)+'%,'+(2*reveal)+'%)':'translate('+(21*reveal)+'%,'+(-13*lift)+'svh)');
 $('.thread').style.width=m?'':(100-15*reveal)+'%';
 op(stills[1],start);op(stills[0],1-E(.081,.126,t))
}
function syncVideo(){
 stills.forEach((v,i)=>{
  let active=(!i?pos<.124:pos>.778)&&showing&&playing&&dir>0&&!document.hidden&&!quiet.matches;
  if(active&&v.paused&&!v.ended)v.play().catch(()=>{});
  if(!active&&!v.paused)v.pause();
  if((!i?pos===0:pos<.73)&&v.currentTime>0&&!active)v.currentTime=0;
 })
}
function paint(){
 const t=pos;
 after(t);
 const cut=[.25,.532,.790];
 words.forEach((el,i)=>{
 const a=i?E(cut[i-1],cut[i-1]+.022,t):1,b=i===3?0:E(cut[i]-.022,cut[i],t);
 op(el,a-b);tr(el,'translateY('+(1-a-b)*9+'px)');el.setAttribute('aria-hidden',a-b<.4)
 });
 slider.value=Math.round(t*1000);
 toggle.textContent=playing?'Ⅱ':'▶';toggle.setAttribute('aria-label',playing?'Pause screening preview':'Play screening preview');
 way.textContent=dir>0?'↶':'↷';way.setAttribute('aria-label',dir>0?'Reverse screening preview':'Forward screening preview');syncVideo()
}
function tick(now){
 req=0;let dt=Math.max(0,Math.min(85,now-last));last=now;
 if(goal!==null){
  const d=goal-pos;dir=Math.sign(d)||dir;
  pos+=Math.sign(d)*Math.min(Math.abs(d),dt/1550);
  if(Math.abs(pos-goal)<.00001){pos=goal;goal=null;playing=false}
 }else if(playing){
  pos=clamp(pos+dt*dir/duration);
  if(pos===1&&dir>0||pos===0&&dir<0)playing=false
 }
 paint();if(playing&&showing)req=requestAnimationFrame(tick)
}
function run(){cancelAnimationFrame(req);last=performance.now();paint();if(playing&&showing)req=requestAnimationFrame(tick)}
function seek(t){goal=null;pos=t;playing=false;run()}
toggle.onclick=()=>{goal=null;if(!playing&&(pos===1&&dir>0||pos===0&&dir<0)){pos=dir>0?0:1;stills.forEach(v=>v.currentTime=0)}playing=!playing;run()};
way.onclick=()=>{goal=null;dir=pos===0?1:pos===1?-1:-dir;playing=true;run()};
slider.oninput=()=>seek(+slider.value/1000);
let previous=-1,manual=false;
for(const n of [slider,toggle,way])n.addEventListener(n===slider?'input':'click',()=>manual=true,true);
document.addEventListener('visibilitychange',()=>{if(document.hidden){cancelAnimationFrame(req);syncVideo()}else if(showing)run()});
quiet.onchange=()=>{manual=false;seek(.48);previous=-1};
paint();
return (t,visible)=>{
 let lastPos=previous,changed=visible!==showing;showing=visible;previous=t;
 if(!visible||document.hidden){
  cancelAnimationFrame(req);syncVideo();
  if(t===0&&(pos!==0||manual)){manual=false;pos=0;dir=1;goal=null;playing=false;paint()}
  return
 }
 if(quiet.matches){
  if(changed||lastPos!==t)seek(t<.18?.23:t<.5?.48:t<.8?.635:1);
  return
 }
 if(changed){dir=t>.9?-1:1;goal=null;pos=t;manual=false;playing=t<.97;run();return}
 if(t===lastPos||manual)return;
 if(t<lastPos){goal=null;pos=lastPos?pos*t/lastPos:0;dir=-1;playing=false;run()}
 else if(t>pos){goal=null;pos=t;dir=1;playing=t<1;run()}
 else if(dir<0){dir=1;goal=null;playing=true;run()}
}

};
chapters.finale=function(root){
const $=s=>root.querySelector(s),all=s=>[...root.querySelectorAll(s)],art=$('canvas'),sec=$('section'),quiet=matchMedia('(prefers-reduced-motion:reduce)');
const mix=(a,b,u)=>a+(b-a)*u,clamp=u=>Math.max(0,Math.min(1,u)),S=(a,b,t)=>{let u=clamp((t-a)/(b-a));return u*u*(3-2*u)};
let pos=0,span,target=0,raf=0,last=0,W,H,M;
let c,D,grain,seed=7;
const rand=()=>((seed=seed*16807%2147483647)/2147483647),pi=Math.PI;
function p(d,f,w=0){let v=typeof d=='string'?new Path2D(d):d;if(w){c.strokeStyle=f;c.lineWidth=w;c.stroke(v)}else{c.fillStyle=f;c.fill(v)}return v}
function box(x,y,w,h,f){c.fillStyle=f;c.fillRect(x,y,w,h)}
function oval(x,y,r,h,f,rot=0){let v=new Path2D;v.ellipse(x,y,r,h,rot,0,pi*2);return p(v,f)}
function grad(x,y,a,b,...colors){let g=c.createLinearGradient(x,y,a,b);colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g}
function loc(x,y,sx,sy,rot,fn){c.save();c.translate(x,y);c.rotate(rot);c.scale(sx,sy);fn();c.restore()}
function clip(d,fn){c.save();c.clip(new Path2D(d));fn();c.restore()}
function texture(){
 let s=document.createElement('canvas');s.width=s.height=256;let r=s.getContext('2d'),m=r.createImageData(256,256);
 seed=67;for(let i=0;i<m.data.length;i+=4){let v=rand()<.5?0:255;m.data.set([v,v,v,rand()*30],i)}r.putImageData(m,0,0);return c.createPattern(s,'repeat')
}
function cache(w,h,s,fn){
 let q=document.createElement('canvas'),prev=c;q.width=w*s;q.height=h*s;c=q.getContext('2d');c.scale(s,s);fn();c=prev;return q
}

let coast,sea,express,reflection;
const stone='#ffe2b0',dark='#122a39',ivory='#fff6db',red='#e33219';
function yacht(x,y,s){
 loc(x,y,s,s,0,()=>{
  p('M-80 0 L48 -4 23 8H-63Z',dark);
  p('M-89 0 L51 -6 23 1H-74Z',ivory);
  p('M-12 -12 L-14 -164 Q-37 -75 -75 -21 Z',ivory);
  p('M-8 -12 L-11 -141 Q31 -63 43 -16Z',red);
  p('M-12 -169 V-6',dark,2);
  p('M-70 10L-129 17L76 9Z',ivory);
  for(let i=0;i<130;i++){
   let u=rand()*106;
   box(rand()*(101-u*.8)-55+u*.3,11+u,rand()*22,rand()*3,i%3?'#fff6db90':'#ff552e77')
  }
 })
}
function train(){
 box(0,0,1800,120,'#0000');
 for(let i=0;i<6;i++)loc(1350-i*234,0,1,1,0,()=>{
  let d=i?'M0 28Q0 20 9 20H218Q230 20 230 28V96H0Z':'M0 20H128C173 20 235 40 293 75Q318 96 265 96H0Z';
  box(-8,37,11,57,dark);
  box(0,95,207,9,'#251f22');
  for(let u of [29,48,177,196])oval(u,102,8,8,dark);
  p(d,grad(0,20,0,99,'#fff5cf','#ff7954','#f32610','#ce1611','#790e1a'));
  clip(d,()=>{
   box(0,74,310,3,stone);box(0,79,310,2,stone);
   for(let k=0;k<(i?9:6);k++){
    let x=k*21+22;
    box(x,44,16,18,dark);box(x,45,16,4,'#5a7980');box(x,58,16,2,'#83a2ad');
    p('M'+x+' 56l6 -8h6l-8 10h-4Z','#ceeae833')
   }
   if(!i){
    p('M167 39L274 32L293 67H235Q208 48 167 39Z',dark);
    p('M192 44L227 46L255 61L229 57Z','#85b2bd');
    p('M258 76L299 79L282 84H273Z',ivory)
   }
   box(0,89,305,3,'#811412');
   box(15,30,1,63,'#80191c55');
   box(0,25,290,3,ivory);box(0,34,290,2,'#a61618');
   box(4,40,12,53,'#6c12226b');box(6,46,8,15,dark)
  })
 })
}
function setup(){
 seed=738;
 coast=cache(1920,270,1,()=>{
  c.translate(1750,267);
  for(let j=0;j<4;j++){
   let d='M-1750 3';
   for(let x=-1750;x<=140;x+=7){let u=Math.max(0,-x-135-j*94);d+='L'+x+' '+(-u*(.092+.048*Math.sin(x*.022+j*4)+.034*Math.sin(x*.043-j))*(1-j*.14)-rand()*2)}
   p(d+'V3Z',['#edd7ae','#dab491','#998d80','#526573'][j])
  }
 });
 sea=cache(2270,1170,1,()=>{
  for(let k=0;k<34000;k++){
   let u=rand()**1.7,y=u*1170,x=rand()*2270;
   let l=(.08+u)*rand()*84;
   box(x,y,l,rand()*(.67+u*4.5),rand()<.48?'#002d493a':'#dbfff640');
   if(rand()<.09)box(x,y,l*.42,1.28,'#fffadaac')
  }
 });
 reflection=cache(278,685,1,()=>{
  for(let k=0;k<650;k++){
   let y=rand()*672;
   box(36+rand()*72-y*.055+rand()*y*.17,y,rand()*26,rand()*4,k%3?'#082b4799':'#e2723445')
  }
 });
 express=cache(1800,120,1.75,train)
}
// Coordinates along the continuous rail, measured from its shared pier.
// Foreshortening increases on the far side. The horizon and the sun are independent.
function view(t){
 const pan=S(.405,.905,t),turn=S(M?.506:.472,M?.858:.859,t),lock=S(.70,.925,t);
 const endScale=M?Math.min(W/718,Math.max(W/893,H/1620)):Math.min(W/1160,Math.max(W/1440,H/900));
 const s=mix(M?Math.min(H/1370,W/615):Math.min(H/1010,W/1260),endScale,pan)*(1+(M?.22:.133)*Math.sin(pan*pi));
 const slope=mix(M?-.019:-.021,1,turn),pers=(M?.00021:.000218)*(1-pan);
 const unit=u=>s/(1+u*pers),uX=u=>unit(u)*u;
 let cruise=Math.min(t,.925);if(cruise>.8)cruise=.8+(cruise-.8)*(1-(cruise-.8)*4);
 const nose=mix(M?-809:-1070,245,(.60*cruise/.8625+.40*S(.519,.925,t)));
 const targetX=M?.529:.622,targetY=M?.602:.406;
 const x0=W*(M?.313:.28),x1=W*(M?.568:.608);
 const railY=H*(M?.431:.487);
 let fx=mix(x0,x1,S(0,.545,t))+(M?.039:.012)*W*Math.sin(pan*pi);
 // Follow the nose as it crosses the corner. Reserve the high waterline for portrait.
 const finalX=W*targetX+245*endScale,finalY=H*targetY-245*endScale;
 fx=mix(fx,finalX,S(M?.609:.509,.925,t));
 let fy=M?railY+H*.083*S(.426,.651,t):railY-H*.056*S(.404,.644,t);
 fy=mix(fy,finalY,S(M?.683:.634,.924,t));
 let ox=fx-uX(nose);
 // Keep the opposite masonry beyond the crop until the track has sufficient rake.
 const limit=W*(1.008-.63*S(M?.592:.547,.809,t));
 ox=.5*(ox+limit+Math.sqrt((ox-limit)**2+(.026*W*(1-lock))**2));
 let oy=fy+slope*uX(nose);
 let horizon=mix(railY+H*(M?.101:.085),oy+103*s,S(.438,.655,t));
 let side=Math.max(ox+103*s,W*(1.09-.81*S(M?.594:.592,.78,t)));
 const colH=mix((M?.218:.209)*H/s,345,S(.42,.82,t));
 return {s,slope,pers,unit,uX,ox,oy,horizon,side,nose,pan,turn,colH,t}
}
function landscape(v){
 let {s,ox,oy,side,horizon,pan,t}=v;
 let sx=mix(W*(M?.808:.794),ox-154*s,pan),sy=mix(H*(M?.27:.181),oy-s*97,pan);
 let sky=grad(0,-H*.23,W*.15,horizon,'#68afce','#b0dadd','#fbe0b5','#ffbb74');
 box(0,0,W,H,sky);
 let radius=mix(Math.min(W*.095,H*.121),95*s,pan);
 oval(sx,sy,radius,radius,'#fff6cd');
 seed=66;
 for(let n=0;n<62;n++)box(rand()*W-W*Math.min(.925,t)*.08,horizon*(.59+rand()*.41),rand()*W*.157,rand()*2,'#fffce332');
 for(let i=0;i<2;i++){
  if(i&&side>W+H*.39)continue;
  c.save();
  if(i)c.transform(0,1,1,0,0,0);
  let w=i?H:W,h=i?W:H,edge=i?side:horizon,corner=i?horizon:side;
  let q=Math.max(s,w/1610,h/1100);
  // Water meets water along the line hidden by the arch at the corner.
  let seam=corner-edge;
  c.beginPath();c.moveTo(-2,-2);c.lineTo(corner,-2);c.lineTo(corner,edge);c.lineTo(h+seam+2,h+2);c.lineTo(-2,h+2);c.closePath();c.clip();
  let origin=i?oy:mix(W*(.99-.095*t),ox,pan);
  c.drawImage(coast,origin-1750*q,edge-267*q,1920*q,270*q);
  box(-2,edge,w+4,h,grad(0,edge,0,edge+mix(.437*H,766*q,pan),'#c4e6ca','#37b8bc','#077f98','#00416a','#001e3a'));
  c.drawImage(sea,-q*283-t*43*q,edge,2270*q,1170*q);
  // Each foot casts onto its own water plane, never across the change of gravity.
  for(let j=0;j<=7;j++){
   let u=(i?1:-1)*219*j;
   let px=i?oy-v.slope*v.uX(u):ox+v.uX(u),py=(i?ox:oy)+Math.abs(v.uX(u))*(i?1:v.slope)+v.unit(u)*v.colH;
   if(px<-130||px>w+400||py<edge)continue;
   loc(px,py,v.unit(u),v.unit(u),0,()=>{
    let e=mix(65,i?-302:347,pan);
    p('M-20 -3L'+(-e)+' 700h249L55 3Z','#08213b58');
    c.drawImage(reflection,-62,-7,278,685)
   })
  }
  seed=78;
  if(!i){
   yacht(mix(W*(.97-t*.42),ox-(M?112:662)*s,pan),edge+mix(H*.113,(M?Math.min(365,.376*H/s-105):253)*s,pan),mix(.43,M?Math.min(1.02,.00059*H/s):.78,pan)*s);
   yacht(mix(W*(.54-t*.31),ox-(M?570:388)*s,pan),edge+mix(54,M?132:94,pan)*s,.2*s)
  }else{
   yacht(oy-(M?409:304)*s,edge+(M?130:62)*s,(M?.638:.345)*s);
   yacht(oy-75*s,edge+377*s,.3*s)
  }
  c.restore()
 }
}
function masonry(v){
 const {s,ox,oy,slope,turn,uX,unit,pan,colH}=v;
 seed=132;
 // Each bay has a projected rail edge, two feet, a recessed soffit and a sunlit face.
 for(let i=0;i<2;i++){
  if(i&&ox>W+5)continue;
  c.save();c.translate(ox,oy);if(i)c.transform(0,1,1,0,0,0);
  let pitch=i?1/slope:slope;
  for(let j=-8;j<0;j++){
   const u=219*j,a=i?-uX(-u)*slope:uX(u),b=i?-uX(-u-219)*slope:uX(u+219);
   if((!i&&(ox+b<-4||ox+a>W+4))||(i&&oy+b<-4))continue;
   let left=unit(i?-u:u),right=unit(i?-u-219:u+219),hL=colH*left,hR=colH*right,L=b-a;
   if(L<1)continue;
   c.save();c.transform(L/219,-pitch*L/219,0,(left+right)*.5,a,-pitch*a);
   const h=hL/((left+right)*.5),g=hR/((left+right)*.5),ht=(h+g)/2;
   const under=ht*.54,deck=ht*.155;
   const depth=mix(61,27,turn)+15*Math.sin(pan*pi);
   seed=17288+j*97+i;let back='M20 '+h+'L'+(26+depth)+' '+(h+pitch*depth*.54)+'V'+under+' Q'+(76+depth)+' '+deck+' 206 '+(deck+64)+'L192 31H20Z';
   p(back,grad(22,0,130,43,'#513c42','#102b38','#875142'));
   clip(back,()=>{
    for(let z=0;z<9;z++)box(24,ht*z/9,92,.9,'#efb58954');
    box(23,h-18,depth+4,62,'#102438c9');
    for(let z=0;z<5;z++)box(30+z*9,21,2,h,'#210f190e')
   });
   let face='M0 0H219V'+g+'H196V'+under+'C196 '+deck+' 29 '+deck+' 29 '+under+'V'+h+'H0Z';
   let arch='M22 '+h+'V'+under+'C22 '+(deck-10)+' 203 '+(deck-10)+' 203 '+under+'V'+g;
   p(face,grad(0,0,0,ht,...(i?['#9a4632','#fa8f52','#cb663e','#4e5360']:['#ca7e57','#fff0ca','#ffda9b','#bc6547'])));
   clip(face,()=>{
    for(let n=0;n<26;n++)box(rand()*219,27,rand()*5,rand()*ht,rand()>.5?'#fffcdf40':'#57212417');
    for(let k=1;k<9;k++)box(0,ht*k/9,219,.86,'#4f20204d');
    for(let n=0;n<21;n++){let a=n*pi/20;p('M113 '+under+'L'+(113+163*Math.cos(a))+' '+(under-ht*.485*Math.sin(a)),'#4911214d',1)}
    box(0,22,219,ht*.085,'#65251447');
    for(let z=1;z<7;z++)box(z*4,124,1,h-162,'#fbdabb3d');
    p(arch,i?'#ffb774':'#fff8d5',2.7)
   });
   for(let [x,z] of [[0,h],[196,g]]){
    box(x,z-25,x?23:29,12,'#975440');box(x,z-13,x?23:29,13,dark);
    for(let n=0;n<12;n++)box(x+rand()*31-9,z-2+rand()*6,rand()*17,1,ivory)
   }
   box(0,0,220,11,dark);box(0,11,220,12,i?'#ce774a':stone);box(0,11,220,3,ivory);
   c.restore()
  }
  c.restore()
 }
 if(ox<W+3&&slope>.13)loc(ox,oy,s,s,0,()=>{
  for(let i=0;i<2;i++){
   c.save();if(i)c.transform(0,1,1,0,0,0);
   box(0,0,18,colH,i?'#dc8652':'#f8cc92');
   p('M18 3H40L44 '+(colH-14)+'L18 '+colH+'Z',grad(18,133,44,133,'#8f503b','#392e39'));
   for(let k=1;k<10;k++)box(0,colH*k/10,18,1,'#8745235e');
   box(0,colH-25,18,12,'#a35739');box(0,colH-13,18,13,dark);
   for(let n=0;n<10;n++)box(0,n*colH/9,18,.92,'#571e184f');
   c.restore()
  }
  p('M0 0L287 0Q139 119 0 287Z',grad(0,194,164,0,'#974d3b','#482f32','#153042'));
  let joint='M-4 0H232Q54 39 0 232Z';
  p(joint,grad(0,110,91,0,'#ffe3aa','#efab71','#d57848'));
  clip(joint,()=>{
   for(let j=0;j<16;j++)p('M173 164L'+(178-298*Math.sin(j*.108))+' '+(164-298*Math.cos(j*.108)),'#49112144',1.2)
   p('M0 218Q54 29 220 0','#ffefbf',3)
  })
 })
}
function traffic(v){
 const {slope,ox,oy,s,unit,uX,nose,turn,pan}=v;
 const theta=-Math.atan(slope),cos=Math.cos(theta),ax=u=>uX(u)/cos;
 loc(ox,oy,1,1,theta,()=>{
  const run=W*3+H;
  box(-run,-11*s,2*run,11*s,'#34282c');box(-run,-8*s,run*2,2*s,stone);
  for(let j=-9;j<9;j++){
   let u=(j*273-54)*.7071,st=unit(u),x=ax(u),z=ax(u+193);
   if(ox+cos*z<-90||ox+cos*x>W+200)continue;
   loc(x,0,st,st,0,()=>{
    const span=(z-x)/st;
    box(0,-138,3,138,dark);box(0,-137,62,3,dark);
    p('M0 -101l53 -34',dark,2);
    p('M0 -128q'+span/2+' 25 '+span+' '+(128*(1-unit(u+193)/st)),dark,1.35);
    p('M0 -104L'+span+' '+(-104*unit(u+193)/st),dark,1.4)
   })
  }
  // Carriages share coupler coordinates. Their widths and height recede together.
  const length=cos;
  for(let j=5;j>=0;j--){
   let start=1350-234*j-6,end=j?start+234:1654;
   let u=nose+(start-1654)*length,tail=nose+(end-1654)*length;
   let x=ax(u),w=ax(tail)-x,ht=unit((u+tail)/2);
   if(ox+(x+w)*cos<-100)continue;
   c.drawImage(express,start*1.75,0,(end-start)*1.75,210,x-.33,-119*ht,w+.55,120*ht)
  }
  // Near handrail passes in front of the wheels.
  for(let u=-2430;u<1820;u+=14){
   let x=ax(u),t=unit(u);
   if(ox+cos*x<-40||ox+cos*x>W+30)continue;
   box(x,-17*t,1.45*t,25*t,dark);
   p('M'+x+' '+(-17*t)+'L'+ax(u+14)+' '+(-17*unit(u+14)),dark,2*t)
  }
 })
}
function render(t,exit,enter){
 const v=view(Math.min(.925,t));
 landscape(v);masonry(v);traffic(v);
 c.globalAlpha=1-S(.446,.62,t);
 box(0,H*.61,W,H*.4,grad(0,H*.61,0,H,'#061f3700','#082139b0','#041526fa'));
 c.globalAlpha=1;
 c.globalAlpha=M?.54:.70;box(0,0,W,H,grain);c.globalAlpha=1;
 $('.ui').style.translate='0 '+(7*exit)+'svh';
 $('.opening h2').style.translate='0 '+(-5*exit)+'svh';
 $('p').style.translate='0 '+(-3*exit)+'svh';
 $('.end').style.translate='0 '+(2*(1-enter))+'svh'
}

function beat(t,i){
 const cues=i?[[.349,.519],[.704,.799],[.948,1.1]]:[[.109,.34],[.533,.683],[.847,.94]];
 let u=0;for(const [a,b] of cues)u+=S(a,a+.011,t)*(1-S(b-.011,b,t));
 return clamp(u*(.68+.23*Math.sin(285*t+2*i)+.19*Math.sin(t*167)))
}
let lastPaint=-1;
function draw(){
 if(pos>=.934&&lastPaint>=.934)return;lastPaint=pos;
 let t=clamp(pos/.461),a=beat(t,0),b=beat(t,1),mute=t>.535&&t<.688,joined=t>.096,vol=t>.747;
 const one=(s,v)=>$(s).style.display=v?'flex':'none';
 one('.join',!joined);one('.mic',joined);one('.leave',joined);
 one('.remote',a>0);$('.count').hidden=a>0;
 $('.remote').style.setProperty('--level',a);
 $('.room').classList.toggle('muted',mute);$('.room').classList.toggle('active',b>0);
 all('.person').forEach((p,i)=>{let v=i?b:a;p.classList.toggle('speaking',v>0);p.style.setProperty('--level',v)});
 $('.person:last-child small').textContent=mute?'You · Mic muted':'You · In voice';
 let reveal=S(.072,.155,t);
 $('.room').style.transform=M?'translateY('+(1-reveal)*2.15+'em)':'translateX('+(1-reveal)*13.3+'em)';
 $('.people').style.opacity=reveal*(1-S(.714,.748,t));
 $('.mix').style.opacity=S(.747,.781,t);
 one('.mix',vol);one('.people',!vol);
 let film=.9-.5*S(.75,.86,t),voice=.35+.5*S(.862,.986,t);
 all('.mix i').forEach((n,i)=>n.style.width=100*(i?voice:film)+'%');

 let cuts=[0,.109,.349,.535,.688,.75],copy=['Live voice is built into your Zuvi room.','See who’s speaking, right in the room.','Your mic lights up when you speak.','Mute your mic and keep listening.','Unmute to speak again.','Set movie and voice volume separately.'];
 let j=cuts.findLastIndex(x=>x<=t);
 $('p').textContent=copy[j];
 let exit=S(.457,.548,pos),enter=S(.792,.91,pos);
 $('.opening').style.opacity=1-exit;$('.opening').inert=exit>.94;
 $('.end').style.opacity=enter;$('.end').inert=enter<.6;
 render(pos,exit,enter)
}
function frame(now){
 raf=0;let dt=Math.min(72,Math.max(0,now-last));last=now;let d=target-pos;
 pos+=Math.sign(d)*Math.min(Math.abs(d)*(1-Math.exp(-dt/59)),dt/(Math.abs(d)>.074?315:2150));
 if(Math.abs(d)<.0006)pos=target;
 draw();if(pos!==target)raf=requestAnimationFrame(frame)
}
function follow(){if(!span)return;target=clamp((scrollY-root.offsetTop)/span);if(quiet.matches||forceEnd){pos=target<.06?0:target<.15?.113:target<.25?.202:target<.342?.282:target<.575?.444:1;draw();return}
 if(!raf){last=performance.now();raf=requestAnimationFrame(frame)}}

function size(){
 cancelAnimationFrame(raf);raf=0;span=$('.chapter-main').offsetHeight-sec.offsetHeight;
 W=sec.clientWidth;H=sec.clientHeight;M=W<=H;D=Math.min(2,devicePixelRatio,2560/W);art.width=W*D;art.height=H*D;
 c=art.getContext('2d');c.scale(D,D);grain=texture();setup();lastPaint=-1;
 pos=target=span?clamp((scrollY-root.offsetTop)/span):1;if(span&&quiet.matches)follow();else draw()
}
document.fonts.ready.then(()=>{size();addEventListener('resize',size);quiet.onchange=size;})

return (y,visible)=>{
 if(!visible){cancelAnimationFrame(raf);raf=0;if(y<0&&pos>0&&grain){pos=target=0;draw()}return}
 follow()
}

};
start();
const download=get('download'),modal=get('get-app'),out=modal.querySelector('output');
download.onclick=e=>{
 if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
 e.preventDefault();out.textContent='getzuvi.in/download/';modal.showModal()
};
modal.onclick=e=>{
 const b=modal.getBoundingClientRect();
 if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)modal.close()
};
get('send-link').onclick=async()=>{
 const url='https://getzuvi.in/download/';
 try{await navigator.clipboard.writeText(url);out.textContent='Link copied · getzuvi.in/download/'}
 catch{out.textContent=url;const sel=getSelection(),r=document.createRange();r.selectNodeContents(out);sel.removeAllRanges();sel.addRange(r)}
};
function jumpEnd(e){
 e.preventDefault();forceEnd=true;scrollTo(0,document.documentElement.scrollHeight);
 requestAnimationFrame(()=>requestAnimationFrame(()=>{
  controllers.finale?.(scrollY-get('finale').offsetTop,true);forceEnd=false;
  download.focus({preventScroll:true})
 }))
}
get('skipend').onclick=jumpEnd;
function legacy(){
 if(location.hash==='#downloads'||location.hash==='#download')jumpEnd({preventDefault(){}});
}
addEventListener('hashchange',legacy);if(location.hash)requestAnimationFrame(legacy);

})();