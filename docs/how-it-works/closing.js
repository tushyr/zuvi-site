import bind from './copy.js'
const $=s=>document.querySelector(s),ev=$('.ev'),pin=$('.pin'),root=$('.bring'),kind=document.body.dataset.end
const dialogHost=$('#evPortal'),dialogRoot=dialogHost.attachShadow({mode:'open'})
dialogRoot.append(dialogHost.querySelector('template').content)
const get=s=>dialogRoot.querySelector(s),d=get('dialog')
bind(get)
$('.evDownload').onclick=()=>{d.showModal();document.documentElement.style.overflow='hidden'}
d.onclose=()=>{document.documentElement.style.overflow='';$('.evDownload').focus({preventScroll:true})}
for(const [trigger,action] of [['.evJoin','button.guest'],['.evCredit','.credit']]){
 $(trigger).onclick=()=>{$(action).click();$('dialog').addEventListener('close',()=>$(trigger).focus({preventScroll:true}),{once:true})}
}

import {paper} from './paper.js'


const flat=matchMedia('(prefers-reduced-motion:reduce),(max-height:509px)'),portrait=matchMedia('(max-width:700px),(max-aspect-ratio:4/5)')
const canvas=ev.querySelector('canvas'),c=canvas.getContext('2d')
const im=src=>{let a=new Image;a.src=src;return a}
const film=im('next.webp'),sky=im('1807.webp'),logo=im('/logo.png'),ice=sky
const clamp=v=>Math.min(1,Math.max(0,v)),mix=(x,y,t)=>x+(y-x)*t
function grad(x,y,X,Y,...colors){let g=c.createLinearGradient(x,y,X,Y);colors.forEach((a,i)=>g.addColorStop(i/(colors.length-1),a));return g}
function shine(x,y,a,b,col){c.save();c.translate(x,y);c.scale(a,b);const g=c.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,col);g.addColorStop(1,col.slice(0,7)+'00');c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore()}
function path(d,fill,stroke,width=1){const q=new Path2D(d);if(fill){c.fillStyle=fill;c.fill(q)}if(stroke){c.lineWidth=width;c.strokeStyle=stroke;c.stroke(q)}return q}
function box(x,y,w,h,col,r=0){c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=col;c.fill()}
function photo(im,x,y,w,h,fx=.5,fy=.5){if(!im.naturalWidth)return;const k=Math.max(w/im.naturalWidth,h/im.naturalHeight);c.save();c.beginPath();c.rect(x,y,w,h);c.clip();c.drawImage(im,x+(w-im.naturalWidth*k)*fx,y+(h-im.naturalHeight*k)*fy,k*im.naturalWidth,k*im.naturalHeight);c.restore()}
function type(text,x,y,font,col,align='center'){c.fillStyle=col;c.font=font;c.textAlign=align;c.fillText(text,x,y)}
let seed=1951
function rand(){seed=(seed*16807)%2147483647;return seed/2147483647}
const grain=document.createElement('canvas');grain.width=grain.height=144
const gc=grain.getContext('2d'),pix=gc.createImageData(144,144)
for(let i=0;i<pix.data.length;i+=4){pix.data[i]=pix.data[i+1]=pix.data[i+2]=rand()*255;pix.data[i+3]=17}
gc.putImageData(pix,0,0)
// Only the desk behind the paper is theme-dependent.
const nightDesk=matchMedia('(prefers-color-scheme: dark)')
const texture=c.createPattern(grain,'repeat')
let raf=0,prev='',hover=0,target=0
function draw(){
 raf=0
 if(flat.matches){if(ev.parentNode===pin)dialogHost.before(ev)}
 else if(ev.parentNode!==pin)pin.append(ev)
 const h=ev.offsetHeight||pin.offsetHeight,w=ev.offsetWidth||pin.offsetWidth,m=portrait.matches
 if(!w||!h)return
 const p=flat.matches?1:clamp((-root.getBoundingClientRect().top/h-journey.prepare-journey.send)/journey.finish)
 const s=(a,b)=>{const x=clamp((p-a)/(b-a));return x*x*(3-2*x)}
 const send=$('.send')
 send.inert=!flat.matches&&p>.0009
 send.style.opacity=flat.matches?'':1-s(.026,.129)
 ev.style.visibility=p>.0009?'visible':'hidden'
 if(p<=.0009){prev='';return}
 if(!flat.matches&&Math.abs(target-hover)>.01){hover+=.135*(target-hover);request()}else hover=flat.matches?0:target
 const key=[p,w,h,m,hover,flat.matches].join()
 if(key===prev)return;prev=key
 const dpi=Math.min(Math.max(devicePixelRatio,m?1.7:1),2,2500/w)
 if(canvas.width!==Math.round(w*dpi)||canvas.height!==Math.round(h*dpi)){canvas.width=Math.round(w*dpi);canvas.height=Math.round(h*dpi)}
 ev.style.background='transparent'
 c.setTransform(dpi,0,0,dpi,0,0);c.clearRect(0,0,w,h);c.save();seed=852
 const open=s(.001,.123)
 c.globalAlpha=open
 box(0,0,w,h,kind==='a1'?(nightDesk.matches?grad(0,0,w,h,'#0c0f16','#1c1b2b'):grad(0,0,w,h,'#fffcf4','#f2e6d6')):grad(0,0,0,h,'#210f2b','#602543','#25122c'))
 c.globalAlpha=1
 const sw=m?Math.min(.89*w,h*.536):1356*Math.min(.79*w/1356,.647*h/685),sy=h*(m?.298:.278),sh=h*.89-sy-(m?Math.min(sw*.93,h*.413):sw*.2013)
 const start=[(w-sw)/2,sy,sw,sh]
 const api={kind,c,w,h,m,p,s,mix,rand,grad,box,path,photo,shine,type,logo,film,sky,ice,texture,start,hover}
 paper(api)
 c.restore()
 c.globalAlpha=.51*open;box(0,0,w,h,texture);c.globalAlpha=1
 for(const [sel,t] of [['.evWords',kind==='a2'?s(.15,.38):Number(p>=(m?.122:.177))],['.evActions',Number(p>=.56)],['.evCredit',Number(p>=.70)]]){
 const el=ev.querySelector(sel);el.style.opacity=t;el.style.transform='translateY('+(1-t)*h*.042+'px)';el.inert=t<.55;if(sel==='.evWords'){
   const lift=s(m?.115:.17,m?.197:.251)
   el.style.transform='translateY('+((1-lift)*h*.019)+'px) scale('+(.985+.015*lift)+')'
   el.firstElementChild.style.transform='translateY('+(-7*(1-t))+'px)'
   el.lastElementChild.style.opacity=Number(p>=.192)
  }else if(sel==='.evActions'){
   // The controls share one paint, pointer and keyboard boundary in both directions.
   el.hidden=!t
   el.style.transform='none'
  }
 }
}
function request(){if(!raf)raf=requestAnimationFrame(draw)}
for(const e of ['resize','scroll','pageshow'])addEventListener(e,request,{passive:true})
for(const e of ['pointerenter','pointerleave','focus','blur'])$('.evDownload').addEventListener(e,()=>{target=+(e==='focus'||e==='pointerenter');request()})
flat.addEventListener('change',request)
function refresh(){prev='';request()}
nightDesk.addEventListener('change',refresh)
new ResizeObserver(refresh).observe(ev)
Promise.allSettled([sky.decode(),ice.decode(),film.decode(),logo.decode(),document.fonts.load('100px House'),document.fonts.ready]).then(refresh)
draw()
journey.closingReady=true
