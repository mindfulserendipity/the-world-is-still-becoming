const el=id=>document.getElementById(id),clamp=(x,a=0,b=1)=>Math.min(b,Math.max(x,a))
let canvas=el('world'),gl,pathData,programs=[],mesh,labels,progress=0,auto=false,inHall=false,station=0,aim=null,curtain=0,seconds=0,elapsed=0,winter=false,pin=false,ready,flat=false,hold=0,ai=-1,petal=5,lens=2,beat=0,step=0
const power=new Float32Array(8),acts=new Float32Array(8),stays=new Float32Array(8),joined=new Set(),pos=[0,-8,1.61,0,0,0,78],keys=new Set(),moves=[0,0],locations=[[0,-8],[0,0],[10.78,-3.2],[6.9,6.75],[1,6.6],[-5.84,5],[-10.96,-2],[3.3,-6.59]]
const stops=[4.98,11,21.35,31,41.6,52,62,82],D=Math.PI/180
function sample(t){
 let n=clamp(t*10,0,958.99),i=Math.floor(n),v=n-i
 return Array.from({length:7},(_,j)=>pathData[8*i+j]*(1-v)+pathData[8*i+8+j]*v)
}
function setup(meshdata,tex){
 gl=canvas.getContext('webgl2',{antialias:true,alpha:false,powerPreference:'low-power'})
 if(!gl)throw Error('WebGL 2 is required')
 let z=gl
 function program(a,b){
  let pr=z.createProgram()
  for(let j of [a,b]){
   let s=z.createShader(j===a?z.VERTEX_SHADER:z.FRAGMENT_SHADER)
   z.shaderSource(s,shaders[j]);z.compileShader(s)
   if(!z.getShaderParameter(s,z.COMPILE_STATUS))throw Error(z.getShaderInfoLog(s))
   z.attachShader(pr,s)
  }
  z.linkProgram(pr);if(!z.getProgramParameter(pr,z.LINK_STATUS))throw Error(z.getProgramInfoLog(pr))
  let u={};for(let k of ['eye','ck','fw','rt','up','powerAt','act','reveal','season','petals','blend','focusId','clockTime'])u[k]=z.getUniformLocation(pr,k)
  return {pr,u}
 }
 programs=[program(0,1),program(2,3)]
 let [count,solid,total]=new Uint32Array(meshdata,0,3);mesh={solid,total}
 let vb=z.createBuffer();z.bindBuffer(z.ARRAY_BUFFER,vb);z.bufferData(z.ARRAY_BUFFER,new Int16Array(meshdata,12,count*11),z.STATIC_DRAW)
 for(let i=0;i<3;i++){z.enableVertexAttribArray(i);z.vertexAttribPointer(i,i===2?3:4,z.SHORT,false,22,i*8)}
 let ib=z.createBuffer();z.bindBuffer(z.ELEMENT_ARRAY_BUFFER,ib);z.bufferData(z.ELEMENT_ARRAY_BUFFER,new Uint32Array(meshdata,12+count*22),z.STATIC_DRAW)
 let tx=z.createTexture();z.bindTexture(z.TEXTURE_2D,tx);z.texImage2D(z.TEXTURE_2D,0,z.RGB,z.RGB,z.UNSIGNED_BYTE,tex);z.generateMipmap(z.TEXTURE_2D)
 z.enable(z.DEPTH_TEST);z.clearColor(.023,.024,.027,1)
}
async function init(){
 try{
  pathData=new Float32Array(await (await fetch('path.bin')).arrayBuffer())
  let tx=new Image();tx.src='projection.jpg'
  let r=await fetch('hall.bin')
  let [bin]=await Promise.all([r.arrayBuffer(),tx.decode()])
  if(new Uint8Array(bin)[0]===31)bin=await new Response(new Blob([bin]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
  if(document.documentElement.lang==='en'){
   const sheet=document.createElement('canvas')
   sheet.width=tx.width;sheet.height=tx.height
   const brush=sheet.getContext('2d')
   brush.drawImage(tx,0,0)
   for(let j=0;j<2;j++){
    const y=(5+j)*504+325
    brush.fillStyle='#0d0e11';brush.fillRect(0,y,896,179)
    brush.fillStyle='#eac596';brush.font='35px Georgia, serif'
    brush.fillText(j?'AI FICTION    /    08:00':'ARCHIVE    /    08:00',42,y+61)
    brush.fillStyle='#fff5e4';brush.font='43px Georgia, serif'
    brush.fillText(j?'What if time stopped for six hours?':'The disc turned for twelve hours.',42,y+132,813)
   }
   tx=sheet
  }
  setup(bin,tx)
 }catch(e){console.error(e);flat=true}
}
function drawRoom(){
 if(flat)return
 let z=gl,w=innerWidth,h=innerHeight,ratio=Math.min(1.75,devicePixelRatio,1800/w,1550/h)
 if(canvas.width!==Math.round(w*ratio)||canvas.height!==Math.round(h*ratio)){canvas.width=Math.round(w*ratio);canvas.height=Math.round(h*ratio);z.viewport(0,0,canvas.width,canvas.height)}
 let az=pos[4]*D,b=pos[5]*D,aspect=w/h,foc=1/Math.tan(pos[6]*D*.5)*clamp(1.63/aspect,1,1.26)
 z.clear(z.COLOR_BUFFER_BIT|z.DEPTH_BUFFER_BIT)
 for(let [idx,{pr,u}] of programs.entries()){
  z.useProgram(pr);z.uniform4f(u.eye,pos[0],pos[1],pos[2],seconds);z.uniform4f(u.ck,canvas.width,aspect,foc,0)
  z.uniform3f(u.fw,sin(az)*cos(b),cos(az)*cos(b),sin(b));z.uniform3f(u.rt,cos(az),-sin(az),0);z.uniform3f(u.up,-sin(az)*sin(b),-cos(az)*sin(b),cos(b))
  z.uniform1fv(u.powerAt,power);z.uniform1fv(u.act,acts)
  z.uniform1f(u.reveal,clamp((acts[7]-.6)/1.3)*clamp((11.2-acts[7])/1.6));z.uniform1f(u.petals,petal)
  z.uniform1f(u.clockTime,beat);z.uniform1f(u.focusId,lens);z.uniform1f(u.blend,clamp((hold-5)/2))
  if(idx===0){
   z.drawElements(z.TRIANGLES,mesh.solid,z.UNSIGNED_INT,0)
   z.enable(z.BLEND);z.depthMask(false);z.blendFunc(z.SRC_ALPHA,z.ONE_MINUS_SRC_ALPHA)
   z.drawElements(z.TRIANGLES,mesh.total-mesh.solid,z.UNSIGNED_INT,mesh.solid*4)
  }else{
   z.blendFunc(z.ONE,z.ONE)
   z.drawArrays(z.POINTS,0,19000)
   for(let j=1;j<=7;j++)if(power[j]>.008)z.drawArrays(z.POINTS,19000+(j-1)*5000,5000)
   z.disable(z.BLEND);z.depthMask(true)
  }
 }
}
function approach(x,y,i){
 let [u,v]=locations[i],a=x-u,b=y-v
 if(i===2)b-=clamp(b,-4,4)
 if(i===6)b-=clamp(b,-3.1,3.1)
 if(i===3)a-=clamp(a,-1.2,1.2)
 if(i===5)a-=clamp(a,-1,1)
 let far=[0,6.65,6.2,6.35,5.53,5.6,7.4,5.25][i],near=[0,3.42,3.35,3.95,2.78,3.44,4.76,3.19][i]
 let k=clamp((far-Math.hypot(a,b))/(far-near))
 return k*k*(3-2*k)
}
function allowed(x,y){
 return x>=-9.94&&x<=9.61&&y>=-8.43&&y<=7.97&&x*x+y*y>5.07&&!(x>1.21&&x<5.42&&y< -5.76)&&!(x>-.69&&x<2.7&&y>5.64)&&!(x>3.96&&y>5.11)&&!(x< -2.65&&y>3.81)
}
function setPos(q){for(let j=0;j<7;j++)pos[j]=q[j]}
function direct(){canvas.style.opacity=1;auto=false;aim=null;if(pos[1]<-8.4)setPos(sample(5));updateView()}
function travel(i){
 if(!inHall){enterHall(false,i);return}
 if(el('panel').open)el('panel').close()
 auto=false;aim=null;ai=-1;canvas.style.opacity=1;let t=stops[i];progress=t
 if(flat){station=i;updateView();return}
 let dest=sample(t)
 if(i===1)dest[5]=-17
 if(i===3)dest[4]=-5
 if(i===7){dest[4]=-180;dest[5]=2;dest[1]=-3.91}
 if(i===6)dest[5]=-6
 if(i===5)dest[4]=-14
 const short=((dest[4]-pos[4])%360+540)%360-180
 dest[4]=pos[4]+short
 let length=Math.hypot(dest[0]-pos[0],dest[1]-pos[1])
 let cross=Array.from({length:16},(_,j)=>j/15).some(f=>!allowed(pos[0]*(1-f)+f*dest[0],pos[1]*(1-f)+f*dest[1]))
 aim={q:dest,old:[...pos],time:0,duration:less?.01:cross?.78:clamp(.7+length*.23,1.1,2.9),cross,i}
 updateView()
}
function advance(dt){
 if(aim){
  let f=clamp((aim.time+=dt)/aim.duration),k=f*f*(3-2*f)
  if(aim.cross){canvas.style.opacity=abs(1-f*2);k=f<.5?0:1}
  setPos(aim.q.map((v,j)=>v*k+(1-k)*aim.old[j]))
  if(f===1){aim=null;canvas.style.opacity=1}
 }else if(auto){
  progress=Math.min(progress+dt,95.6)
  if(!flat)setPos(sample(progress))
  if(progress>=95.6){auto=false;updateView();ticket(false)}
 }else if(!flat){
  let f=+keys.has('w')-keys.has('s')+ +keys.has('arrowup')-keys.has('arrowdown')-moves[1]
  let x=+keys.has('d')-keys.has('a')+moves[0]
  pos[4]+=(+keys.has('arrowright')-keys.has('arrowleft'))*dt*64
  if(x||f){
   if(pos[1]<-8.43)setPos(sample(5))
   let a=pos[4]*D,r=dt*(keys.has('shift')?3.25:1.88)/Math.max(1,Math.hypot(f,x))
   let X=pos[0]+(cos(a)*x+sin(a)*f)*r,Y=pos[1]+(-sin(a)*x+cos(a)*f)*r
   if(allowed(X,pos[1]))pos[0]=X
   if(allowed(pos[0],Y))pos[1]=Y
   step+=dt*9;pos[2]=1.615+(less?0:.015*sin(step))
  }
 }
 let best=0,strength=.12
 for(let i=1;i<=7;i++){
  let a=approach(pos[0],pos[1],i)
  if(flat)a=auto?clamp(1-abs(stops[i]-progress)/12):+(station===i)
  if(auto&&i===7&&progress>=81)a=1
  if(!flat&&i===7&&pos[1]<-5.95)a=0
  let facing=(locations[i][0]-pos[0])*sin(pos[4]*D)+(locations[i][1]-pos[1])*cos(pos[4]*D)
  let dir=facing/Math.max(.01,Math.hypot(locations[i][0]-pos[0],locations[i][1]-pos[1]))
  let score=a*(flat?1:clamp((dir-.42)/.42))
  if(i===7&&pos[1]<-5.95&&!flat)score=0
  if(score>strength){strength=score;best=i}
  power[i]+=(a-power[i])*Math.min(1,dt*(a>power[i]?2.3:.78))
 }
 if(station!==best){pin=false;station=best;hold=0;updateView()}
 if(station){
  hold+=dt;stays[station]+=dt
  if(hold>.7)joined.add(station)
 }
 if(station===6&&!pin)lens=clamp(Math.round((pos[1]+1.97)/1.72)+2,0,4)
 if(station!==6||hold<7)acts[6]+=dt
 if(auto&&progress>82.7&&progress<94)acts[7]=progress-82.7
 else if(ai>=0){acts[7]=seconds-ai;if(acts[7]>=11.4){ai=-1;acts[7]=0;ticket(true)}}
 else acts[7]=0
 acts[4]+=dt
 let old=beat;beat+=dt*(winter?2.5/1.5:1)
 audioStep(dt,old)
}
let ticking=0
function frame(now){
 let dt=Math.min(.25,(now-ticking)/1000);ticking=now
 if(inHall&&!el('panel').open&&!document.hidden){
  if(window.albumEnergy)acts[1]+=dt*window.albumEnergy;seconds+=dt;elapsed+=dt;advance(dt);drawRoom()
 }
 requestAnimationFrame(frame)
}
requestAnimationFrame(frame)
