'use strict'
const incoming=album.from||null
const scale=[146.83,196,220,246.94,293.66,329.63,392,440,493.88,587.33,659.25,783.99,880,987.77,1174.66]
const mix=(a,b,k)=>a+(b-a)*k,dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y)
function imageFit(c,z,w,h){let k=max(w/z.width,h/z.height);c.drawImage(z,(w-z.width*k)/2,(h-z.height*k)/2,z.width*k,z.height*k)}
function stamp(c,x,y,str,size=16,color='#fff',align='center'){
 c.fillStyle=color;c.textAlign=align;c.font=size+'px "Helvetica Neue",sans-serif';c.fillText(str,x,y)
}
function sparkle(c,x,y,s,color='186,220,255'){
 wash(c,x,y,13*s,color,.39);disc(c,x,y,s*1.8,'rgba('+color+',.95)')
}
function echoes(){
 let people=[.09,.5,1.18,2.54,3.09,3.64,4.28,5.65].map((t,i)=>figure(t,i+103))
 let trail=[],weights=[.53,.32,.11],clock=0,last=0,flowers=[],lastFlash=0,dev=0,samples=0,lag=480
 let beats=[],response=[],keep=false,demo=true,start=0,echoes=0,anchor=0
 let horizon=incoming?.horizon||.38
 let under=null
 function history(s){for(let i=trail.length-1;i>=0;i--)if(trail[i].t<=s)return trail[i];return trail[0]}
 function push(p,t){
  let past=trail.at(-1)
  let v={...p,t,vx:0,vy:0,fx:p.x,fy:p.y}
  if(past){
   let dt=max(.01,t-past.t)
   for(let k of ['x','y']){
    let q='v'+k
    v[q]=limit((p[k]-past[k])/dt,-2.4,2.4)*.42+past[q]*.58
    let vec=weights.map((_,j)=>trail.at(-j-1)?.[q]||0),guess=vec.reduce((s,x,i)=>s+x*weights[i],0)
    let err=v[q]-guess
    weights=weights.map((a,i)=>limit(a+.13*err*vec[i]/(.04+vec.reduce((s,z)=>s+z*z,0)),-.56,1.35))
    v['f'+k]=limit(v[k]+horizon*weights.reduce((s,a,i)=>s+a*(i?vec[i-1]:v[q]),0),.07,.93)
   }
   let old=history(t-horizon),e=Math.hypot(v.x-old.fx,v.y-old.fy)
   if(!demo&&old.t<=t-horizon+.06){samples++;dev+=min(.98,e*4.2)}
   if(room===4&&e>.115&&t-lastFlash>.18){
    flowers.push({...v,mag:limit(e*2.4,.2,1),petals:4+floor(e*15)%9})
    lastFlash=t;echoes++;tone(scale[echoes%9],0,.14,2.2)
   }
  }
  trail.push(v);if(trail.length>230)trail.shift()
 }
 function answer(){
  response=[];let len=beats.slice(1).map((u,i)=>limit(u-beats[i],.15,1.6))
  let pace=len.reduce((v,s,i)=>v+s*(i+1)/6,0)
  let t=clock
  for(let k=0;k<8;k++){t+=keep?len[k%3]:pace;response.push({t,hz:scale[[2,4,5,7,5,4,1,2][k]]})}
  refresh()
 }
 function tap(){
  requestMusic()
  if(beats.length===4||clock-beats.at(-1)>3){beats=[];response=[]}
  beats.push(clock);tone(scale[[2,4,5,7][beats.length-1]],0,.36,2.1)
  if(beats.length===4)answer();else refresh()
 }
 function point(p,down){
  if(demo){trail=[];demo=false}
  if(room===3&&down)tap()
 }
 function enter(){
  trail=[];flowers=[];start=clock;demo=true;lag=480;last=0;response=[];beats=[];under=null
 }
 function draw(c,w,h,t,p){
  clock=t
  let r=randomize(72)
  if(!under||under.width!==w||under.height!==h){
   under=layer(w,h);let z=under.getContext('2d');sky(z,w,h,r,840);wash(z,w*.51,h*.64,w*.64,'29,81,135',.36)
   for(let i=0;i<148;i++){let x=r()*w;line(z,x,0,x,h*.87,'rgba(144,203,255,'+(.013+.12*r()**8)+')',.9)}
   for(let j=0;j<520;j++){let x=r()*w,y=h*(.83+r()**2*.17);line(z,x,y,x+r()*w*.036,y,'rgba(142,197,243,'+r()*.15+')',1)}
  }
  c.drawImage(under,0,0)
  if(room===3){
   let dx=w/12,b=h*.59
   for(let i=0;i<12;i++){
    const k=i%4,age=t-(i<4?beats[k]:response[i-4]?.t),hit=age>=0,bright=hit?exp(-age*3):.08+.05*cos(2*t+i)
    let x=(i+.5)*dx,y=b-.14*h*sin(k*1.48+1)*(.4+bright)
    let col=i<4?'255,202,130':'134,207,255'
    for(let j=-3;j<4;j++)line(c,x+j*2,h*.09,x+j*2+4*sin(t*6+j)*bright,h*.87,'rgba('+col+','+(.08+.42*bright)+')',j===0?2:.6)
    wash(c,x,y,dx*1.85,col,.15+bright*.62);sparkle(c,x,y,2+bright*9,col)
    if(hit&&!response[i-4]?.done&&i>=4){tone(response[i-4].hz,0,.29,2);response[i-4].done=true}
   }
   statusText(beats.length<4?L('Your pulse  ·  ','你的节拍　')+beats.length+' / 4':keep?L('Your pauses, repeated','原来的停顿'):L('The machine’s steady answer','机器的匀速应答'))
   return
  }
  if(t-last>.019||!trail.length){
   let v=demo?{x:.5+.27*sin((t-start)*1.54),y:.53+.15*cos((t-start)*2.42)}:p
   push(v,t);last=t
  }
  let a=trail.at(-1),b=room===0?history(t-2):room===1?history(t-lag/1000):{x:a.fx,y:a.fy}
  const size=min(h*.595,w*.76)
  function drawAt(i,pt,alpha,shift=0){
   const x=pt.x*w,y=h*(.697+.208*pt.y),z=people[(8+floor((pt.x+shift)*16)%8)%8]
   c.save();c.globalCompositeOperation='lighter';c.globalAlpha=alpha;c.drawImage(z,x-size*.39,y-size*.95,size*.78,size)
   c.translate(x,y);c.globalAlpha*=.15;c.scale(1,-.5);c.drawImage(z,-size*.39,-size*.96,size*.78,size);c.restore()
   wash(c,x,y,h*.111,'103,178,240',alpha*.38)
  }
  for(let i=1;i<trail.length;i++){
   let u=trail[i-1],v=trail[i],n=1-(t-v.t)/2.45;if(n<=0)continue
   line(c,u.x*w,u.y*h,v.x*w,v.y*h,'rgba(255,209,157,'+(.64*n)+')',1.6)
   if(room>=2)line(c,u.fx*w,u.fy*h,v.fx*w,v.fy*h,'rgba(128,192,248,'+.64*n+')',1.4)
  }
  if(room!==4){
   drawAt(0,a,.31)
   for(let j=4;j>=0;j--){let f=j*.13;drawAt(j,{x:mix(b.x,a.x,f),y:mix(b.y,a.y,f)},j?.052:.97)}
  }
  sparkle(c,b.x*w,b.y*h,2.5);sparkle(c,a.x*w,a.y*h,3.4,'255,188,92')
  flowers=flowers.filter(v=>t-v.t<5)
  if(room===4)for(let v of flowers){
   let age=t-v.t,x=v.x*w,y=v.y*h,k=v.mag*min(h,w)*.23*(1-exp(-age*2)),f=1-age/5
   wash(c,x,y,k*1.7+1,'90,163,245',.3*f)
   c.save();c.translate(x,y);c.rotate(age*.19);c.globalCompositeOperation='lighter'
   for(let i=0;i<17;i++){
    c.beginPath();for(let j=0;j<=290;j++){
     let a=j*tau/290,q=k*(.26+.7*abs(cos(v.petals*a*.5))**1.6)*(.3+i*.045)
     c.lineTo(q*cos(a),q*sin(a))
    }
    c.strokeStyle='rgba(138,202,255,'+f*.37+')';c.lineWidth=1.05;c.stroke();c.rotate(.012)
   }c.restore()
  }
  statusText(room===0?L('Two seconds behind','延迟两秒'):room===1?lag+' ms':room===2?L('Forecast  ·  +','预测　+')+round(horizon*1000)+' ms':L('Unexpected blooms  ·  ','意外之花　')+echoes)
 }
 function options(){
  const reset=[L('Start over','重新开始'),()=>{enter();refresh()}]
  if(room===0)return [[L('Hold still','停下来'),()=>{if(trail.length)pointer={x:trail.at(-1).x,y:trail.at(-1).y};demo=false}],reset]
  if(room===1)return [[lag?L('Shorten delay','缩短延迟'):L('Restore delay','恢复延迟'),()=>{lag=lag?max(0,lag-120):480;refresh()}],reset]
  if(room===2)return [[L('Change the horizon','改变预测距离'),()=>{horizon=horizon<.3?.44:horizon<.6?.72:.18}],reset]
  if(room===3)return [[L('Tap a beat','敲一拍'),tap],[keep?L('Even tempo','匀速续奏'):L('Keep pauses','保留停顿'),()=>{keep=!keep;if(beats.length===4)answer();refresh()}],reset]
  return [[L('Change direction','突然转向'),()=>{demo=false;pointer={x:pointer.x<.52?.83:.17,y:.25+Math.random()*.48}}],[L('Save light print','收藏光印'),()=>printArt()]]
 }
 return {enter,point,draw,options,trace:()=>samples?{energy:limit(dev/samples)}:null}
}
function photograph(n){
 let a=layer(620,680),c=a.getContext('2d'),r=randomize(n*19+245)
 shan(c,620,680,8)
 c.fillStyle='#f7d4a648';c.fillRect(0,0,620,680)
 c.fillStyle=tones(c,315,680,['#ddd5bc20','#b3aba3','#625e56']);c.fillRect(0,315,620,365)
 for(let i=0;i<3500;i++){let x=r()*620,y=375+r()*305;line(c,x,y,x+r()*66,y,'rgba(255,246,217,'+r()*.31+')',1)}
 for(let i=0;i<22;i++){
  let t=i/22,f=t*t,y=470+240*f,b=61+f*158
  line(c,238-b,y,231+b,y,'#453d35',2+40*t);line(c,238-b,y,231+b,y,'#7d7365',1+30*t)
  for(let j=0;j<14;j++){let x=234-b+2*r()*b;line(c,x,y+t*r()*11,x+r()*b*.28,y+t*r()*11,'#312e2680',.9)}
 }
 function human(x,y,s){
  c.save();c.translate(x,y);c.scale(s,s);c.fillStyle='#322d29'
  line(c,-6,-48,-8,0,'#392f29',7);line(c,8,-47,9,0,'#392f29',7)
  c.fill(new Path2D('M-6 -113 Q-20 -112 -15 -86 L-21 -60 L-14 -56 L-5 -82 L12 -81 L20 -57 L25 -59 L19 -95 L12 -110Z'))
  c.fillStyle='#ded3bd';c.fill(new Path2D('M-7 -113 Q-17 -113 -19 -95 L-12 -87 Q-8 -71 -27 -26 Q3 -16 25 -28 L11 -80 L21 -94 Q17 -113 7 -113Z'))
  disc(c,0,-122,13,'#282521');c.fillRect(-13,-122,26,16);c.restore()
 }
 let x=[403,450,295,405,494][n],y=[475,396,408,471,433][n],k=[1,.39,.65,1,.59][n]
 if(n===0||n===3||n===4)human(n===4?142:234,478,n===4?.89:1)
 if(n===2)human(x,y+1,.54)
 c.save();c.translate(x,y);c.scale(k,k)
 c.fillStyle='#34302c';c.fill(new Path2D('M-86 -8 Q-2 6 85 -9 L62 14 Q-4 23 -62 14Z'));line(c,-90,-7,81,-7,'#272621',3);c.restore()
 if(n===3)for(let j=0;j<16;j++){let x=180+r()*360,y=83+r()*209;line(c,x-16,y-8,x,y,'#514a45',4);line(c,x,y,x+10,y-14,'#514a45',3)}
 if(n===4)for(let j=0;j<760;j++){let x=r()*620,y=r()*680;line(c,x,y,x-4,y+23,'#f2efe549',1.2)}
 let g=c.createRadialGradient(310,315,110,310,335,470);g.addColorStop(0,'#14120b02');g.addColorStop(1,'#110f0a9e');c.fillStyle=g;c.fillRect(0,0,620,680)
 grain(c,r,.22);return a
}
function absence(){
 let images=[0,1,2,3,4].map(photograph),land=layer(1700,1020),filled=layer(1700,1020)
 shan(land.getContext('2d'),1700,1020);shan(filled.getContext('2d'),1700,1020,2,true)
 let t=0,fill=.1,which=2,all=false,strokes=[],faded=0,playing=-1,full=false,solo=false,old=-1,pulses=[],pen=null,entry=0
 const times=incoming?.times?.some(v=>v>.05)?incoming.times:[3,9,1,6,12,5],pitch=times.map((n,i)=>1+round((n*.53+i*2)%8))
 let score=Array.from({length:15},(_,i)=>pitch[floor(i/2)%6]),gaps=Array(7).fill(1)
 for(let i=1;i<15;i+=2)score[i]=round((score[i-1]+score[i+1])/2)
 function play(s=false,f=false){playing=t;solo=s;full=f;old=-1;pulses=[]}
 let alternative=[]
 function ring(i){
  let hz=scale[full?(alternative[i]??score[i]):score[i]],x=(i+.5)/15
  tone(hz,0,.33,3,x*1.6-.8);pulses.push({x,y:.4+.22*cos(i*4.58+which),t,i})
 }
 function enter(){playing=-1;pen=null;pulses=[];entry=t;if(room===1||room===4)play(room===4)}
 function point(p,down){
  if(!down&&room!==0&&room!==3)return
  if(room===0)fill=limit(p.x)
  if(room===1){
   requestMusic()
   if(p.y<.27||p.y>.83)return
   let k=limit(floor((p.x-.053)/.894*7),0,6)
   playing=-1;full=false;gaps[k]=1-gaps[k];if(!gaps[k]){score[k*2+1]=limit(round(10-8*p.y),1,11);ring(k*2+1)}refresh()
  }
  if(room===2){which=2+(which-1)%3;tone(scale[which+1],0,.19,2)}
  if(room===3){
   if(pen&&t-pen.t<.14&&dist(pen,p)<.15)strokes.push({a:pen,b:p,t})
   else strokes.push({a:p,b:{x:p.x+.003,y:p.y+.005},t})
   pen={...p,t}
  }
  if(room===4){requestMusic();play(true)}
 }
 function draw(c,w,h,time,p){
  t=time
  if(room===0||room===4){
   imageFit(c,land,w,h)
   if(room===0){
    c.globalAlpha=fill;c.drawImage(filled,(w-max(w,h*5/3))/2,(h-max(h,w*.6))/2,max(w,h*5/3),max(h,w*.6));c.globalAlpha=1
    statusText(L('Open space  ·  ','留白　')+round(100-100*fill)+'%')
   }else{c.fillStyle='rgba(235,236,223,'+(.72-.34*fill)+')';c.fillRect(0,0,w,h)}
  }else{
   c.fillStyle=tones(c,0,h,['#edede3','#dbdad0','#edece4']);c.fillRect(0,0,w,h)
  }
  if(room===1||room===4){
   let k=playing<0?-1:floor((t-playing)/.396)
   if(k>=0&&k!==old&&k<15){old=k;let gap=k%2===1&&gaps[(k-1)/2];if(solo?gap:full||!gap)ring(k)}
   pulses=pulses.filter(v=>t-v.t<3.5)
   if(room===1){
    let key=w*.894/7
    for(let i=0;i<7;i++){
     let x=w*.053+key*i,y=h*.315,active=k===i*2+1,ink=!gaps[i]
     c.save();c.shadowColor='#18251b3d';c.shadowBlur=15;c.shadowOffsetY=9
     c.fillStyle=active&&(ink||full)?'#b77751':ink?'#54655d':'#f8f6ef'
     c.fillRect(x+2,y,key-4,h*.465);c.restore()
     c.fillStyle=ink?'#fbf5e7':'#7e8078'
     disc(c,x+key*.5,y+h*.39,max(2,w*.0027),c.fillStyle)
     if(i!==3&&i>0){c.fillStyle='#1d302e';c.fillRect(x-key*.21,y,key*.42,h*.258)}
    }
    for(let i=0;i<15;i++){
     let x=w*(.055+i*.89/14),y=h*(.246-.0048*score[i])
     disc(c,x,y,max(3,w*.004),k===i?'#af5221':i%2&&gaps[(i-1)/2]&&!full?'#929586':'#1a3a36')
     if(k===i)wash(c,x,y,28,'240,158,89',.55)
    }
   }else{
    let r=randomize(36+which)
    for(let j=0;j<min(480,faded+86);j++){
     let x=r()*w,y=(.15+r()*.7)*h+sin(t*.76+j)*9
     disc(c,x,y,1+r()*1.34,'#80533077')
    }
    for(let m of pulses){
     let a=t-m.t
     for(let j=0;j<10;j++){
      let rad=a*min(w,h)*.157-j*6
      if(rad<0)continue
      c.beginPath();c.ellipse(w*(.08+.84*m.x),h*(.21+.61*m.y),rad,rad*.47,0,0,tau)
      c.strokeStyle='rgba(86,69,40,'+max(0,.86-a*.25-j*.036)+')';c.lineWidth=1.3;c.stroke()
     }
    }
   }
   statusText((room===4?L('Silences heard','听见的留白'):L('Rests','休止'))+'　'+gaps.reduce((s,x)=>s+x,0)+' / 7'+(k>=0&&k<15?'　·　'+(k+1)+' / 15':''))
  }
  if(room===2){
   let b=min(w*.29,h*.51),cy=h*.507
   if(w<h)b=w*.308
   ;[0,which,1].forEach((im,i)=>{
    let x=w*.5+(i-1)*b*1.076,v=i===1?b:b*.91,y=cy-v*.55
    c.save();c.translate(x,y);c.rotate((i-1)*.042);c.shadowBlur=24;c.shadowColor='#26372942';c.shadowOffsetY=8;c.fillStyle='#fffef4';c.fillRect(-v*.528,-v*.033,v*1.056,v*1.19)
    c.shadowBlur=0;c.shadowColor='transparent';c.drawImage(images[im],-v/2,0,v,v*1.097);c.restore()
    stamp(c,x,cy+b*.76,[L('Before','先前'),L('Imagined','推想')+' '+(which-1),L('After','后来')][i],min(18,max(12,w*.016)),'#494738')
   })
   statusText(L('A fictional album  ·  Three possible memories','虚构相册　·　三种可能的记忆'))
  }
  if(room===3){
   if(!strokes.length&&t-entry<2)for(let i=0;i<360;i++){
    let a=i/360*tau*3,b=a+.056
    let loc=v=>({x:.5+.25*sin(v),y:.5+.18*cos(2.33*v)})
    strokes.push({a:loc(a),b:loc(b),t:t-i*.006})
   }
   if(!all){let len=strokes.length;strokes=strokes.filter(s=>t-s.t<5);faded+=len-strokes.length}
   c.lineCap='round'
   for(let s of strokes){let a=s.a,b=s.b,x=a.x*w,y=a.y*h,u=b.x*w,v=b.y*h,k=all?.88:limit((5-t+s.t)/4)
    line(c,x,y,u,v,'rgba(22,45,44,'+.66*k+')',min(17,2+360*dist(a,b)))
    line(c,x,y+6,u,v+8,'rgba(72,84,75,'+.24*k+')',1.8)}
   statusText(all?L('Every mark remains','每一笔都留下'):L('Five seconds of memory','五秒的记忆'))
  }
 }
 function options(){
  if(room===0)return [[L('Fill the valley','补全山谷'),()=>fill=1],[L('Leave it open','留下空白'),()=>fill=0]]
  if(room===1)return [[L('Play my score','听我的版本'),()=>{requestMusic();play()}],[L('Machine variation','机器变奏'),()=>{requestMusic();alternative=[...score];for(let i=1;i<15;i+=2)alternative[i]=limit(round((score[i-1]+score[i+1])/2+(Math.random()-.5)*4),0,12);play(false,true)}],[L('Restore rests','恢复留白'),()=>{gaps.fill(1);play()}]]
  if(room===2)return [[L('Another memory','另一种回忆'),()=>point({},true)],[L('Save the triptych','保存三联画'),()=>printArt()]]
  if(room===3)return [[all?L('Let it fade','允许遗忘'):L('Keep every stroke','保留每一笔'),()=>{all=!all;refresh()}],[L('Clear the room','清空房间'),()=>{faded+=strokes.length;strokes=[];entry=-10}]]
  return [[L('Play the silences','演奏留白'),()=>{requestMusic();play(true)}],[L('Change the rests','改变留白'),()=>{gaps=gaps.map(x=>1-x);play(true)}],[L('Save print','保存光印'),()=>printArt()]]
 }
 return {point,draw,enter,options,trace:()=>({gaps,notes:score.filter((_,i)=>i%2===0||!gaps[(i-1)/2]).map(v=>round(scale[v]))})}
}
function gardens(){
 const gp=experiment(),A=['M',['D',['+','v','v']]],B=['D',['M',['+','v','v']]]
 const source=incoming?.rule||'v',phrase=incoming?.phrase?.length?incoming.phrase:[220,293,330],inputs=phrase.flatMap(f=>[0,limit(f/640),.5,0])
 const pulse=gp.trace(source,Array.from({length:96},(_,i)=>i>=1&&i<4?.42+phrase[0]/2400:0))
 function signal(rule){let x=pulse,out=[];for(let i=0;i<10;i++){x=gp.trace(rule,x);out.push(...x)}return out}
 function signs(e){
  let x=signal(e),v=[]
  for(let k=0;k<20;k++){let sum=0;for(let j=k;j<x.length;j+=20)sum+=x[j]*(j+1);v.push(.5+.41*sin(sum*.23+k*8.17))}
  return v
 }
 let pair=[A,B],visible=false,shower=11,matching=true,cache=null,time=0,baseTime=0,chosen=0,goal=0,generation=0,selection=0,carried=null,loading=false,receipt=''
 const r=randomize(491),stars=Array.from({length:1000},(_,j)=>{let a=j*2.39996,d=sqrt((j+.3)/1000);return [.5+.48*d*cos(a),.52+.4*d*sin(a),r()]})
 function specimen(n){let z=randomize(n*3731);return {n,g:[z(),z(),z(),z(),z()],rule:pair[n%2]}}
 let forest=Array.from({length:32},(_,i)=>specimen(10+i)),ghosts=[]
 const key='world.spring.v1'
 function validSeed(s){
  let valid=(v,d=0)=>d<18&&(['v','0.5','1'].includes(v)||Array.isArray(v)&&((v.length===2&&['M','D','abs'].includes(v[0]))||(v.length===3&&['+','−','×','max'].includes(v[0])))&&v.slice(1).every(z=>valid(z,d+1)))
  return s&&Number.isInteger(s.n)&&s.n>0&&s.n<1e8&&Array.isArray(s.g)&&s.g.length===5&&s.g.every(x=>Number.isFinite(x)&&x>=0&&x<=1)&&valid(s.rule)&&(!s.response||s.response.length===20&&Array.isArray(s.response)&&s.response.every(x=>Number.isFinite(x)&&x>=0&&x<=1))
 }
 try{let s=JSON.parse(localStorage.getItem(key));if(validSeed(s))carried=s}catch{}
 function invalidate(){cache=null;refresh()}
 function rain(){
  shower++
  pair=[A,B].map(e=>gp.evolve(e,['v'],inputs,shower).e)
  const left=signal(pair[0]),right=signal(pair[1]);matching=left.every((v,i)=>abs(v-right[i])<1e-6)
  baseTime=time;tone(196);tone(matching?392:329.63,.29);invalidate()
 }
 const goals=[['Flowers','花朵'],['Growth','生长'],['Symmetry','对称'],['Frugality','节制'],['Diversity','多样']]
 function fitness(s){
  let [spread,color,mirror,growth,flowers]=s.g
  if(goal===0)return flowers
  if(goal===1)return growth
  if(goal===2)return mirror
  if(goal===3)return 1-(spread+growth+flowers)/3
  const d=z=>sqrt(s.g.reduce((a,b,i)=>a+(b-z.g[i])**2,0))
  return min(...forest.filter(z=>z!==s).map(d))
 }
 function evolve(i){
  goal=i;generation++
  let order=forest.map(s=>[s,fitness(s)]).sort((a,b)=>b[1]-a[1]).map(x=>x[0])
  ghosts=order.slice(-5);selection=2
  let winners=order.slice(0,8)
  forest=[...winners,...Array.from({length:24},(_,j)=>{
   let parent=winners[j%8],e=winners[floor(r()*8)]
   return {n:floor(1+r()*990000),g:parent.g.map((x,k)=>limit(.88*x+.12*e.g[k]+(r()-.5)*.26)),rule:parent.rule}
  })]
  tone(scale[goal+1]);invalidate()
 }
 function enter(){
  baseTime=time;cache=null;receipt='';visible=false
  if(room===1&&shower===11)rain()
  if(room===3&&!generation){if(chosen)forest=forest.map((_,i)=>specimen(chosen+i));else forest.forEach(s=>s.rule=pair[s.n%2]);evolve(goal)}
  if(room===4&&!ghosts.length){ghosts=Array.from({length:5},(_,i)=>specimen(71+i));if(carried)ghosts[selection]=carried}
 }
 function pick(p,down){
  if(!down)return
  if(room===0){visible=!visible;invalidate()}
  if(room===1)rain()
  if(room===2){
   if(chosen){chosen=0;invalidate();return}
   let best=10;stars.forEach(([x,y],i)=>{let d=(p.x-x)**2+(p.y-y)**2;if(d<best){chosen=i+1;best=d}})
   tone(scale[chosen%10]);invalidate()
  }
  if(room===3)evolve(goal)
  if(room===4){selection=limit(floor(p.x*5),0,4);receipt='';tone(scale[selection+3]);invalidate()}
 }
 function tree(c,x,y,size,s){
  let g=s.g,z=layer(620,530),q=z.getContext('2d')
  blossom(q,310,515,490,s.n,s.response||signs(s.rule),0,.3+.7*g[4],g)
  let a=size*(.8+.33*g[0]),h=size*(.7+.42*g[3])
  c.drawImage(z,x-a*.5,y-h,a,h)
  if(g[2]>.18){c.save();c.translate(x,y);c.scale(-1,1);c.globalAlpha*=g[2]**2;c.drawImage(z,-a*.5,-h,a,h);c.restore()}
 }
 function plate(w,h){
  let z=layer(w,h),c=z.getContext('2d'),rand=randomize(8)
  sky(c,w,h,rand,1120);c.fillStyle=tones(c,0,h,['#1b1533b8','#4733737a','#0e0c24']);c.fillRect(0,0,w,h)
  for(let j=0;j<3;j++)wash(c,w*(.18+j*.34),h*.59,h*.51,'93,66,176',.23)
  for(let j=0;j<950;j++){let y=(.753+rand()*.23)*h;c.fillStyle='rgba(171,156,247,'+rand()*.2+')';c.fillRect(w*rand(),y,rand()**4*64+1,1)}
  if(room<2){
   for(let i=0;i<2;i++){
    let x=w*(i?.745:.255),s=min(h*.79,w*.515),e=room===0?[A,B][i]:pair[i]
    let vals=signs(e)
    c.save();c.beginPath();c.rect(i*w/2,0,w/2,h);c.clip()
    wash(c,x,h*.68,s*.54,'100,69,133',.25)
    blossom(c,x,h*.77,s,room===0?11:10+round(vals.reduce((a,v,j)=>a+v*(j+1)*1000,0))%16,vals,0,.86)
    c.restore()
    wash(c,x,h*.768,s*.093,'218,183,246',.63)
    let label=visible?gp.code(e):i?'B':'A'
    c.save();c.fillStyle='#eadff8';c.font=limit(w*.019,15,23)+'px Georgia';c.textAlign='center';c.fillText(label,x,h*.877,w*.44);c.restore()
   }
   line(c,w*.5,h*.16,w*.5,h*.82,'#eee4ff3a',1)
  }else if(room===2){
   if(chosen){
    let s=specimen(chosen)
    spring(c,w,h,s.n,signs(s.rule),0,.95,s.g)
   }else{
    for(let i=0;i<1000;i++){
     let [x,y,b]=stars[i];x*=w;y*=h;let k=.39+b*1.18
     sparkle(c,x,y,k,i%6?'188,181,255':'255,187,119')
    }
   }
  }else if(room===3){
   let size=min(w*(w<h?.293:.238),h*.46)
   for(let j=0;j<8;j++){
    let x=(.122+j%4*.252)*w,y=h*(j<4?.49:.845)
    tree(c,x,y,size,forest[j]);wash(c,x,y,size*.09,'200,156,238',.36)
   }
  }else{
   for(let j=0;j<5;j++){
    let x=(.1+j*.2)*w,y=(w<h?.715:.76)*h;c.save()
    c.globalAlpha=selection===j?1:.34
    tree(c,w<h&&j===selection?w*.5:x,y,min(h*.72,w*(j===selection?(w<h?.675:.43):.282)),ghosts[j])
    c.restore();sparkle(c,x,y,j===selection?4:1.5)
    stamp(c,x,h*.851,tn(j),max(14,h*.025),selection===j?'#ffdab1':'#c1b4da')
   }
  }
  return z
 }
 function draw(c,w,h,t){
  time=t
  if(cache?.width!==w||cache?.height!==h)cache=plate(w,h)
  c.drawImage(cache,0,0)
  let k=t-baseTime
  for(let i=0;i<(room===1?430:120);i++){
   let x=(i*.61803+.013*sin(t+i))%1,y=(i*.112467+t*(room===1?.53:.026))%1
   if(room===1)line(c,x*w,y*h,x*w-1,y*h+10+12*sin(i)**2,'rgba(187,200,255,'+(.16+.25*exp(-k))+')',1)
   else disc(c,x*w,y*h,1+.6*sin(2*t+i),'#ffdea484')
  }
  statusText([L('One response  ·  Two rules','同一信号　·　两条规则'),L('Shared seed ','相同种子 ')+shower+(matching?L('  ·  Still alike','　·　依然相同'):L('  ·  Signals diverge','　·　信号分岔')),chosen?L('Tree ','树木 ')+chosen+' / 1000':L('1,000 possible trees','一千种可能'),L('Generation ','第 ')+generation+L('  ·  ',' 代　·　')+goals[goal][+zh],receipt||L('Seed ','种子 ')+String(ghosts[selection]?.n||0).padStart(4,'0')][room])
 }
 function save(){
  let s=ghosts[selection],a={...s,response:s.response||signs(s.rule),version:1}
  let url=URL.createObjectURL(new Blob([JSON.stringify(a)],{type:'application/json'}))
  download(url,'spring-'+s.n+'.json');setTimeout(()=>URL.revokeObjectURL(url),10000)
  try{localStorage.setItem(key,JSON.stringify(a))}catch{}
  receipt=L('Seed saved  ·  ','种子已收藏　')+s.n
 }
 function plant(){
  let input=document.createElement('input');input.type='file';input.accept='.json'
  input.onchange=async()=>{try{
   let f=input.files[0];if(!f)return;if(f.size>8000)throw Error()
   let s=JSON.parse(await f.text());if(!validSeed(s))throw Error()
   ghosts[selection]=s;receipt=L('Seed planted  ·  ','种子已种下　')+s.n;invalidate()
  }catch{receipt=L('Choose a seed file saved here.','请选择在这里收藏的种子文件。')}}
  input.click()
 }
 function options(){
  let rules=[visible?L('Hide rules','隐藏规则'):L('Reveal rules','查看规则'),()=>{visible=!visible;invalidate()}]
  if(room===0)return [rules,[L('Bring the rain','让雨落下'),()=>go(1)]]
  if(room===1)return [[L('Another shower','再下一场雨'),rain],rules]
  if(room===2)return [[chosen?L('Return to canopy','返回穹顶'):L('Choose a light','选一颗星'),()=>{chosen=chosen?0:floor(r()*1000)+1;invalidate()}],[L('Save print','保存光印'),printArt]]
  if(room===3)return goals.map((n,i)=>[n[+zh],()=>evolve(i),goal===i])
  return [[L('Keep seed','收藏种子'),save],[L('Plant seed','种下种子'),plant],[L('Album sleeve','专辑封套'),()=>{let s=ghosts[selection];sleeve(s,s.response||signs(s.rule))}]]
 }
 function trace(){
  let s=ghosts[selection]||specimen(chosen||11)
  return {rule:s.rule,horizon:.19+.36*s.g[3]+.15*(s.response||signs(s.rule))[0]}
 }
 return {enter,draw,point:pick,options,trace,ruleText:()=>pair.map(gp.code).join('    /    ')}
}
