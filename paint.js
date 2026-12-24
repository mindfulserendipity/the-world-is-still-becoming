'use strict'
// All plates, including the fictional contact sheets, are drawn from geometry.
const {sin,cos,PI,abs,min,max,pow,sqrt,exp,floor,round}=Math, tau=2*PI
const limit=(x,a=0,b=1)=>min(b,max(a,x))
const randomize=n=>()=>((n=(Math.imul(n,1664525)+1013904223)>>>0)/4294967296)
function layer(w,h){let a=document.createElement('canvas');a.width=w;a.height=h;return a}
function disc(c,x,y,r,fill){c.beginPath();c.arc(x,y,r,0,tau);c.fillStyle=fill;c.fill()}
function line(c,x,y,u,v,stroke,w=1){c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.strokeStyle=stroke;c.lineWidth=w;c.stroke()}
function wash(c,x,y,r,col,val=1){
 const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'rgba('+col+','+val+')');g.addColorStop(1,'rgba('+col+',0)');c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2)
}
function tones(c,y,h,stops){const g=c.createLinearGradient(0,y,0,h);stops.forEach((s,i)=>g.addColorStop(i/(stops.length-1),s));return g}
function grain(c,r,alpha=.05){
 let z=layer(190,190),g=z.getContext('2d'),im=g.createImageData(190,190)
 for(let i=0;i<im.data.length;i+=4)im.data.set([0,0,0,255*r()*alpha],i)
 g.putImageData(im,0,0);c.fillStyle=c.createPattern(z,'repeat');c.fillRect(0,0,2400,1400)
}
function sky(c,w,h,r,n=780){
 c.fillStyle=tones(c,0,h,['#020711','#0c1b30','#10273a','#020913']);c.fillRect(0,0,w,h)
 for(let i=0;i<n;i++){let x=r()*w,y=r()*h,b=r()**7;disc(c,x,y,.22+1.17*b,'rgba(189,224,255,'+(.1+r()*.5)+')');if(b>.77)wash(c,x,y,8,'131,188,249',.23)}
}
function figure(phase,seed=43){
 const Z=layer(720,920),g=Z.getContext('2d'),f=layer(720,920),c=f.getContext('2d'),r=randomize(seed)
 g.translate(350,8);g.scale(1.05,1.05)
 const a=sin(phase),fall=9*a*a
 g.translate(0,fall)
 g.fillStyle='#fff'
 // Profile, shoulder, jacket and pelvis
 g.fill(new Path2D('M-25 111 C-29 89 -56 73 -49 38 Q-44 3 -7 4 Q37 1 43 29 L45 46 L54 61 L44 64 L42 86 Q42 97 18 96 L16 117 Q65 143 57 212 Q53 254 43 289 Q27 319 48 373 Q62 405 51 431 L-53 433 Q-78 407 -56 351 Q-40 315 -55 255 Q-87 151 -32 122Z'))
 function limb(x,y,u,v,width,tip){
 const l=Math.hypot(v-y,u-x),p=(v-y)/l,q=(x-u)/l
 g.beginPath();g.moveTo(x-p*width,y-q*width);g.lineTo(x+p*width,y+q*width);g.lineTo(u+p*tip,v+q*tip);g.lineTo(u-p*tip,v-q*tip);g.fill()
 disc(g,x,y,width,'white');disc(g,u,v,tip,'white')
 }
 for(let k of [-1,1]){
  let b=a*k,x=85*b+16,x2=178*b-15,y2=788-fall-56*max(0,-k*cos(phase)),y=403+sqrt(196**2-x*x)
  limb(0,398,x,y,55,30);limb(x,y,x2,y2,32,18)
  g.save();g.translate(x2,y2);g.rotate(-min(0,b)*.6)
  g.fill(new Path2D('M-17 -4 Q-30 30 -13 31 L60 31 Q70 21 55 16 L17 -3Z'));g.restore()
  let u=-b*86-13,v=170+sqrt(156**2-u*u),u2=u+28-b*75,v2=v+sqrt(142**2-(u2-u)**2)
  limb(-4,170,u,v,35,20);limb(u,v,u2,v2,22,11);limb(u2,v2,u2+9,v2+39,12,7)
 }
 const m=g.getImageData(0,0,720,920).data
 c.globalCompositeOperation='lighter'
 for(let j=0;j<415000;j++){
 let x=floor(r()*720),y=floor(r()*920),i=(x+y*720)*4+3
 if(!m[i])continue
 let rim=!m[i+4*floor(1+r()*14)]||!m[i-12]||!m[i-2880*5],d=r(),s=pow(d,16)*243*r(),b=r()
 let p=x-s+sin(y*.057)*s*.157,q=y+(r()-.5)*s*.16
 c.fillStyle='rgba(155,213,255,'+(rim?.95:.065+.32*b)+')'
 c.fillRect(p,q,1+b*1.04,1.5)
 if(d>.965)line(c,p,q,x,y,'rgba(99,181,255,.085)',.85)
 if(r()<.008)wash(c,x,y,6+r()*8,'136,201,255',.3)
 }
 return f
}
function ghost(c,w,h,art,seed=72){
 let r=randomize(seed);sky(c,w,h,r,970);let u=h*.83
 wash(c,w*.52,h*.42,h*.82,'27,75,124',.41)
 for(let i=0;i<95;i++){let x=r()*w;line(c,x,0,x,u,'rgba(148,208,242,'+(.02+r()**9*.104)+')',1.25)}
 for(let i=0;i<600;i++){
 let a=r(),x=w*r(),y=u+.17*h*a*a
 line(c,x,y,x+2+r()*30,y,'rgba(138,193,233,'+r()*.19+')',1)
 }
 for(let i=-2;i<=2;i++){
 let x=w*(.5+i*.17),v=h*(.82-.12*abs(i)),z=art[i+2]
 c.save();c.translate(x,u);c.globalAlpha=[.17,.45,1,.48,.21][i+2]
 c.drawImage(z,-.39*v,-.95*v,.78*v,v)
 c.scale(1,-.58);c.globalAlpha*=.21;c.drawImage(z,-.39*v,-.93*v,.78*v,v);c.restore()
 wash(c,x,u,h*.09,'117,208,255',.28)
 }
}
function ripple(x,seed){
 let a=0
 for(let i=0;i<10;i++){
  let p=x*(1<<i),v=floor(p),t=p-v,s=k=>{let z=sin(k*83.79+seed*95)*39837;return z-floor(z)}
  a+=(s(v)*(1-t)+s(v+1)*t-.5)*pow(.58,i)
 }
 return a
}
function pine(c,x,y,h,r,color){
 line(c,x,y,x+h*.07,y-h,color,h*.026)
 for(let j=0;j<21;j++){let t=r(),v=y-h*t,u=x+h*.07*t,k=h*(.05+.27*(1-t))*(r()-.5)*2
 line(c,u,v,u+k,v-h*.08,color,h*.024)
 for(let n=0;n<5;n++)disc(c,u+k+(r()-.5)*h*.14,v-h*(.05+r()*.14),h*(.009+r()*.045),color)
 }
}
function shan(c,w,h,seed=2,full=false){
 const r=randomize(seed),paper='#edeae0'
 c.fillStyle=tones(c,0,h,['#d6d5ca','#f7f5eb','#dbdbd1']);c.fillRect(0,0,w,h)
 disc(c,w*.61,h*.298,h*.073,'#ba6a4e')
 let baseline=h*.754
 for(let i=0;i<7;i++){
  let m=i/6,base=h*(.36+.405*m),u=65-floor(m*48),col=u+','+(u+15)+','+(u+16),power= .126+m*.68
  let height=k=>{
  let x=k/w,b=ripple(x*(5-i*.48),seed+12*i),ridge=(.27+.37*m)*b+.084
  return base-h*(ridge+.19*m)*(.15+.89*abs(cos(x*3.14+.51*m-.09*i))**1.4)+h*(.03+.21*m)*sin(x*5+m*4)**2
  }
  c.beginPath();c.moveTo(0,base+h*.18)
  for(let x=0;x<w+2;x+=1.6)c.lineTo(x,min(baseline,height(x)))
  c.lineTo(w,base+h*.18);c.closePath()
  c.fillStyle=tones(c,base-h*.34,base+h*.095,['rgba('+col+','+power+')','rgba('+col+','+power*.87+')','rgba('+col+',0)']);c.fill()
  if(i>1)for(let j=0;j<2250;j++){
   let x=r()*w,y=height(x),a=r()
   if(y>baseline)continue
   if(a>.964&&m>.5)pine(c,x,y+5,(.007+r()**3*.065)*h*m,r,'rgba('+col+','+power*.77+')')
   else line(c,x,y,x-5*r(),y+h*.09*r(),'rgba('+col+','+.11*m*r()+')',.9)
  }
 }
 if(full){
  c.save();c.translate(0,h*.065);c.globalAlpha=.7
  for(let i=0;i<66;i++){let x=w*(.39+.22*r());pine(c,x,baseline-h*.12,(.05+r()*.27)*h,r,'#30433f88')}c.restore()
 }
 for(let i=0;i<690;i++){let x=r()*w,y=h*(.72+r()*.28);line(c,x,y,x+w*r()*.105,y,'rgba(55,72,67,'+r()*.13+')',.85)}
 for(let i=0;i<7;i++){let x=w*(.39+r()*.18),y=h*(.29+r()*.12),k=h*(.004+r()*.009);c.beginPath();c.moveTo(x-k,y-k*.38);c.quadraticCurveTo(x-k*.21,y-k*.41,x,y);c.quadraticCurveTo(x+.6*k,y-k*.77,x+k,y-k*.56);c.strokeStyle='#2c3534';c.lineWidth=h*.0014;c.stroke()}
 grain(c,r,.076)
}
function blossom(c,x,y,size,seed,values=[],style=0,amount=1,gene=null){
 let r=randomize(seed),petals=[],tip='#d3bcf7'
 c.save();c.translate(x,y);c.scale(size/700,size/700)
 function grow(x,y,a,s,d){
  const input=values.length?values[(d*7+floor(abs(x)/18))%values.length]:.42
  let len=s*(.83+r()*.38),dir=a+(r()-.5)*.42+(input-.43)*.32;if(gene){dir=dir*(.85+.21*gene[0])+.05*(gene[1]-.5);len*=.968+.063*gene[3]}
  let xx=x+len*sin(dir),yy=y-len*cos(dir),cx=x+len*.66*sin(a-.18),cy=y-len*.66*cos(a-.18)
  c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(cx,cy,xx,yy);c.strokeStyle=d<3?'#b597da82':'#988aba';c.lineWidth=pow(d,2.08)*.147+.58;c.stroke()
  c.lineWidth=max(.38,c.lineWidth*.25);c.strokeStyle='#ffe8d6c4';c.stroke()
  if(d<=3){
    for(let i=0;i<4+style*3;i++){
     let b=r()*tau,z=pow(r(),1.65)*(15+style*9)
     petals.push([xx+cos(b)*z,yy+sin(b)*z,r(),r()])
    }
  }
  if(d<=0)return
  let k=d>5?.63:.68
  grow(xx,yy,dir*.92+(r()-.5)*.6,len*k*(.99+input*.15),d-1)
  grow(xx,yy,dir*.96+(r()-.1)*.72+.22,len*(.53+r()*.24),d-1)
  if(d>2||r()<.4)grow(xx,yy,dir*.84-(r()*.64+.31),len*(.51+r()*.27),d-1)
 }
 grow(0,0,-.13,165,8)
 c.globalCompositeOperation='lighter'
 for(let [a,b,t,u] of petals){
  if(t>amount)continue
  let col=u<(gene?.[1]||.19)?'255,183,112':u<.7?'158,122,226':'165,214,255'
  if(u>.94)wash(c,a,b,13,'118,84,175',.07)
  c.fillStyle='rgba('+col+','+(.10+.46*t)+')';c.fillRect(a,b,.82+u*1.67,.82+u*1.7)
 }
 c.restore()
}
function spring(c,w,h,seed=11,values=[],style=0,amount=1,gene=null){
 let r=randomize(907)
 sky(c,w,h,r,1163);c.fillStyle=tones(c,0,h,['#100c3090','#39255864','#100d23']);c.fillRect(0,0,w,h)
 wash(c,w*.5,h*.59,h*.76,'92,73,165',.48)
 for(let i=0;i<4;i++){
 c.fillStyle=['#392e5c66','#231c4388','#171631','#0c0d20'][i];c.beginPath();c.moveTo(0,h)
 for(let x=0;x<=w+3;x+=3)c.lineTo(x,h*(.57+.083*i+.172*ripple(x/w*5,i+1)))
 c.lineTo(w,h);c.fill()
 }
 let z=layer(w,h),g=z.getContext('2d')
 blossom(g,w*.5,h*.818,min(h*.925,w*.79),seed,values,style,amount,gene);c.drawImage(z,0,0)
 c.save();c.translate(0,h*1.636);c.scale(1,-1);c.globalAlpha=.23
 for(let i=0;i<h*.19;i+=2)c.drawImage(z,(r()-.5)*(.9+i*.16),h*.818-i,w,2,0,h*.818-i,w,2)
 c.restore();wash(c,w*.5,h*.818,h*.094,'240,197,255',.41)
 for(let i=0;i<1200;i++){let x=r()*w,y=h*(.782+r()*.22);c.fillStyle='rgba(188,173,255,'+(r()*.44)+')';c.fillRect(x,y,2+r()**7*38,1)}
}
