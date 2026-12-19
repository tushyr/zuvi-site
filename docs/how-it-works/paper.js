import {scene,pair,wings} from './cutouts.js'
let fibre
function stockGrain(c){
 if(!fibre){
  const tile=document.createElement('canvas');tile.width=tile.height=235
  const a=tile.getContext('2d');let seed=129
  function r(){seed=seed*16807%2147483647;return seed/2147483647}
  for(let i=0;i<3700;i++){
   let x=235*r(),y=235*r(),u=r()*6.28,l=r()**3*7+.5
   a.strokeStyle=i%2?'#52280d20':'#ffffdf48';a.lineWidth=.16+r()*.7
   a.beginPath();a.moveTo(x,y);a.lineTo(x+l*Math.cos(u),y+l*Math.sin(u));a.stroke()
  }
  fibre=c.createPattern(tile,'repeat')
 }
 return fibre
}
export function paper(api){
 const {kind,c,w,h,m,p,s,mix,rand,grad,box,path,photo,shine,type,logo,film,sky,texture,start,hover}=api
 const bold=kind==='a2',arr=s(0,.302),lift=s(.274,.85),spread=s(.33,.88),angle=Math.PI*.5*lift
 const turn=Math.sin(angle),fold=1-Math.cos(angle)
 const [x,y,W,H]=start
 const unit=bold?Math.min(w*(m?.84:.545)/640,h*(m?.512:.505)/(m?546:468)):Math.min(w*(m?.927:.548)/688,h*(m?(h<690?.405:.422):.794)/(m?584:558))
 const size=mix(W/628,unit*(bold?1.06-.06*lift:1),arr)
 const cx=mix(w/2,w*(bold||m?.5:.698),arr),cy=mix(y+H/2,h*(bold?(m?.493:.54):(m?(h<690?.485:.487):.498)),arr)
 const tilt=arr*(bold?-.104*(1-lift):-.135+.075*lift)-.009*hover
 const high=bold?(m?467:337):(m?508:395),lip=bold?112:131
 const hh=mix(H*628/W,m?394:280,arr)+(high-(m?394:280))*fold
 const hinge=(hh-lip*turn)*.5
 const top=hinge-hh
 const grain=stockGrain(c)
 const a={...api,bold,arr,lift,turn,fold,spread,angle,unit,grain,hinge,top,hh,lip}
 c.save();c.translate(cx,cy);c.scale(size,size);c.rotate(tilt)
 if(bold){
  c.save();c.globalAlpha=spread
  shine(0,-40,w/size*.62,356,'#ef79575e');c.restore()
  wings(a,false)
 }
 const shade=hinge+turn*lip+11
 c.save();c.globalAlpha=arr
 shine(0,shade,390,62,bold?'#13051dbd':'#52240573')
 shine(0,shade-7,330,19,'#25132c7a')
 c.restore()
 function stock(y,H,material,edge=0){
  c.save();c.translate(0,y+edge)
  const r=10,cut=H*.5
  const q=path('M-308 0 H308q10 0 10 10 V'+(cut-13)+'a13 13 0 0 0 0 26 V'+(H-r)+'q0 10 -10 10H-308q-10 0 -10 -10 V'+(cut+13)+'a13 13 0 0 0 0 -26 V10q0 -10 10 -10Z',material,'#fff2ce91',1)
  c.clip(q);box(-320,0,640,H,grain);box(-320,0,640,H,texture)
  c.restore()
 }
 c.save();c.globalAlpha=arr;c.shadowColor='#3218294a';c.shadowBlur=23;c.shadowOffsetY=15
 stock(top,hh,'#a88158',5);c.restore()
 stock(top,hh,grad(-308,top,307,hinge,'#edd3ad','#fff6da','#f5dbb8','#feefd5'))
 const margin=19*arr,iw=628-2*margin,ih=hh-2*margin,iy=top+margin,X=-iw/2
 c.save();c.beginPath();c.roundRect(X,iy,iw,ih,4);c.clip()
 photo(film,X,iy,iw,ih,m?.61:.52,.53)
 c.globalAlpha=s(.118,.245)
 photo(sky,X,iy,iw,ih,.425,.42)
 box(X,iy,iw,ih,grad(0,iy,0,iy+ih,'#0a142726','#09152800','#0a1327ae'))
 const mist=s(.382,.634)
 c.globalAlpha=mist
 if(!bold&&sky.naturalWidth){
  const sourceW=sky.naturalWidth*.57
  c.drawImage(sky,sky.naturalWidth*.204,0,sourceW,sky.naturalHeight*.458,X,iy,iw,ih)
 }
 box(X,iy,iw,ih,bold?grad(0,iy,0,iy+ih,'#743452','#e57668','#ffcb86','#ffe8b1'):grad(0,iy,0,iy+ih,'#011632aa','#3d659460','#c8998a','#f8c399'))
 c.globalAlpha=arr
 box(X,iy,iw,ih,grain)
 c.save();c.globalAlpha=s(.21,.274)*(1-s(.318,.415));type('Spring',X+28,iy+ih-35,'italic 86px Georgia','#fff6dc','left');c.restore()
 if(logo.naturalWidth)c.drawImage(logo,X+19,iy+18,30,30)
 type('Zuvi',X+56,iy+41,'bold 25px Arial','#fff4d8','left')
 c.restore()
 if(turn>.001){
  c.save();c.translate(0,hinge-3);c.transform(1+.02*turn,0,-.062*(1-turn),turn,0,0)
  for(let i=5;i>0;i--)stock(0,lip,'#a88162',i)
  stock(0,lip,grad(0,0,0,lip,'#775242','#d5b393','#fff0cf','#f4dec2'))
  c.save();c.globalAlpha=s(.357,.521)
  c.setLineDash([4,5]);path('M156 0 V'+lip,null,'#754c36aa',1.4);c.setLineDash([])
  const base=lip-28
  type('One movie.',-286,base,'41px House','#281c25','left')
  type('Two seats.',-114,base,'italic 38px Georgia','#281c25','left')
  type('Zuvi',232,base,'bold 43px Arial','#251e26')
  c.restore();c.restore()
 }
 scene(a);if(turn>.01){c.save();c.globalAlpha=turn;shine(0,hinge+26,345,28,"#3415226b");c.restore()}
 if(bold)wings(a,true)
 pair(a)
 c.restore()
}

