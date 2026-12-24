import * as T from './three.module.min.js'
export function build(host,track,info,manual,open){
 const renderer=new T.WebGLRenderer({antialias:true,powerPreference:'high-performance'})
 const view=renderer.domElement;host.replaceChildren(view)
 const world=new T.Scene(),cam=new T.PerspectiveCamera(53,1,.05,90),paper=track===3,night=track===5,r=randomize(27)
 let bg=paper?0xe0ddce:night?0x100e24:0x071222,plaster=paper?0xc4bda8:night?0x201b39:0x0c2133,metal=paper?0x544b3b:night?0x5a4876:0x284055
 const glow=paper?0xfff4ce:night?0xe4bdff:0x91e9ff
 world.background=new T.Color(bg);world.fog=new T.FogExp2(bg,paper?.041:.05)
 let objects=[],hits=[],groups=[],garlands=[],rings=[],shadows=[],keys3=[],spins=[]
 let cube=new T.BoxGeometry(),quad=new T.PlaneGeometry(),sphere=new T.SphereGeometry(1,18,14)
 const material=(color,lit=false)=>lit?new T.MeshBasicMaterial({color}):new T.MeshStandardMaterial({color,metalness:paper?.06:.28,roughness:.64})
 function mesh(geo,mat,x,y,z,p=world){let o=new T.Mesh(geo,typeof mat==='number'?material(mat):mat);o.position.set(x,y,z);p.add(o);return o}
 function block(x,y,z,w,h,d,m,p){let o=mesh(cube,m,x,y,z,p);o.scale.set(w,h,d);return o}
 function paint(z){let t=new T.CanvasTexture(z);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t}
 function luminous(col,opacity=1){return new T.MeshBasicMaterial({color:col,transparent:opacity<1,opacity,depthWrite:opacity===1,side:T.DoubleSide})}
 function print(z,x,y,d,w,h,p,alpha=1){
  let m=new T.MeshBasicMaterial({map:paint(z),transparent:true,opacity:alpha,side:T.DoubleSide,depthWrite:alpha>.95})
  let o=mesh(quad,m,x,y,d,p);o.scale.set(w,h,1);return o
 }
 function seat(x,y,z,rad,thick,col,p){
  return mesh(new T.CylinderGeometry(rad,rad,thick,64),col,x,y,z,p)
 }
 function loop(radius,tube,x,y,z,m,p){let o=mesh(new T.TorusGeometry(radius,tube,6,112),m,x,y,z,p);return o}
 let base=material(plaster),bars=material(metal),em=luminous(glow),edge=luminous(glow,.47)
 world.add(new T.HemisphereLight(paper?0xfff9e4:0xc8daff,paper?0x998369:0x647aa0,paper?2.24:1.48))
 let sun=new T.DirectionalLight(paper?0xffebc1:0xaaa5ff,2.15);sun.position.set(-3,8,-6);world.add(sun)
 let lamp=new T.PointLight(glow,27,12);world.add(lamp)
 const texture=layer(512,512),tx=texture.getContext('2d');tx.fillStyle='#fff';tx.fillRect(0,0,512,512);grain(tx,r,.18)
 let floorMap=paint(texture);floorMap.wrapS=floorMap.wrapT=T.RepeatWrapping;floorMap.repeat.set(6,22)
 const floorM=new T.MeshStandardMaterial({color:paper?0xaaa699:night?0x25203e:0x16283a,roughness:.32,metalness:paper?.1:.55,map:floorMap})
 block(0,-.11,-24,15,.2,62,floorM)
 block(-7.3,3.55,-24,.2,7.1,62,base)
 if(!night)block(0,7.06,-24,15,.1,62,base)
 for(let i=-6;i<=6;i+=2)block(i,.002,-24,.014,.005,62,bars)
 for(let i=0;i<=30;i++)block(0,.002,6-i*2,15,.005,.012,bars)
 for(let i=-1;i<=5;i++){
  block(0,6.85,6-i*12,15,.25,.38,bars)
  for(let x of [-6.34,5.95])block(x,3.4,6-i*12,.51,6.8,.46,bars)
 }
 for(let x of [-5.68,-2.35,4.7]){
  block(x,6.97,-24,.048,.04,60,em)
  block(x,.015,-24,.02,.01,60,edge)
 }
 for(let i=0;i<5;i++){
  let g=new T.Group();g.rotation.y=-PI/2;g.position.set(2.48,0,-i*12);world.add(g);groups.push(g)
  block(0,3.5,-4.15,12.03,7,.18,base,g)
  block(0,3.5,-4.028,11.32,6.72,.06,material(paper?0xb6b09e:night?0x17102a:0x061324),g)
  for(let k of [-1,1]){
   block(k*5.68,3.49,-3.98,.035,6.9,.048,em,g)
   block(k*5.85,3.5,-.38,.12,7,7.4,base,g)
   block(k*5.69,.01,-.28,.027,.025,7.4,edge,g)
  }
  block(0,6.67,-3.88,11.29,.033,.047,em,g)
  const screen=layer(896,512),c=screen.getContext('2d')
  if(paper)shan(c,896,512,2+i*8,i===3)
  else{sky(c,896,512,r,1050);wash(c,448,300,420,night?'82,53,138':'35,110,171',.65)}
  let backdrop=print(screen,0,3.25,-3.97,11.23,6.42,g,paper?.84:.94)
  backdrop.userData.zone=i;hits.push(backdrop)
  let platform=seat(0,.087,0,3.28,.166,bars,g)
  let l=loop(3.24,.016,0,.181,0,em,g);l.rotation.x=PI/2
  for(let j=0;j<3;j++){let l=loop(3.6+j*.23,.012,0,.02,0,edge,g);l.rotation.x=PI/2}
  let light=layer(256,256),b=light.getContext('2d');wash(b,128,128,128,paper?'255,236,184':night?'178,126,255':'71,178,244',.55)
  let pool=print(light,0,.025,0,10,10,g,.65);pool.rotation.x=-PI/2
  if(track===1){
   if(i<=2){
    let positions=[],cols=[],list=i===0?[-2.2,-1.1,0,1.1,2.2]:i===1?[-.46,.46]:[-1.65,1.65]
    for(let [k,x] of list.entries()){
     let fig=figure((i===1?1.25:k*.73+.15),k+82),a=fig.getContext('2d').getImageData(0,0,720,920).data
     for(let j=0;j<76000;j++){
      let u=floor(r()*720),v=floor(r()*920),v0=a[(v*720+u)*4+3]/255
      if(r()>v0)continue
      let f=i===0?.38+.13*k:1
      positions.push(x+(u-357)*.0049,.21+(882-v)*.0049,(k%2)*.54+(r()-.5)*.4)
      cols.push((k||!i?.38:1)*f,.82*f,(k||!i?1:.36)*f)
     }
    }
    let geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(positions,3));geo.setAttribute('color',new T.Float32BufferAttribute(cols,3))
    let mat=new T.PointsMaterial({size:.026,vertexColors:true,transparent:true,blending:T.AdditiveBlending,opacity:.86,depthWrite:false})
    let q=new T.Points(geo,mat);g.add(q);shadows.push(q)
   }else if(i===3){
    for(let j=0;j<22;j++){
     let k=(j-10.5)*.255,h=.8+1.84*(sin(j*.94)+1)*.5
     block(k,4,0,.018,5.2,.018,edge,g)
     let o=block(k,h+1,0,.105,h,.105,j<7?luminous(0xffce8e):em,g);keys3.push(o)
    }
   }else{
    for(let j=0;j<42;j++){
     let q=loop(1.8,.012,0,2.5,0,j%6?edge:em,g)
     q.rotation.z=j*.13;q.rotation.y=j*.064;q.rotation.x=sin(j*.59);rings.push(q)
    }
   }
  }
  if(paper){
   if(i===0||i===3){
    for(let j=0;j<7;j++){
     let x=(j-3)*1.06,u=layer(176,620),v=u.getContext('2d')
     v.fillStyle='#fffaee';v.fillRect(0,0,176,620);v.drawImage(screen,j*128,0,128,512,0,0,176,620)
     if(i===3){v.fillStyle='#fffaeeb2';v.fillRect(0,0,176,620);for(let q=0;q<89;q++)line(v,88+67*sin(q*.18+j),300+102*cos(q*.24),88+67*sin(q*.18+j+.18),300+102*cos(q*.24+.24),'#232f35a0',3)}
     let a=print(u,x,3.17,.68*sin(j*1.44),1.02,4.8,g,.84);garlands.push(a)
     block(x,5.73,.68*sin(j*1.44),.009,2.56,.009,bars,g)
    }
   }else if(i===1){
    for(let j=0;j<14;j++){
     let x=(j-6.5)*.397;block(x,1.02,0,.384,1.64,1.9,material(0xf6edda),g)
     if(j%7!==2&&j%7!==6)block(x+.199,1.68,-.29,.24,1.16,1.45,0x181d1b,g)
     block(x,4.16,-.8,.02,4.9,.02,bars,g)
     keys3.push(block(x,3.28,-.8,.114,1.84,.114,material(0xbb834a),g))
    }
   }else if(i===2){
    for(let j=-1;j<=1;j++){
     let x=2.55*j;block(x,2.68,.02,2.41,2.74,.1,material(0xf8f2dd),g)
     print(photograph([0,3,1][j+1]),x,2.72,.082,2.23,2.46,g)
     block(x,5.46,0,.018,2.83,.018,bars,g)
    }
   }else{
    seat(0,.218,0,3.2,.07,material(0x445953),g)
    for(let j=0;j<26;j++){
     let q=loop(.25+.1*j,.011,0,.31+j*.049,0,em,g);q.rotation.x=PI/2;rings.push(q)
    }
   }
  }
  if(night){
   const n=[2,2,1,5,3][i]
   for(let k=0;k<n;k++){
    let height=n===1?4.7:n===2?3.5:2.8,rootX=(k-(n-1)/2)*5.68/n
    let seed=i===0?15:14+k*73+i*3,rand=randomize(seed)
    let sticks=[],buds=[],colors=[]
    function branch(x,y,z,len,tilt,angle,depth){
     let X=x+len*sin(tilt)*cos(angle),Y=y+len*cos(tilt),Z=z+len*sin(tilt)*sin(angle)
     sticks.push(x,y,z,X,Y,Z)
     if(depth<4){
      for(let j=0;j<9;j++){
       buds.push(X+(rand()-.5)*.32,Y+rand()*.21,Z+(rand()-.5)*.31)
       colors.push(.63+rand()*.34,.43+rand()*.36,rand()<.19?.33:1)
      }
     }
     if(depth>0)for(let j=0;j<3;j++)branch(X,Y,Z,len*(.56+.2*rand()),tilt*.58+rand()*.89-.19,angle+j*2.094+rand()*.76,depth-1)
    }
    branch(0,.18,0,height*.362,.06,0,6)
    let root=new T.Group();root.position.set(rootX,0,n>2?.81*sin(k*2):0);g.add(root)
    let geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(sticks,3))
    root.add(new T.LineSegments(geo,new T.LineBasicMaterial({color:0xf4d7ce,transparent:true,opacity:.75})))
    let bgeo=new T.BufferGeometry();bgeo.setAttribute('position',new T.Float32BufferAttribute(buds,3));bgeo.setAttribute('color',new T.Float32BufferAttribute(colors,3))
    let mat=new T.PointsMaterial({size:.031,vertexColors:true,transparent:true,opacity:i===4?.43:.89,blending:T.AdditiveBlending,depthWrite:false})
    root.add(new T.Points(bgeo,mat));spins.push(root)
    let hoop=loop(height*.35,.013,rootX,.207,root.position.z,em,g);hoop.rotation.x=PI/2
    let halo=print(light,rootX,height*.7,root.position.z,height*1.44,height*1.44,g,.82)
   }
   if(i===1)for(let j=0;j<2;j++){let hoop=loop(1.36,.024,j?1.4:-1.4,5,0,em,g);hoop.rotation.x=PI/2}
  }
 }
 let geo=new T.BufferGeometry(),a=[]
 for(let i=0;i<5900;i++)a.push(r()*14-7,r()*7,r()*60-54)
 geo.setAttribute('position',new T.Float32BufferAttribute(a,3));let dust=new T.Points(geo,new T.PointsMaterial({color:glow,size:paper?.012:.022,transparent:true,opacity:.75}));world.add(dust)
 let u=0,angle=-1.51,pitch=-.13,v=-4.3,drag=null,down=new Set(),autoPrev=true
 const ray=new T.Raycaster()
 view.onpointerdown=e=>{view.setPointerCapture(e.pointerId);drag={x:e.clientX,y:e.clientY,ox:e.clientX,oy:e.clientY}}
 view.onpointermove=e=>{if(!drag)return
  let x=e.clientX,y=e.clientY;manual();angle-=(x-drag.x)*.005;pitch=limit(pitch-(y-drag.y)*.004,-.75,.68);drag.x=x;drag.y=y}
 view.onpointerup=e=>{
  if(drag&&Math.hypot(drag.ox-e.clientX,drag.oy-e.clientY)<7){
   ray.setFromCamera({x:2*e.clientX/innerWidth-1,y:1-2*e.clientY/innerHeight},cam)
   let h=ray.intersectObjects(hits,false)[0];if(h)open(h.object.userData.zone)
  }drag=null
 }
 view.onpointercancel=()=>drag=null
 view.onwheel=e=>{manual();u=limit(u+e.deltaY*.017,0,48)}
 addEventListener('keydown',e=>{if(host.hidden||e.metaKey||e.ctrlKey)return;let k=e.key.toLowerCase();if('wasd'.split('').includes(k)){manual();down.add(k)}})
 addEventListener('keyup',e=>down.delete(e.key.toLowerCase()));addEventListener('blur',()=>down.clear())
 function seek(t){let i=floor(t/14),f=t/14-i,k=limit((f-.49)/.51);k=k*k*(3-2*k)
  u=min(48,12*(i+k));angle=-PI/2+.116*cos(f*tau)+.55*sin(k*PI);pitch=-.115-.018*cos(f*tau)
  v=-5.42+.82*sin(f*PI)-.65*sin(k*PI)
 }
 function draw(t,auto,time,dt){
  if(auto){seek(t);down.clear()}else{
   let du=+down.has('d')- +down.has('a'),dv=+down.has('w')- +down.has('s')
   u=limit(u+dt*3.3*(dv*cos(angle)+-du*sin(angle)),-3,51)
   v=limit(v+dt*3.3*(-dv*sin(angle)+du*cos(angle)),-6.05,-.9)
  }
  cam.position.set(v,3.21+.27*sin(time*.43),-u)
  cam.rotation.order='YXZ';cam.rotation.set(pitch,angle,0)
  lamp.position.set(1,4,-u);dust.position.y=.24*sin(time*.28)
  for(let j=0;j<5;j++)groups[j].visible=abs(u-j*12)<21
  garlands.forEach((o,i)=>o.rotation.y=.24*sin(time*.57+i))
  rings.forEach((o,i)=>{if(!paper)o.rotation.y+=dt*.16;else o.position.y=.32+i*.036+.15*sin(time*1.42+i*.34)})
  keys3.forEach((o,i)=>o.rotation.z=sin(time*1.41+i*.54)*.095)
  shadows.forEach((o,i)=>o.position.x=.43*sin(time*.64+i))
  spins.forEach((o,i)=>o.rotation.y=time*.087)
  renderer.render(world,cam)
  return limit(round(u/12),0,4)
 }
 function resize(){
  cam.aspect=innerWidth/innerHeight;cam.fov=cam.aspect<1?81:63;cam.updateProjectionMatrix()
  renderer.setPixelRatio(min(devicePixelRatio,1.45,sqrt(1570000/(innerWidth*innerHeight))));renderer.setSize(innerWidth,innerHeight)
 }
 return {draw,resize,seek}
}
