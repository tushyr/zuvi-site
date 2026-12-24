(()=>{
 if(typeof guides==='undefined'||!guides.length)return
 const get=id=>document.getElementById(id)
 const input=get('find'),form=input.form,results=get('results'),content=get('content'),clear=get('clear'),status=get('status')
 const normalize=s=>s.toLowerCase().replace(/[’']/g,'').replace(/[^a-z0-9]+/g,' ').trim()
 const synonyms={}
 for(const group of [
  'subtitle captions caption subtitles subs cc subtitels subtitling','mic microphone mics microphones','phone mobile smartphone iphone android tablet',
  'host hosting hosts','guest guests viewer viewers','join joining','invite invitation invites invitations','timing delayed delay offset drift drifts behind early late',
  'sync synch synchronization synchronisation','shortcut shortcuts hotkey hotkeys','chat messages messaging conversation','movie movies film films video videos',
  'buffering bufering buffer stutter stutters stuttering lag laggy freezing freezes stopping stalls choppy','fail failed fails wont cant cannot couldnt doesnt denied unavailable unable broken invalid expired',
  'mute muted unmute muting','sound audio','colour color','mac macos','install installing instal installer installation','prepare preparation preparing',
  'permission permissions','control controls','track tracks','photo photos image images','gif gifs','reply replying','seek seeking rewind','pause pauses pausing',
  'connect connecting','fullscreen full-screen','low lower','start starting','linux ubuntu debian','silence silent','send sending','private privately'
 ])for(const t of group.split(' '))synonyms[t]=group.split(' ')[0]
 function tokens(s){
  const words=normalize(s).replace(/\bnot (working|connecting|opening)\b/g,(_,v)=>'fail '+v).split(' ')
  return [...new Set(words.filter(t=>t&&!/^(i|my|we|a|an|the|with|does|your|is|are|it|to|of|in|on|do|how|why|can|you|me|and|zuvi|from|at|for|work|working|please|what|when|was|will|would|there|someone|anyone|about|vs|keeps|keep|using|use|as|or|they|their|s|if|be|this|has|have|out|not|opening|friend|friends)$/.test(t)).map(t=>synonyms[t]||t))]
 }
 // Short controlled vocabulary for common tasks, attached to answer IDs.
 const aliases={
 'shared-playback':'guest pause seek shared playback rewind','host-permissions':'host only playback controls room permissions','keyboard-shortcut-map':'player keyboard shortcuts keys',
 'on-a-phone-or-tablet':'host phone devices','host-from-browser':'host browser','if-the-room-won-t-open':'guest join connect fail room link open','invite-in-app-browser':'invitation opens inside another app whatsapp messenger',
 'send-invitation':'invite link send copy share','private-invitations':'private invitations tailscale','automatic-vs-private':'automatic private connection differences',
 'forward-invite':'forwarded invite','guest-name-optional':'blank name optional','change-avatar':'change avatar','two-browser-tabs':'two browser tabs',
 'mute-or-leave':'mute mic leave voice','join-voice':'join voice','voice-echo':'voice echo','voice-volume':'voice volume','microphone-trouble':'mic fail permission input',
 'use-room-chat':'chat','reply-to-message':'reply message','remove-reaction':'remove reaction','mention-person':'mention person','share-a-photo':'share photo','find-a-gif':'find gif',
 'chat-history':'chat history','scene-recall':'scene recall','movie-audio-trouble':'no sound silent film hear movie','sound-out-of-sync':'audio sync delay',
 'personal-audio':'audio tracks language','add-a-file-as-host':'add subtitle srt vtt','subtitle-offset-wrong-cut':'subtitle timing sync wrong cut','missing-subtitles':'missing subtitle no subtitle vanished',
 'subtitle-off':'turn subtitle off','subtitle-style':'subtitle size font style position','buffering':'buffering movie slow','only-me-buffering':'only my movie stopping',
 'sync-trouble':'playback sync','resync':'resync','1080p-from-4k':'4k 1080p','hdr':'hdr sdr','surround-audio':'surround audio','playback-quality':'original quality bitrate','quality-missing':'blurry movie quality low',
 'black-screen':'black screen','install-platform':'install download windows linux mac','windows-x64':'windows install exe store','macos-15-or-later':'mac install dmg','linux-x86-64':'linux install deb appimage',
 'installer-warning':'gatekeeper warning security','compare-the-file':'sha 256 checksum verify','platform-release-notes':'release notes','preparation-failed':'prepare fail','preparation':'movie needs prepare',
 'prepared-storage':'prepared storage cache','storage-trouble':'low disk space','queue':'queue next movie','autoplay-next':'autoplay','appearance':'theme settings','sample-color':'sample color',
 'presentation':'picture in picture fullscreen','anatomy':'anatomy player controls','answer-186':'guest record recording','privacy':'privacy','services':'external services',
 'report-problem':'report problem','room-ended':'host offline','reconnect':'reconnect','hosting':'host together','joining':'guest join','voice-trouble':'fail hear voice','personal-subtitles':'subtitle'
 }
 const index=guides.flatMap(g=>[['',g.title,g.lead,g.keywords],...g.sections].map(([id,title,body,legacy])=>{
  const tags=tokens(aliases[id||g.key]||'')
  return {g,id,title,fields:[tags,tokens(title),tokens(legacy),tokens(body),tokens(g.title+' '+g.keywords),tokens(g.body)]}
 }))
 // Match paired clues before token normalization drops pronouns and negation.
 function intent(phrase){
  const has=pattern=>pattern.test(phrase)
  if(has(/\b(friends?|guests?|viewers?|someone else|who)\b/)&&has(/\b(skip|seek|rewind|pause)\b/))return 'shared-playback'
  if(has(/\b(mics?|microphones?|headset input|input device)\b/)&&has(/\b(missing|not detected|isnt detected|undetected|not found|cant find|no input)\b/))return 'microphone-trouble'
  if(has(/\b(hear|hearing)\b/)){
   const negative=phrase.match(/\b(?:not|cant|cannot|dont|unable to)\b(.*)/)
   if(negative){
    const source=negative[1].match(/\b(friends?|people|others|guests?|voices?|movie|film|video)\b/)
    if(source)return /^(movie|film|video)$/.test(source[1])?'movie-audio-trouble':'if-you-cannot-hear-others'
   }
  }
  if(has(/\b(invite|invitation|link)\b/)){
   if(has(/\b(invalidate|revoke)\b/))return 'revoke-the-previous-link'
   if(has(/\b(expired|stopped working|no longer works)\b/))return 'if-the-room-won-t-open'
  }
  if(has(/\bbehind\b/)&&has(/\b(seconds?|everyone|viewers?|friends?|others)\b/))return 'resync'
  if(has(/\b(captions?|subtitles?|subs)\b/)&&has(/\b(early|late|delayed|delay|ahead|behind)\b/))return 'subtitle-offset-wrong-cut'
  if(has(/\b(chat|messages?)\b/)&&has(/\b(disappear|disappeared|vanished|gone|lost)\b/))return 'chat-history'
  if(has(/\b4k\b/)&&has(/\b(watch|play|stream|share|resolution|quality|1080p)\b/))return has(/\b1080p\b/)?'1080p-from-4k':'playback-quality'
  if(has(/\b(quality|resolution)\b/)&&has(/\b(missing|unavailable|gone|fewer)\b/))return 'quality-missing'
  if(has(/\bnext episode\b/))return has(/\b(failed|fails|wont|stuck)\b/)?'next-film-trouble':'queue'
  if(has(/\b(picture|video|screen)\b/)&&has(/\bblack\b/))return 'black-screen'
 }

 function search(q){
  const words=tokens(q),phrase=normalize(q),ranked=new Map()
  if(!words.length)return guides.filter(g=>normalize(g.title)===phrase)
  const preferred=intent(phrase)
  for(const {g,id,title,fields} of index){
   let score=0,hits=0,tagged=0
   const exact=normalize(title)===phrase
   for(const w of words){
    const n=fields.findIndex(field=>field.includes(w))
    if(n<0)continue
    hits++
    if(n===0)tagged++
    const weight=/^(fail|missing|only|no|problem|open|slow|room|low|sync|movie|control)$/.test(w)?.68:1
    score+=weight*[39,26,12,8,5,1][n]
   }
   if(preferred===(id||g.key))score+=300
   else if(!exact&&(!hits||hits<words.length*.55||(!tagged&&score<5)))continue
   if(exact)score+=400
   if(tagged)score+=18*tagged/fields[0].length
   if(tagged===words.length)score+=32
   if(!id)score+=words.length===1?3:-4
   if(!id&&words.length===1&&['movie-audio-trouble','hosting','install-platform','joining','personal-subtitles'].includes(g.key)&&tagged)score+=8
   if(words.includes('fail')&&g.key.endsWith('-trouble'))score+=9
   if(score>(ranked.get(g.key)?.score||0))ranked.set(g.key,{...g,score,id})
  }
  return [...ranked.values()].sort((a,b)=>b.score-a.score||a.key.localeCompare(b.key,'en')).slice(0,8)
 }
 function privateInput(s){
  return /(?:[a-z][\w+.-]*:\/\/|https?:|www\.|@|\b(?:[\w-]+\.)+(?!srt\b|vtt\b|exe\b|deb\b|dmg\b|appimage\b)[a-z]{2,}\b|\b(?:\d{1,3}\.){3}\d{1,3}\b|(?:^|\s)\/\S|\/(?:invite|room|join|screening)\/|[?#&]\S+=|#\S{5,}|\b(?:invite|join|room|screening|access)[ /:=_-]+(?:[a-z0-9_-]*\d[a-z0-9_-]{3,})\b|\b[\w-]+=\S+|\b[\w-]{10,}\.[\w-]{5,}\.[\w-]{5,}|\b[a-f0-9]{20,}\b|(?:token|password|secret|bearer|access[_ -]?key|invite[ _-]?code)\s*[:= ]\s*\S{4,}|[a-z0-9_-]{32}|(?=[\w-]*\d)[\w-]{16,})/i.test(s)
 }


 function node(tag,text){const e=document.createElement(tag);e.textContent=text;return e}
 // Keep only public catalogue destinations on this history entry, never the query.
 function forget(){
  if(!history.state?.helpResults)return
  const state={...history.state}
  delete state.helpResults
  history.replaceState(state,'')
 }
 results.addEventListener('click',e=>{
  const link=e.target.closest('a.result')
  if(!link||e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return
  const paths=Array.from(results.querySelectorAll('a.result'),a=>a.getAttribute('href'))
  const selected=link.getAttribute('href')
  history.replaceState({...history.state,helpResults:{paths,selected}},'')
 })
 function restore(){
  const saved=history.state?.helpResults
  if(!Array.isArray(saved?.paths))return update()
  const catalogue=new Map(index.map(({g,id})=>[destination(g.key,id),{...g,id}]))
  const matches=saved.paths.map(path=>catalogue.get(path))
  const selected=saved.paths.indexOf(saved.selected)
  if(selected<0||matches.some(g=>!g))return update()
  input.value=''
  clear.hidden=false
  results.hidden=false
  content.hidden=true
  render(matches,'Previous results','')
  const link=results.querySelectorAll('a.result')[selected]
  link.focus({preventScroll:true})
  requestAnimationFrame(()=>{if(document.activeElement===link)link.scrollIntoView({block:'nearest'})})
 }
 function destination(key,id){return '/help/'+key+'/'+(id?'#'+id:'')}
 function update(rejected=false){
  forget()
  const query=rejected===true?' ':input.value.trim()
  clear.hidden=!input.value;results.hidden=!query;content.hidden=!!query
  if(!query){results.replaceChildren();status.textContent='Browse Help topics.';return}
  const sensitive=rejected===true||privateInput(query)
  if(sensitive){input.value='';clear.hidden=true}
  const matches=sensitive?[]:search(query)
  const heading=sensitive?'Keep your link private':matches.length?'Search results':'No matching guides'
  render(matches,heading,query,sensitive)
 }
 function render(matches,heading,query,sensitive=false){
  results.replaceChildren(node('h2',heading))
  status.textContent=matches.length?matches.length+(matches.length===1?' guide found':' guides shown'):heading
  if(!matches.length){
   results.append(node('p',sensitive?'Search for a problem without including an invitation, address or personal details.':'Try a shorter phrase like “no sound” or “cannot join”, or browse the topics.'))
   const a=node('a',sensitive?'Help with invitations →':'Browse troubleshooting →')
   a.href=sensitive?'/help/invite-trouble/':'/help/troubleshooting/';a.className='all';results.append(a);return
  }
  for(const g of matches){
   const a=document.createElement('a')
   a.href=destination(g.key,g.id);a.className='result'
   a.append(node('small',g.topic),node('strong',g.title),node('span',g.lead));const words=normalize(query).split(' ').filter(w=>w.length>2)
   for(const el of a.querySelectorAll('strong,span')){
    const word=words.find(w=>el.textContent.toLowerCase().includes(w))
    if(!word)continue
    const text=el.textContent,i=text.toLowerCase().indexOf(word)
    el.replaceChildren(text.slice(0,i),node('mark',text.slice(i,i+word.length)),text.slice(i+word.length))
   }
   results.append(a)
  }
 }
 function reset(){input.value='';update();input.focus()}
 form.onsubmit=e=>{e.preventDefault();update();(results.querySelector('a')||input).focus()}
 clear.onclick=reset
 input.oninput=update
 input.addEventListener('paste',e=>{
  if(privateInput(e.clipboardData.getData('text'))){
   e.preventDefault()
   update(true)
  }
 })
 addEventListener('pagehide',()=>{input.value=''})
 input.onkeydown=e=>{
  if(e.key==='Escape'){e.preventDefault();reset()}
  if(e.key==='ArrowDown'&&!results.hidden){e.preventDefault();results.querySelector('a')?.focus()}
 }
 results.onkeydown=e=>{
  if(e.key==='Escape'){e.preventDefault();reset()}
  if(['ArrowDown','ArrowUp'].includes(e.key)){
   e.preventDefault()
   const links=[...results.querySelectorAll('a')],i=links.indexOf(e.target)+(e.key==='ArrowUp'?-1:1)
   ;(i<0?input:links[Math.min(i,links.length-1)]).focus()
  }
 }
 form.hidden=false;get('fallback').hidden=true
 if(location.hash==='#find')input.focus()
 addEventListener('pageshow',restore)
})()

