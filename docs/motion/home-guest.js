(()=>{
const root=document.querySelector('#players'),q=s=>root.querySelector(s)
const v=q('video'),canvas=q('canvas'),ctx=canvas.getContext('2d')
const deck=q('.deck'),play=q('#play'),seek=q('#seek'),cc=q('#cc'),pair=q('#pair'),panel=q('#options'),expand=q('#expand'),status=q('small')
const duration=q('#duration')
const prefs=[...q('#options').querySelectorAll('.prefs')],seats=[...root.querySelectorAll('.seat')]
const reduced=matchMedia('(prefers-reduced-motion:reduce)')
const src=()=>'/film/park-'+(innerWidth<=740||navigator.connection?.saveData?880:1600)+'.mp4'
const lines={en:['Punch, of course.','I thought he was dead.','He’s only pretending.','To teach her a lesson.'],fr:['Polichinelle, bien sûr.','Je le croyais mort.','Il fait semblant.','Pour lui donner une leçon.']}
let manual=false,split=false,failed=false,raf,timer,scrollFrame,delay

function dual(show){
 if(split===show&&pair.title)return
 split=show
 root.classList.toggle('dual',show)
 pair.setAttribute('aria-pressed',show)
 pair.title=show?'Show one screen':'Show both screens'
 pair.setAttribute('aria-label',pair.title)
 seats[1].setAttribute('aria-hidden',!show)
 if(show&&v.readyState>=2&&!failed)paint()
}
function paint(){
 if(v.readyState<2||failed)return
 if(split&&canvas.width!==v.videoWidth){canvas.width=v.videoWidth;canvas.height=v.videoHeight}
 if(split)ctx.drawImage(v,0,0)
 v.hidden=canvas.hidden=false
 root.classList.add('ready')
 update()
}
function update(){
 const t=v.currentTime,d=v.duration,ok=Number.isFinite(d)&&!failed
 const cue=t<.82?0:t<2.1?1:t<3.65?2:3
 const clock=x=>'0:'+String(Math.floor(x+.015)).padStart(2,'0')
 seek.disabled=q('#rewind').disabled=q('#forward').disabled=!ok
 if(ok){

  seek.max=d;seek.value=t;seek.style.setProperty('--at',100*t/d+'%')
  seek.setAttribute('aria-valuetext',t.toFixed(1)+' of '+d.toFixed(1)+' seconds')
 }
 const stamp=clock(t)
 if(ok && duration.textContent!==clock(Math.round(d)))duration.textContent=clock(Math.round(d))
 if(q('#time').textContent!==stamp)q('#time').textContent=stamp
 seats.forEach((s,i)=>{
  const lang=prefs[i].querySelector('select').value,sub=s.querySelector('.subtitle6')
  const line=split&&lines[lang]?.[cue]||''
  const label=lang==='en'?'English':lang==='fr'?'Français':'Captions off'
  if(stamps[i].textContent!==label)stamps[i].textContent=label
  if(sub.textContent!==line){sub.textContent=line;sub.lang=lang}
 })
}
function sync(){
 const active=!v.paused&&!v.ended&&!failed
 play.toggleAttribute('data-on',active)
 play.title=failed?'Retry':v.ended?'Replay':active?'Pause':'Play'
 play.setAttribute('aria-label',play.title)
 if(!active){cancel(raf);clearTimeout(delay)}
 update()
}
const frame=v.requestVideoFrameCallback?.bind(v)||requestAnimationFrame
const cancel=v.cancelVideoFrameCallback?.bind(v)||cancelAnimationFrame
function loop(){paint();if(!v.paused&&!failed&&!document.hidden)raf=frame(loop)}
function fail(){
 failed=true;v.pause();clearTimeout(delay)
 status.textContent='Film unavailable. Retry.'
 v.hidden=canvas.hidden=true
 root.classList.remove('ready');sync()
}
function wait(){
 clearTimeout(delay)
 delay=setTimeout(()=>{status.textContent='Loading…';delay=setTimeout(fail,20000)},600)
}
function load(){
 if(!v.src||failed){failed=false;status.textContent='';v.preload='auto';v.src=src();v.load();wait()}
}
const reel = root.closest('.reel')
const portrait = matchMedia('(max-width: 700px) and (orientation: portrait)')

const screens = seats.map(seat => seat.querySelector('.screen'))
const layers = screens.map(screen => screen.querySelectorAll('img, video, canvas'))
const stamps = seats.map(seat => seat.querySelector('.stamp'))
const arrival=q('.arrival')
const arrivalEnd=.34
let lastLayout=''
let override = null

let inView = true

function ease(value, start, end) {
 const x = Math.max(0, Math.min(1, (value-start)/(end-start)))
 return x*x*(3-2*x)
}
function mix(from, to, amount) {
 return from + (to-from)*amount
}
function box(element, left, top, width, height) {
 Object.assign(element.style, {
  left: left+'px', top: top+'px', width: width+'px', height: height+'px'
 })
}
function pane(index, x, y, width, height, imageX=0, imageY=0, imageWidth=width, imageHeight=height) {
 box(seats[index],x,y,width,height)
 for(const layer of layers[index])box(layer,imageX,imageY,imageWidth,imageHeight)
}

// On phones the guest rises from below, keeping the actors' faces at the top of each crop.
function divide(w,h,p,mobile) {
 const open = ease(p,.15,.82)
 const zoom = 1 + .045*ease(p,0,.27)*(1-open)
 const dx = w*(zoom-1)/2
 const dy = h*(zoom-1)/2
 if(mobile){
  const half = (h-10)/2
  const hostH = mix(h,half,open)
  pane(0,0,0,w,hostH,-dx,-dy,w*zoom,hostH*zoom)
  pane(1,0,h-half*open,w,half*open,0,0,w,half)
  return
 }
 // The two desktop crops begin with a common optical center.
 const gap = open*Math.min(28,w*.018)
 const half = (w-gap)/2
 const filmW = mix(w*zoom,half,open)
 pane(0,0,0,half,h,-dx,-dy,filmW,h*zoom)
 pane(1,w-half,0,half,h,half-filmW+dx,-dy,filmW,h*zoom)
}

// Reveal a second, already framed image through the space vacated by the host.
function arrange(w,h,p,mobile) {
 const room = ease(p,arrivalEnd,.735)
 const gap = Math.min(38,w*.03)
 const hostTop = Math.min(h*.18,86)*ease(p,.22,.62)
 const guestTop = Math.min(h*.31,146)
 const guest = seats[1]
 if(mobile){
  const heading = Math.min(36,h*.09)
  const hostY = heading*ease(p,.23,.59)
  const guestHeight = h*.405
  const hostHeight = mix(h-hostY,h*.42,room)
  const hostWidth = mix(w,w*.96,room)
  const reveal = h-hostY-hostHeight-(h*.175-heading)*room
  root.style.setProperty('--rise',(h-hostY-hostHeight)+'px')
  pane(0,0,hostY,hostWidth,hostHeight)
  pane(1,w*.04,h-guestHeight,w*.96,guestHeight)
  screens[1].style.clipPath='inset(0 0 '+Math.max(0,guestHeight-reveal)+'px 0)'
  guest.style.transform='translateY('+Math.max(0,guestHeight-reveal)+'px)'
 }else{
  const hostWidth = mix(w,w*.565,room)
  const guestWidth = w*.435-gap
  const revealed = guestWidth*room
  pane(0,0,hostTop,hostWidth,h-hostTop)
  pane(1,w-guestWidth,guestTop,guestWidth,h-guestTop)
  // Open from the right, keeping both faces near the centre of the aperture.
  guest.style.transform='none'
  screens[1].style.clipPath='inset(0 0 0 '+(guestWidth-revealed)+'px)'
  for(const layer of layers[1])layer.style.left=(guestWidth-revealed)*.35+'px'
 }
}

function follow(){
 scrollFrame=0
 const full = document.fullscreenElement===root || root.classList.contains('theater')
 const mobile = portrait.matches
 const w=root.clientWidth, h=root.clientHeight
 const bounds=reel.getBoundingClientRect()
 const start=bounds.top+scrollY
 const travel=parseFloat(getComputedStyle(reel,'::after').height)||0
 const top=parseFloat(getComputedStyle(root).top)||0
 const progress=Math.min(1,Math.max(0,(start-bounds.top)/Math.max(1,start-top+travel)))
 if(!full&&!reduced.matches&&progress<.74)override=null
 const p=override ?? (full ? Number(split) : reduced.matches ? 1 : progress)
 const paired=p>arrivalEnd
 const phase=full||reduced.matches||override!==null?1:progress
 const docked=!full&&phase>=.785
 root.classList.toggle('timeline-only',docked&&phase<.88)
 const bar=ease(phase,.785,.889),tools=ease(phase,.855,.956)
 const canUse=phase>=.906
 if(!canUse&&!panel.hidden){panel.hidden=true;cc.setAttribute('aria-expanded','false')}
 if(!canUse&&(deck.contains(document.activeElement)||panel.contains(document.activeElement)))play.focus({preventScroll:true})
 deck.inert=!canUse
 root.style.setProperty('--rail',bar)
 root.style.setProperty('--pull',(1-tools)*50+'%')
 root.style.setProperty('--tools',tools)
 root.style.setProperty('--rail-offset',(1-bar)*9+'px')
 root.style.setProperty('--key-offset',(1-tools)*5+'px')
 const layout=[p,w,h,full,mobile,docked].join('/')
 if(layout===lastLayout)return
 lastLayout=layout
 const notice=ease(p,0,.078)*(1-ease(p,.245,arrivalEnd))
 const message=notice>0?'A guest joined from Paris':''
 if(arrival.textContent!==message)arrival.textContent=message
 arrival.style.opacity=notice
 arrival.style.transform='translateY('+(1-notice)*-10+'px)'
 root.classList.toggle('settled',docked)
 root.classList.toggle('editorial',!full)
 root.classList.toggle('joining',p>.04&&!docked)
 if(split!==paired || !pair.title)dual(paired)
 seats[1].style.display=paired?'block':'none'
 seats.forEach((seat,index)=>{
  const labels=index ? ease(p,.671,.788) : ease(p,.57,.722)
  seat.style.setProperty('--labels',labels)
  seat.style.setProperty('--lift',(1-labels)*8+'px')
 })
 if(full){
  seats[1].style.transform='none'
  screens[1].style.clipPath='none'
  divide(w,h,paired?1:0,mobile)
 }else{
  arrange(w,h,p,mobile)
 }
 update()
}
function scroll(){
 if(!scrollFrame)scrollFrame=requestAnimationFrame(follow)
}
addEventListener('scroll',()=>{
 if(scrollY===0 && panel.hidden && !document.fullscreenElement)override=null
},{passive:true})
addEventListener('scroll',follow,{passive:true})
for(const event of ['resize','pageshow','fullscreenchange'])addEventListener(event,scroll,{passive:true})
new ResizeObserver(follow).observe(root)
reduced.addEventListener('change',()=>{
 if(reduced.matches){suspended=false;v.pause()}
 scroll()
})
q('.jump-pair').onclick=()=>{
 if(!reduced.matches){
  const y=reel.getBoundingClientRect().top+scrollY-parseFloat(getComputedStyle(root).top)+parseFloat(getComputedStyle(reel,'::after').height)
  scrollTo({top:y,behavior:'instant'})
 }
 override=null
 follow()
 play.focus({preventScroll:true})
}
function chooseLayout(paired){
 override=paired?1:0
 follow()
}
function hideControls(){
 if(panel.hidden)root.classList.add('rest')
}
function wake(){
 clearTimeout(timer)
 root.classList.remove('rest')
 timer=setTimeout(hideControls,2400)
}
hideControls()
for(const event of ['focusin','click','keydown'])root.addEventListener(event,wake)
root.addEventListener('pointermove',event=>{
 if(event.pointerType==='mouse')wake()
})
root.addEventListener('pointerleave',event=>{
 if(event.pointerType==='mouse')hideControls()
})

// The first pass uses the same muted film and timeline as the interactive demo.
let firstPaint=false
async function startOpening(){
 if(!firstPaint)return
 if(manual||document.hidden||reduced.matches||navigator.connection?.saveData||v.src)return
 const bounds=root.getBoundingClientRect()
 if(bounds.top>=innerHeight+150||bounds.bottom<=-150)return

 load()
 try{
  await v.play()
 }catch(error){

  if(error.name!=='NotAllowedError'&&error.name!=='AbortError')fail()
  sync()
 }
}
// Let the poster paint immediately. Playback and scroll no longer wait for an entrance mask.
requestAnimationFrame(()=>requestAnimationFrame(()=>{firstPaint=true;startOpening()}))

v.defaultMuted=v.muted=true
v.loop=true
play.hidden=false
play.onclick=async()=>{
 manual=true
 suspended=false
 if(!v.paused&&!failed){v.pause();return}
 load();wait()
 if(v.ended||v.duration-v.currentTime<.15)v.currentTime=0
 try{await v.play()}catch(e){if(e.name!=='AbortError')fail()}
}
v.onprogress=()=>{if(!failed&&v.readyState<2)wait()}
v.onerror=fail
v.onloadedmetadata=()=>{update()}
v.onloadeddata=()=>{if(failed)return;clearTimeout(delay);status.textContent='';paint()}
v.onseeked=()=>{if(!failed){clearTimeout(delay);status.textContent='';paint()}}
v.onplaying=()=>{if(document.hidden){v.pause();return}clearTimeout(delay);status.textContent='';cancel(raf);loop();sync();if(manual)wake()}
v.onwaiting=()=>{if(!failed)wait()}
v.onpause=()=>{if(!failed)status.textContent='';sync()};v.onended=sync
v.ontimeupdate=update
seek.oninput=()=>{manual=true;v.currentTime=+seek.value;update()}
q('#rewind').onclick=()=>{manual=true;v.currentTime=Math.max(0,v.currentTime-5);update()}
q('#forward').onclick=()=>{manual=true;v.currentTime=Math.min(v.duration,v.currentTime+2);update()}
pair.onclick=()=>{manual=true;chooseLayout(!split);load();update()}
function settings(open){
 panel.hidden=!open;cc.setAttribute('aria-expanded',open)
 if(open){if(!split)chooseLayout(true);load();update();prefs[0].querySelector('select').focus({preventScroll:true})}
 else cc.focus({preventScroll:true})
}
cc.onclick=()=>settings(panel.hidden)
q('#dismiss').onclick=()=>settings(false)
document.addEventListener('pointerdown',e=>{if(!panel.hidden&&!panel.contains(e.target)&&!cc.contains(e.target))settings(false)})
prefs.forEach((item,i)=>{
 item.querySelector('select').onchange=update
 const size=item.querySelector('button')
 size.onclick=()=>{const big=seats[i].classList.toggle('big');size.setAttribute('aria-pressed',big);size.textContent=big?'A−':'A+'}
})
function resize(){
 const full=document.fullscreenElement===root||root.classList.contains('theater')
 expand.title=full?'Exit full view':document.fullscreenEnabled?'Fullscreen':'Expand view'
 expand.setAttribute('aria-label',expand.title);expand.setAttribute('aria-pressed',full)
}
expand.onclick=async()=>{
 manual=true
 if(document.fullscreenElement)await document.exitFullscreen()
 else if(root.classList.contains('theater')||!document.fullscreenEnabled)root.classList.toggle('theater')
 else try{await root.requestFullscreen()}catch{root.classList.add('theater')}
 resize()
 scroll()
}
document.addEventListener('fullscreenchange',resize)
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(!panel.hidden)settings(false);root.classList.remove('theater');resize()}})
root.addEventListener('focusout',e=>requestAnimationFrame(()=>{if(e.relatedTarget&&e.relatedTarget.tabIndex>=0&&!root.contains(e.relatedTarget)){root.classList.remove('theater');panel.hidden=true;cc.setAttribute('aria-expanded',false);resize()}}))
let suspended=false
function reconcilePlayback(){
 if(!inView||document.hidden){
  if(!v.paused){suspended=true;v.pause()}
  return
 }
 if(suspended&&!failed&&!reduced.matches){
  suspended=false
  v.play().catch(sync)
 }else if(!v.src)startOpening()
}
const observer=new IntersectionObserver(([entry])=>{
 inView=entry.isIntersecting
 reconcilePlayback()
},{rootMargin:"150px 0px"})
observer.observe(root)
document.addEventListener('visibilitychange',reconcilePlayback)
addEventListener('pagehide',()=>{observer.disconnect();v.pause();clearTimeout(timer);clearTimeout(delay);cancel(raf);cancelAnimationFrame(scrollFrame);scrollFrame=0})
addEventListener('pageshow',()=>observer.observe(root))
resize();sync();follow()
})()
