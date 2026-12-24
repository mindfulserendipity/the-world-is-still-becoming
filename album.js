'use strict'
const $=id=>document.getElementById(id), T=(a,b)=>zh?b:a, pad=x=>String(x).padStart(2,'0')
let zh=false,track=0,sound=false,frame,ac,master,idx=0,pulse=0
const flow={},names=[['Before I Do','在我之前'],['The Other Shapes of Time','时间曾经有别的形状'],['The Sound of Absence','留白之声'],['Everything Becomes an Author','生生｜万物互为作者'],['Springs That Never Were','未曾发生的春天']]
const questions=[['If your shadow moved first, would you follow?','假如影子先抬起手，你会跟着它吗？'],['What slips away when we give time a shape?','我们赋予时间形状时，什么悄悄溜走了？'],['What do we lose when a machine fills every gap?','当机器填满空白，我们失去了什么？'],['Can a work of art invent a way to make another?','一件作品能否发明创作下一件作品的方法？'],['Can two identical seeds hold different futures?','两颗相同的种子，能否拥有不同的未来？']]
const pics=['before.webp','time/room1.webp','absence.webp','sheng/room83.webp','spring.webp']
function link(i){return '#'+T('en','zh')+(i?'/'+i:'')}
function liner(){
 $('copy').innerHTML='<small>'+T('Liner notes','专辑手记')+'</small><h2>'+T('The World Is Still Becoming','世界尚未完成')+'</h2><p>'+T('Hold your hand still. Somewhere a machine has already begun to draw your next gesture. What happens if you wait?','请让手在空中停一会儿。某处，一台机器已经开始画出你的下一个动作。要是你一直不动呢？')+'</p><p>'+T('A hesitation passes through five exhibitions. It bends a clock, falls silent in a melody, cuts a riverbed and changes the way a tree will grow. Each room asks what a machine can learn from a gesture, and what the gesture might still become.','一次迟疑穿过五场展览。它拨动一只钟，在一段旋律里停顿，刻出一条河床，最后改变一棵树生长的方式。机器从一个动作中学到了什么？这个动作还可能成为什么？')+'</p><p>'+T('Enter anywhere. Choose “Next exhibition” to carry a trace from one work to the next. Opening a track from the album starts it on its own.','五展都可以独立进入。选择「下一展」会把这次留下的痕迹带进下一展。从曲目表选择则独立开始。')+'</p>'+names.map((n,i)=>'<a href="'+link(i+1)+'"><b><small>'+pad(i+1)+'</small>　'+n[+zh]+'</b><span>'+questions[i][+zh]+'</span></a>').join('')+'<p>'+T('The installations run in this browser. Movement prediction, composed fiction and rule evolution use different processes, described inside each exhibition. No camera or microphone is required. Garden seeds can persist on this device.','展览在本地浏览器中运算。动作预测、虚构叙事和规则演化采用不同的方法，详见各展手记。无需摄像头或麦克风。花园种子可以保存在这台设备上。')+'</p>'
 $('copy').querySelectorAll('a').forEach(a=>a.onclick=()=>$('book').close())
 $('book').showModal();$('book').scrollTop=0
}
$('notes').onclick=$('where').onclick=liner;$('close').onclick=()=>$('book').close()
$('book').onclick=e=>{if(e.target===$('book')&&e.clientX<$('book').getBoundingClientRect().left)$('book').close()}
function setSound(v){
 sound=v
 $('sound').setAttribute('aria-pressed',sound);$('sound').querySelector('span').textContent=sound?T('Sound on','声音开'):T('Sound off','声音关')
 if(master)master.gain.setTargetAtTime(v&&!track?.26:0,ac.currentTime,.08)
}
function bell(){
 if(!master||!sound||track||document.hidden)return
 let f=[146.83,220,293.66,329.63,220,440,196,293.66][idx++%8],t=ac.currentTime
 for(let j=0;j<3;j++){let o=ac.createOscillator(),g=ac.createGain();o.frequency.value=f*[1,2.003,.5][j];g.gain.value=0;g.gain.linearRampToValueAtTime([.23,.035,.1][j],t+.18);g.gain.exponentialRampToValueAtTime(.0001,t+6.5);o.connect(g).connect(master);o.start();o.stop(t+7)}
 pulse=1
}
function mountAudio(){
 if(!ac&&window.AudioContext){ac=new AudioContext();master=ac.createGain();master.connect(ac.destination);setInterval(bell,1900)}
 ac?.resume()
}
$('sound').onclick=()=>{
 mountAudio();explicitMute=sound;setSound(!sound);bell()
}
$('lang').onclick=()=>{zh=!zh;history.replaceState(null,'',link(0));render()}
$('return').onclick=()=>location.hash=link(0)
$('play').onclick=()=>location.hash=link(1)
let relay=0,explicitMute=false
$('advance').onclick=()=>{
 let data=frame?.contentWindow?.albumTrace?.()
 if(data)flow[track]=data;else delete flow[track]
 relay=track%5+1;location.hash=link(relay)
}
window.albumInput={}
window.albumPref=(lang,on)=>{
 if(!frame)return
 if(typeof on==='boolean'){if(sound!==on)explicitMute=!on;setSound(on)}
 if(typeof lang==='boolean'&&zh!==lang){zh=lang;history.replaceState(null,'',link(track));bar()}
}
function bar(){
 $('return').lastElementChild.textContent=T('Album','专辑首页')
 $('advance').textContent=track===5?T('Begin again','带种子重访'):T('Next exhibition','下一展')
 $('where').textContent=pad(track)+'　'+names[track-1][+zh]
 document.title=names[track-1][+zh]+' · '+T('The World Is Still Becoming','世界尚未完成')
}
function render(){
 let m=location.hash.match(/^#(zh|en)(?:\/([1-5]))?$/)
 zh=m?.[1]==='zh';track=Number(m?.[2]||0)
 document.documentElement.lang=T('en','zh');window.scrollTo(0,0)
 $('sleeve').hidden=!!track;$('record').hidden=!track
 $('stage').replaceChildren();frame=null
 $('book').close();setSound(sound)
 $('close').ariaLabel=T('Close','关闭')
 if(track){
  bar()
  if(!relay||track===1){for(let k of [1,2,3,4])delete flow[k]}
  window.albumInput={explicitMute,trip:{...flow},sound,zh,from:relay===track?flow[track===1?5:track-1]:null}
  relay=0
  frame=document.createElement('iframe');frame.allow='autoplay; fullscreen';frame.title=names[track-1][+zh]
  frame.src=track===2?T('time/index.html','time/zh.html'):track===4?'sheng/index.html'+T('','#zh'):'gallery.html?track='+track+T('','#zh')
  $('stage').append(frame)
  return
 }
 relay=0
 if(sound){mountAudio();setSound(true)}
 document.title=T('The World Is Still Becoming','世界尚未完成')
 $('brand').textContent=T('Exhibition Album','线上展览专辑')
 $('notes').textContent=T('Liner notes','专辑手记');$('lang').textContent=T('中文','EN')
 document.querySelector('h1').innerHTML=T('The World <br>Is Still<br><em>Becoming</em>','世界<br><em>尚未完成</em>')
 $('lead').innerHTML=T('Five interactive exhibitions on what it means<br class="wide"> to create in the age of AI.','五场互动展览，关于 AI 时代的感知与创造。')
 $('play').lastElementChild.textContent=T('Begin the album','开始观展')
 $('listLabel').textContent=T('Tracklist','展览曲目')
 $('tracks').innerHTML=names.map((n,i)=>'<a href="'+link(i+1)+'"><img src="'+pics[i]+'" alt=""><div><span>'+pad(i+1)+'</span><h3>'+n[+zh]+'</h3></div></a>').join('')
}
window.onhashchange=render
render()
let dx=0,dy=0,px=0,py=0,previous=0
window.addEventListener('pointermove',e=>{dx=e.clientX/innerWidth-.5;dy=e.clientY/innerHeight-.5})
const motion=matchMedia('(prefers-reduced-motion: reduce)')
const field=$('dust'),ink=field.getContext('2d')
function live(t){
 requestAnimationFrame(live)
 if(track||t-previous<38||motion.matches||document.hidden)return
 previous=t;px+=(dx-px)*.06;py+=(dy-py)*.06
 let w=field.clientWidth,h=field.clientHeight
 if(field.width!==w||field.height!==h){field.width=w;field.height=h}
 ink.clearRect(0,0,w,h);pulse*=.95
 $('art').firstElementChild.style.translate=(px*13)+'px '+(py*10)+'px'
 for(let i=0;i<470;i++){
 let a=i*4.249+t*.000048,b=(i*.6793)%1,r=.25+.71*b,x=(w<760?.53:.685)*w+Math.cos(a)*r*w*.44+px*28,y=h*.51+Math.sin(a)*r*h*.43-Math.cos(a)*r*h*.21+py*18
 ink.fillStyle=i%4?'#c1e1ff':'#ffbf77';ink.globalAlpha=(.24+.21*Math.sin(i*11+t*.001))*(.88+pulse)
 ink.beginPath();ink.arc(x,y,.35+.84*(i%13)/13,0,7);ink.fill()
 }
}
requestAnimationFrame(live)
