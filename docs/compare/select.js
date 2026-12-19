const {names,ess,fields,groups}=comparison;
const get=id=>document.getElementById(id);

const compact=matchMedia('(max-width:700px)');
const reduced=matchMedia('(prefers-reduced-motion:reduce)');
const ids=Object.keys(names);
const competitorDialog=get('choices');
const stage=get('stage');
let current=Motion.resume?.current||'D',topic=Motion.resume?.topic||0,full=Motion.resume?.full??(new URLSearchParams(location.search).get("view")==="full");

const text=(s,t)=>'<span>'+s+'</span><span class="short">'+t+'</span>';
function answer([a,b,c,d]){
 return '<td><strong>'+text(a,c)+'</strong><small>'+text(b,d)+'</small></td>';
}
function row(key){
 const f=fields[key];
 const concise={
  subs:['Your own subtitles','Pick a track, adjust its style in Zuvi or turn it off.','Personal','Pick, style or hide captions in Zuvi.'],
  fullhd:['Up to 1080p','No Zuvi subscription. Source and connection matter.','Up to 1080p','Free with a suitable source and connection.'],
  voice:['Talk in the room','Jump from a timed message when shared seeking is allowed.','In the room','Revisit a scene if shared seeking is allowed.'],
  guest:['No account or install','Guests open a public link in a supported browser.','Browser link','No Zuvi account or install.'],
  switch:['Keep the invitation','Queue films in the same active room.','Keep the link','Queue films in one room.']
 };
 const zuvi=!full&&concise[key]||f.Z;
 return '<tr data-key="'+key+'" class="'+(f.accent.includes(current)?'focus':'regular')+'"><th scope="row"><div>'+f.icon+text(...f.label)+'</div></th>'+answer(zuvi)+answer(f[current])+'</tr>';
}
function table(keys){
 return '<table aria-label="Zuvi and '+names[current]+'"><colgroup><col><col><col></colgroup><thead><tr><th scope="col">Capability</th><th scope="col"><div><img src="/logo.png" alt="">Zuvi</div></th><th scope="col"><button class="picker" aria-haspopup="dialog" aria-label="Change competitor, '+names[current]+'"><span>'+names[current]+'</span><small>Change<span class="qualifier"> competitor</span></small></button></th></tr></thead><tbody>'+keys.map(row).join('')+'</tbody></table>';
}
function notes(g){
 return g.notes.map(([label,body])=>'<h4>'+label+'</h4><p>'+body+'</p>').join('');
}
function chapter(index){
 const g=groups[index],keys=g.keys.filter(k=>fields[k][current]);
 const title='<h3>'+g.title+'</h3>';
 const feature='<div class="feature"><div><small>Inside Zuvi</small><strong>'+g.display+'</strong></div><div><p>'+g.summary+'</p><button class="learn" data-detail="'+index+'" aria-expanded="false">How it works <span>＋</span></button></div></div>';
 const contents=keys.length?table(keys):table([])+'<p class="gap">This topic covers Zuvi. A direct comparison with '+names[current]+' is still being verified.</p>';
 return '<article id="chapter'+index+'">'+title+(contents+feature)+'<div class="inline" hidden>'+notes(g)+'</div></article>';
}
function animate(el,dist=6,delay=0){
 if(!reduced.matches && el)el.animate([{transform:'translateY('+dist+'px)',opacity:.76},{transform:'none',opacity:1}],{duration:240,delay,easing:Motion.curve,fill:'backwards'});
}
const single=()=>compact.matches;
function highlight(){
 get('toolbar').style.setProperty('--position',topic*12.5+'%');
 get('topics').textContent='Index'+' · '+groups[topic].short+' ⌄';
 get('catalog').querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-pressed',String(topic===i)));
}
function render(){
 get('toolbar').classList.toggle('expanded',full);
 get('essentials').textContent=full?'← Essentials':'Essentials';
 get('full').setAttribute('aria-controls','stage');
 get('full').setAttribute('aria-expanded',String(full));
 get('browse').hidden=!full;
 get('essentials').setAttribute('aria-pressed',String(!full));
 get('full').setAttribute('aria-pressed',String(full));
 highlight();
 stage.innerHTML=!full?table(ess[current]):single()?chapter(topic):groups.map((_,i)=>chapter(i)).join('');
 const collapse='<button data-collapse>Collapse comparison <span aria-hidden="true">−</span></button>';
 const nav=single()?'<div class="turn"><button data-go="'+((topic+7)%8)+'">← Previous</button><button data-go="'+((topic+1)%8)+'">'+groups[(topic+1)%8].short+' →</button></div>':'';
 get('endcap').innerHTML=full?nav+collapse:'<button data-full aria-controls="stage" aria-expanded="false">Explore the full comparison <span aria-hidden="true">＋</span></button>';
 get('status').textContent='Zuvi and '+names[current]+', '+(full?groups[topic].title:'Essentials');
 measure();
}
function revealTopic(button){
 const list=get('catalog');
 const top=button.offsetTop,bottom=top+button.offsetHeight;
 if(top<list.scrollTop)list.scrollTop=top;
 else if(bottom>list.scrollTop+list.clientHeight)list.scrollTop=bottom-list.clientHeight;
}
function place(){
 const list=get('catalog');
 if(list.hidden)return;
 const rect=get('toolbar').getBoundingClientRect(),view=window.visualViewport;
 const start=view?.offsetTop||0,end=start+(view?.height||innerHeight);
 const above=rect.top-start-8,below=end-rect.bottom-8;
 list.style.width=rect.width+'px';
 const flip=below<list.scrollHeight&&above>below;
 Object.assign(list.style,{left:rect.left+'px',top:flip?'auto':rect.bottom+'px',
  bottom:flip?innerHeight-rect.top+'px':'auto',maxHeight:Math.max(0,flip?above:below)+'px'});
 if(list.contains(document.activeElement))revealTopic(document.activeElement);
}
window.visualViewport?.addEventListener('resize',place);
window.visualViewport?.addEventListener('scroll',place);
document.querySelectorAll('.step').forEach((button,i)=>button.onclick=()=>{go((topic+(i?1:7))%8);button.focus({preventScroll:true})});
function measure(){
 place();
 get('compare').style.setProperty('--bar',get('toolbar').offsetHeight+'px');
}
function align(el){
 const top=el.getBoundingClientRect().top+scrollY-get('toolbar').offsetHeight;
 window.scrollTo({top,behavior:'instant'});
}
function closeIndex(){
 get('catalog').hidden=true;
 get('topics').setAttribute('aria-expanded','false');
}
let returnPoint=Motion.resume?.returnPoint||null;
function changeMode(value,atEnd=false){
 if(value===full)return;
 closeIndex();
 const toolbar=get('toolbar');
 const end=get('endcap');
 const visible=[...stage.querySelectorAll('tbody tr')].find(row=>row.getBoundingClientRect().bottom>toolbar.offsetHeight+(stage.querySelector('thead')?.offsetHeight||0)+24);
 if(value){
  const nearStart=stage.getBoundingClientRect().top>=toolbar.offsetHeight-65;
  returnPoint={end:atEnd,product:current,y:stage.getBoundingClientRect().top,tail:end.getBoundingClientRect().top,
    row:visible?.dataset.key,rowY:visible?.getBoundingClientRect().top};
  topic=nearStart||atEnd?0:Math.max(0,groups.findIndex(g=>g.keys.includes(returnPoint.row)));
 }
 full=value;
 render();
 const edge=toolbar.offsetHeight;
 let focus=full?get('essentials'):get('full');
 if(full){
  const panel=get('chapter'+topic);
  const top=panel.getBoundingClientRect().top;
  const match=!atEnd&&!nearTop()&&panel.querySelector('[data-key="'+returnPoint.row+'"]');
  function nearTop(){return returnPoint.y>=edge-65}
  if(match){
   const desired=edge+match.closest('table').tHead.offsetHeight;
   scrollBy(0,match.getBoundingClientRect().top-desired)
  }else if(atEnd||top<edge-1)align(panel);
  Motion.shift(panel.querySelector('h3'),{translate:'0 9px',letterSpacing:'-.069em'},270)
 }else{
  if(atEnd||returnPoint?.end){
   const wanted=atEnd?Math.max(edge+92,innerHeight*.38):Math.min(innerHeight-78,Math.max(edge+92,returnPoint.tail));
   scrollBy(0,end.getBoundingClientRect().top-wanted);
   focus=end.querySelector('button')
  }else if(returnPoint){
   const old=returnPoint,shared=old.product!==current&&stage.querySelector('[data-key="'+old.row+'"]');
   const delta=shared?shared.getBoundingClientRect().top-old.rowY:stage.getBoundingClientRect().top-old.y;
   scrollBy(0,delta);
   if(end.getBoundingClientRect().bottom<edge+120)align(stage);
  }else align(stage);
  returnPoint=null;
  Motion.shift(stage.querySelector('thead'),{translate:'0 -4px'})
 }
 focus.focus({preventScroll:true});
 Motion.request()
}

