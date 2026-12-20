(()=>{
const host=document.getElementById('compare')
if(!host.shadowRoot)host.attachShadow({mode:'open'}).append(host.querySelector('template').content)
const root=host.shadowRoot,body=root.querySelector('.final')
const $=s=>root.querySelector(s),stage=$('.stage'),main=$('.track'),last=$('.last'),sky=$('.sky'),end=$('.end')
const reduce=matchMedia('(prefers-reduced-motion:reduce)')
const mix=(a,b,x)=>a+(b-a)*x, clamp=x=>Math.min(1,Math.max(0,x))
let raf=0
function draw(){
 raf=0
 if(!body.classList.contains('run'))return
 const w=stage.clientWidth,h=stage.clientHeight,m=h>w
 const travel=main.offsetHeight-Math.max(h,document.documentElement.clientHeight)
 const p=clamp(-main.getBoundingClientRect().top/Math.max(1,travel))
 const visible=main.getBoundingClientRect().top<=.5
 stage.style.visibility=visible?'visible':'hidden'
 if(!visible){end.style.visibility='hidden';end.inert=true;return}
 function t(a,b){const x=clamp((p-a)/(b-a));return x*x*(3-2*x)}
 function box(el,x,y,width,height){
  Object.assign(el.style,{left:x+'%',top:y+'%',width:width+'%',height:height+'%'})
 }
 const open=t(0,.182),join=t(.362,.517),split=open*(1-join),finish=t(.706,.958)
 const intro=t(0,.123)
 last.style.opacity=1-intro
 last.style.translate='0 '+intro*26+'px'
 end.inert=p<.875
 end.style.visibility=p<=.706?'hidden':'visible'
 // Two windows into the same sunset. Interpolate both towards a common crop.
 const band=mix(m?65.2:59,100,join), outer=5*(1-join)
 for(const [i,el] of [sky,$('.right')].entries()){
   const width=m?100-2*outer:mix(50-outer,i?23:20,split)
   const hh=m?mix(band/2,i?30:26,split):mix(band,i?89:78,split)
   const left=i?100-outer-width:outer
   const top=m?mix(outer+i*band/2,i?66:4,split):mix(outer,i?6:12,split)
   box(el,left,top,width,hh)
   const ww=w*width/100,hhpx=h*hh/100,aspect=2048/872
   const totalW=w*(1-2*outer/100),totalH=band*h/100
   const whole=Math.max(totalW,totalH*aspect)
   const zoom=Math.max(ww,hhpx*aspect,mix(whole,m?ww*1.68:ww,split))
   const startX=(totalW-whole)*(m?mix(.77,.225,join):mix(.5,.27,join))-(m?0:i*totalW*.5)
   const x=mix(startX,ww*.5-zoom*(i?.73:.20),split)
   const startY=(totalH-whole/aspect)*(m?.5:.43)-(m?i*totalH*.5:0)
   const yy=mix(startY,(hhpx-zoom/aspect)*.4,split)
   el.style.backgroundSize=zoom+'px auto'
   el.style.backgroundPosition=Math.max(ww-zoom,Math.min(0,x))+'px '+Math.max(hhpx-zoom/aspect,Math.min(0,yy))+'px'
   if(i){if(m)el.style.top='calc('+top+'% - .45px)';else el.style.left='calc('+left+'% - .45px)'}
 }
 stage.style.backgroundColor='rgb('+[248,247,242].map((v,i)=>mix(v,[12,13,17][i],t(.362,.445)))+')'
 const h1=$('.between h1')
 ;[...h1.children].forEach((line,i)=>settle(line,t(.182+i*.014,.231+i*.014),t(.298+i*.009,.343+i*.009)))
 const r=$('.reveal'),title=$('.reveal h1'),ink=t(.374,.49)
 sky.style.opacity=$('.right').style.opacity=ink===1?0:1
 $('.utility').style.opacity=t(.91,.976)
 r.style.backgroundColor='rgba(var(--reveal-rgb,12,13,17),'+ink+')'
 title.style.opacity=t(.492,.539)*(1-t(.735,.812))
 title.style.transform='scale('+(1+.32*(1-ink))+')'
 title.style.backgroundPosition='left '+mix(0,9,t(.45,.769))+'%'
 function settle(el,enter,leave=0){
  el.style.opacity=enter*(1-leave)
  el.style.translate='0 '+((1-enter)*18-leave*13)+'px'
 }
 settle(r.firstElementChild,t(.401,.466),t(.719,.794))
 settle(r.lastElementChild,t(.515,.61),t(.705,.755))
 r.style.translate='0 '+(-finish*12)+'%'
 end.style.setProperty('--curtain','linear-gradient(to bottom, transparent '+(100-finish*126)+'%, black '+(126-finish*126)+'%)')
 end.style.setProperty('--focus','58% '+(50+15*(1-finish))+'%')
 settle($('.end h2'),t(.839,.917))
 settle($('.action'),t(.89,.963))
}
function queue(){if(!raf)raf=requestAnimationFrame(draw)}
function setup(){
 body.classList.toggle('run',!reduce.matches&&!body.classList.contains('still')&&innerHeight>=550&&innerWidth>=310)
 host.classList.toggle('joined',body.classList.contains('run'))
 stage.querySelectorAll('[style]').forEach(e=>e.removeAttribute('style'))
 stage.removeAttribute('style')
 end.inert=false
 draw()
}
const skip=document.createElement('a')
skip.className='skip'
skip.href='#download'
skip.textContent='Skip to download'
body.prepend(skip)
skip.onclick=e=>{
 e.preventDefault()
 scrollTo(0,document.documentElement.scrollHeight)
 draw()
 $('#download').focus({preventScroll:true})
}
setup()
addEventListener('scroll',queue,{passive:true})
addEventListener('pageshow',queue)
addEventListener('resize',setup)
reduce.addEventListener('change',setup)
new ResizeObserver(queue).observe(stage)
const d=$('dialog')
function show(credits){
 $('#options').hidden=credits
 $('#attribution').hidden=!credits
 d.setAttribute('aria-label',credits?'Film credits':'Download Zuvi')
 d.removeAttribute('aria-labelledby')
 d.showModal()
 document.documentElement.style.overflow='hidden'
}
d.onclose=()=>{document.documentElement.style.overflow=''}
function legacyDownload(){
 if(location.hash!=='#downloads')return
 skip.click()
 show(false)
}
addEventListener('hashchange',legacyDownload)
addEventListener('load',legacyDownload)
$('#download').onclick=()=>show(false)
$('#credits').onclick=()=>show(true)
$('#copy').onclick=async()=>{
 try{await navigator.clipboard.writeText('https://getzuvi.in/download/');$('output').textContent='Link copied · getzuvi.in/download/'}
 catch{$('output').textContent='https://getzuvi.in/download/';const range=document.createRange();range.selectNodeContents($('output'));getSelection().removeAllRanges();getSelection().addRange(range)}
}
})()

