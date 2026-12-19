const byId = id => document.getElementById(id)
const menu = byId('menu')
menu.hidden=false
byId('copy').hidden=false

function setMenu(open) {
  document.body.classList.toggle('menuOpen',open)
  for(const el of document.querySelectorAll('main,footer,.skip,header .brand')) el.inert=open
  byId('links').classList.toggle('open', open)
  menu.setAttribute('aria-expanded', open)
  menu.textContent = open ? 'Close ×' : 'Menu ☰'
}
menu.onclick = () => setMenu(menu.getAttribute('aria-expanded') === 'false')
byId('links').onclick = () => setMenu(false)
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    setMenu(false)
    menu.focus()
  }
})

matchMedia('(max-width:700px)').addEventListener('change',()=>setMenu(false))
document.addEventListener('keydown',e=>{
  if(e.key!=='Tab'||!document.body.classList.contains('menuOpen')) return
  const last=byId('links').lastElementChild
  if(e.shiftKey && document.activeElement===menu){e.preventDefault();last.focus()}
  else if(!e.shiftKey && document.activeElement===last){e.preventDefault();menu.focus()}
})
function target(){
  if(location.hash==='#downloads') {
    byId('downloads').open=true
    byId('downloads').querySelector('summary').focus()
    byId('downloads').scrollIntoView()
  }
}
window.addEventListener('hashchange',target)
document.querySelectorAll('a[href="#downloads"]').forEach(a=>a.addEventListener('click',()=>requestAnimationFrame(target)))
target()
byId('copy').onclick=async()=>{
  try{await navigator.clipboard.writeText('https://getzuvi.in/download/');byId('feedback').textContent='Link copied'}
  catch{byId('feedback').textContent='Select and copy the address above.';byId('address').focus()}
}

function revealFragment() {
  const id = location.hash.slice(1)
  const aliases = {'zuvi-comparison':'/compare/#compare','host-screening-guide':'/help/hosting/','screening-questions':'/help/hosting/#file','screening-signoff':'/help/hosting/#share'}
  if (!byId(id) && Object.hasOwn(aliases,id)) return location.replace(aliases[id])
  const platform=id.match(/^download-(windows|mac|linux)$/)
  if(platform&&!byId(id))return location.replace('/download/#'+platform[1])
  const target = byId(['main-content','zuvi-come-over-product','zuvi-midnight'].includes(id)?'main':id)
  if (target?.matches('details')) target.open=true
  if (target && (target.id!==id || target.matches('details'))) target.scrollIntoView()
}
window.addEventListener('hashchange', revealFragment)
window.addEventListener('pageshow', () => setMenu(false))
revealFragment()
