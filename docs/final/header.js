(() => {
 const head=document.querySelector('header[data-page]')
 const page=head.dataset.page
 const root=head.querySelector('#zuvi-header')

 // The native details menu remains available without dialog or script support.
 function enhance(){
  const tree=root.attachShadow({mode:'open'})
  const style=document.createElement('link')
  style.rel='stylesheet'
  style.href='/final/header.css'
  const frame=document.createElement('div')
  frame.className='frame'
  const logo=root.querySelector('.brand'),nav=root.querySelector('nav')
  const trigger=document.createElement('button'),sheet=document.createElement('dialog')
  trigger.type='button'
  trigger.setAttribute('aria-controls',nav.id)
  sheet.setAttribute('aria-label','Navigation')
  // Move the actual links, retaining page-specific destinations and event listeners.
  frame.append(logo,trigger,nav)
  root.replaceChildren()
  tree.append(style,frame,sheet)
  const shade=['how-it-works','download'].includes(page),warm=page==='features'
  const ink=shade?'#fcf9ef':warm?'#39202a':'#211c25'
  const paper=shade?(page==='download'?'#1e192a':'#14263a'):warm?'#fff0dc':'#faf8f2'
  const accent=shade?'#d7c1ff':warm?'#982c1c':'#6337a3'
  root.style.cssText='--ink:'+ink+';--paper:'+paper+';--accent:'+accent
  state(false)
  head.addEventListener('dismiss-navigation',()=>reset(false))
  const quiet=matchMedia('(prefers-reduced-motion:reduce)')
  let timeout,previousWidth
  function state(open){
   sheet.classList.toggle('on',open)
   trigger.setAttribute('aria-expanded',String(open))
   trigger.setAttribute('aria-label',open?'Close navigation':'Open navigation')
  }
  function reset(focus){
   clearTimeout(timeout)
   if(!sheet.open)return
   state(false);sheet.close();tree.insertBefore(frame,sheet)
   if(focus)trigger.focus({preventScroll:true})
  }
  function hide(){
   clearTimeout(timeout);state(false)
   if(quiet.matches)reset(true)
   else timeout=setTimeout(()=>reset(true),300)
  }
  trigger.onclick=()=>{
   if(sheet.classList.contains('on'))return hide()
   clearTimeout(timeout)
   if(!sheet.open){
    sheet.append(frame);sheet.showModal()
    trigger.focus({preventScroll:true});void nav.offsetWidth
   }
   state(true)
  }
  sheet.oncancel=e=>{e.preventDefault();hide()}
  sheet.onclick=e=>{if(e.target===sheet)hide()}
  sheet.onkeydown=e=>{
   if(e.key!=='Tab')return
   const last=nav.lastElementChild
   if(e.shiftKey&&tree.activeElement===logo){e.preventDefault();last.focus()}
   if(!e.shiftKey&&tree.activeElement===last){e.preventDefault();logo.focus()}
  }
  for(const kind of ['wheel','touchmove'])sheet.addEventListener(kind,e=>{
   if(!nav.contains(e.target)||nav.scrollHeight<=nav.clientHeight)e.preventDefault()
  },{passive:false})
  frame.addEventListener('click',e=>{
   const a=e.target.closest('a')
   if(!a)return
   if(sheet.open)reset(false)
  },true)
  function fit(){
   const w=document.documentElement.clientWidth,r=head.getBoundingClientRect()
   const edge=w<=900?Math.max(20,w*.05):Math.max(20,r.left+parseFloat(getComputedStyle(head).paddingLeft))
   trigger.style.marginRight=page==='home'&&w<=900&&edge<26&&document.body.offsetWidth<w?'-4px':''
   root.style.width=(w-2*edge)+'px'
   root.style.left=(edge-r.left-head.clientLeft)+'px'
   root.style.setProperty('--edge',edge+'px')
   if(sheet.open&&(w<=900||previousWidth===w))return
   const active=tree.activeElement
   reset(false);previousWidth=w
   frame.classList.remove('phone')
   const required=nav.scrollWidth+logo.offsetWidth+64
   const compact=w<=900||required>root.clientWidth
   frame.classList.toggle('phone',compact)
   root.style.setProperty('--height',(compact?Math.min(72,r.height+8):Math.min(84,r.height+8))+'px')
   if(compact&&nav.contains(active))trigger.focus({preventScroll:true})
   if(!compact&&active===trigger)nav.firstElementChild.focus({preventScroll:true})
  }
  addEventListener('pagehide',()=>reset(false))
  new ResizeObserver(fit).observe(head)
  addEventListener('resize',fit);document.fonts.ready.then(fit);fit()
 }
 if(window.ResizeObserver && window.HTMLDialogElement?.prototype.showModal)enhance()

 // Legacy fragment aliases belong to the three pages that previously used navigation.js.
 if(['home','features','compare'].includes(page)){
  const byId=id=>document.getElementById(id)
  function revealFragment() {
    const id = location.hash.slice(1)
    const aliases = {'zuvi-comparison':'/compare/#compare','host-screening-guide':'/help/hosting/','screening-questions':'/help/hosting/#file','screening-signoff':'/help/hosting/#share'}
    if (id==='zuvi-comparison' && document.querySelector('#compare .intro'))return byId('compare').scrollIntoView()
    if (!byId(id) && Object.hasOwn(aliases,id)) return location.replace(aliases[id])
    const platform=id.match(/^download-(windows|mac|linux)$/)
    if(platform&&!byId(id))return location.replace('/download/#'+platform[1])
    const target = byId(['main-content','zuvi-come-over-product','zuvi-midnight'].includes(id)?(byId('main')?'main':'hero'):id)
    if (target?.matches('details')) target.open=true
    if (target && (target.id!==id || target.matches('details'))) target.scrollIntoView()
  }
  window.addEventListener('hashchange', revealFragment)

  revealFragment()
 }
})()
