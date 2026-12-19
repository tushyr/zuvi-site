(()=>{
 const root=document.querySelector('.bring'),$=s=>root.querySelector(s)
 const motion=matchMedia('(prefers-reduced-motion:reduce),(max-height:509px)')
 const portrait=matchMedia('(max-width:700px),(max-aspect-ratio:4/5)')
 const back=document.createElement('div');back.className='back';$('.visual').prepend(back)
 const clamp=x=>Math.max(0,Math.min(1,x)),smooth=x=>clamp(x)**2*(3-2*clamp(x))
 const px=x=>x.toFixed(2)+'px', lerp=(a,z,t)=>a+(z-a)*t, mix=(a,z,t)=>a.map((x,i)=>lerp(x,z[i],t))
 function box(el,[x,y,w,h]){Object.assign(el.style,{left:px(x),top:px(y),width:px(w),height:px(h)})}
 function capture(name,frame,cam,mask){
 const el=$('.'+name),[x,y,w,h]=frame,[sx,sy,k]=cam
 box(el,frame);el.style.clipPath=mask
 el.firstElementChild.style.transform='translate('+px(-sx*k)+','+px(-sy*k)+') scale('+k+')'
 }
 const inset=(x,y,r=0)=>'inset('+y+'% '+x+'% round '+r+'px)'
 let queued=false,last=-1
 function render(){
 queued=false
 const pin=$('.pin'),pos=root.getBoundingClientRect(),w=pin.offsetWidth,h=pin.offsetHeight
 if(motion.matches){document.querySelector('main').inert=false;root.inert=false;root.style.pointerEvents='auto';document.querySelector('main').style.translate='';return}
 const p=clamp(-pos.top/(h*journey.prepare)),step=(s,e)=>smooth((p-s)/(e-s)),m=portrait.matches
 const open=step(0,.163),room=step(.597,.69),done=step(.761,.854)
 document.querySelector('main').style.translate='0 '+px(Math.min(h*.201,Math.max(0,-pos.top)))
 root.style.pointerEvents=p>=.13?'auto':'none'
 document.querySelector('main').inert=p>=.13;root.inert=p<.13
 pin.style.visibility=p>0?'visible':'hidden'
 // A current paragraph has explicit visibility. Clear the previous clip
 // on reverse so descendants cannot paint through the inactive pin.
 if(p===0){$('.shell').style.clipPath='inset(50%)';return}
 const shell=$('.shell')
 shell.style.clipPath='ellipse('+(open*120)+'% '+(open*123)+'% at 50% 104%)'
 const phase=p<.352?0:p<.644?1:p<.805?2:3
 if(last!==phase){
 last=phase;root.querySelectorAll('[data-text]').forEach((x,i)=>{x.classList.toggle('current',i===phase);x.setAttribute('aria-hidden',i!==phase)})
 }
 const tag=$('.stepLabel');if(tag.dataset.step!==String(phase)){tag.dataset.step=phase;tag.textContent=['Choose','Review','Room','Room'][phase]};tag.style.opacity=open;const visual=$('.visual'),movie=$('.movie'),image=$('.movie img'),fold=$('.movie .fold')
 const gap=.251
 const cropX=5,cropY=0,cropW=1366-cropX*2,cropH=685
 let k=Math.min(w*(.79)/cropW,h*(.647)/cropH)
 let fw=k*cropW,fh=k*cropH
 let frame=[(w-fw)/2,h*gap+(h*(.647)-fh)*.5,fw,fh]
 let choose=frame,review=frame,ready=frame
 let chooseCam=[cropX,cropY,k],revCam=[cropX,cropY,k],roomCam=[cropX,cropY,k]
 let start,drop,art,played
 if(!m){
 const toMap=([x,y,width,height])=>[frame[0]+(x-cropX)*k,frame[1]+(y-cropY)*k,width*k,height*k]
 art=toMap([194,265,588,248]);played=toMap([104,190,647,401])
 const file=Math.min(h*.309,w*.218)
 start=[frame[0]-file*.23,frame[1]+fh*.335,file,file*1.054]
 drop=[w/2-file*.255,frame[1]+fh*.25,file*.51,file*.54]
 }else{
 const top=.287,limit=.885
 const aw=Math.min(.89*w,h*.536),ah=h*(limit-top),ax=(w-aw)/2,ay=h*top
 frame=[ax,ay,aw,ah]
 choose=frame
 const rh=ah*.568,sy=ay+ah-rh,s=Math.min(aw/397,rh/326)
 review=[ax,sy,aw,rh];ready=review
 revCam=[Math.max(794,986-aw/s/2),357-rh/s/2,s];roomCam=[Math.max(794,986-aw/s/2),383-rh/s/2,s]
 art=[ax,ay,aw,ah-rh];played=art
 const file=Math.min(aw*.425,ah*.365)
 start=[ax+aw*.505,ay+ah*.592,file,file*1.04]
 drop=[w*.5-file*.25,ay+.38*ah,file*.5,file*.53]
 const sc=Math.min(aw/364,ah/345)
 chooseCam=[683-aw/sc/2,303-ah*.405/sc,sc]
 }
 box(back,frame)
 const fly=step(.203,.291),expand=step(.285,.372)
 const size=mix(mix(mix(start,drop,fly),art,expand),played,room)
 visual.style.transform='translateY('+px((1-open)*h*.095)+')'
 const angle=m?0:4*(1-step(.16,.312))
 const pitch='perspective(1550px) rotateX('+angle+'deg)'
 for(const plane of [back,$('.choose'),$('.review')])plane.style.transform=pitch
 back.style.opacity=1
 const depth=(1-fly)*-9+fly*(1-expand)*4
 movie.style.transform='rotate('+depth+'deg)'
 movie.style.filter='none'
 movie.style.boxShadow='0 24px 60px rgba(10,7,25,'+(.65*(1-expand))+')'
 const thickness=(1-expand)*.052
 Object.assign(image.style,{width:(100-200*thickness)+'%',height:(100-530*thickness)+'%',left:thickness*100+'%',top:thickness*100+'%',borderRadius:px(11*(1-expand))})
 fold.style.opacity=1-expand;movie.lastElementChild.style.opacity=1-fly
 movie.style.clipPath='polygon(0 0,'+(73+expand*27)+'% 0,100% '+(27-expand*27)+'%,100% 100%,0 100%)'
 box(movie,size)
 movie.style.borderRadius=px((1-expand)*15+(m?11:6)*expand)
 const under=step(.372,.399)
 movie.style.opacity=1
 if(!m)movie.style.opacity=1-under*(1-step(.585,.606))-step(.699,.736)
 
 const mask=inset(0,m?step(.293,.33)*50:0)
 capture('choose',choose,chooseCam,mask)
 const reveal=step(.309,.393)
 capture('review',review,revCam,'none')
 $('.review').style.opacity=+(p>=(m?.347:.368))
 $('.review').style.translate='0 '+px((m?16:0)*(1-reveal))
 $('.choose').style.opacity=1-step(.293,.331)
 const prepping=step(.612,.665)
 $('.review').style.visibility=prepping===1?'hidden':'visible'
 $('.wait').style.visibility=done===1?'hidden':'visible'
 $('.choose').style.visibility=reveal===1?'hidden':'visible'
 capture('wait',ready,roomCam,'none');$('.wait').style.opacity=+(prepping>=.55)
 capture('ready',ready,roomCam,'none');$('.ready').style.opacity=+(done>=.5)
 }
 function request(){if(!queued){queued=true;requestAnimationFrame(render)}}
 addEventListener('scroll',request,{passive:true});addEventListener('resize',request)
 motion.addEventListener('change',()=>{root.inert=false;request()})
 render()
})()
journey.bringReady=true
