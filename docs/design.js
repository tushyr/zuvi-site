(()=>{
const get=id=>document.getElementById(id)
const list=selector=>Array.from(document.querySelectorAll(selector))
const redirects={tabs:'/compare/#compare',sources:'/compare/#under',comparison:'/compare/#compare',opponent:'/compare/#compare','help-search-input':'/help/#find','topic-index':'/help/#directory',count:'/help/#result',help:'/help/'}
function alias(){
 let id=location.hash.slice(1)
 try{id=decodeURIComponent(id)}catch{ return }
 if(get(id))return
 const legacy={'help-common-title':'/help/#directory','help-common-list':'/help/#directory','help-directory-title':'/help/#directory','help-dialog-title':'/help/#find','screening-pick-title':'/help/hosting/#file','screening-mobile-track':'/help/hosting/#file','hosting-guide-title':'/help/hosting/','screening-questions-title':'/help/hosting/#file','screening-invite-title':'/help/hosting/#share','screening-book-spread':'/help/hosting/#share','feature-detail-title':'/help/hosting/#file','zuvi-comparison-scope':'/compare/#compare'}
 if(/^room-|^after-hero|^zuvi-app-intro/.test(id))get('experience')?.scrollIntoView()
 const platform=id.match(/^download-(?:title|tab)-(windows|linux|mac)$/)
 const dest=platform?'/download/#'+platform[1]:Object.hasOwn(redirects,id)?redirects[id]:Object.hasOwn(legacy,id)?legacy[id]:null
 if(dest)location.replace(dest)
}
addEventListener('hashchange',alias)
alias()
const narrow=matchMedia('(max-width:700px)')
function unavailableImage(event){
 if(event.target.tagName==='IMG'){
  if(event.target.closest('#players'))event.target.closest('#players').classList.add('posterMissing')
  const notice=document.createElement('span')
  notice.textContent=event.target.alt||'Zuvi'
  notice.className='missingMedia'
  event.target.replaceWith(notice)
 }
}
document.addEventListener('error',unavailableImage,true)
for(const target of Array.from(document.images))if(target.complete&&!target.naturalWidth)unavailableImage({target})
for(const contents of list('.contents6')){
  const adapt=()=>contents.open=!narrow.matches
  adapt()
  narrow.addEventListener('change',adapt)
  contents.addEventListener('click',e=>{if(narrow.matches&&e.target.closest('a'))contents.open=false})
 }
if(get('find')){
 const field=get('find'),matches=get('matches'),more=get('more')
 const entries=list('.answer').map(el=>({el,words:(el.dataset.key+' '+el.textContent+' '+el.parentNode.querySelector('h2').textContent).toLowerCase()}))
 let limit=6
 const visible=()=>list('.answer:not([hidden]) h3 a')
 function render(move=false){
  const words=field.value.toLowerCase().trim().split(/\s+/).filter(Boolean)
  const target=get(location.hash.slice(1))
  const single=target?.matches('.answer')
  const back=matches.querySelector('.results6')
  back.hidden=!single||!new URLSearchParams(location.search).get('q')
  back.href=location.pathname+location.search
  matches.querySelector('.back').textContent=single?'← All topics':'← Help Centre'
  let count=0
  for(const {el,words:text} of entries){
   const match=words.length?words.every(w=>text.includes(w)):target===el||target===el.parentNode
   el.hidden=!match||(++count>limit&&!!words.length)
  }
  list('.group').forEach(group=>group.hidden=!group.querySelector('.answer:not([hidden])'))
  matches.classList.toggle('listing',!single)
  get('result').textContent=words.length?(count?count+' matching answers':'No matches. Try “voice” or browse topics below.'):''
  get('clear').hidden=!field.value
  more.hidden=!words.length||count<=limit
  get('directory').hidden=!!count
  matches.hidden=!count
  if(move&&target?.matches('.answer,.group')){matches.tabIndex=-1;matches.focus({preventScroll:true});requestAnimationFrame(()=>matches.scrollIntoView())}
  if(target===field)field.focus()
 }
 function restore(){
  field.value=location.hash?'':new URLSearchParams(location.search).get('q')||''
  limit=6;render(true)
 }
 field.oninput=()=>{
  limit=6
  history.replaceState(null,'',location.pathname+(field.value?'?q='+encodeURIComponent(field.value):''))
  render()
 }
 get('clear').onclick=()=>{field.value='';field.oninput();field.focus()}
 field.form.onsubmit=e=>{e.preventDefault();visible()[0]?.focus()}
 more.onclick=()=>{const i=limit;limit+=6;render();visible()[i]?.focus()}
 addEventListener('hashchange',restore)
 addEventListener('popstate',restore)
 restore()
}
})()
