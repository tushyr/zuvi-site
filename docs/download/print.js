'use strict';
if(typeof zuviDistribution!=='undefined'){
const release=zuviDistribution.release,files=release.packages;
const $=s=>document.querySelector(s),tabs=[...document.querySelectorAll('.tabs button')],pkg=$('#packages');
const mobile=matchMedia('(max-width:900px)'),reduce=matchMedia('(prefers-reduced-motion:reduce)');
const names=['windows','mac','linux'],origin='https://getzuvi.in/download/';
const dialog=$('dialog'),statusNode=$('#status');
let selected=-1,animate=()=>{},serial=0;
function detect(){
 const ua=navigator.userAgent,os=navigator.userAgentData?.platform||navigator.platform||'';
 if(navigator.userAgentData?.mobile||/Android|iPhone|iPad|iPod|CrOS|Windows Phone|Mobile|Silk/i.test(ua)||(/Mac/i.test(os)&&navigator.maxTouchPoints>1))return 3;
 if(/Linux.*(aarch64|armv7|arm64)/i.test(os+' '+ua))return 3;
 if(/^(Win32|Win64|Windows)$/i.test(os))return 0;
 if(/^Mac/i.test(os))return 1;
 if(/^Linux/i.test(os))return 2;
 return 3
}
const preferred=detect();
const models=[
 ['Windows · x64',[['Microsoft Store','store','v'+release.storeVersion],['Windows installer','exe','EXE']],
 'The x64 EXE is self-signed. Windows may warn that the publisher is untrusted.'],
 ['macOS 15 or later',[['Apple silicon','arm','DMG'],['Intel Mac','intel','DMG']],
 'Both disk images are unnotarized. Check your chip in About This Mac before downloading.'],
 ['Linux · x64',[['Debian / Ubuntu','deb','DEB'],['AppImage','image','']],
 'AppImage needs execute permission and may require FUSE. On Debian or Ubuntu, choose the DEB.']
];
function announce(text){statusNode.textContent=text}
const resets=new WeakMap();
async function copy(button,value,label){
 const span=button.querySelector('span'),original=span.dataset.original||span.textContent;
 span.dataset.original=original;
 clearTimeout(resets.get(button));
 try{await navigator.clipboard.writeText(value)}
 catch{
  const input=document.createElement('textarea');input.value=value;input.className='sr';(reader.open?reader:document.body).append(input);input.select();
  let ok=false;try{ok=document.execCommand('copy')}catch{}
  input.remove();if(!button.isConnected)return;button.focus({preventScroll:true});
  if(!ok){
   $('#title').textContent='Copy '+label;
   $('#details').innerHTML='<p>Select the text and use your device’s Copy command.</p><textarea readonly rows="4"></textarea>';
   const field=$('#details textarea');field.setAttribute('aria-label',label);field.value=value;
   dialog.showModal();enter(dialog,0,10);field.focus();field.select();return
  }
 }
 if(!button.isConnected)return;
 if(label==='desktop link'&&value!==origin+(selected<3?'#'+names[selected]:''))return;
 span.textContent=label==='desktop link'?'Link copied':'Copied';
 enter(span,0,4,220);
 if(reader.open)$('#live').textContent=label+' copied';else announce(label+' copied');
 resets.set(button,setTimeout(()=>{span.textContent=original},2000))
}
$('#copy').onclick=e=>copy(e.currentTarget,origin+(selected<3?'#'+names[selected]:''),'desktop link');
function packageLink([name,id,format]){
 const item=files[id],detail=item?(format?format+' · ':'')+(item.bytes/1e6).toFixed(1)+' MB':format;
 return '<a aria-label="'+(item?'Download ':'Open ')+name+', '+detail+'" href="'+(item?item.url:release.store)+'"><span>'+name+'<small>'+detail+'</small></span>'+(item?'<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 3v14m-6-6 6 6 6-6M4 18v3h16v-3"/></svg>':'<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M5 19 19 5M6 5h13v13"/></svg>')+'</a>'
}
function checksumRow([name,id,format]){
 const item=files[id];if(!item)return '';
 return '<div class="digest"><div><strong>'+name+(format?' · '+format:'')+'</strong><button data-id="'+id+'" aria-label="Copy '+name+' SHA-256"><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M8 8h12v13H8zM4 16V3h11"/></svg> <span>Copy</span></button></div><code>'+item.sha256+'</code></div>'
}
async function verify(file,items){
 if(!file)return;
 const notice=$('#match'),attempt=++serial;
 const expected=items.map(x=>files[x[1]]).filter(Boolean).find(x=>x.bytes===file.size);
 if(!expected){notice.textContent='Size mismatch. Check your download before installing.';return}
 notice.textContent='Checking this file on your device…';
 try{
  const raw=await crypto.subtle.digest('SHA-256',await file.arrayBuffer());
  if(attempt!==serial)return;
  const hash=Array.from(new Uint8Array(raw),n=>n.toString(16).padStart(2,'0')).join('');
  notice.textContent=hash===expected.sha256?'SHA-256 matches '+expected.url.split('/').pop()+'.':'Checksum mismatch. Do not install this file.'
 }catch{notice.textContent='Could not check the file here. Compare its SHA-256 manually.'}
}
function show(i){
 selected=i;serial++;
 tabs.forEach((b,n)=>b.setAttribute('aria-pressed',i===n));
 document.body.classList.toggle('visitor',i===3);
 clearTimeout(resets.get($('#copy')));$('#copy span').textContent='Copy desktop link';
 if(i===3){
  pkg.innerHTML='<p class="explain">Hosting instead? Choose your computer’s system to see packages and installation steps.</p><button id="notes">Release notes</button>';$('#notes').onclick=openNotes;
  announce('Choose a desktop platform');return
 }
 const [os,items,note]=models[i];
 pkg.innerHTML='<div class="meta">Download for '+os+'<span>v'+release.versions[i===0?"exe":items[0][1]]+'</span></div><div class="actions '+(i===1?'mac':'')+'">'+items.map(packageLink).join('')+'</div><p class="notice">'+note+'</p>'+
 '<div class="more"><button id="how">Install guide</button><button id="notes">Release notes</button><button id="sum">Checksums</button></div>'+
 '<section id="hashes" aria-label="SHA-256 checksums" hidden><h2>Check your download</h2><p>The print is artwork only. Compare your file’s full SHA-256 with the published value below. A match does not establish publisher trust. Stop if unexpectedly blocked or unsure of the source.</p>'+
 items.map(checksumRow).join('')+'<div class="local"><button id="choose">Check a file…</button><input type="file" hidden><span>Stays on this device</span></div><p id="match" role="status"></p></section>';
 $('#sum').onclick=openHashes;
 $('#notes').onclick=openNotes;
 $('#how').onclick=showGuide;
 pkg.querySelectorAll('.digest button').forEach(b=>b.onclick=()=>copy(b,files[b.dataset.id].sha256,'checksum'));
 $('#choose').onclick=()=>$('#hashes input').click();
 $('#hashes input').onchange=e=>{verify(e.target.files[0],items);e.target.value=''};
 if(!window.crypto?.subtle)$('.local').hidden=true;
 announce(os+' packages. '+note)
}
function change(i){
 if(i===selected)return;if(reader.open){reader.close();tidy()}
 show(i);animate()
}
function restore(){
 const u=new URL(location.href);
 let hash=u.hash.slice(1);
 try{hash=decodeURIComponent(hash).toLowerCase()}catch{hash='undefined'}
 if(hash==='main-content'){history.replaceState(history.state,'','#platforms');hash='platforms';document.getElementById('platforms')?.scrollIntoView()}
 const match=/^(?:(download|checksums|guide|releases)-)?(windows|macos|mac|linux|guest)$/.exec(hash);
 const key=match?.[2]||(!hash?u.searchParams.get('platform')?.toLowerCase():null);
 const platform=names.indexOf(key==='macos'?'mac':key);
 const anchor=hash==='top'||hash==='platforms';
 const verify=hash==='verify-download';
 const target=key==='guest'?3:platform>=0?platform:!hash||verify?preferred:selected;
 const kind=verify?'checksums':match?.[1];
 const open={guide:showGuide,releases:openNotes,checksums:openHashes}[kind];
 // An invalid reader must never index the three desktop guide lists.
 const invalid=!anchor&&!verify&&!match&&(/^(guide|releases|checksums|download)-/.test(hash)||hash==='undefined');
 if(invalid||(open&&target===3))history.replaceState(history.state,'','#'+(names[target]||'guest'));
 const readerAction=target<3&&open;
 if(reader.open&&(target!==selected||!readerAction||readerAction!==activeReader)){
  reader.close();tidy()
 }
 change(target);
 if(readerAction&&!reader.open)readerAction()
}
tabs.forEach((b,i)=>b.onclick=()=>{
 if(selected!==i){history.pushState(null,'','#'+names[i]);change(i)}
});
window.addEventListener('hashchange',restore);
window.addEventListener('popstate',restore);
$('a[aria-current]').onclick=e=>{e.preventDefault();tabs[selected<3?selected:0].focus({preventScroll:true});window.scrollTo(0,0)};
document.body.classList.toggle('guest-first',preferred===3);



const reader=$('#reader'),pages=$('#pages'),sheet=$('#guide'),v=release.versions;
const filename=id=>files[id].url.split('/').pop();
let route='store',step=0,activeReader;
function read(title,markup){
 $('#heading').textContent=title;pages.innerHTML=markup;
 $('#live').textContent='';reader.dataset.view=title.split(' ')[0];
 if(!reader.open){reader.showModal();enter(reader,0,mobile.matches?24:11)}
 reader.scrollTop=0
}
function figure(kind){
 const pointer='<svg class="cursor" aria-hidden="true" viewBox="0 0 28 34"><path fill="#19191c" stroke="white" stroke-width="2" d="M2 2L24 18L14 19L20 30L15 32L9 21L2 28Z"/></svg>';
 if(kind==='setup'||kind==='destination')return '<div class="evidence wizard"><img src="'+(kind==='setup'?'/download/guide/wizardSafe.png':'/download/guide/locationSafe.png')+'" alt="'+(kind==='setup'?'Zuvi Setup, Only for me selected. Next is highlighted.':'Zuvi Setup showing destination folder and Install.')+'"><i class="hit"></i>'+pointer+'</div>';
 if(kind==='permission')return '<div class="evidence permission"><img src="/download/guide/perm20.png" alt=""><img class="afterPermission" alt="Example AppImage permissions showing Allow executing file as program checked" src="/download/guide/perm27.png"><i class="hit"></i></div>';
 if(['start','apps','finder'].includes(kind))return '<div class="evidence openingApp"><div class="keys">'+({start:'<kbd>⊞</kbd> Zuvi <kbd>↵</kbd>',apps:route==='deb'?'Applications → Zuvi':'AppImage → Zuvi',finder:'<kbd>⇧ ⌘ A</kbd> Zuvi.app'})[kind]+'</div><img class="launch" src="/download/guide/launch.webp" alt="Zuvi product reference with the Choose a video view"></div>';
 if(kind==='store')return '<div class="photo"><img src="/download/guide/store.png" alt="Illustration showing Zuvi by zuvi.st and Install">'+pointer+'</div>';
 if(kind==='drag')return '<div class="drag" role="img" aria-label="Diagram of the disk image. Move Zuvi from the left to Applications on the right."><img class="stock" src="/download/guide/mac.png" alt=""><span class="sourceIcon"><img src="/download/guide/app.png" alt="">Zuvi</span><span class="from"><img src="/download/guide/app.png" alt="">Zuvi</span><span class="dest"><svg viewBox="0 0 100 80"><path d="M4 73V9H39L50 19H96V73Z M4 28H96" fill="none" stroke="currentColor" stroke-width="4"/></svg>Applications</span>'+pointer+'</div>';
 if(kind==='chip')return '<div class="processor"><section><img alt="Apple example showing Apple M2 Pro in the Chip row" src="/download/guide/chip.png"><i class="chipRing"></i></section><div><small>ABOUT THIS MAC</small><b>'+(route==='arm'?'Chip':'Processor')+'</b><span>'+(route==='arm'?'Apple M series':'Intel')+'</span><strong>↓<br>'+(route==='arm'?'Apple silicon':'Intel Mac')+'</strong></div></div>';
 return diagram(kind)
}

function openHashes(){
 const h=$('#hashes');if(!h||reader.open)return;
 activeReader=openHashes;read('Verify your download','');h.hidden=false;pages.append(h);h.querySelector('h2').hidden=true
}
function tidy(){
 if(pages.contains(sheet)){sheet.hidden=true;$('main').append(sheet)}
 const h=pages.querySelector('#hashes');
 if(h){h.hidden=true;if(!$('#packages #hashes'))pkg.append(h)}
 pages.replaceChildren()
}
reader.addEventListener('close',()=>{
 if(reader.open)return;
 tidy();
 if(selected<3&&/^#(guide-|releases-|checksums-|verify-download)/i.test(location.hash)){
  history.replaceState(null,'','#'+names[selected]);
  tabs[selected]?.focus({preventScroll:true})
 }
});
const fileid=()=>route==='store'?'exe':route;
const architecture={exe:'Windows · x64',arm:'Apple silicon · arm64',intel:'Intel Mac · x64',deb:'Debian / Ubuntu · amd64',image:'Linux · x86-64'};
const command={
 check:'Get-FileHash -Algorithm SHA256 .\\'+filename('exe'),
 deb:'sudo apt install ./'+filename('deb'),
 image:'chmod +x ./'+filename('image'),
 launchCmd:'./'+filename('image'),
 debInfo:'dpkg-deb --field ./'+filename('deb')+' Package Version Architecture'
};
const guides={
 store:[['Install from Microsoft Store','On a Windows x64 PC, check that the publisher is zuvi.st. Choose Install and follow the Store prompts.','store'],['Start Zuvi','After installation finishes, press the Windows key, type Zuvi and press Enter. The Store manages updates.','start']],
 exe:[['Check the installer','For Windows x64. In Downloads, right-click empty space and open Terminal with PowerShell. Run this command and compare the full hash in Checksums before setup.','check'],['Choose who can use Zuvi','Open the verified EXE in Downloads. It is self-signed. If blocked or unsure of its origin, stop. For your account, choose Only for me and select Next.','setup'],['Check the destination','Review the installation folder and available space. Choose Install and wait for setup to finish. Close the wizard once it completes.','destination'],['Start Zuvi','Press the Windows key, search for Zuvi and press Enter.','start']],
 arm:[['Check your processor','Choose Apple menu → About This Mac. If Chip shows Apple M series, use Apple silicon. Requires macOS 15 or later.','chip'],['Copy the app','In Downloads, double-click the matching DMG. Drag Zuvi onto Applications. Wait for copying to finish, then eject the mounted disk image.','drag'],['Open from Applications','In Finder, press Shift–Command–A. Open Zuvi. Both disk images are ad hoc signed without Apple notarization. Gatekeeper may block the app. If blocked, stop and email <a style="margin-top:0;color:inherit;text-decoration:underline;text-underline-offset:.2em" href="mailto:support@getzuvi.in">support@getzuvi.in</a>.','finder']],
 intel:[['Check your processor','Choose Apple menu → About This Mac. The example shows Apple silicon. Only choose Intel if your Mac lists an Intel Processor. Requires macOS 15 or later.','chip']],
 deb:[['Inspect the DEB','On Debian or Ubuntu x64, open a terminal in the download folder. Run this command to inspect the package name, version and architecture.','debInfo'],['Install with APT','Check the file hash. Run this command from Downloads. Enter your password if asked. Review APT’s proposed changes before approving the installation.','deb'],['Start Zuvi','Open the applications menu, search for Zuvi and launch it.','apps']],
 image:[['Allow the AppImage to run','On Linux x86-64, verify the file first. In your file manager, open Properties → Permissions and allow execution. If unavailable, use the next step.','permission'],['Terminal alternative','For x86-64 Linux. Compare the checksum before running the file. If you already enabled execution, skip this step. Otherwise, run this command from Downloads.','image'],['Launch the AppImage','Run this command in the same folder. AppImage may need FUSE. If Ubuntu blocks it, try the DEB instead.','launchCmd'],['Start watching','Once Zuvi opens, choose your video. Keep the AppImage in a folder you can find again.','apps']]
};
guides.intel.push(...guides.arm.slice(1));
const cap={permission:'AppImage docs · example',destination:'Zuvi Setup · capture',store:'Store · illustrated guide',drag:'DMG · Package artwork + diagram',chip:'Apple capture · example only',setup:'Zuvi Setup · capture',start:'Zuvi · product reference',finder:'Zuvi · product reference',apps:'Zuvi · product reference',check:'PowerShell · Digest excerpt',debInfo:'DEB · Metadata excerpt',deb:'APT · Command example',image:'AppImage · Command example',launchCmd:'AppImage · Command example'};
function diagram(kind){
 const id=fileid();
 if(command[kind]){
  const evidence=kind==='check'?'<code class="output">'+files.exe.sha256+'</code>':kind==='debInfo'?'<code class="output">zuvi · '+v.deb+' · amd64</code>':'';
  return '<div class="cmd"><small>'+(kind==='check'?'PowerShell':'Terminal')+' / Download folder</small><code>'+command[kind]+'</code>'+evidence+'<button class="commandCopy"><span>Copy command</span> ↗</button></div>'
 }
 return ''
}
function showGuide(){
 step=0;activeReader=showGuide;read('Installation guide','');pages.append(sheet);sheet.hidden=false;renderGuide()
}
function playStep(){
 sheet.getAnimations({subtree:true}).forEach(a=>a.cancel());
 if(reduce.matches)return;
 guideMotion();const pointer=sheet.querySelector('.photo .cursor,.drag .cursor'),mark=sheet.querySelector('.from'),cmd=sheet.querySelector('.cmd code');
 const opts={duration:1650,easing:'cubic-bezier(.45,0,.17,1)'};
 if(pointer)pointer.animate(mark?[{left:'12%',top:'80%'},{left:'25%',top:'59%',offset:.25},{left:'76.8%',top:'59%',offset:.8},{left:'83%',top:'76%'}]:[{left:'85%',top:'16%'},{left:'24%',top:'79%',offset:.65},{left:'24%',top:'79%',transform:'scale(.8)',offset:.78},{left:'24%',top:'79%'}],{...opts,fill:'forwards'});
 const key=sheet.querySelector('.processor div');
 sheet.querySelector('.chipRing')?.animate([{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0)'}],{duration:580,delay:220,fill:'backwards'});
 if(key)key.animate([{transform:'translateX(-9px)',opacity:.5},{transform:'none',opacity:1}],{duration:630,easing:'ease-out'});
 if(mark)sheet.querySelector('.dest svg').animate([{transform:'scale(1)'},{transform:'scale(1.08)'},{transform:'scale(1)'}],{duration:440,delay:1100});
 if(mark)sheet.querySelector('.sourceIcon').animate([{visibility:'visible',opacity:0},{visibility:'visible',opacity:.23,offset:.4},{visibility:'visible',opacity:.23}],opts);
 if(mark)mark.animate([{left:'24%'},{left:'24%',offset:.25},{left:'76%',offset:.8,opacity:1},{left:'76%',opacity:0}],opts);
 if(cmd)cmd.animate([{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0)'}],{duration:950,easing:'steps(30)'});
 sheet.querySelector('.output')?.animate([{opacity:0},{opacity:1}],{delay:950,duration:350,fill:'backwards'});
 sheet.querySelectorAll('.cell').forEach((e,i)=>e.animate([{opacity:.32,transform:'translateY(6px)'},{opacity:1,transform:'translateY(0)'}],{duration:410,delay:i*410,fill:'backwards'}));
}
function renderGuide(focus){
 const old=Number(sheet.dataset.n||0);sheet.dataset.n=step;

 const routes=[['store','exe'],['arm','intel'],['deb','image']][selected];
 const list=guides[route], [title,desc,kind]=list[step];
 const names={store:'Microsoft Store',exe:'Standalone EXE',arm:'Apple silicon',intel:'Intel Mac',deb:'DEB',image:'AppImage'};
 sheet.innerHTML='<div class="guideNav"><div>'+routes.map(id=>'<button data-route="'+id+'" aria-pressed="'+(route===id)+'">'+names[id]+'</button>').join('')+'</div></div><div class="figure '+kind+'Art">'+figure(kind)+'</div><div class="caption"><span>'+cap[kind]+'</span><button class="again" aria-label="Replay this step">↻ Replay</button></div><div class="instruction"><strong aria-hidden="true">0'+(step+1)+'</strong><div><h3>'+title+'</h3><p>'+desc+'</p></div></div><div class="steps"><div>'+list.map((_,i)=>'<button aria-label="Step '+(i+1)+'" '+(i===step?'aria-current="step"':'')+'>'+('0'+(i+1))+'</button>').join('')+'</div><button class="next">'+(step===list.length-1?'Start over ↺':'Next step →')+'</button></div>';
 for(const b of sheet.querySelectorAll('[data-route]'))b.onclick=()=>{route=b.dataset.route;step=0;renderGuide('[data-route="'+route+'"]')};
 sheet.querySelectorAll('.steps div button').forEach((b,i)=>b.onclick=()=>{step=i;renderGuide('.steps [aria-current]')});
 sheet.querySelector('.next').onclick=()=>{step=(step+1)%list.length;renderGuide('.next')};
 sheet.querySelector('.again').onclick=playStep;
 const btn=sheet.querySelector('.commandCopy');if(btn)btn.onclick=()=>copy(btn,command[kind],'command');
 if(focus)sheet.querySelector(focus).focus({preventScroll:true});
 reader.scrollTop=0;playStep();
 if(focus){enter(sheet.querySelector('.figure'),old<step?14:-14,0);enter(sheet.querySelector('.instruction'),old<step?7:-7,0,310)}
 $('#live').textContent=names[route]+'. Step '+(step+1)+'. '+title+'. '+desc
}

const archive=zuviDistribution.history;
function openNotes(){
 activeReader=openNotes;read('Release notes','<div class="filters"><label>Platform<select id="channel"><option value="win">Windows</option><option value="desk">macOS & Linux</option></select></label><label>Version<select id="build"></select></label></div><section class="paging"><button id="newer">← Newer</button><button id="latest">Latest</button><button id="older">Older →</button></section><article tabindex="0" aria-label="Release details" aria-live="polite"></article>');
 const channel=$('#channel'),picker=$('#build');
 channel.value=selected===1||selected===2?'desk':'win';
 const active=()=>archive[channel.value];
 let previous;
 function display(){
  const i=picker.selectedIndex,entry=active()[i],box=$('article');
  $('#newer').disabled=$('#latest').disabled=i===0;
  $('#older').disabled=i===active().length-1;
  box.replaceChildren();
  const line=(tag,text)=>{const el=document.createElement(tag);el.textContent=text;box.append(el)};
  line('div',entry.date+' UTC'+(i?'  ·  Archive':'  ·  Current'));
  line('h2','Zuvi '+entry.version);
  for(const [name,lines] of Object.entries(entry.groups)){
   line('h3',name);
   for(const text of lines)line('p',text);
  }
  if(!i&&channel.value==='win')line('p','Microsoft Store catalog '+release.storeVersion+'. Availability may vary by region.');
  if(i)line('small','Historical release. Package and trust information refers to this version only.');
  box.scrollTop=reader.scrollTop=0;
  box.getAnimations().forEach(a=>a.cancel());
  if(previous!==undefined&&!reduce.matches){
   const delta=i<previous?-1:1;
   enter(box.querySelector('h2'),delta*19,0,310);
   enter(box.firstElementChild,delta*8,0);
   [...box.querySelectorAll('h3,p')].slice(0,12).forEach((e,n)=>e.animate([{opacity:.65,transform:'translateX('+(delta*12)+'px)'},{opacity:1,transform:'none'}],{duration:230,delay:Math.min(6,n)*13,fill:'backwards',easing:'ease-out'}))
  }
  previous=i;
 }
 function refresh(){
  let old=picker.value;
  picker.replaceChildren(...active().map(row=>new Option(row.version,row.version)));
  if(active().some(row=>row.version===old))picker.value=old;
  display()
 }
 channel.onchange=refresh;picker.onchange=display;
 $('#newer').onclick=()=>{picker.selectedIndex--;display()};
 $('#older').onclick=()=>{picker.selectedIndex++;display()};
 $('#latest').onclick=()=>{picker.selectedIndex=0;display()};
 refresh()
}

// One continuous print. Each glyph pair mixes every byte of the platform digests.
// SHA-256 verification is kept completely separate from this lossy visual mapping.
const print=$('#print');
const glyphs=[
'M0 0H100V100H0Z','M0 0H100A100 100 0 0 1 0 100Z','M0 0H100L0 100Z',
'M0 0H100A100 100 0 0 1 0 100V48A48 48 0 0 0 48 0Z',
'M0 0H100V50A50 50 0 0 1 0 50Z','M0 0H100L50 100Z',
'M0 0H39V100H0ZM61 0H100V100H61Z','M0 0A100 100 0 0 1 100 100A100 100 0 0 1 0 0Z'];
const groups=[[0,0,1,2,3,4,6,6],[1,3,3,4,4,7,7,0],[2,2,3,5,5,6,0,1],[1,2,3,4,5,6,7,0]];
const inks=[['#c6bbef','#f5e8cc','#8c82c7','#fcac8d'],['#9ccdc8','#eee4c6','#799bca','#beb0e1'],['#f2ab81','#ffe6bb','#c87662','#ccb2df'],['#fcc0a0','#e7ddbd','#8dbebc','#c1b0ed']];
function codeFor(hash,cell){
 let value=0x811c9dc5^cell;
 for(let i=0;i<hash.length;i+=2)value=Math.imul(value^parseInt(hash.slice(i,i+2),16),16777619);
 value=Math.imul(value^(value>>>16),0x7feb352d);value=Math.imul(value^(value>>>15),0x846ca68b);
 return (value^(value>>>16))>>>0
}
function makePrint(platform,hash,cols,rows){
 let shapes='';
 for(let col=0;col<cols;col+=2){
  const base=codeFor(hash,1000+col);
  for(let y=0;y<rows;y++){
   const n=codeFor(hash,col*rows/2+y),d=glyphs[groups[platform][n%8]];
   const color=inks[platform][(base+(n>>>9)%2+(y>=rows/2?1:0))%4];
   const rot=(n>>>5)%4*90;
   const ink='<path d="'+d+'" fill="'+color+'"/>';
   shapes+='<g transform="translate('+col*100+' '+y*100+')"><g transform="rotate('+rot+' 50 50)">'+ink+'</g><g transform="translate(200 0) scale(-1 1) rotate('+rot+' 50 50)">'+ink+'</g></g>'
  }
 }
 return '<svg viewBox="0 0 '+cols*100+' '+rows*100+'" preserveAspectRatio="none" aria-hidden="true">'+shapes+'</svg>'
}
// Each pair keeps a live pose. New selections inherit the displayed pose, including partial folds.
const NS='http://www.w3.org/2000/svg',mix=(a,b,t)=>a+(b-a)*t,clamp=n=>Math.max(0,Math.min(1,n));
const samples=glyphs.map((d,i)=>{
 const p=document.createElementNS(NS,'path');
 // Trace both bars as one outline with a zero-area bridge on the bottom edge.
 p.setAttribute('d',i===6?'M0 0H39V100H61V0H100V100H0Z':d);
 const length=p.getTotalLength();
 return Array.from({length:48},(_,n)=>p.getPointAtLength(n*length/48)).flatMap(p=>[p.x,p.y])
});
let tiles=[],frame=0,grid='',points=new Set(),pointerFrame=0;
const rgb=hex=>[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16));
function target(platform,hash,col,row,rows){
 const n=codeFor(hash,col*rows/2+row),base=codeFor(hash,1000+col);
 const ink=inks[platform][(base+(n>>>9)%2+(row>=rows/2?1:0))%4],shape=groups[platform][n%8];
 return {r:(n>>>5)%4*90,x:0,y:0,w:1,h:1,ink,color:rgb(ink),shape,outline:samples[shape]}
}
function paint(tile,v,end){
 tile.v=v;
 const line=end?glyphs[v.shape]:'M'+v.outline.map(x=>Math.round(x*10)/10).join(' ')+'Z';
 const fill=end?v.ink:'rgb('+v.color.map(Math.round).join(',')+')';
 const pose='translate('+(50+v.x)+' '+(50+v.y)+') rotate('+v.r+') scale('+v.w+' '+v.h+') translate(-50 -50)';
 for(const {path,joint} of tile.parts){
  path.setAttribute('d',line);path.setAttribute('fill',fill);joint.setAttribute('transform',pose)
 }
}
function resetPointer(){
 cancelAnimationFrame(pointerFrame);
 points.forEach(p=>p.style.transform='');points.clear()
}
print.onpointerleave=resetPointer;
print.onpointermove=e=>{
 if(frame||reduce.matches||mobile.matches||e.pointerType!=='mouse')return;
 cancelAnimationFrame(pointerFrame);
 pointerFrame=requestAnimationFrame(()=>{
  const b=print.getBoundingClientRect(),x=(e.clientX-b.left)*32/b.width,y=(e.clientY-b.top)*5/b.height;
  const next=new Set();
  for(const t of tiles)for(let k=0;k<2;k++){
   const dx=t.col+k+.5-x,dy=t.row+.5-y,f=clamp(1-Math.hypot(dx,dy)/2.05);
   if(!f)continue;
   const p=t.parts[k].path;next.add(p);
   p.style.transform='translate('+((k?-1:1)*dx*f*10)+'px,'+dy*f*10+'px) rotate('+(dx*f*9)+'deg) scale('+(1-f*.078)+')'
  }
  points.forEach(p=>{if(!next.has(p))p.style.transform=''});points=next
 })
};
// The caption sits 10px below the art. Reserve its measured line box too.
const captionSize=new ResizeObserver(([entry])=>{
 print.style.setProperty('--caption-room',entry.contentRect.height+12+'px')
});
function weave(){
 const m=mobile.matches,cols=m?14:32,rows=m?6:5,os=selected,first=!grid,resize=grid&&grid!==cols;
 const ids=[['exe'],['arm','intel'],['deb','image'],['exe','arm','intel','deb','image']][os];
 const hash=ids.map(x=>files[x].sha256).join('');
 const interrupted=!!frame;
 cancelAnimationFrame(frame);frame=0;resetPointer();
 if(grid!==cols){
  grid=cols;
  print.innerHTML=makePrint(os,hash,cols,rows)+'<span></span>';
  captionSize.disconnect();
  captionSize.observe(print.querySelector('span'));
  tiles=Array.from(print.querySelectorAll('svg > g'),(g,i)=>{
   const col=2*Math.floor(i/rows),row=i%rows;
   const parts=Array.from(g.children,(joint,k)=>{
    const mirror=document.createElementNS(NS,'g');g.insertBefore(mirror,joint);mirror.append(joint);
    if(k)mirror.setAttribute('transform','translate(200 0) scale(-1 1)');
    return {joint,path:joint.firstElementChild}
   });
   return {col,row,parts}
  })
 }
 print.querySelector('span').textContent=os===3?'Release print  /  All platforms':'Release print  /  '+['Windows','macOS','Linux'][os];
 const still=reduce.matches||resize,svg=print.querySelector('svg'),old=print.querySelector('canvas');
 const extent=cols*100,depth=rows*100;
 // The print underneath is always the exact selected SVG. Only draw during a transition.
 const stage=document.createElement('canvas');
 const px=Math.max(1,Math.ceil(print.clientWidth*Math.min(2,devicePixelRatio)/cols));
 stage.width=px*cols;stage.height=px*rows;
 const ctx=stage.getContext('2d');
 const rad=Math.PI/180,smooth=x=>x*x*(3-2*x);
 const paths=glyphs.map(path=>new Path2D(path));
 function stamp(v,angle=0){
  ctx.save();ctx.translate(50,50);ctx.rotate((v.r+angle)*rad);ctx.translate(-50,-50);
  ctx.fillStyle=v.ink;ctx.fill(paths[v.shape]);ctx.restore()
 }
 function pair(t,fn){
  ctx.save();ctx.translate(t.col*100,t.row*100);fn(0);
  ctx.translate(200,0);ctx.scale(-1,1);fn(1);ctx.restore()
 }
 function contour(v){
  const c=Math.cos(v.r*rad),s=Math.sin(v.r*rad),points=[];
  for(let i=0;i<v.outline.length;i+=2){
   const x=v.outline[i]-50,y=v.outline[i+1]-50;
   points.push([c*x-s*y,s*x+c*y])
  }
  // Register each outline to its upper-left corner before interpolation.
  const start=points.reduce((k,p,i)=>p[0]+p[1]<points[k][0]+points[k][1]?i:k,0);
  return points.slice(start).concat(points.slice(0,start))
 }
 for(const t of tiles){
  const a=t.col/(cols-2),b=t.row/(rows-1),mid=Math.abs(b-.5)*2,side=Math.abs(a-.5)*2;
  t.from=t.dest;t.dest=target(os,hash,t.col,t.row,rows);paint(t,t.dest,true);
  t.sign=(t.col/2+t.row)%2?1:-1;
  const phase=first?(m?.66*b+.34*side:.62*mid+.38*a):
   os===0?(m?.82*b+.18*side:.7*side+.30*mid):
   os===1?Math.hypot((a-(m?.48:.22))*.89,(b-(m?.15:.5))*.76):
   m?.76*(1-b)+.24*a:.69*a+.31*(1-b);
  t.wait=phase*(interrupted?112:first?645:[292,335,555,310][os]);
  if(os===1&&!first&&!interrupted){t.src=contour(t.from);t.end=contour(t.dest)}
 }
 if(still||!ctx){old?.remove();svg.style.visibility='';return}
 const base=document.createElement('canvas');base.width=stage.width;base.height=stage.height;
 ctx.scale(px/100,px/100);
 if(old)base.getContext('2d').drawImage(old,0,0);
 else if(!first){
  for(const t of tiles)pair(t,()=>stamp(t.from));
  base.getContext('2d').drawImage(stage,0,0)
 }
 old?.remove();print.append(stage);svg.style.visibility='hidden';
 const duration=first?662:interrupted?500:[598,735,420,580][os],start=performance.now();
 function tick(time){
  ctx.clearRect(0,0,extent,depth);
  let pending=false;
  for(const t of tiles){
   const z=clamp((time-start-t.wait)/duration),u=smooth(z),s=t.sign;
   if(z<1)pending=true;
   if(z===1){pair(t,()=>stamp(t.dest));continue}
   pair(t,k=>{
    const previous=()=>{
     ctx.save();if(k){ctx.translate(100,0);ctx.scale(-1,1)}
     ctx.drawImage(base,(t.col+k)*px,t.row*px,px,px,0,0,100,100);ctx.restore()
    };
    if(z===0){if(!first)previous();return}
    ctx.save();
    if(first){
     // Each mirrored pair grows from the shared edge. Centre courses lead the outer rows.
     const reach=1-(1-z)**3,along=smooth(clamp(z*1.45));
     ctx.translate(100,50);ctx.scale(reach,along);ctx.translate(-100,-50);
     stamp(t.dest,(1-reach)*s*45)
    }else if(os===0){
     // A straight rack moves out. A full-width quarter-turn seats the neighbouring tooth.
     const drive=smooth(clamp(z/.57)),lock=smooth(clamp((z-.14)/.76)),seat=smooth(clamp((z-.85)/.15));
     ctx.beginPath();ctx.rect(0,0,100,100);ctx.clip();
     ctx.save();ctx.translate(s>0?100*drive:0,s>0?0:-100*drive);previous();ctx.restore();
     const travel=100*(1-lock)+5*(lock-seat);
     ctx.translate(s>0?-travel:0,s>0?0:travel);
     stamp(t.dest,-90*s*(1-smooth(clamp((z-.1)/.72))))
    }else if(os===1){
     // Interpolate the actual contour through a rounded envelope in world space.
     const swell=Math.sin(u*Math.PI)**2;
     if(interrupted){
      ctx.beginPath();ctx.rect(0,0,100,100);ctx.arc(50,50,72*u,0,Math.PI*2);ctx.clip('evenodd');previous();ctx.restore();ctx.save();
      ctx.beginPath();ctx.arc(50,50,72*u,0,Math.PI*2);ctx.clip();stamp(t.dest)
     }else{
      ctx.fillStyle='rgb('+t.from.color.map((c,i)=>Math.round(mix(c,t.dest.color[i],u))).join(',')+')';
      ctx.beginPath();
      for(let j=0;j<48;j++){
       const p=t.src[j],q=t.end[j],angle=(j/24-.75)*Math.PI;
       ctx.lineTo(50+mix(mix(p[0],q[0],u),62*Math.cos(angle),swell),50+mix(mix(p[1],q[1],u),57*Math.sin(angle),swell))
      }
      ctx.closePath();ctx.fill()
     }
    }else{
     // Two rigid leaves share a diagonal hinge. The second leaf follows the first.
     ctx.beginPath();ctx.rect(0,0,100,100);ctx.clip();
     if(k){ctx.translate(100,0);ctx.scale(-1,1)}
     for(let h=0;h<2;h++){
      const f=smooth(clamp((z-h*.12)/.88));
      ctx.save();ctx.beginPath();ctx.moveTo(0,100);ctx.lineTo(100,0);ctx.lineTo(100*h,100*h);ctx.closePath();ctx.clip();
      function face(next){
       ctx.save();if(k){ctx.translate(100,0);ctx.scale(-1,1)}
       if(next)stamp(t.dest);else previous();ctx.restore()
      }
      // Retire the previous face only beyond the moving crease. No overlapping fragments.
      if(f<1){
       const edge=100*(1-Math.sin(f*Math.PI*.5));
       ctx.save();
       if(h){ctx.translate(100,100);ctx.scale(-1,-1)}
       ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(edge,0);ctx.lineTo(0,edge);ctx.closePath();ctx.clip();
       if(h){ctx.translate(100,100);ctx.scale(-1,-1)}
       face(false);ctx.restore()
      }
      const fold=Math.sin(f*Math.PI*.5),a=(1+fold)/2,b=(fold-1)/2;
      ctx.translate(50,50);ctx.transform(a,b,b,a,0,0);ctx.translate(-50,-50);
      face(true);ctx.restore()
     }
    }
    ctx.restore()
   })
  }
  if(pending)frame=requestAnimationFrame(tick);
  else{stage.remove();svg.style.visibility='';frame=0}
 }
 tick(start);
 const drift=(q,x,y,duration,delay=0)=>{
  const el=$(q);if(!el)return;
  const a=el.getAnimations().find(a=>a.id==='registration');
  if(a){const pose=new DOMMatrix(getComputedStyle(el).transform);x=pose.m41;y=pose.m42;a.cancel()}
  el.animate([{transform:'translate('+x+'px,'+y+'px)'},{transform:'none'}],{id:'registration',duration,delay,fill:'backwards',easing:'cubic-bezier(.19,.68,.2,1)'})
 };
 if(first){drift('h1',0,12,620);drift('.intro p',0,6,510,70);drift('.tabs',0,5,450,130)}
 drift('em',os===0?-5:os===1?4:0,os===2?6:0,555);
 drift('.meta',os===0?-6:0,os===2?5:0,334);
 drift('.notice',0,4,365,first?185:0);
 document.querySelectorAll('.actions span').forEach(el=>el.animate([{transform:'translateY(3px)'},{transform:'none'}],{duration:290,easing:'ease-out'}))
}


function position(){
 const b=tabs[selected],bar=$('.tabs i'),prev=bar.getBoundingClientRect();
 bar.getAnimations().forEach(a=>a.cancel());
 bar.style.cssText=b?'left:'+b.offsetLeft+'px;width:'+b.offsetWidth+'px':'width:0';
 if(b&&tabs[2].offsetTop!==tabs[0].offsetTop){
  bar.style.bottom=(b.parentElement.clientHeight-b.offsetTop-b.offsetHeight-1)+'px';
  return
 }
 if(!b||reduce.matches)return;
 const end=bar.getBoundingClientRect(),delta=prev.x-end.x;
 if(prev.width&&Math.abs(delta)<1)return;
 const lead=delta<0;
 bar.animate([{transform:'translateX('+delta+'px)',width:prev.width+'px'},{transform:'translateX('+(delta*(lead?.62:.18))+'px)',width:(end.width+Math.abs(delta)*.4)+'px',offset:.48},{transform:'translateX(0)',width:end.width+'px'}],{duration:410,easing:'cubic-bezier(.22,.65,.2,1)'})

}
animate=()=>{
 document.body.dataset.os=selected;
 route=['store','arm','deb','store'][selected];step=0;position();weave()
};
function enter(el,dx,dy,ms=260){
 if(!el||reduce.matches)return;
 el.getAnimations().filter(a=>a.id==='entry').forEach(a=>a.cancel());
 el.animate([{opacity:el===reader&&reader.dataset.view==='Verify'?1:.74,transform:'translate('+dx+'px,'+dy+'px)'},{opacity:1,transform:'none'}],{id:'entry',duration:ms,easing:'cubic-bezier(.21,.75,.17,1)'})
}
for(const node of [reader,dialog]){
 function dismiss(event){
  if(reduce.matches)return;
  event.preventDefault();
  if(node.dataset.closing)return;
  node.dataset.closing='1';
  const a=node.animate([{opacity:1,transform:'none'},{opacity:0,transform:'translateY('+(mobile.matches?18:8)+'px)'}],{duration:142,easing:'ease-in'});
  a.finished.catch(()=>{}).then(()=>{if(node.dataset.closing){delete node.dataset.closing;node.close()}})
 }
 node.addEventListener('cancel',dismiss);
 node.querySelector('form').addEventListener('submit',dismiss);
 node.addEventListener('close',()=>{delete node.dataset.closing})
}
function guideMotion(){
 const demo=sheet.querySelector('.evidence');
 if(!demo)return;
 const pen=demo.querySelector('.cursor'),where=demo.querySelector('.hit');
 if(pen){
  const pos=route==='exe'&&step===1;
  const start=pos?['12%','52%']:['60%','66%'];
  pen.animate([{left:start[0],top:start[1]},{left:start[0],top:start[1],offset:.24},{left:'74%',top:'95%',offset:.81},{left:'74%',top:'95%'}],{duration:1650,easing:'cubic-bezier(.32,.14,.17,1)',fill:'both'})
 }
 where?.animate([{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0)'}],{duration:420,easing:'ease-out',delay:pen?640:120,fill:'both'});
 demo.querySelector('.afterPermission')?.animate([{opacity:0},{opacity:1}],{duration:80,delay:780,fill:'backwards'});
 const launch=demo.querySelector('.launch');
 if(launch)launch.animate([{clipPath:'inset(0 0 89% 0)'},{clipPath:'inset(0)'}],{duration:640,delay:480,fill:'backwards',easing:'cubic-bezier(.2,.72,.27,1)'})
}


// Keep the guest instructions in the same reading and visual order.
const joining=$('footer p')
joining.classList.add('joining')
function placeJoining(){
 const active=document.activeElement
 if(mobile.matches)$('#platforms').before(joining)
 else $('footer').prepend(joining)
 if(joining.contains(active))active.focus()
}
placeJoining()
mobile.addEventListener('change',placeJoining)
show(preferred);restore();if(!grid)animate();
document.fonts.ready.then(position);window.addEventListener('resize',position);mobile.addEventListener('change',weave);
reduce.addEventListener('change',()=>{if(reduce.matches){document.getAnimations().forEach(a=>a.cancel());weave()}});
$('.tabs').onkeydown=e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();let b=tabs[(tabs.indexOf(e.target)+(e.key==='ArrowRight'?1:2))%3];b.focus();b.click()}};
document.documentElement.dataset.printReady='true';
}