function go(i){
 topic=i;closeIndex();
 if(single())render();else highlight();
 const el=get('chapter'+i);
 align(el);
 const heading=el.querySelector('h3');
 heading.tabIndex=-1;heading.focus({preventScroll:true});
 Motion.shift(heading,{translate:'-10px 0',letterSpacing:'-.065em'},310);animate(el.querySelector('.feature strong'),10);
}
get('full').onclick=()=>changeMode(true);
get('essentials').onclick=()=>changeMode(false);
get('catalog').innerHTML=groups.map((g,i)=>'<button data-go="'+i+'">'+g.title+'</button>').join('');
get('topics').onclick=()=>{
 if(!get('catalog').hidden){closeIndex();return}
 get('catalog').hidden=false;
 place();
 get('topics').setAttribute('aria-expanded','true');const selected=get('catalog').querySelector('[aria-pressed=true]');
 selected.focus({preventScroll:true});revealTopic(selected);
 Motion.shift(get('catalog'),{clipPath:'inset(0 0 75% 0)',translate:'0 -4px'});
};
function openDetail(button){
 const i=Number(button.dataset.detail);
 {
  const panel=button.closest('article').querySelector('.inline');
  panel.hidden=!panel.hidden;
  button.setAttribute('aria-expanded',String(!panel.hidden));
  button.querySelector('span').textContent=panel.hidden?'＋':'−';
  if(!panel.hidden){Motion.shift(panel,{translate:'0 -9px',clipPath:'inset(0 0 68% 0)'},300);if(panel.getBoundingClientRect().top>innerHeight*.7)align(button.closest('.feature'))}
 }
}

