(()=>{
const host=document.querySelector('#under'),pin=host.querySelector('.film-pin'),canvas=pin.querySelector('canvas'),meter=pin.querySelector('i'),cards=[...pin.querySelectorAll('article')];
const ctx=canvas.getContext('2d',{alpha:false}),plate=document.createElement('canvas'),ink=plate.getContext('2d');
const still=matchMedia('(prefers-reduced-motion:reduce)'),narrow=matchMedia('(max-width:740px),(max-aspect-ratio:4/5)');
const clamp=t=>Math.max(0,Math.min(1,t)),ease=t=>clamp(t)**2*(3-2*clamp(t)),mix=(a,b,t)=>a+(b-a)*t,pi=Math.PI;
const make=src=>{const img=new Image;img.src=src;return img};
const snow=make('dogwalk.webp'),fire=pin.querySelector('img'),space=make('singularity.webp'),bridge=make('colonnade.webp');
let w,h,m,d,t,queued=false,last='',active=-1,ready=false;
const progress=(a,b)=>ease((t-a)/(b-a));
const dark='#0b090b';
function line(points,color='#fff9',weight=1){
 ctx.beginPath();for(const xy of points)ctx.lineTo(...xy);ctx.strokeStyle=color;ctx.lineWidth=weight;ctx.stroke()
}
function label(text,x,y,size=13,align='center',color='#fff'){
 ctx.save();ctx.fillStyle=color;ctx.font='625 '+size+'px Instrument,Arial';ctx.textAlign=align;ctx.textBaseline='middle';ctx.shadowBlur=5;ctx.shadowColor='#000c';ctx.fillText(text,x,y);ctx.restore()
}
function dot(x,y,r,color){ctx.fillStyle=color;ctx.beginPath();ctx.arc(x,y,r,0,2*pi);ctx.fill()}
function film(c,img,zoom=1,px=.55,py=.5){
 const s=Math.max(w/img.naturalWidth,h/img.naturalHeight)*zoom,iw=img.naturalWidth*s,ih=img.naturalHeight*s;
 c.drawImage(img,(w-iw)*px,(h-ih)*py,iw,ih)
}
function corners(cx,cy,W,H,len,color){
 for(const i of [-1,1])for(const j of [-1,1]){
 const x=cx+i*W/2,y=cy+j*H/2;
 line([[x-i*len,y],[x,y],[x,y-j*len]],color,1.3)
 }
}
function letters(c,word,x,y,W,H,italic=false){
 c.font=italic?'italic 100px Georgia':'650 100px Instrument,Arial';
 c.letterSpacing=italic?'-5px':'-7px';c.textBaseline='alphabetic';c.textAlign='center';
 const a=c.measureText(word),scale=Math.min(W/(a.actualBoundingBoxLeft+a.actualBoundingBoxRight),H/(a.actualBoundingBoxAscent+a.actualBoundingBoxDescent));
 c.translate(x,y);c.scale(scale,scale);c.translate((a.actualBoundingBoxLeft-a.actualBoundingBoxRight)/2,(a.actualBoundingBoxAscent-a.actualBoundingBoxDescent)/2);return scale
}
function picture(){
 const f=progress(-.58,.12),push=progress(.06,.77),z=.89+.11*f+1.15*push*push;
 const x=w*(.5-.095*push),y=h*(.48+.135*push);
 ink.clearRect(0,0,w,h);ink.save();letters(ink,'1080p',x,y,w*.893*z,h*.78*z);
 ink.fillStyle='white';ink.fillText('1080p',0,0);ink.restore();
 ink.save();ink.globalCompositeOperation='source-in';film(ink,snow,1.05+.22*push,.65,.47);ink.restore();
 ctx.save();ctx.globalAlpha=1-progress(.19,.45);ctx.drawImage(plate,0,0,w,h);ctx.restore();
 const margin=(m?.09:.07)+.09*(1-f)-.19*push;
 corners(w/2,h*.48,w*(1-margin),h*(.89+.21*push),m?16:26,'#b8dfffcc');
 if(m){
  ctx.save();ctx.globalAlpha=t<.265?1:0;
  label('Auto',w*.19,h*.154,14);label('Original',w*.78,h*.154,14);
  line([[w*.18,h*.828],[w*.82,h*.828]],'#c4dfff66');
  for(let j=0;j<4;j++)dot(w*(.18+j*.64/3),h*.828,2+j*.65,'#bedfff');
  ctx.restore()
 }
}
function colour(){
 const open=progress(.19,.666),move=progress(.18,1.67);
 ctx.save();ctx.beginPath();
 const x=w*mix(.643,.5,open),y=h*mix(m?.492:.415,.5,open);
 ctx.ellipse(x,y,open*w*.74,open*h*(m?.8:1.2),0,0,2*pi);ctx.clip();
 film(ctx,fire,1.17-.16*move,m?.542:.6,.44);
 const appearance=progress(.55,.87)*(1-progress(1.12,1.43));
 if(!appearance){ctx.restore();return}
 ctx.globalAlpha=appearance;
 const word='HDR10',W=w*(.88+.16*(1-appearance)),H=h*(.75+.15*(1-appearance));
 const seam=w*(.945-.13*progress(.66,1.45));
 ctx.save();ctx.beginPath();ctx.rect(0,0,seam,h);ctx.clip();
 letters(ctx,word,w*.5,h*(m?.64:.5),W,H);
 ctx.fillStyle='#fffbf0';ctx.fillText(word,0,0);ctx.restore();
 ctx.save();const k=letters(ctx,word,w*.5,h*(m?.64:.5),W,H);
 ctx.lineWidth=(m?1.35:2.25)/k;ctx.strokeStyle='#fff9ed';ctx.strokeText(word,0,0);ctx.restore();
 ctx.restore()
}
function sound(){
 const arrive=progress(1.36,1.84),expand=progress(2.1,2.91),unpack=progress(3.23,3.99);
 const cx=w*.5,cy=h*.49;
 // The aperture expands from the zero in HDR10. Its two edges become the surround field.
 const origin=mix(.847,.5,arrive),radius=arrive*(.82+.11*expand);
 ctx.save();ctx.beginPath();ctx.ellipse(w*origin,h*mix(m?.64:.5,.49,arrive),w*radius,h*radius*.99,0,0,2*pi);ctx.clip();
 ctx.fillStyle=dark;ctx.fillRect(0,0,w,h);
 const X=mix(.56,.68,expand),z=1.18-.14*expand+.06*unpack;
 film(ctx,space,z,X,.45);
 if(expand>0){
  // The two paths meet in the colonnade.
  const band=ease((expand-.12)/.85);
  ctx.save();ctx.beginPath();
  ctx.ellipse(w*.626,h*.61,w*.8*band,h*.945*band,0,0,2*pi);ctx.clip();
  film(ctx,bridge,1.1-.095*band,m?.28:.48,.32);
  ctx.restore()
 }
 ctx.fillStyle='rgba(7,10,23,'+(.25+.115*expand)+')';ctx.fillRect(0,0,w,h);
 if(expand<1){
  ctx.save();ctx.globalAlpha=progress(1.62,1.9)*(1-progress(2.15,2.54));
  const scale=1+.33*(1-arrive)+.44*expand;
  letters(ctx,'5.1',cx,cy,(m?.57:.4)*w*scale,.55*h*scale);
  ctx.fillStyle='#fff7e8';ctx.fillText('5.1',0,0);ctx.restore()
 }
 ctx.restore();
 if(arrive<.37)return;
 const peel=progress(2.08,2.87),join=progress(2.51,3.13);
 ctx.save();ctx.globalAlpha=progress(1.41,1.93)*(1-progress(3.18,3.68));
 // Six channel positions follow arcs. The two arcs unroll directly into the room clock.
 const C=['#aadfff','#ffbf91'],L=[['L','C','R'],['Ls','LFE','Rs']];
 function point(j,k){
  const a=pi*(1.02-k*1.04),sign=j?1:-1;
  const xx=cx+w*(m?.433:.414)*Math.cos(a);
  const yy=cy+h*.402*sign*Math.sin(a);
  const bend=1-ease((k-.09)/.56);
  return [mix(xx,w*(.042+.916*k),peel),mix(yy,h*((m?.604:.61)+sign*.209*bend),peel)]
 }
 for(let j=0;j<2;j++){
  line(Array.from({length:101},(_,k)=>point(j,k/100)),C[j]+'ee',m?1.45:1.8);
  for(let k=0;k<3;k++){
   const pos=mix(.19+.31*k+.032*(t-2),mix(.133+.054*j,.63755,join),peel);
   const [x,y]=point(j,pos);
   dot(x,y,m?8:10,C[j]+'28');dot(x,y,m?3:4,C[j]);
   ctx.save();ctx.globalAlpha=t>=1.68&&t<2.24?1:0;
   const ly=Math.max(12,Math.min(h-12,y+(j?1:-1)*(m?17:20)));
   const rw=L[j][k]==='LFE'?22:15;
   ctx.fillStyle='#100f1cdc';ctx.beginPath();ctx.roundRect(x-rw,ly-11,rw*2,22,8);ctx.fill();
   label(L[j][k],x,ly,m?14:16,'center','#fff');ctx.restore()
  }
 }
 if(peel>0){
  ctx.save();ctx.globalAlpha*=progress(2.56,2.86);
  const x=w*.626;
  line([[x,h*.49],[x,h*.73]],'#ffffffe0');dot(x,h*.61,4,'white');
  label('Room clock',x,h*.79,m?13:16);
  ctx.save();letters(ctx,'In sync',w*(m?.5:.59),h*(m?.218:.28),w*(m?.68:.49),h*(m?.255:.32),true);
  ctx.fillStyle='#fff7ec';ctx.fillText('In sync',0,0);ctx.restore();ctx.restore()
 }
 ctx.restore()
}
function paint(){
 queued=false;
 const W=canvas.clientWidth,H=canvas.clientHeight;
 if(!host.classList.contains('moving')||!W||!H)return;
 const r=host.getBoundingClientRect(),height=pin.offsetHeight,travel=r.height-height;
 const p=clamp(-r.top/travel),entry=1-clamp(r.top/height),exit=clamp((-r.top-travel)/height);
 const key=[W,H,p,entry,exit,devicePixelRatio].join('/');
 if(last===key)return;last=key;
 w=W;h=H;m=narrow.matches;d=Math.min(devicePixelRatio,1.7,Math.sqrt(2900000/(w*h)));
 if(canvas.width!==Math.round(w*d)||canvas.height!==Math.round(h*d)){
  canvas.width=plate.width=Math.round(w*d);canvas.height=plate.height=Math.round(h*d)
 }
 ctx.setTransform(d,0,0,d,0,0);ink.setTransform(d,0,0,d,0,0);
 ctx.fillStyle=dark;ctx.fillRect(0,0,w+1,h+1);
 t=p*4.22-.11-.55*(1-entry);
 const iris=ease(entry/.71),margin=(m?15:26)*(1-iris);
 const upper=0;
 const radius=(1-iris)*(m?34:65);
 pin.style.clipPath='inset('+upper+'% '+margin+'% 0 round '+radius+'px)';
 pin.querySelector('.film-top').style.transform='translateY('+(1-iris)*8+'px) scale('+(1-(m?.29:.51)*(1-iris))+')';
 
 
 if(t<.67)picture();
 if(t>.19&&t<1.88)colour();
 if(t>1.19&&t<3.89)sound();
 const split=progress(3.17,3.89);
 if(split){
  ctx.fillStyle='rgba(11,9,11,'+split+')';ctx.fillRect(0,0,w,h);
 }
 const words=pin.querySelector('.film-words');
 const leave=ease((exit-.075)/.04);
 const body=cards[4].querySelector('p');
 const compactExit=m&&exit>.09&&exit<.16;
 const dy=compactExit?leave*12+Math.max(0,exit-.108)*height*2.25:leave*12;
 words.style.translate='0 '+dy+'px';
 let show=exit<=(m?.147:.105);
 let keepBody=true;
 if(compactExit){
  // Hold each line group only while it fits above the incoming paper.
  const paper=height*(1-exit)*(1-ease((exit-.095)/.159));
  const top=words.getBoundingClientRect().top;
  keepBody=top+body.offsetTop+body.offsetHeight+16<=paper;
  const heading=cards[4].querySelector('h3');
  show=show&&top+heading.offsetTop+heading.offsetHeight+12<=paper;
 }
 body.style.opacity=keepBody?'1':'0';
 words.style.opacity=show?1:0;
 pin.querySelector('.film-top').style.opacity=1-ease(exit/.085);
 pin.querySelector('.film-foot').style.visibility=exit>.055?'hidden':'visible';
 const n=Math.max(0,Math.min(4,Math.round(t)));
 if(n!==active){
  cards.forEach((el,j)=>{el.style.visibility=j===n?'visible':'hidden'});
  active=n
 }
 const drift=clamp(t/4)*4-n;
 cards[n].style.transform='translateY('+(-Math.sign(drift)*ease((Math.abs(drift)-.24)/.26)*11)+'px)';
 cards[n].style.opacity=1-.08*ease((Math.abs(drift)-.27)/.23);
 const warmth=progress(.24,.87)-progress(1.36,1.96)+.84*progress(3.34,4.11);
 host.style.setProperty('--light','rgb('+mix(183,255,warmth)+','+mix(222,191,warmth)+','+mix(255,147,warmth)+')');
 meter.style.transform='scaleX('+(.05+.95*p)+')'
}
function schedule(){Motion.request()}
const reader=pin.querySelector('.film-words').cloneNode(true);
reader.className='film-transcript';reader.hidden=true;host.append(reader);
function setup(){
 last='';active=-1;
 const previous=host.classList.contains('moving');
 const r=host.getBoundingClientRect(),ratio=-r.top/Math.max(1,r.height-pin.offsetHeight);
 const below=r.bottom<=innerHeight+1;
 host.classList.remove('moving');
 cards[4].querySelector('p').style.removeProperty('opacity');cards.forEach(el=>el.removeAttribute('style'));reader.hidden=true;pin.querySelector('.film-words').removeAttribute('aria-hidden');
 pin.querySelectorAll('.film-top,.film-words,.film-foot').forEach(x=>x.removeAttribute('style'));
 pin.removeAttribute('style');
 if(still.matches||!ctx||!ready||innerHeight<530||(narrow.matches&&innerHeight<650)){Motion.request();return}
 host.classList.add('moving');
 if(cards.some(el=>el.scrollHeight>el.clientHeight+1)){host.classList.remove('moving');return}
 reader.hidden=false;pin.querySelector('.film-words').setAttribute('aria-hidden','true');
 if(previous&&ratio>=0&&ratio<=1&&!below&&Math.abs(r.height-host.offsetHeight)>1)
   scrollTo(0,scrollY+host.getBoundingClientRect().top+ratio*(host.offsetHeight-pin.offsetHeight));
 Motion.request();paint()
}
Motion.add(paint);
window.addEventListener('resize',setup);window.addEventListener('pageshow',setup);
still.addEventListener('change',setup);
new ResizeObserver(schedule).observe(document.getElementById('compare'));
Promise.all([snow.decode(),fire.decode(),space.decode(),bridge.decode(),document.fonts.load('650 100px Instrument')]).then(()=>{ready=true;setup()}).catch(()=>host.classList.remove('moving'))
})();
