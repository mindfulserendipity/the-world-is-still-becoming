'use strict'
// Square edition of the sleeve. The three bands correspond to movement, time and rests.
function sleeve(specimen,response){
 const trip=album.trip||{},journey=trip[2]?.times||[],rests=trip[3]?.gaps||[],positions=trip[1]?.energy??.35
 const w=2400,h=2400,z=layer(w,h),c=z.getContext('2d'),r=randomize(specimen.n),ink='#f9f0df',frost='#bdd9f0'
 c.fillStyle=tones(c,0,h,['#040a14','#0b1829','#0c1227','#040912']);c.fillRect(0,0,w,h)
 wash(c,1250,1240,1290,'58,89,129',.36)
 let turn=positions*tau,stretch=journey.length?journey.map(v=>v/(1+max(...journey))):[.22,.34,.32,.73,.27,.48]
 for(let i=0;i<18500;i++){
  let x=r()*w,y=r()*h,k=pow(r(),8);c.fillStyle='rgba(194,212,244,'+(.04+.43*k)+')';c.fillRect(x,y,k*3+1,k*3+1)
 }
 c.save();c.translate(w*.5,1210);c.scale(1,.874);c.rotate(-.235);c.globalCompositeOperation='lighter'
 for(let i=0;i<620;i++){
  let t=r()*2-1,a0=r()*tau,sp=r(),gold=i%3===0
  c.beginPath()
  for(let j=0;j<700;j++){
   let a=tau*j/699+a0,blend=(1+sin(a*4+turn+1.28*t))*positions
   let radius=850+70*sin(a*3+turn)+t*(32+90*blend)+24*sin(a*7+turn+3*t)+cos(a*4+3*t)*12
   let x=radius*cos(a),y=(.735+.037*t)*radius*sin(a)+t*84*sin(a*3+1.3*t)+48*cos(a*2+turn)
   if(!j)c.moveTo(x,y);else c.lineTo(x,y)
   if(r()>.957){let d=r()**5*3;c.fillStyle=gold?'#f7ca803c':'#a5d6ff3b';c.fillRect(x+(r()-.5)*52,y+(r()-.5)*56,d,d)}
  }
  c.strokeStyle=gold?'rgba(245,156,66,'+(.013+.1*sp**5)+')':'rgba(119,187,255,'+(.012+.085*sp**5)+')'
  c.lineWidth=.55+sp*1.12;c.stroke()
 }
 c.restore()
 for(let i=0;i<6;i++){
  let a=i*tau/6+.1
  c.beginPath();c.arc(1200,1200,761+stretch[i]*72,a,a+.921);c.strokeStyle='#fbce8352';c.lineWidth=1.8;c.stroke()
  sparkle(c,1200+(761+stretch[i]*72)*cos(a),1200+(761+stretch[i]*72)*sin(a),2.91+2.65*stretch[i],'239,183,111')
 }
 c.save();c.translate(1200,1510);c.scale(.8+.42*specimen.g[0],.9+.23*specimen.g[3])
 blossom(c,0,0,1020,specimen.n,response,0,.32+specimen.g[4]*.65,specimen.g);c.restore()
 for(let j=0;j<1200;j++){
  let x=(r()-.5)*1350
  c.fillStyle='rgba(182,201,239,'+.38*r()*exp(-abs(x/520))+')';c.fillRect(1200+x,1500+r()**3*217,r()**4*36,1.4)
 }
 for(let j=0;j<7;j++){
  let x=1200+(j-3)*57,y=1774
  c.beginPath();c.arc(x,y,7,0,tau);c.strokeStyle=ink;c.lineWidth=2;c.stroke();if(!rests[j]){c.fillStyle=ink;c.fill()}
 }
 function write(s,x,y,font,color,align='left',width=2160){c.fillStyle=color;c.font=font;c.textAlign=align;c.fillText(s,x,y,width)}
 const serif='"Times New Roman","Songti SC",serif'
 write(L('EXHIBITION ALBUM     /     FIVE MOVEMENTS','线上展览专辑　　　五场互动展览'),130,130,'30px "Helvetica Neue",Arial',frost)
 write('Nº  '+String(specimen.n).padStart(6,'0'),2270,130,'32px Georgia',frost,'right')
 line(c,130,179,2270,179,'#a1b6d273',1.6)
 write(L('The World Is Still Becoming','世界尚未完成'),1200,339,(zh?'128px ':'italic 146px ')+serif,ink,'center')
 line(c,130,2070,2270,2070,'#a1b6d273',1.5)
 let titles0=zh?['在我之前','时间曾经有别的形状','留白之声','生生｜万物互为作者','未曾发生的春天']:['Before I Do','The Other Shapes of Time','The Sound of Absence','Everything Becomes an Author','Springs That Never Were']
 for(let i=0;i<5;i++){
  let x=136+i*434
  write(tn(i),x,2145,'30px Georgia','#f8c782')
  write(titles0[i],x,2212,'38px '+serif,ink,'left',389)
  let val=[trip[1]?L('Deviation ','偏差 ')+round(positions*100)+'%':'',journey.length?journey.reduce((s,k)=>s+k,0).toFixed(1)+' s':'',rests.length?rests.reduce((s,k)=>s+k,0)+L(' rests',' 处留白'):'',trip[4]?experiment().code(trip[4].rule):'',L('Seed ','种子 ')+specimen.n][i]
  write(val,x,2280,'28px "Helvetica Neue",Arial',frost,'left',373)
 }
 download(z.toDataURL(),'The-World-Is-Still-Becoming-'+specimen.n+'.png')
}
