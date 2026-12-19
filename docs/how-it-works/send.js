(()=>{
const $=s=>document.querySelector(s),scene=$('.send'),root=$('.bring')
const pin=$('.pin'),visual=$('.visual'),telling=$('.telling'),guard=$('.guard')
const still=matchMedia('(prefers-reduced-motion:reduce),(max-height:509px)'),small=matchMedia('(max-width:700px),(max-aspect-ratio:4/5)')
const film=document.createElement('img')
film.src='next.webp';film.alt='';film.style.cssText='position:absolute;object-fit:cover;pointer-events:none'
$('.objects').prepend(film)
for(const el of document.querySelectorAll('.safety'))el.onclick=()=>{$('button.guest').click();$('dialog').addEventListener('close',()=>el.focus({preventScroll:true}),{once:true})}
const unit=x=>Math.max(0,Math.min(1,x)),mix=(a,z,t)=>a.map((v,i)=>v+(z[i]-v)*t),px=x=>x+'px'
function rect(el,[x,y,w,h]){Object.assign(el.style,{left:px(x),top:px(y),width:px(w),height:px(h)})}
let raf=0
function render(){
 raf=0
 const w=pin.offsetWidth,h=pin.offsetHeight,m=small.matches
 const p=still.matches?0:unit((-root.getBoundingClientRect().top/h-journey.prepare)/journey.send)
 const s=(a,z)=>{const v=unit((p-a)/(z-a));return v*v*(3-2*v)}
 const intro=s(0,.188),turn=s(.425,.758),end=s(.686,.759)
 scene.classList.toggle('live',p>0)
 for(const el of [$('.legend'),$('.narrative')]){
 el.style.opacity=Number(p<.055);el.inert=p>=.055
 }
 if(!p){visual.style.opacity='';visual.style.clipPath='';return}
 $('.stepLabel').style.opacity=Number(p<.055);const phase=p<.249?0:p<.615?1:2
 scene.querySelectorAll('.script p').forEach((e,i)=>e.classList.toggle('on',i===phase))
 guard.firstElementChild.textContent=phase===2?'Guest browser preview':'Invitation preview'
 guard.style.opacity=Number(p>=.12);guard.inert=p<.12
 telling.style.opacity=Number(p>=.092)
 telling.style.transform='translateY('+px(20*(1-intro))+')'
 const benefits=scene.querySelector('.benefits')
 benefits.style.opacity=Number(end>=.5);benefits.style.transform='translateY('+px((1-end)*13)+')'
 const k=Math.min(.79*w/1356,.647*h/685),fw=1356*k,fh=685*k,aw=Math.min(.89*w,h*.536)
 const box=m?[(w-aw)/2,.287*h,aw,.598*h]:[(w-fw)/2,.5745*h-fh/2,fw,fh]
 const [x,y,width,height]=box

 const frame=m?[x,y,width,height*.432]:[x+99*k,y+190*k,647*k,401*k]
 const target=m?[x,h*.298,width,h*.298]:[x,h*.278,width*.611,h*.595]
 const ticket=m?[x,h*.596,width,h*.294]:[x+target[2],target[1],width-target[2],target[3]]
 const lastH=m?Math.min(width*.93,h*.413):width*.2013
 const full=[x,target[1],width,h*.89-target[1]-lastH]
 const card=[x,h*.89-lastH,width,lastH]
 const stillFrame=mix(mix(frame,target,intro),full,turn)
 const fill=Math.sin(Math.PI*s(.411,.74))
 stillFrame[m?3:2]+=fill*(m?.21*h:.24*width)
 rect(film,stillFrame)
 film.style.borderRadius=m?'12px 12px 0 0':('13px '+13*turn+'px 0 '+13*(1-turn)+'px')
 film.style.opacity=s(.006,.123);film.style.objectPosition=m?'61% 52%':'52% 54%'
 const trim=s(.005,.129)
 visual.style.clipPath='inset('+px(y*trim)+' '+px((w-x-width+width*.44)*trim)+' '+px((h-y-height)*trim)+' '+px(x*trim)+' round 12px)'
 if(m)visual.style.clipPath='inset('+px(y*trim)+' 0 '+px((h-y-height+height*.6)*trim)+' 0)'
 visual.style.opacity=1-s(.11,.142)
 const from=m?[x,y+height*.55,width,height*.4]:[x+806*k,y+315*k,width*.31,height*.32]
 const pass=$('.pass')
 rect(pass,mix(mix(from,ticket,intro),card,s(.514,.628)))
 pass.style.clipPath='none';pass.style.opacity=s(.075,.149)
 $('.leaf').style.transform='rotateX('+(-180*s(.424,.725))+'deg)'
 $('.ink34').style.opacity=1-s(.564,.578)

}
function request(){if(!raf)raf=requestAnimationFrame(render)}
addEventListener('scroll',request,{passive:true});addEventListener('resize',request);still.addEventListener('change',request);render()
})()
journey.sendReady=true
