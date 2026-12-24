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
const forms=['Spiral','Bloom','Wave','Grid','Echo','Streams','Synthesis']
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
  [
    "The Dark Hall",
    "Threshold",
    "Approach the wax disc",
    "Points of light drift across the floor. Walk closer to find a pattern."
  ],
  [
    "After the Return",
    "Cycles and accumulation",
    "Turn the disc",
    "Follow the stylus at the rim. Each day the brass marker returns to its starting point. The stylus has moved a millimetre inwards. Yesterday’s groove is still there.",
    "In ancient Maya calendars, a particular pairing of dates in the 260-day and 365-day cycles returns every 18,980 days. The Long Count also places events in a continuous count of days. A date can mark both a return and a distance travelled.",
    "The spiral is an artistic interpretation. Here, a few seconds stand in for a day.",
    "Smithsonian · Living Maya Time",
    "https://maya.nmai.si.edu/calendar/calendar-system"
  ],
  [
    "Twenty-Four Springs",
    "Seasons and flowering",
    "Open the buds",
    "Each glass vessel marks one of the twenty-four solar terms. Make the light bloom above the jars, then look at the branches inside. They may still be waiting.",
    "In Yuan dynasty China, Wang Zhen’s agricultural chart brought together solar terms, seasonal changes in plants and animals, and work in the fields. The Sun’s annual path sets the date of a solar term. To know when a particular tree flowers, someone has to visit it.",
    "An empty jar leaves a question open. Did the observer find no flowers, or did nobody visit the tree?"
  ],
  [
    "A Longer Hour in Summer",
    "Seasonal hours",
    "Switch to winter",
    "The woodblock sounds every two seconds. In summer the bell waits two and a half seconds. In winter it waits just one and a half. Turn on sound and try to follow one rhythm with your finger.",
    "In Edo-period Japan, daylight and darkness were each divided into six intervals. Longer days meant longer daytime hours. Japan adopted fixed hours in 1873. Between these instruments, your body becomes a third timekeeper.",
    "A full day lasts twenty-four seconds here. The two settings represent different lengths of daylight.",
    "The Seiko Museum · Japanese clocks",
    "https://museum.seiko.co.jp/en/knowledge/relation_15/"
  ],
  [
    "Who Sets the Time?",
    "Clocks and authority",
    "Stamp my ticket",
    "The clocks show the same instant. One divides the day into twenty-four hours, the other into ten. Stamp your ticket to see both readings of the present.",
    "In 1793, revolutionary France divided the day into ten hours of one hundred minutes each. The authorities suspended compulsory decimal time in 1795. Who can change the unit of an hour? Who can decide that a minute makes someone late?",
    "Both clocks display noon. The stamps use the local time on your device.",
    "Fondation Napoléon · Revolutionary period skeleton clock",
    "https://www.napoleon.org/en/history-of-the-two-empires/objects/revolutionary-period-skeleton-clock/"
  ],
  [
    "The Future Behind Me",
    "The body and direction",
    "Leave an echo",
    "Stand still. The figures in front of you keep moving. When footsteps sound behind you, do you turn around?",
    "Linguists Rafael Núñez and Eve Sweetser observed that some Aymara speakers gesture ahead when referring to the past and behind when referring to the future. What is known can be seen. What has yet to happen lies out of sight.",
    "The silhouettes are drawn in the browser. The work uses no camera. Gestures vary among speakers.",
    "Núñez and Sweetser · 2006",
    "https://doi.org/10.1207/s15516709cog0000_62"
  ],
  [
    "All the Nows",
    "Acceleration and attention",
    "Shift focus",
    "Five screens replay fragments of the other works. Choose one. Hold your gaze and the four surrounding screens gradually dim.",
    "Sociologist Hartmut Rosa distinguishes technological acceleration, faster social change and a faster pace of life. When a screen fits more images into a minute, do you gain time, or simply find more that you want to see?",
    "Move sideways or change focus to alter the speed of the five streams of light.",
    "Hartmut Rosa · Social Acceleration",
    "https://www.jstor.org/stable/10.7312/rosa14834"
  ],
  [
    "Time That Never Was",
    "AI epilogue",
    "Make a time ticket",
    "The left screen records a night in the life of the wax disc. The right screen poses a question. How much of the groove would be missing if the disc had stopped for six hours?",
    "Paul Ricoeur explored how a story weaves successive events into a plot. If a model supplies a convincing reason for the pause, might that detail later feel like a memory of our own?",
    "Both screens show scripted examples. This prototype uses local rules to compose a short fiction from your visit. It does not call an online AI model.",
    "Stanford Encyclopedia of Philosophy · Paul Ricoeur",
    "https://plato.stanford.edu/entries/ricoeur/"
  ]
]
const pad=n=>String(n).padStart(2,'0')
const nowStr=()=>new Date().toTimeString().slice(0,8)
function setClock(){document.querySelector('time').textContent=nowStr()}
setClock();setInterval(setClock,1000)
function mode(i){
 shape=i;html('selname',forms[i])
 el('modes').querySelectorAll('button').forEach((b,j)=>{b.classList.toggle('on',j===i);b.setAttribute('aria-pressed',i===j)})
}
forms.forEach((s,i)=>{let btn=document.createElement('button');btn.innerHTML=glyph(i);btn.title=s;btn.setAttribute('aria-label','Light form · '+s);btn.onclick=()=>{mode(i);paint();pulseAt=performance.now();tone(220*2**(i/7),.054,1.6)};el('modes').append(btn)})
mode(0)
const modal=el('panel')
function openSheet(s){html('inside',s);if(!modal.open)modal.showModal();modal.scrollTop=0;resetKeys()}
el('close').onclick=()=>modal.close()
modal.onclick=e=>{if(e.target===modal){let b=modal.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)modal.close()}}
el('notes').onclick=()=>{
 openSheet('<div class="kicker">Curatorial note</div><h2>The Other Shapes of Time</h2><p>Two visitors enter together. One waits for a flower to open. The other tries to keep up with five screens. Twenty minutes later, the clock tells them the same amount of time has passed.</p><p>Would they agree?</p><img class="visual" src="room8.webp" alt="The wax disc at the centre of the exhibition"><h3>As you draw closer, time takes shape.</h3><p>In the open hall, points of light drift independently. At the wax disc they form a spiral. Between the bell and the ticket press, waves flatten into a grid. We call the interval before any rhythm takes hold “chaos”.</p><p>Henri Bergson used melody to describe duration. Each note carries a trace of the last. Émile Durkheim drew attention to how festivals and rituals give communities a shared calendar. The same person can plant by the seasons, work by the clock and feel a minute last forever.</p><p>Visit the six works in any order. At the two screens near the exit, the time you spent here becomes material for an imagined past.</p><small>Visit times and stamps stay in this page and clear on refresh. Use the sound control at the top to listen.</small><button id="browse" class="cream">View map</button>')
 el('browse').onclick=mapView
}
function mapView(){
 let map='<svg class="plan" viewBox="0 0 530 306" aria-label="Gallery plan"><path d="M215 299H6V6H524V299H263" fill="none" stroke="#8f7651"/><text x="239" y="297">Entry</text>'
 let list=''
 for(let i of [1,2,3,5,4,6,7]){
  let [x,y]=locations[i],px=265+x*18.35,py=149-y*14.04
  map+='<g class="'+(inHall&&station===i?'active':'')+'" data-id="'+i+'"><circle cx="'+px+'" cy="'+py+'" r="'+(i===1?47:38)+'"/><text x="'+px+'" y="'+(py+6)+'">'+['','Disc','Bloom','Bell','Clocks','Echo','Screens','Finale'][i]+'</text></g>'
  list+='<button data-id="'+i+'">'+glyph(i-1)+works[i][0]+'<em>'+(inHall&&station===i?'Here':joined.has(i)?'Visited':i===7?'AI epilogue':forms[i-1])+'</em></button>'
 }
 if(inHall&&!flat)map+='<path d="M0 -8 6 7 0 4 -6 7Z" transform="translate('+(265+pos[0]*18.35)+' '+(149-pos[1]*14.04)+') rotate('+pos[4]+')" fill="#ffe5ad" stroke="#201203"/>'
 openSheet('<div class="kicker">Explore</div><h2>Map</h2>'+map+'</svg><div class="list">'+list+'</div><small>Select a place or work to visit. Use WASD to move and drag to look around. On touchscreens, swipe to turn and use the joystick to move.</small>')
 el('inside').querySelectorAll('[data-id]').forEach(it=>it.onclick=()=>{modal.close();travel(+it.dataset.id)})
}
el('map').onclick=el('map2').onclick=mapView
function info(i){
 let a=works[i]
 openSheet('<div class="kicker">'+a[1]+'</div><h2>'+a[0]+'</h2><img class="visual" src="room'+i+'.webp" alt="'+a[0]+' installation view"><p>'+a[3]+'</p><p>'+a[4]+'</p><small>'+a[5]+'</small>'+(a[6]?'<small><a href="'+a[7]+'" target="_blank" rel="noopener noreferrer">'+a[6]+'</a></small>':'')+'<button id="back" class="cream">Back to the work</button>')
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
 el('sound').setAttribute('aria-pressed',!muted);el('sound').querySelector('span').textContent=muted?'Sound off':'Sound on'
 el('sound').setAttribute('aria-label',muted?'Enable sound':'Mute sound')
 if(!muted)chime(2)
}
el('sound').setAttribute('aria-label','Enable sound')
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
 hint('One instant, two stamps · '+stamp,5300)
}
function ticket(done){
 ai=-1;auto=false;updateView()
 let top=stays.slice(1,7).reduce((a,b,i)=>b>stays[a]?i+1:a,1)
 if(stays[top]<1)top=7
 let elapsedTxt=Math.floor(elapsed/60)+'m '+pad(Math.floor(elapsed)%60)+'s'
 let record='You spent '+elapsedTxt+' in the gallery. '+(top===7?'You reached the two screens.':'You stayed longest at '+works[top][0]+'.')
 let variation=['','the stylus','the late blossom','the silent bell','the extra minute','your shadow','the slowest screen','a point of light'][top]
 let imaginary=['The disc stopped for six hours. At dawn, '+variation+' hid the missing hours inside a flower.','If spring came a month late, '+variation+' would remember it for the branches.','Every clock missed a beat. Only '+variation+' waited for you to pass.'][variant]
 slip={record,imaginary,stamp,top,elapsedTxt}
 openSheet('<div class="kicker">AI epilogue / Time That Never Was</div><h2>Your time ticket</h2><div class="piece"><small>Visit record · '+startTime+' entry</small><p>'+record+'</p>'+(stamp?'<small>Stamps · '+stamp+'</small>':'')+'<hr style="border:0;border-top:1px dashed #8b724c;margin:21px 0"><small>An imagined past · Fiction</small><p>'+imaginary+'</p></div><small>This prototype of the AI epilogue uses local rules to compose a fiction from your visit. Your record stays in the browser. No online model is involved.</small><div class="row"><button id="save" class="cream">Save ticket</button><button class="outline" id="again">Another story</button></div><div class="row"><button id="replay" class="outline">'+(done?'Replay light':'Turn this into light')+'</button><button class="outline" id="exit">Home</button></div>')
 el('save').onclick=download
 el('again').onclick=()=>{variant=(variant+1)%3;ticket(done)}
 el('replay').onclick=()=>{
  modal.close();if(flat){hint('Light playback requires WebGL 2. This device is in still image mode.');return}
  if(station!==7)travel(7)
  ai=seconds;petal=4+((top+variant+joined.size)%5);chime(variant+2)
  hint('From spiral to bloom · '+petal+' petals',3000)
 }
 el('exit').onclick=goHome
}
function download(){
 const c=document.createElement('canvas');c.width=1040;c.height=1530
 let b=c.getContext('2d');b.fillStyle='#121315';b.fillRect(0,0,1040,1530)
 b.strokeStyle='#aa9060';b.lineWidth=1.4;b.strokeRect(49,49,942,1432)
 b.fillStyle='#eac790';b.font='27px Georgia';b.fillText('A   T I M E   T I C K E T',100,151)
 b.font='67px Georgia,serif';b.fillStyle='#fff4df';b.fillText('The Other Shapes of Time',99,250)
 const v=slip.top+variant+joined.size
 for(let j=0;j<13400;j++){
  let a=Math.random()*tau,r=(170+36*cos(a*(4+v%5))+15*sin(a*5))+42*(Math.random()-.43)
  if(j%4===0)r*=Math.random()*1.26
  let x=520+r*cos(a)*1.46,y=587+r*sin(a)*.99
  b.fillStyle='rgba(246,210,145,'+(Math.random()*.85+.08)+')';b.fillRect(x,y,Math.random()*3+.5,2.1)
 }
 let text=(s,y,k)=>{b.font=k+'px Georgia,serif';let line='';for(let x of s.split(' ')){if(b.measureText(line+x).width>832){b.fillText(line,100,y);y+=48;line=''}line+=x+' '}b.fillText(line,100,y)}
 b.fillStyle='#dec096';text('VISIT RECORD     /     Entry at '+startTime,897,27);b.fillStyle='#fff4df';text(slip.record,961,38)
 if(slip.stamp)text('Stamps     '+slip.stamp,1116,29)
 b.fillStyle='#dec096';text('AN IMAGINED PAST     /     FICTION',1195,27);b.fillStyle='#fff4df';text(slip.imaginary,1260,38)
 const a=document.createElement('a');a.href=c.toDataURL('image/png');a.download='My-time-ticket.png';a.click()
}
function interact(){
 if(auto||aim)direct()
 if(flat&&station>0&&station!==7){if(station===4)stampTicket();else info(station);return}
 switch(station){
 case 0:travel(1);break
 case 1:{let s=seconds,init=acts[1];let loop=()=>{let k=clamp((seconds-s)/3);acts[1]=init+tau*k*k*(3-2*k);if(k<1&&inHall)requestAnimationFrame(loop)};loop();chime(2);hint('Back at the start, the stylus is a millimetre closer to the centre.');break}
 case 2:acts[2]=1-acts[2];chime(4);hint(acts[2]?'Light blooms. The branches wait.':'Light folds back into the jars.');break
 case 3:winter=!winter;beat=0;bell(1);hint((winter?'Winter · One bell every 1.5 seconds':'Summer · One bell every 2.5 seconds')+''+(muted?' · Turn sound on to listen':''));break
 case 4:stampTicket();break
 case 5:acts[5]+=1.45;for(let i=0;i<4;i++)tone(142,.096,.41,-.8+i*.45,'triangle',.38+i*.6);hint(muted?'Light lingers. Turn on sound to hear your echo.':'Your footsteps catch up with you from behind.');break
 case 6:lens=(lens+1)%5;pin=true;hold=0;hint('Watching “'+works[[1,2,3,5,4][lens]][0]+'”. Stay for seven seconds to dim the other screens.');tone(332+lens*100,.03,.25);break
 case 7:ticket(false);break
 }
 updateView()
}
function updateView(){
 if(!inHall)return
 let i=station,a=works[i]
 el('caption').querySelector('h2').textContent=a[0]
 el('caption').querySelector('small').textContent=(flat?'Still images · ':'')+a[1]
 let action=flat&&i>0&&i!==4&&i!==7?'About':i===3&&winter?'Switch to summer':i===2&&acts[2]?'Close the petals':a[2]
 html('choices','<button id="do">'+action+'</button>'+(i&&action!=='About'?'<button id="details">About</button>':''))
 el('do').onclick=interact
 if(el('details'))el('details').onclick=()=>info(i)
 html('guidetoggle',sv(auto?icons.pause:icons.play)+(auto?'Pause tour':progress>94?'Restart tour':'Guided tour'))
 el('joystick').hidden=flat||auto;el('prev').hidden=i===0
 if(flat){el('still').style.backgroundImage='url(room'+(i||8)+'.webp)';canvas.hidden=true}
}
function guide(){
 if(auto){direct();hint('Tour paused. Move freely or read about a work.',2700);return}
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
 el('home').querySelector('span').textContent='Exhibition home'
 inHall=true;auto=autoplay;station=0;progress=autoplay?0:4.7;acts[4]=1
 if(!flat)setPos(sample(progress))
 updateView()
 if(to)travel(to)
 if(to)el('hint').style.opacity=0
 else if(flat)hint('This device is showing the exhibition in still images.')
 else if(auto)hint('Drag or press Space to leave the tour and explore.')
 else hint(matchMedia('(pointer:coarse)').matches?'Swipe to turn · Drag the joystick to move · Tap a work to approach':'WASD to move · Drag to turn · Click a work to approach',5700)
 canvas.focus({preventScroll:true});canvas.style.opacity=1
}
function goHome(){
 if(modal.open)modal.close()
 if(inHall){inHall=false;aim=null;ai=-1;auto=false;el('hall').hidden=true;el('cover').hidden=false;el('home').querySelector('span').textContent='Online Exhibition';resetKeys();paint()}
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