let trigger;
function openMenu(button){
 trigger=button;
 get('list').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(current===b.dataset.id)));
 competitorDialog.showModal();
 const box=button.getBoundingClientRect();
 competitorDialog.style.setProperty('--top',Math.max(8,Math.min(box.bottom+6,innerHeight-competitorDialog.offsetHeight-10))+'px');
 competitorDialog.style.setProperty('--right',Math.max(12,innerWidth-box.right)+'px');
 get('list').querySelector('[aria-pressed=true]').focus({preventScroll:true});
}
function select(id){
 competitorDialog.close();
 if(id===current)return;
 const article=trigger.closest('article')||stage;
 const pinned=trigger.closest('table').getBoundingClientRect().top<get('toolbar').offsetHeight-1;
 const anchor=pinned&&[...article.querySelectorAll('tbody tr')].find(r=>r.getBoundingClientRect().bottom>trigger.closest('th').getBoundingClientRect().bottom+24&&r.getBoundingClientRect().top<innerHeight&&fields[r.dataset.key][id]&&(full||ess[id].includes(r.dataset.key)));
 const oldHead=trigger.closest('th').getBoundingClientRect().height;const oldTop=(anchor||article).getBoundingClientRect().top;
 const panel=article.id;
 const open=[...stage.querySelectorAll('.inline:not([hidden])')].map(el=>el.parentElement.id);
 current=id;render();
 for(const key of open){
  const el=get(key);
  el.querySelector('.inline').hidden=false;
  el.querySelector('.learn').setAttribute('aria-expanded','true');
  el.querySelector('.learn span').textContent='−';
 }
 const next=get(panel);
 const target=anchor?next.querySelector('[data-key="'+anchor.dataset.key+'"]'):next;
 if(pinned&&!anchor)align(next);
 else if(target)scrollBy(0,target.getBoundingClientRect().top-oldTop-(anchor?target.closest('table').tHead.querySelector('th').getBoundingClientRect().height-oldHead:0));
 const picker=next.querySelector('.picker');
 (picker||get('topics')).focus({preventScroll:true});
 if(!picker)return;animate(picker.querySelector('span'),5);
 
 const edge=get('toolbar').offsetHeight;
 for(const cell of next.querySelectorAll('td:last-child')){
  const rect=cell.getBoundingClientRect();
  if(rect.bottom>edge&&rect.top<innerHeight)Motion.shift(cell.firstElementChild,{translate:'7px 0',color:'#674c86'});
 }
}
get('list').innerHTML=ids.map(id=>'<button data-id="'+id+'"><span>'+names[id]+'</span><i></i></button>').join('');
get('close').onclick=()=>competitorDialog.close();
document.addEventListener('focusin',e=>{if(!e.target.closest('#catalog,#topics'))closeIndex()});
get('list').onclick=e=>{const b=e.target.closest('button');if(b)select(b.dataset.id)};
get('list').onkeydown=e=>{
 const i=ids.indexOf(e.target.dataset.id);
 const n={ArrowDown:(i+1)%6,ArrowUp:(i+5)%6,Home:0,End:5}[e.key];
 if(n!==undefined){e.preventDefault();get('list').children[n].focus()}
};
document.addEventListener('click',e=>{
 const b=e.target.closest('button');
 if(!e.target.closest('#catalog,#topics'))closeIndex();
 if(!b)return;
 if(b.matches('.picker'))openMenu(b);
 if(b.matches('[data-go]'))go(Number(b.dataset.go));
 if(b.matches('[data-full]'))changeMode(true,true);
 if(b.matches('[data-collapse]'))changeMode(false,true);
 if(b.matches('.learn'))openDetail(b);
});
document.addEventListener('keydown',e=>{
 if(!get('catalog').hidden && e.target.closest('#catalog') && ['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.key)){
  e.preventDefault();const step=(e.key==='ArrowLeft'||e.key==='ArrowUp')?-1:1;
  const next=get('catalog').children[(Number(e.target.dataset.go)+step+8)%8];
  next.focus({preventScroll:true});revealTopic(next)
 }
 if(e.key==='Escape'&&!get('catalog').hidden){closeIndex();get('topics').focus()}
 if(e.target.matches('.picker')&&['ArrowRight','ArrowLeft'].includes(e.key)){
  e.preventDefault();trigger=e.target;select(ids[(ids.indexOf(current)+(e.key==='ArrowRight'?1:5))%6]);
 }
});
for(const modal of [competitorDialog])modal.onclick=e=>{
 const box=modal.getBoundingClientRect();
 if(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom)modal.close();
};
window.addEventListener('scroll',()=>{
 place();if(!full||single())return;
 const active=[...stage.children].findLastIndex(el=>el.getBoundingClientRect().top<=get('toolbar').offsetHeight+20);
 if(active>=0&&topic!==active){topic=active;highlight()}
},{passive:true});
new ResizeObserver(measure).observe(get('toolbar'));
window.addEventListener('resize',measure);
compact.addEventListener('change',()=>{
 if(!full)return;
 const reading=get('toolbar').getBoundingClientRect().top<=1&&stage.getBoundingClientRect().bottom>0;
 render();if(reading)align(get('chapter'+topic));
});
render();

for(const id of Motion.resume?.details||[]){
 const a=get(id);
 if(!a)continue;
 a.querySelector('.inline').hidden=false;
 a.querySelector('.learn').setAttribute('aria-expanded','true');
 a.querySelector('.learn span').textContent='−';
}

