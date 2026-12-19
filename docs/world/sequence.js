(()=>{
const host=document.getElementById('cinema-motion')
if(!host.shadowRoot)host.attachShadow({mode:'open'}).append(host.querySelector('template').content)
const $=s=>host.shadowRoot.querySelector(s)
const section=$('.world'),screen=$('.screen'),origin=$('.origin'),pair=$('.pair')
const first=$('.one'),second=$('.two'),shared=$('.union'),core=shared.firstElementChild
const sunset=$('.horizon'),last=$('.last'),lines=[...$('.story').children]
const reduce=matchMedia('(prefers-reduced-motion:reduce)'),portrait=matchMedia('(orientation:portrait)')
const clamp=x=>Math.max(0,Math.min(x,1))
let pending=0,previous=""
function compose(){
 pending=0
 if(reduce.matches)return
 const bounds=section.getBoundingClientRect(),h=screen.clientHeight,w=screen.clientWidth
 if(!h||!w)return
 const p=clamp(-bounds.top/Math.max(1,bounds.height-h))
 const phone=portrait.matches
 const signature=[p,w,h,phone].join('/')
 if(signature===previous)return
 previous=signature
 function ease(a,b){
  const t=clamp((p-a)/(b-a))
  return t*t*(3-2*t)
 }
 const open=ease(.085,.26),arrival=ease(.115,.285)
 const meet=ease(.395,.59),expand=ease(.53,.68)
 const margin=(phone?.154:.179)*open*(1-expand)
 const inset='inset('+margin*100+'% 0)'
 origin.style.clipPath=inset
 origin.style.opacity=1-ease(.195,.287)
 origin.querySelector('picture').style.transform='scale('+(1+.058*open)+')'
 // Clear the full lines before the aperture narrows across their baselines.
 origin.querySelector('h2').style.opacity=1-ease(.025,.117)
 origin.querySelector('span').style.transform='translateY('+(-ease(.02,.12)*12)+'px)'
 origin.querySelector('em').style.transform='translateY('+(ease(.02,.12)*12)+'px)'
 pair.style.visibility=p>=.907?'hidden':'visible'
 // The two edges also bound the shared frame. Their intersection grows
 // continuously, with no swap between the two portraits and the next scene.
 const band=1-2*margin
 const range=phone?band:1
 const edge0=(1-range)/2
 const tip=edge0+range*(.481*arrival+.476*meet+.34*expand)
 const across=(phone?1.08:1.12)*(.65+.35*arrival)+meet*.18+expand*.36
 function mask(flip){
  const center=flip?1.12:-.12
  const reach=tip+.12
  return phone?'ellipse('+across*w+'px '+reach*h+'px at 50% '+center*h+'px)':
   'ellipse('+reach*w+'px '+across*h+'px at '+center*w+'px 50%)'
 }
 const left=mask(false),right=mask(true)
 pair.style.clipPath=inset
 first.style.clipPath=shared.style.clipPath=left
 second.style.clipPath=core.style.clipPath=right
 for(const [i,el] of [first,second].entries()){
  const pic=el.firstElementChild
  const travel=(i?1:-1)*(.09*(1-arrival)+(phone?0:.053)*arrival-.025*meet)
  if(phone){
   pic.style.height=(.5-margin+.065)*100+'%'
   pic.style[i?'bottom':'top']=margin*100+'%'
  }else{
   pic.style.height=band*100+'%'
   pic.style.top=margin*100+'%'
   pic.style.bottom=''
  }
  pic.style.transform=(phone?'translateY(':'translateX(')+(travel*100)+'%) scale('+(1.055-.055*arrival+.03*meet)+')'
 }
 // Give portrait artwork a bounded image area and keep the copy on paper.
 const art=core.firstElementChild
 const depth=phone?Math.min(.615,1.13*w/h):1
 // Hold image behind both arcs until the mono perspectives have cleared.
 const release=ease(.535,.658)
 const cover=phone?Math.max(depth,.64):1
 const height=cover+(depth-cover)*release
 art.style.height=(phone?height*100:100)+'%'
 first.style.opacity=second.style.opacity=1-ease(.512,.549)
 art.style.top=phone?(1-release)*(.50-cover*.5)*100+'%':'0'
 art.style.transform='scale('+(1.085-.085*expand)+')'
 function reveal(el,start,end,y){
  const enter=ease(start,start+.056),exit=ease(end,end+.052)
  el.style.top=y*100+'%'
  el.style.opacity=enter*(1-exit)
  el.style.transform='translateY('+(-50+(1-enter)*16-exit*16)+'%)'
 }
 reveal(lines[0],.222,.433,phone?.077:.09)
 reveal(lines[1],.254,.473,phone?.923:.91)
 reveal(lines[2],phone?.618:.626,phone?.765:.74,phone?(depth+1)*.49:.51)
 const change=ease(.806,.906),settle=ease(.905,.995)
 const paper=phone?.298:.36
 const edge=(1-change)*50
 const wipe=depth*ease(.806,.862)+(1-depth)*ease(.862,.906)
 sunset.style.clipPath=phone?'inset(0 0 '+(1-wipe)*100+'% 0)':'inset('+edge+'% 0)'
 const image=sunset.firstElementChild
 image.style.width=(100-10*settle)+'%'
 image.style.height=(100-(paper+.05)*100*settle)+'%'
 image.style.left=image.style.top=5*settle+'%'
 last.style.bottom=paper*settle*50+'%'
 last.style.opacity=ease(.919,.99)
}
function queue(){if(!pending&&!reduce.matches)pending=requestAnimationFrame(compose)}
function setup(){
 previous=""
 section.classList.toggle('moving',!reduce.matches)
 if(reduce.matches)section.querySelectorAll('[style]').forEach(el=>el.removeAttribute('style'))
 else compose()
}
setup()
// Keep the first frame of a jump independent of asynchronous observer delivery.
addEventListener('scroll',queue,{passive:true})
addEventListener('resize',queue)
addEventListener('pageshow',queue)
new ResizeObserver(queue).observe(screen)
reduce.addEventListener('change',setup)
})()

