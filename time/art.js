const art=document.querySelector('#art'),ctx=art.getContext('2d'),layer=document.createElement('canvas'),base=layer.getContext('2d')
const tau=Math.PI*2,{sin,cos,abs}=Math,less=matchMedia('(prefers-reduced-motion:reduce)').matches
let W,H,unit,mx=0,my=0,dx=0,dy=0,shape=0,stars=[],last=0,scrollTime=0,pulseAt=-9999
function point(t,s,r,f){
 let x,y,q,a=t*tau
 switch(shape){
 case 0:{
  a=t*8.92+.23*s-1.51; q=.207+.803*t+.067*sin(s*3.7+2*a)+.034*sin(3*a-s*3)+s*(.13+.103*sin(2*a))+.023*cos(8*s-1.5*a)
  q+=r*f*.16
  x=cos(a)*q*1.09; y=sin(a)*q*.795+.142*cos(a*2+s*1.45)
  return [x*.94+y*.46,-.42*x+y*.94]
 }
 case 1:q=.19+.62*abs(cos(2.5*a))+.13*s+.044*sin(5*a+s*9)+r*f*.12;x=cos(a+.315)*q;y=sin(a+.315)*q;break
 case 2:x=(t-.5)*2.32;y=.26*sin(8*t+.96*s+.34)+.33*cos(12*t+s*1.8)+.23*s+.04*sin(10*s+4*t)+r*f*.07;break
 case 3:x=(Math.floor(30*t)-15)*.058;y=(Math.floor((s+1)*12)-11.5)*.055+r*f*.046;x+=y*.32+.013*sin(38*t);y-=x*.28;break
 case 4:a=t*tau+.5;q=.67+.055*cos(s*6+a*3)+r*f*.063;x=cos(a)*q*.72+.49*s;y=sin(a)*q-.18*s;break
 case 5:q=Math.floor(t*5);x=(q-2)*.33+.135*s+.1*sin(6*tau*t+s);y=(t*5-q-.5)*1.27-.17*x+r*f*.1;break
 default:q=.73+.13*cos(a*3+s*4)+r*f*.09;x=sin(a*2+.35*s)*q;y=.89*sin(a*3+s*.43)*q;break
 }return [x,y]
}
function paint(){
 let seed=39482,rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296),norm=()=>rand()+rand()+rand()-1.5
 W=innerWidth;H=innerHeight
 let d=Math.min(2,devicePixelRatio,2900/W),mob=W<=780&&W<H||W/H<.8
 art.width=Math.round(W*d);art.height=Math.round(H*d)
 layer.width=art.width;layer.height=art.height
 unit=Math.min(W*.324,H*.558)
 let x=W*.752,y=H*.486
 if(mob){x=W*.659;y=H*.27;unit=Math.min(W*.454,H*.284)}
 base.setTransform(d,0,0,d,0,0);ctx.setTransform(d,0,0,d,0,0)
 base.fillStyle='#07080a';base.fillRect(0,0,W,H)
 let glow=base.createRadialGradient(x,y,0,x,y,unit*1.64)
 glow.addColorStop(0,'#100f0e');glow.addColorStop(.5,'#191510');glow.addColorStop(1,'#07080a')
 base.fillStyle=glow;base.fillRect(0,0,W,H)
 base.globalCompositeOperation='lighter'
 let buff=[]
 for(let i=0;i<8;i++){
  let b=document.createElement('canvas');b.width=b.height=80;let c=b.getContext('2d'),gr=c.createRadialGradient(40,40,0,40,40,40)
  let co=['255,217,147','255,184,101','255,235,192','250,243,222'][i%4]
  for(let [n,k] of [[0,1],[.073,.84],[.14,.32],[.32,.087],[.6,.022],[1,0]])gr.addColorStop(n,'rgba('+co+','+(i<4?k:Math.pow(1-n,3)*.063)+')')
  c.fillStyle=gr;c.fillRect(0,0,80,80);buff.push(b)
 }
 for(let i=0;i<Math.floor(W*H/460);i++){
  let a=rand()*W,b=rand()*H,v=rand()
  base.globalAlpha=(.055+rand()*.38)*(.34+.66*a/W)
  let z=3+v**8*10;base.drawImage(buff[i%4],a-z/2,b-z/2,z,z)
 }
 stars=[]
 let list=Array.from({length:172},()=>[rand()*2-1,rand(),.0008+.016*rand()**4])
 for(let i=0;i<187000;i++){
  let st=list[i%list.length],t=rand(),s=st[0]+st[2]*norm()
  if(i<23000)s=rand()*2-1
  let haze=i<20000?1:0
  let [a,b]=point(t,s,norm(),i<23000?rand()*3:.067*rand())
  let px=x+a*unit,py=y+b*unit
  if(i<5400){px+=norm()*unit*.94;py+=norm()*unit*.9}
  if(px<0||px>W||py<0||py>H)continue
  let col=i%4,v=rand(),sz=mob?.77:1
  base.globalAlpha=(.29+.69*rand())*(.36+.64*st[1])
  if(haze&&i>5400){let w=(18+rand()*56)*sz;base.globalAlpha*=.49;base.drawImage(buff[col+4],px-w/2,py-w/2,w,w);continue}
  if(v>.981||i<5400){
   let w=sz*(4+rand()**4*(i<5400?17:10))
   if(i<5400)base.globalAlpha*=.87
   base.drawImage(buff[col],px-w/2,py-w/2,w,w)
  }else{
   base.fillStyle=['#f8c78e','#b38351','#ffe9bd','#ffdb9a'][col]
   let w=sz*(.34+rand()**3*1.11);base.fillRect(px,py,w,w)
  }
  if(stars.length<2500&&rand()<.014)stars.push({x:px,y:py,r:rand(),d:rand()*tau,k:rand()})
 }
 let mask=base.createLinearGradient(0,0,mob?0:W,mob?H:0)
 mask.addColorStop(0,mob?'#07080a45':'#07080a75');mask.addColorStop(mob?.33:.28,mob?'#07080a05':'#07080a40');mask.addColorStop(mob?.6:.63,mob?'#07080ab0':'#07080a00');mask.addColorStop(1,mob?'#07080ae6':'#07080a00')
 base.globalCompositeOperation='source-over';base.globalAlpha=1;base.fillStyle=mask;base.fillRect(0,0,W,H)
 art._b=buff;draw(performance.now(),true)
}
function draw(now,force){
 if(!force&&(document.querySelector('#cover').hidden||now-last<32||less))return
 last=now;let t=now*.001
 dx+=(mx-dx)*.035;dy+=(my-dy)*.035
 ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over'
 ctx.drawImage(layer,-18+dx*12,-16+dy*10,W+36,H+32)
 ctx.globalCompositeOperation='lighter'
 let elapsed=(now-pulseAt)/1000
 for(let a of stars){
  let w=4+a.r**4*13
  let reach=elapsed<2?Math.sin(Math.min(Math.PI,elapsed*1.57))*74*a.k:0
  let x=a.x+sin(a.d+t*.51)*(12+reach)+dx*a.k*48,y=a.y+cos(a.d+t*.37)*(18+reach)+dy*a.k*31
  if(W/H<.82&&y>H*.52)continue
  ctx.globalAlpha=(.28+.25*sin(a.d*5+t*(.72+a.k)))*(.52+a.r*.31)
  ctx.drawImage(art._b[a.k>.53?2:0],x-w/2,y-w/2,w,w)
 }
}
function loop(now){draw(now);requestAnimationFrame(loop)}
art.onpointermove=e=>{mx=e.clientX/W-.5;my=e.clientY/H-.5}
art.onpointerdown=()=>pulseAt=performance.now()
let timer;addEventListener('resize',()=>{clearTimeout(timer);timer=setTimeout(paint,120)})
paint();requestAnimationFrame(loop)
