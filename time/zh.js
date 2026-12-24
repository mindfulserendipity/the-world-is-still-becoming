const sv=inner=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">'+inner+'</svg>'
const icons={
 door:'<path d="M4 20V3.7L16 2v19.5L4 20Zm12 0h4V4h-4M12.8 12v1"/>',
 play:'<circle cx="12" cy="12" r="10"/><path d="m10 8 6 4-6 4z" fill="currentColor" stroke="none"/>',
 pause:'<circle cx="12" cy="12" r="10"/><path d="M10 9v6m4-6v6"/>',
 map:'<path d="m2.4 5.3 6.4-2.5 6.4 2.5 6.4-2.5v16l-6.4 2.4-6.4-2.4-6.4 2.4zm6.4-2.5v16m6.4-13.5v15.9"/>',
 full:'<path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6"/>',
 close:'<path d="m5 5 14 14M5 19 19 5"/>',
 prev:'<path d="m15 5-7 7 7 7M5 5v14"/>',next:'<path d="m9 5 7 7-7 7M19 5v14"/>',
 dial:'<circle cx="12" cy="12" r="9.6"/><path d="M12 5.6V12l4.5 2.6"/>'
}
document.querySelectorAll('[data-ico]').forEach(n=>n.innerHTML=sv(icons[n.dataset.ico]))
const forms=['螺旋','花期','波纹','网格','重影','并流','共生']
function glyph(i){
 const curves=[
  t=>[12+10*t*cos(14*t),12+10*t*sin(14*t)],
  t=>[12+10*cos(t*tau)*cos(t*tau*2.5),12+10*sin(t*tau)*cos(t*tau*2.5)],
  t=>[2+20*t,12+4*sin(7*t)],
  null,null,null,t=>[12+9*sin(t*tau*2),12+8*sin(t*tau*3)]
 ]
 let f=curves[i],a=''
 if(i===3){for(let j=4;j<22;j+=5.33)a+='<path d="M'+j+' 4v16M4 '+j+'h16"/>'}
 else if(i===4){for(let j=7;j<=17;j+=5)a+='<ellipse rx="5.1" ry="8" cx="'+j+'" cy="12"/>'}
 else if(i===5)a='<path d="m2 17 4-10m0 12 4-13m0 13 4-14m0 13 4-13m0 12 4-10"/>'
 else {
  if(i===1)f=t=>[12+9*cos(t*tau*2)*cos(t*tau*5),12+9*sin(t*tau*2)*cos(t*tau*5)]
  const path=Array.from({length:161},(_,j)=>f(j/160).map(n=>n.toFixed(2)).join(' ')).join(' ')
  for(let dy of (i===2?[-3,1,5]:[0]))a+='<path d="M'+path+'" transform="translate(0 '+dy+')"/>'
 }
 return sv(a).replace('1.45','1.12')
}
let html=(id,s)=>el(id).innerHTML=s
const works=[
 ['暗场','序厅','走近蜡盘','在空地里，光点各自漂移。靠近一件作品，它们才显出规律。'],
 ['回到原处之后','周期与累积','再转一圈','看盘缘的刻针。铜点每隔一天回到原处，针尖却向圆心挪了一毫米。转过的那一圈，还在旁边。','古代玛雅历法中，260 天和 365 天两套周期的日期组合，每 18,980 天才会重逢。长纪历还可以把不同事件放在连续的日数里。同一天，有了周期和累积两种读法。','螺旋是作品的演绎。网页把一天的运动压缩为几秒。','史密森尼学会 · Living Maya Time','https://maya.nmai.si.edu/calendar/calendar-system'],
 ['二十四个春天','农时与物候','让花开放','二十四个玻璃容器，各自对应一个节气。让光在瓶口开成花，再看看玻璃里的枝条。它们未必在同一天醒来。','元代王祯的《授时图》把节气、物候和农事排在一起。节气依太阳的周年运动而定，一棵树何时开花，却要亲自到树下去看。','瓶中有些位置留空。没有看到花开，和没有人去看，是两件事。'],
 ['夏天的一小时比冬天长','季节与节拍','切换到冬日','木块每两秒敲一下。夏日模式的铜钟每两秒半才响一次，冬日只需一秒半。打开声音，试着用手指跟其中一种节拍。','日本江户时期的不定时法把白天和夜晚各分六段。白昼越长，白天的一段也越长。1873 年日本改用定时法。站在这两件乐器之间，身体也成了时钟。','旋钮切换的是两种昼长假设。这里把一天压缩成二十四秒。','精工博物馆 · 和时计','https://museum.seiko.co.jp/en/knowledge/relation_15/'],
 ['谁有权规定现在几点？','钟表与制度','给纸票盖印','两座钟指着同一时刻。左边把一天分成二十四小时，右边分成十小时。给纸票盖印，看看同一秒能有多少种写法。','1793 年，法国革命时期的改革把一天分成十小时，每小时一百分。1795 年，十进制时间的推行暂停。改变单位需要权力，拿它来规定一个人是否迟到，同样需要权力。','展柜中的两座钟停在正午。印章使用你的设备时间。','法国拿破仑基金会 · 革命时期的钟','https://www.napoleon.org/en/history-of-the-two-empires/objects/revolutionary-period-skeleton-clock/'],
 ['未来在我身后','身体与方向','留下回声','停下来，前方的影子还在往前走。听到身后的脚步，你会转身吗？','语言学家 Núñez 与 Sweetser 在部分艾马拉语使用者的语言与手势中观察到，过去可以指向身前，未来可以指向身后。已知的事物看得见，未发生的事留在视野之外。','影子是程序绘制的轮廓，不调用摄像头。这个身体隐喻保留了个人差异。','Núñez 与 Sweetser · 2006','https://doi.org/10.1207/s15516709cog0000_62'],
 ['所有的现在','加速与注意力','切换焦点','五块屏幕重放其他五件作品。选一块专注看几秒，四周的画面会逐渐暗下来。','社会学家哈特穆特·罗萨区分技术加速、社会变迁加速和生活节奏加快。当屏幕能在一分钟内放下更多片段，你得到的究竟是更多时间，还是更多想看的东西？','横向移动或切换焦点，观察五股光流怎样改变速度。','哈特穆特·罗萨 · Social Acceleration','https://www.jstor.org/stable/10.7312/rosa14834'],
 ['未曾发生的时间','AI 尾声','生成时间票','左屏记下蜡盘昨夜的运动，右屏提出一个假设。假如它在深夜停了六小时，今天的刻痕会少多少？','保罗·利科讨论叙事怎样把先后发生的事件编织成一个情节。当模型为停顿补上一段原因，我们可能把故事里的细节误当成自己的记忆。','双屏是预写的档案与虚构示例。时间票由浏览器依据本次参观记录和叙事规则生成，没有调用在线 AI 模型。','斯坦福哲学百科 · 保罗·利科','https://plato.stanford.edu/entries/ricoeur/']
]
const pad=n=>String(n).padStart(2,'0')
const nowStr=()=>new Date().toTimeString().slice(0,8)
function setClock(){document.querySelector('time').textContent=nowStr()}
setClock();setInterval(setClock,1000)
function mode(i){
 shape=i;html('selname',forms[i])
 el('modes').querySelectorAll('button').forEach((b,j)=>{b.classList.toggle('on',j===i);b.setAttribute('aria-pressed',i===j)})
}
forms.forEach((s,i)=>{let btn=document.createElement('button');btn.innerHTML=glyph(i);btn.title=s;btn.setAttribute('aria-label','光形 · '+s);btn.onclick=()=>{mode(i);paint();pulseAt=performance.now();tone(220*2**(i/7),.054,1.6)};el('modes').append(btn)})
mode(0)
const modal=el('panel')
function openSheet(s){html('inside',s);if(!modal.open)modal.showModal();modal.scrollTop=0;resetKeys()}
el('close').onclick=()=>modal.close()
modal.onclick=e=>{if(e.target===modal){let b=modal.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)modal.close()}}
el('notes').onclick=()=>{
 openSheet('<div class="kicker">策展手记</div><h2>时间曾经有别的形状</h2><p>两个人同时走进展厅。一个人等花开，一个人忙着追赶五块屏幕。二十分钟以后，钟表告诉他们，刚才过去的时间一样长。</p><p>他们会同意吗？</p><img class="visual" src="room8.webp" alt="中央蜡盘与远处的装置"><h3>当人靠近，时间获得形状。</h3><p>在空地上，光点各自漂移。靠近蜡盘，光点旋成螺旋。走到铜钟与票亭之间，波浪渐渐拉直。这里的“混沌”，是还没有一种节拍占据上风的时刻。</p><p>柏格森用旋律谈绵延。上一声的余韵还留在下一声里。涂尔干则提醒我们，节日和仪式使许多人共享一张日历。一个人可以按节气播种，按钟点上班，也可以觉得一刻如年。</p><p>六件装置可以任意次序观看。最后去双屏前，让刚才的停留写成另一段过去。</p><small>本次漫游仅在当前页面记录各区停留时长和印记。刷新页面后清空。声音可在右上角开启。</small><button id="browse" class="cream">查看展厅地图</button>')
 el('browse').onclick=mapView
}
function mapView(){
 let map='<svg class="plan" viewBox="0 0 530 306" aria-label="展厅平面图"><path d="M215 299H6V6H524V299H263" fill="none" stroke="#8f7651"/><text x="239" y="297">入口</text>'
 let list=''
 for(let i of [1,2,3,5,4,6,7]){
  let [x,y]=locations[i],px=265+x*18.35,py=149-y*14.04
  map+='<g class="'+(inHall&&station===i?'active':'')+'" data-id="'+i+'"><circle cx="'+px+'" cy="'+py+'" r="'+(i===1?47:38)+'"/><text x="'+px+'" y="'+(py+6)+'">'+['','蜡盘','物候','铜钟','票亭','影廊','五屏','尾声'][i]+'</text></g>'
  list+='<button data-id="'+i+'">'+glyph(i-1)+works[i][0]+'<em>'+(inHall&&station===i?'所在位置':joined.has(i)?'已到访':i===7?'AI 尾声':forms[i-1])+'</em></button>'
 }
 if(inHall&&!flat)map+='<path d="M0 -8 6 7 0 4 -6 7Z" transform="translate('+(265+pos[0]*18.35)+' '+(149-pos[1]*14.04)+') rotate('+pos[4]+')" fill="#ffe5ad" stroke="#201203"/>'
 openSheet('<div class="kicker">自由参观</div><h2>展厅地图</h2>'+map+'</svg><div class="list">'+list+'</div><small>点击平面图或作品名称即可前往。电脑用 WASD 移动、拖动转向，手机用左手滑动视角、右手控制摇杆。</small>')
 el('inside').querySelectorAll('[data-id]').forEach(it=>it.onclick=()=>{modal.close();travel(+it.dataset.id)})
}
el('map').onclick=el('map2').onclick=mapView
function info(i){
 let a=works[i]
 openSheet('<div class="kicker">'+a[1]+'</div><h2>'+a[0]+'</h2><img class="visual" src="room'+i+'.webp" alt="'+a[0]+'的装置图"><p>'+a[3]+'</p><p>'+a[4]+'</p><small>'+a[5]+'</small>'+(a[6]?'<small><a href="'+a[7]+'" target="_blank" rel="noopener noreferrer">'+a[6]+'</a></small>':'')+'<button id="back" class="cream">回到作品</button>')
 el('back').onclick=()=>modal.close()
}
let ac,bus,echo,muted=true
function tone(f,g,d,p=0,type='sine',offset=0){
 if(!ac||muted)return
 let t=ac.currentTime+offset,osc=ac.createOscillator(),env=ac.createGain(),pan=ac.createStereoPanner()
 osc.type=type;osc.frequency.value=f;pan.pan.value=p;osc.connect(env).connect(pan).connect(bus);pan.connect(echo)
 env.gain.setValueAtTime(.0001,t);env.gain.exponentialRampToValueAtTime(Math.max(g,.0002),t+Math.min(.04,d/8));env.gain.exponentialRampToValueAtTime(.0001,t+d)
 osc.start(t);osc.stop(t+d+.04)
}
function bell(v){[.5,1,1.007,1.199,1.51,2.004,2.67].forEach((q,j)=>tone(293.665*q,[.038,.12,.031,.016,.025,.049,.007][j]*v,5.8-j*.53,-.45))}
function chime(i){[0,7,12,14,19].forEach((n,j)=>tone(220*2**((n+i)/12),.053,2.7,sin(j), 'sine',j*.19))}
function audioStep(dt,old){
 if(muted)return
 if(Math.floor(old/2.5)!==Math.floor(beat/2.5)&&power[3]>.04)bell(power[3])
 let passed=n=>Math.floor(seconds/n)!==Math.floor((seconds-dt)/n)
 if(passed(2)&&power[3]>.08)tone(465,power[3]*.15,.154,.67,'triangle')
 if(passed(.5)&&power[4]>.1)tone(passed(1)?1309:1729,power[4]*.04,.064,.21,'triangle')
 if(passed(1.3)&&power[2]>.18)tone(587.33*([1,1.5,2,2.25][Math.floor(seconds/1.3)%4]),power[2]*.034,2.5,sin(seconds))
 if(passed(2.8)&&power[1]>.2)tone(220,power[1]*.065,3.8)
 if(passed(.77)&&power[5]>.16)tone(123,power[5]*.09,.31,sin(seconds),'triangle')
 if(passed(.37)&&power[6]>.24&&hold<7)tone([440,587,659,392,880][Math.floor(seconds/.37)%5],.028*power[6],.32,sin(seconds))
 if(passed(2.3)&&power[7]>.2)tone(293.66,power[7]*.036,3.9)
}
el('sound').onclick=async()=>{
 if(!ac){
  ac=new AudioContext();bus=ac.createGain();bus.connect(ac.destination);echo=ac.createDelay();echo.delayTime.value=.25
  let decay=ac.createGain();decay.gain.value=.26;echo.connect(decay).connect(bus);decay.connect(echo)
  for(let f of [73.416,110,147.13,220.3]){
   let o=ac.createOscillator(),g=ac.createGain();o.frequency.value=f;g.gain.value=.009;o.connect(g).connect(bus);o.start()
  }
 }
 await ac.resume();muted=!muted;bus.gain.setTargetAtTime(muted?0:.73,ac.currentTime,.085)
 el('sound').setAttribute('aria-pressed',!muted);el('sound').querySelector('span').textContent=muted?'声音关':'声音开'
 el('sound').setAttribute('aria-label',muted?'打开声音':'关闭声音')
 if(!muted)chime(2)
}
el('sound').setAttribute('aria-label','打开声音')
document.addEventListener('visibilitychange',()=>{if(ac){if(document.hidden)ac.suspend();else if(!muted)ac.resume()}})
el('full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{el('full').hidden=true}}
if(!document.fullscreenEnabled)el('full').hidden=true
let startTime,stamp='',story='',hintTimer,slip,variant=0
function hint(s,d=4200){
 el('hint').textContent=s;el('hint').style.opacity=1
 clearTimeout(hintTimer);hintTimer=setTimeout(()=>el('hint').style.opacity=0,d)
}
function stampTicket(){
 let date=new Date(),sec=date.getHours()*3600+date.getMinutes()*60+date.getSeconds(),deci=Math.floor(sec*1e5/86400)
 stamp=date.toTimeString().slice(0,8)+'   /   '+Math.floor(deci/10000)+':'+pad(Math.floor(deci/100)%100)+':'+pad(deci%100)
 acts[4]=0;tone(137,.17,.34,.17,'triangle');tone(492,.084,.15,-.36,'triangle',.042)
 hint('同一刻的两枚印章　'+stamp,5300)
}
function ticket(done){
 ai=-1;auto=false;updateView()
 let top=stays.slice(1,7).reduce((a,b,i)=>b>stays[a]?i+1:a,1)
 if(stays[top]<1)top=7
 let elapsedTxt=Math.floor(elapsed/60)+' 分 '+pad(Math.floor(elapsed)%60)+' 秒'
 let record='你在展厅停留了 '+elapsedTxt+'。'+(top===7?'此刻，你站在了双屏前。':'你在《'+works[top][0]+'》前停留最久。')
 let variation=['','蜡盘上的刻针','迟开的第一朵花','没敲响的那口钟','票上多出的一分钟','五秒前的你','最慢的一块屏幕','入口的一束光'][top]
 let imaginary=['昨夜，蜡盘停了六小时。'+variation+'把这段空白藏进了花心。','如果立春迟到了一个月，'+variation+'会替树枝记得那个春天。','所有的钟都慢了一拍。只有'+variation+'还在等你经过。'][variant]
 slip={record,imaginary,stamp,top,elapsedTxt}
 openSheet('<div class="kicker">AI 尾声　/　未曾发生的时间</div><h2>你的时间票</h2><div class="piece"><small>现场记录　·　'+startTime+' 入场</small><p>'+record+'</p>'+(stamp?'<small>双时制盖印　'+stamp+'</small>':'')+'<hr style="border:0;border-top:1px dashed #8b724c;margin:21px 0"><small>假想片段　·　虚构</small><p>'+imaginary+'</p></div><small>这段虚构由本地程序按你的停留记录组合。网页展示 AI 尾声的创作设想，没有向外发送参观记录或调用在线模型。</small><div class="row"><button id="save" class="cream">保存时间票</button><button class="outline" id="again">换一种假设</button></div><div class="row"><button id="replay" class="outline">'+(done?'重放光影':'让假设变成光')+'</button><button class="outline" id="exit">回到首页</button></div>')
 el('save').onclick=download
 el('again').onclick=()=>{variant=(variant+1)%3;ticket(done)}
 el('replay').onclick=()=>{
  modal.close();if(flat){hint('当前设备使用图像模式，光影演示需要 WebGL 2。');return}
  if(station!==7)travel(7)
  ai=seconds;petal=4+((top+variant+joined.size)%5);chime(variant+2)
  hint('从螺旋到花开 · '+petal+' 瓣光',3000)
 }
 el('exit').onclick=goHome
}
function download(){
 const c=document.createElement('canvas');c.width=1040;c.height=1530
 let b=c.getContext('2d');b.fillStyle='#121315';b.fillRect(0,0,1040,1530)
 b.strokeStyle='#aa9060';b.lineWidth=1.4;b.strokeRect(49,49,942,1432)
 b.fillStyle='#eac790';b.font='27px Georgia';b.fillText('T H E   O T H E R   S H A P E S   O F   T I M E',100,151)
 b.font='68px "Songti SC",serif';b.fillStyle='#fff4df';b.fillText('时间曾经有别的形状',99,250)
 const v=slip.top+variant+joined.size
 for(let j=0;j<13400;j++){
  let a=Math.random()*tau,r=(170+36*cos(a*(4+v%5))+15*sin(a*5))+42*(Math.random()-.43)
  if(j%4===0)r*=Math.random()*1.26
  let x=520+r*cos(a)*1.46,y=587+r*sin(a)*.99
  b.fillStyle='rgba(246,210,145,'+(Math.random()*.85+.08)+')';b.fillRect(x,y,Math.random()*3+.5,2.1)
 }
 let text=(s,y,k)=>{b.font=k+'px "Songti SC",serif';let line='';for(let x of s){if(b.measureText(line+x).width>843){b.fillText(line,100,y);y+=60;line=''}line+=x}b.fillText(line,100,y)}
 b.fillStyle='#dec096';text('现场记录    /    '+startTime+' 入场',906,29);b.fillStyle='#fff4df';text(slip.record,978,39)
 if(slip.stamp)text('盖印   '+slip.stamp,1116,28)
 b.fillStyle='#dec096';text('假想片段    /    虚构',1207,29);b.fillStyle='#fff4df';text(slip.imaginary,1280,39)
 const a=document.createElement('a');a.href=c.toDataURL('image/png');a.download='我的时间票.png';a.click()
}
function interact(){
 if(auto||aim)direct()
 if(flat&&station>0&&station!==7){if(station===4)stampTicket();else info(station);return}
 switch(station){
 case 0:travel(1);break
 case 1:{let s=seconds,init=acts[1];let loop=()=>{let k=clamp((seconds-s)/3);acts[1]=init+tau*k*k*(3-2*k);if(k<1&&inHall)requestAnimationFrame(loop)};loop();chime(2);hint('又回到原处。刻针向内走了一毫米。');break}
 case 2:acts[2]=1-acts[2];chime(4);hint(acts[2]?'光已经开了花，枝条还在等。':'光退回了瓶口。');break
 case 3:winter=!winter;beat=0;bell(1);hint((winter?'冬日 · 每 1.5 秒':'夏日 · 每 2.5 秒')+'敲钟一次'+(muted?'　右上角可开启声音':''));break
 case 4:stampTicket();break
 case 5:acts[5]+=1.45;for(let i=0;i<4;i++)tone(142,.096,.41,-.8+i*.45,'triangle',.38+i*.6);hint(muted?'光在原地停留。开启声音可以听见回声。':'你走过的声音，从身后追了上来。');break
 case 6:lens=(lens+1)%5;pin=true;hold=0;hint('正在看《'+works[[1,2,3,5,4][lens]][0]+'》。停留七秒，其他屏幕将暗下来。');tone(332+lens*100,.03,.25);break
 case 7:ticket(false);break
 }
 updateView()
}
function updateView(){
 if(!inHall)return
 let i=station,a=works[i]
 el('caption').querySelector('h2').textContent=a[0]
 el('caption').querySelector('small').textContent=(flat?'图像模式　':'')+a[1]
 let action=flat&&i>0&&i!==4&&i!==7?'作品展签':i===3&&winter?'切换到夏日':i===2&&acts[2]?'收起花瓣':a[2]
 html('choices','<button id="do">'+action+'</button>'+(i&&action!=='作品展签'?'<button id="details">作品展签</button>':''))
 el('do').onclick=interact
 if(el('details'))el('details').onclick=()=>info(i)
 html('guidetoggle',sv(auto?icons.pause:icons.play)+(auto?'暂停漫游':progress>94?'重新漫游':'自动漫游'))
 el('joystick').hidden=flat||auto;el('prev').hidden=i===0
 if(flat){el('still').style.backgroundImage='url(room'+(i||8)+'.webp)';canvas.hidden=true}
}
function guide(){
 if(auto){direct();hint('漫游已暂停，可自由移动和查看展签。',2700);return}
 if(progress>94)progress=0
 else if(!flat){
  let best=Infinity
  for(let n=0;n<940;n++){
   let idx=n*8,v=Math.hypot(pos[0]-pathData[idx],pos[1]-pathData[idx+1])+.6*(1-cos((pos[4]-pathData[idx+4])*D))
   if(v<best){best=v;progress=n/10}
  }
 }
 ai=-1;aim=null;auto=true;canvas.style.opacity=1;updateView()
}
el('guidetoggle').onclick=guide
el('prev').onclick=()=>travel(Math.max(0,station-1))
el('next').onclick=()=>travel(station===7?1:station+1)
async function enterHall(autoplay=false,to=0){
 if(inHall)return
 el('loading').hidden=false
 await (ready??=init())
 if(!startTime)startTime=nowStr()
 power.fill(0);hold=0
 el('loading').hidden=true;el('hall').hidden=false;el('cover').hidden=true
 el('home').querySelector('span').textContent='展览首页'
 inHall=true;auto=autoplay;station=0;progress=autoplay?0:4.7;acts[4]=1
 if(!flat)setPos(sample(progress))
 updateView()
 if(to)travel(to)
 if(to)el('hint').style.opacity=0
 else if(flat)hint('此设备暂时无法显示三维画面，已切换到图像展览。')
 else if(auto)hint('拖动视角或按空格，随时切换到自由参观。')
 else hint(matchMedia('(pointer:coarse)').matches?'滑动屏幕转身 · 拖动摇杆移动 · 轻触装置靠近':'WASD 移动　·　拖动转身　·　点击装置靠近',5700)
 canvas.focus({preventScroll:true});canvas.style.opacity=1
}
function goHome(){
 if(modal.open)modal.close()
 if(inHall){inHall=false;aim=null;ai=-1;auto=false;el('hall').hidden=true;el('cover').hidden=false;el('home').querySelector('span').textContent='线上展览';resetKeys();paint()}
 else{mode(0);paint()}
}
el('enter').onclick=()=>enterHall()
el('tour').onclick=()=>enterHall(true)
el('home').onclick=goHome
function resetKeys(){keys.clear();moves.fill(0);el('joystick').firstElementChild.style.transform='none'}
addEventListener('blur',resetKeys)
document.addEventListener('keydown',e=>{
 if(!inHall||modal.open||e.metaKey||e.ctrlKey||e.altKey)return
 let key=e.key.toLowerCase()
 if(['w','a','s','d','arrowright','arrowleft','arrowup','arrowdown','shift'].includes(key)){
  e.preventDefault();if(auto||aim)direct();keys.add(key)
 }else if(key===' '&&e.target.tagName!=='BUTTON'){e.preventDefault();guide()}
 else if(key==='m')mapView()
 else if(key==='escape')goHome()
 else if(/^[1-7]$/.test(key))travel(+key)
})
document.addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()))
let drag
canvas.onpointerdown=e=>{if(flat)return;canvas.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,pos[4],pos[5],0]}
canvas.onpointermove=e=>{
 if(!drag||!canvas.hasPointerCapture(e.pointerId))return
 let x=e.clientX-drag[0],y=e.clientY-drag[1]
 if(Math.hypot(x,y)>4){
  if(auto||aim)direct()
  drag[4]=1;pos[4]=drag[2]-x*105/Math.max(500,innerWidth);pos[5]=clamp(drag[3]+y*87/innerHeight,-58,45)
 }
}
canvas.onpointercancel=()=>drag=null
canvas.onpointerup=e=>{
 if(!drag||drag[4]){drag=null;return}
 drag=null
 let f=1/Math.tan(pos[6]*D*.5)*clamp(1.63*innerHeight/innerWidth,1,1.26),a=pos[4]*D+Math.atan((e.clientX/innerWidth*2-1)/f)
 let score=.3,id=0
 for(let i=1;i<=7;i++){
  let [x,y]=locations[i],q=abs(Math.atan2(sin(Math.atan2(x-pos[0],y-pos[1])-a),cos(Math.atan2(x-pos[0],y-pos[1])-a)))
  if(q<score){score=q;id=i}
 }
 if(id)travel(id);else if(auto)direct()
}
canvas.onwheel=e=>{if(flat||modal.open)return;if(auto||aim)direct();let n=clamp(e.deltaY*.006,-.7,.7),x=pos[0]-sin(pos[4]*D)*n,y=pos[1]-cos(pos[4]*D)*n;if(allowed(x,y)){pos[0]=x;pos[1]=y}}
const joy=el('joystick')
function joystick(e){
 if(!joy.hasPointerCapture(e.pointerId))return
 let b=joy.getBoundingClientRect(),x=e.clientX-b.left-b.width/2,y=e.clientY-b.top-b.height/2,r=Math.max(32,Math.hypot(x,y))
 moves[0]=x/r;moves[1]=y/r;joy.firstElementChild.style.transform='translate('+32*moves[0]+'px,'+32*moves[1]+'px)'
}
joy.onpointerdown=e=>{if(aim)direct();joy.setPointerCapture(e.pointerId);joystick(e)}
joy.onpointermove=joystick;joy.onlostpointercapture=resetKeys
canvas.onwebglcontextlost=e=>{e.preventDefault();flat=true;updateView()}
ready=init()
