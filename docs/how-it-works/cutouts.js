function disc(c,x,y,r,col){
 c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()
}
function tree(c,x,y,h,bend){
 c.save();c.translate(x,y);c.scale(h/100,h/100);c.transform(1,0,bend,1,0,0)
 c.beginPath();c.moveTo(0,-100)
 for(let j=0;j<2;j++){
  let dir=j?-1:1
  c.moveTo(0,-100)
  for(let i=0;i<9;i++){
   let w=dir*(4+i*1.9),z=-82+i*8.9
   c.lineTo(w*.44,z-7);c.lineTo(w,z+1);c.lineTo(w*.71,z-.5);c.lineTo(w*.77,z+2);c.lineTo(w*.32,z-2)
  }
  c.lineTo(dir*1.6,-8);c.lineTo(dir*1.6,4);c.lineTo(0,4)
 }
 c.fill();c.restore()
}
function layer(a,shape,color,edge,shadow=10){
 const {c,path,grain,box}=a
 c.save();c.shadowColor='#160e26a1';c.shadowOffsetY=-shadow*.38;c.shadowOffsetX=shadow*.36;c.shadowBlur=shadow
 const q=path(shape,color);c.restore()
 c.save();c.clip(q);box(-1700,-800,3400,1240,grain);c.restore()
 if(edge)path(shape,null,edge,1.65)
}
export function scene(a){
 const {c,hh,hinge,top,turn,bold,m,s,grad,path,box,grain,rand,hover}=a
 const sky=s(.375,.68)
 if(!sky)return
 c.save();c.translate(0,hinge)
 const moonY=-hh*(bold?.59:.622)+56*(1-sky)
 const r=bold?88:39
 c.save();c.globalAlpha=sky
 c.translate(bold?0:21,moonY)
 for(let i=0;i<(bold?72:3);i++){
  if(bold){
   c.rotate(Math.PI/36)
   const y=Math.min(153,hh*.34)-(i%3)*8
   path('M0 -97V-'+y,null,'#ffeabc8a',1)
  }else{c.beginPath();c.arc(0,0,48+i*7,0,2*Math.PI);c.strokeStyle='#ffecc781';c.lineWidth=.82;c.stroke()}
 }
 c.shadowColor='#210f3144';c.shadowOffsetX=3;c.shadowOffsetY=4;c.shadowBlur=5
 disc(c,0,0,r,grad(0,-r,0,r,'#fff7cc','#ffdda0'))
 c.shadowColor='transparent';disc(c,0,0,r,grain)
 c.restore()
 const palette=bold?['#cf665f','#9e4057','#6f2950','#401b43','#26132e']:['#7594a8','#456580','#284262','#152a43','#0a1a31']
 for(let j=0;j<5;j++){
  const prog=s(.343+.055*j,.63+.05*j)
  const f=Math.sin(prog*1.57)
  if(f<.001)continue
  const lift=(1-Math.cos(prog*1.57))
  c.save();c.translate(0,-16+turn*(5+j*9));c.transform(1,0,(j%2?1:-1)*.047*(1-f),f,0,0)
  const depth=m?1.14:1,extent=290+j*4+lift*[0,5,44,23,10][j]
  const contour=[]
  for(let i=0;i<=60;i++){
   const t=i/60,b=t*2-1,x=b*extent
   const min=[135,102,69,43,15][j],max=[202,173,212,136,78][j]
   let y=(min+(max-min)*Math.pow(Math.abs(b),1.25)+Math.sin(7.3*b+1.6*j)*11+Math.sin(16*b+j*7)*6+rand()*9)*depth
   if(!bold&&j===0)y+=Math.max(0,1-Math.abs(b+.56)*4)*54+Math.max(0,1-Math.abs(b-.46)*4)*61
   if(bold)y+=23*Math.sin(3*b+j)*Math.abs(b)
   contour.push([x,-y])
  }
  const d='M'+contour.map(z=>z.join(' ')).join('L')+'L'+(292+j*4)+' 2H-'+(292+j*4)+'Z'
  const edge=bold?'#ffcc9385':'#e9cda5b8'
  layer(a,d,grad(0,-200,0,0,palette[j],palette[Math.min(4,j+1)]),edge,6+4*lift)
  if(!bold&&j===0){
   for(let i of [13,44]){
    let [x,y]=contour[i]
    path('M'+x+' '+y+'l-37 73 31 -38 5 14 8 -22 23 18Z','#f8dcc8c9')
   }
  }
  if(j>=2){
   c.fillStyle=palette[j]
   for(let i=1;i<60;i++){
    const [x,y]=contour[i],scale=(Math.abs(x)/extent)**1.45
    const r=rand()
    if(scale>.074)tree(c,x,y+6,10+scale*(j===3?82:55)*(.15+r),.04-.08*r)
   }
   if(j===3){
    c.fillStyle=palette[3]
    tree(c,-268,-87,m?174:155,-.06);tree(c,265,-93,m?149:122,.055)
   }
  }
  c.restore()
 }
 c.restore()
}
export function wings(a,front){
 const {c,w,unit,hinge,hh,grad,box,s,path,grain,rand,m}=a
 const progress=s(front?.494:.345,front?.915:.773)
 if(!progress)return
 const span=w/(2*unit)+66
 for(const side of [-1,1]){
  c.save();c.translate(0,hinge);c.scale(side,1)
  const stretch=Math.sin(progress*Math.PI*.5)
  const offset=front?194:293
  c.translate(offset,0)
  const width=(span-offset)*stretch
  const rise=m?270:236
  const count=m?3:7
  for(let j=0;j<count;j++){
   const u=j/count,v=(j+1)/count
   const X=u*width,R=v*width,peak=t=>-rise*(.8+.43*Math.sin(t*5+(side>0?.2:0))+.23*t)
   const y0=peak(u),y1=peak(v)
   const bottom=front?21:-4
   const bias=front?108:0
   c.save()
   c.translate(0,12*(1-stretch))
   c.scale(1,front?progress:Math.min(1,progress*1.7))
   const height=(y,k)=>y+bias+(front?92*(1-k)+29*Math.sin(k*6):0)
   const h0=height(y0,u),h1=height(y1,v)
   const face='M'+X+' '+h0+'L'+((X+R)/2)+' '+((h0+h1)/2-19*Math.sin(j*9+1))+'L'+R+' '+h1+'V'+bottom+'H'+X+'Z'
   const warm=front?['#441643','#201026']:['#b35656','#803453']
   const color=j%2?grad(X,0,R,0,...warm):grad(X,0,R,0,...warm.reverse())
   layer(a,face,color,'#ffce956b',7)
   if(front&&progress>.01){
    c.fillStyle=j%2?'#371335':'#260f29'
    for(let r=1;r<13;r++){
      const f=r/13
      const y=h0+(h1-h0)*f-19*Math.sin(j*9+1)*(1-Math.abs(2*f-1))
      tree(c,X+(R-X)*f,y+7,(m?20:41)*(.55+rand())*progress,.02)
    }
   }
   c.clip(new Path2D(face))
   if(!front){
    const crest=x=>-91-45*Math.sin(8*x+side)-79*x+13*Math.cos(21*x)
    let line='M'+X+' 0'
    for(let l=0;l<=16;l++)line+=' L'+(X+(R-X)*l/16)+' '+(crest(u+(v-u)*l/16)-rand()*9)
    path(line+'L'+R+' 0Z',j%2?'#5a1e45a3':'#5d20457a','#ffb98b88',1.2)
    c.fillStyle='#431636ac'
    for(let n=0;n<24;n++){
     const t=rand()
     tree(c,X+(R-X)*t,19-48*Math.sin((u+t/count)*3),28+rand()*68,.02)
    }
   }
   for(let n=0;n<13;n++){
    const y=bottom-10-n*13
    path('M'+X+' '+y+'l'+(R-X)+' '+((j%2?1:-1)*18),null,'#ffd19922',.9)
   }
   c.restore()
  }
  c.restore()
 }
}
export function pair(a){
 const {c,s,hinge,turn,path,shine,grad,bold,m,grain}=a
 const t=s(.552,.903)
 if(!t)return
 c.save();c.translate(0,hinge+41*turn);c.transform(1,0,-.09*(1-t),Math.sin(Math.PI*t/2),0,0)
 shine(0,2,241,10,'#261425bf')
 const navy=bold?'#231227':'#0b1729',rim='#ffdb9d'
 layer(a,'M-215 1 Q-158 -6 -98 -10 L-61 -16 L-23 -14 L14 -20 L95 -10 L126 -10 L208 1 Z',navy,rim,3)
 c.translate(0,-13);c.scale(m?1.22:1.08,m?1.22:1.08)
 c.lineJoin='round'
 const hair='M-52 -22 C-51 -38 -63 -53 -52 -74 Q-45 -91 -25 -87 C-14 -86 -9 -76 -10 -64 Q-9 -54 -4 -48 L-8 -33 Z'
 const coat='M-57 0 Q-53 -15 -57 -34 Q-51 -48 -34 -51 L-17 -55 Q0 -54 6 -37 L17 -9 L35 -3 L36 0Z'
 const jacket='M-4 -2 L-8 -19 Q-6 -49 4 -57 L15 -65 L40 -63 Q61 -59 62 -39 L72 -6 L63 -3 L49 -28 L46 0 Z'
 const head='M12 -59 L11 -68 Q5 -73 5 -82 C0 -92 7 -102 18 -102 Q24 -107 35 -100 C48 -97 48 -79 41 -72 L39 -60 Z'
 c.save();c.translate(8*(1-t),0);layer(a,jacket,grad(0,-60,37,0,bold?'#562542':'#233952',navy),rim,4)
 layer(a,head,navy,rim,2)
 path('M8 -59Q25 -59 42 -66L45 -59Q32 -50 5 -54Z',bold?'#eb9f6d':'#65869b')
 c.restore();c.translate(-8*(1-t),0);layer(a,coat,grad(-39,-52,0,-4,bold?'#bc5655':'#9a4037',navy),rim,4)
 layer(a,hair,navy,rim,2)
 path('M-45 -74Q-50 -59 -41 -44M-37 -67Q-37 -42 -28 -35M36 -48Q49 -45 47 -15',null,'#ffe5ae50',1.25)
 path('M-7 -49Q-21 -27 -14 -8M-39 -43L-42 -11',null,'#23132d77',1.4)
 c.restore()
}
