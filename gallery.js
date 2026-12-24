'use strict'
let room=0,mode='home',pointer={x:.5,y:.52},act=null,walking,dialogMode='',tourTime=0,auto=false,playing=!!album.sound,ac,master,beat=-1,frame=0,clock=0,prev=0,navCount=0
let z=id('artwork'),c=z.getContext('2d'),drawer=id('drawer'),dpr=1,artH=0
const mobile=()=>innerWidth<660&&innerHeight>innerWidth
const body=document.body
body.className=theme
body.style.setProperty('--cover','url('+theme+'.webp)')
const text=(el,s)=>{let x=id(el);if(x.textContent!==s)x.textContent=s}
function statusText(s){text('prompt',s)}
function soundStart(){
 if(!window.AudioContext)return
 if(!ac){ac=new AudioContext();master=ac.createGain();master.gain.value=playing?.48:0;master.connect(ac.destination)}
 if(playing)ac.resume()
}
function tone(f=220,offset=0,v=.15,d=3,pos=0){
 if(!playing||!ac||document.hidden)return
 let t=ac.currentTime+offset
 for(let [freq,volume] of [[f,1],[f*2.002,.27],[f*3.001,.104],[f*.5,.23]]){
  let o=ac.createOscillator(),g=ac.createGain(),p=ac.createStereoPanner();p.pan.value=pos;o.frequency.value=freq
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v*volume,t+.032);g.gain.exponentialRampToValueAtTime(.00001,t+d)
  o.connect(g).connect(p).connect(master);o.start(t);o.stop(t+d+.09)
 }
}
function audioUI(){
 id('audio').querySelector('span').textContent=playing?L('Sound on','声音开'):L('Sound off','声音关')
 id('audio').setAttribute('aria-pressed',playing)
 if(master)master.gain.setTargetAtTime(playing?.48:0,ac.currentTime,.04)
}
let quiet=!!album.explicitMute
function requestMusic(){if(!playing&&!quiet){playing=true;soundStart();audioUI();parent.albumPref?.(zh,true)}}
id('audio').onclick=()=>{playing=!playing;quiet=!playing;soundStart();audioUI();tone();parent.albumPref?.(zh,playing)}
addEventListener('pointerdown',()=>{if(playing)soundStart()},{capture:true})
document.addEventListener('visibilitychange',()=>{if(ac){if(document.hidden)ac.suspend();else if(playing)ac.resume()}})
function download(url,name){
 let a=document.createElement('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove()
}
function printArt(){
 const p=layer(1800,1800),q=p.getContext('2d')
 q.fillStyle=track===3?'#efece1':'#080c17';q.fillRect(0,0,1800,1800)
 let ratio=z.width/artH,sw=min(1630,1260*ratio),sh=sw/ratio
 q.drawImage(z,0,0,z.width,artH,(1800-sw)/2,754-sh/2,sw,sh)
 q.fillStyle=track===3?'#172f31':'#faf6e9';q.font='74px "Times New Roman","Songti SC",serif';q.fillText(info[room][+zh],90,1540,1630)
 q.font='32px "Helvetica Neue",Arial';q.fillText(L('The World Is Still Becoming','世界尚未完成')+'     /     0'+track+' . '+tn(room)+'     /     '+plain(),92,1630,1610)
 download(p.toDataURL(),'world-'+track+'-'+(room+1)+'.png')
}
function plain(){return title[+zh].replace(/<br>/g,' ').replace(/<[^>]*>/g,'')}
function labels(){
 document.documentElement.lang=L('en','zh')
 document.title=plain()
 text('brand',mode==='home'?L('Exhibition '+tn(track-1),'第 '+tn(track-1)+' 展'):plain())
 id('brand').setAttribute('aria-label',L('Exhibition entrance','展览入口'))
 text('works',L('Works','作品'));text('field',L('Notes','手记'));text('language',L('中文','EN'))
 text('kicker',title[4+Number(zh)]);document.querySelector('h1').innerHTML=title[+zh]
 text('hook',title[2+Number(zh)]);text('arrival',incoming?title[6+Number(zh)]:'')
 text('enter',L('Enter exhibition','进入展览'));text('tour',L('3D walkthrough','三维漫游'))
 ;[['next','Next work','下一幕'],['prev','Previous work','上一幕'],['close','Close','关闭'],['expand','Fullscreen','全屏'],['artwork','Interactive artwork','互动作品']].forEach(([k,a,b])=>id(k).setAttribute('aria-label',L(a,b)))
 audioUI()
 if(mode!=='home'){
  text('name',info[room][+zh]);text('num',L('Work ','作品 ')+tn(room)+'   /   05')
  text('hint',mode==='walk'?L('Drag to look. Walk with WASD or the wheel. Open a work to interact.','拖动环顾，滚轮或 WASD 行走。打开作品后可以互动。'):info[room][2+Number(zh)])
  id('steps').replaceChildren(...info.map((x,i)=>{let b=document.createElement('button');b.setAttribute('aria-label',x[+zh]);b.setAttribute('aria-current',i===room);b.onclick=()=>jump(i);return b}))
  refresh()
 }
}
function refresh(){
 if(mode==='home')return
 const opts=mode==='walk'?[[L('Open work','打开作品'),()=>go(room)],[auto?L('Pause tour','暂停漫游'):L('Play tour','自动漫游'),()=>{auto=!auto;refresh()}],[L('Entrance','入口'),home]]:act.options()
 let box=id('options')
 let selected=box.contains(document.activeElement)?[...box.children].indexOf(document.activeElement):-1
 box.replaceChildren(...opts.map(([label,click,pressed],i)=>{
  let b=document.createElement('button');b.textContent=label
  if(i===0&&pressed===undefined)b.className='fill'
  if(pressed!==undefined)b.setAttribute('aria-pressed',pressed)
  b.onclick=()=>{soundStart();click()};return b
 }))
 if(selected>=0)box.children[selected]?.focus({preventScroll:true})
 resize()
}
function notes(type){
 dialogMode=type
 let tip=L('Use the five bars below to move between works. Choose the exhibition title to return to its entrance.','底部五段短线可切换作品，点击左上角展名返回展览入口。')
 let a=drawer.querySelector('article')
 a.innerHTML='<small>'+title[4+Number(zh)]+'</small><h2>'+plain()+'</h2>'
 if(type==='works'||mode==='home'){
  a.innerHTML+='<p>'+title[2+Number(zh)]+'</p>'+info.map((v,i)=>'<button data-i="'+i+'"><small>'+tn(i)+'</small>'+v[+zh]+'</button>').join('')+'<button id="spatial">'+L('3D walkthrough','三维漫游')+'</button><p>'+tip+'</p>'
  a.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{drawer.close();go(+b.dataset.i)})
  id('spatial').onclick=()=>{drawer.close();walk(room)}
  if(type==='notes')a.innerHTML+=info.map((v,i)=>'<p><b>'+tn(i)+'　'+v[+zh]+'</b><br>'+v[4+Number(zh)]+'</p>').join('')
 }else{
  let item=info[room]
  a.innerHTML='<small>'+plain()+'　/　'+tn(room)+'</small><h2>'+item[+zh]+'</h2><p>'+item[4+Number(zh)]+'</p><small>'+L('Behind the work','作品如何运作')+'</small><p>'+item[6+Number(zh)]+'</p>'
  if(track===3&&room===1&&incoming?.times)a.innerHTML+='<p>'+L('Dwell time, in seconds','六件装置前的停留秒数')+'　'+incoming.times.map(t=>t.toFixed(1)).join(' · ')+'</p>'
  if(track===5&&room<2)a.innerHTML+='<p>'+act.ruleText()+'</p>'
  a.innerHTML+='<p>'+tip+'</p><button id="back3">'+L('View in the gallery','在三维展厅中观看')+'</button>'
  id('back3').onclick=()=>{drawer.close();walk(room)}
 }
 drawer.showModal();drawer.scrollTop=0
}
function resize(){
 if(!z.width)return
 dpr=min(2,devicePixelRatio,sqrt(1750000/(innerWidth*innerHeight)))
 let w=round(innerWidth*dpr),h=round(innerHeight*dpr)
 if(z.width!==w||z.height!==h){z.width=w;z.height=h}
 let panel=id('line').getBoundingClientRect()
 artH=mode==='focus'?round(limit((panel.top+6)*dpr,h*.48,h*.92)):h
 walking?.resize()
}
function view(s){
 mode=s;body.dataset.mode=s
 id('cover').hidden=id('wall').hidden=s!=='home';id('inside').hidden=s==='home';id('walk').hidden=s!=='walk';z.hidden=s!=='focus'
 statusText('');if(drawer.open)drawer.close()
}
function home(){navCount++;view('home');room=0;labels()}
function ensure(){if(!act)act=({1:echoes,3:absence,5:gardens})[track]()}
function go(i){
 navCount++;room=(i+5)%5;view('focus');ensure();act.enter();labels();resize();tone(scale[room],0,.13,2.8)
 if(!matchMedia('(prefers-reduced-motion:reduce)').matches)z.animate([{opacity:.3},{opacity:1}],{duration:630})
}
async function walk(i=0){
 let k=++navCount;room=i;view('walk');ensure();auto=true;tourTime=i*14;act.enter();labels();statusText(L('Opening the gallery…','正在进入展厅…'))
 try{
  if(!walking){
   const module=await import('./walk.js')
   if(k!==navCount)return
   walking=module.build(id('walk'),track,info,()=>{if(auto){auto=false;refresh()}},index=>go(index))
  }
  walking.resize();walking.seek(tourTime,true);statusText('')
 }catch(e){
  console.warn(e);go(i);statusText(L('3D unavailable. The interactive works are open.','三维展厅不可用，已进入互动展览。'))
 }
}
function jump(i){
 i=(i+5)%5
 if(mode==='walk'){tourTime=i*14;room=i;walking?.seek(tourTime,true);act.enter();labels();tone(scale[i])}else go(i)
}
function interact(e,down){
 if(mode!=='focus'||e.clientY>artH/dpr)return
 pointer={x:limit(e.clientX/innerWidth),y:limit(e.clientY*dpr/artH)}
 act.point(pointer,down)
}
z.onpointerdown=e=>{z.setPointerCapture(e.pointerId);interact(e,true)}
z.onpointermove=e=>interact(e,false)
id('next').onclick=()=>jump(room+1);id('prev').onclick=()=>jump(room-1)
id('language').onclick=()=>{zh=!zh;parent.albumPref?.(zh,playing);labels()}
id('enter').onclick=()=>go(0);id('brand').onclick=home
id('works').onclick=()=>notes('works');id('field').onclick=()=>notes('notes');id('close').onclick=()=>drawer.close()
id('tour').onclick=()=>walk()
id('expand').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await body.requestFullscreen()}catch{id('expand').hidden=true}}
if(!document.fullscreenEnabled)id('expand').hidden=true
addEventListener('keydown',e=>{
 if(e.metaKey||e.ctrlKey||drawer.open)return
 if(e.key==='Escape')home()
 if(mode==='home')return
 if(e.key==='ArrowRight')jump(room+1)
 if(e.key==='ArrowLeft')jump(room-1)
 if(/^[1-5]$/.test(e.key))jump(+e.key-1)
 if(mode==='focus'&&e.key===' '&&e.target.tagName!=='BUTTON'){e.preventDefault();id('options').firstElementChild?.click()}
})
function animate(ms){
 requestAnimationFrame(animate)
 if(document.hidden||drawer.open||ms-prev<26)return
 let dt=min(.093,(ms-prev)/1000);prev=ms;clock+=dt
 if(mode==='focus'){
  c.fillStyle=track===3?'#e9e8df':track===5?'#100f27':'#060e1b';c.fillRect(0,0,z.width,z.height)
  act.draw(c,z.width,artH,clock,pointer)
 }else if(mode==='walk'&&walking){
  if(auto){tourTime+=dt;if(tourTime>=69.93){auto=false;refresh()}}
  let n=walking.draw(tourTime,auto,clock,dt,zh)
  if(n!==room){room=n;act.enter();labels();tone(scale[room],0,.24)}
 }
 if(mode!=='focus'&&floor(clock/3.1)!==beat){beat=floor(clock/3.1);tone(scale[[0,2,4,6,3,2][beat%6]],0,.12,5)}
}
window.albumTrace=()=>{ensure();return act.trace()}
addEventListener('resize',resize);home();resize();requestAnimationFrame(animate)
