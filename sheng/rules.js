function experiment(){
const clip=x=>Math.min(1,Math.max(0,x)),ops=['+','−','×','max','abs','D','M'],count=e=>Array.isArray(e)?1+e.slice(1).reduce((z,v)=>z+count(v),0):1;
function code(e){
if(!Array.isArray(e))return e;
const [o,a,b]=e,x=code(a),y=b==null?'':code(b);
if(o==='abs')return '|'+x+'|';
if(o==='D'||o==='M')return o+'('+x+')';
if(o==='max')return 'max('+x+', '+y+')';
return '('+x+' '+o+' '+y+')'}
function run(e,seq){
if(!Array.isArray(e))return e==='v'?seq:seq.map(()=>Number(e));
let [o,a,b]=e,x=run(a,seq),y=b===undefined?null:run(b,seq);
return x.map((z,i)=>{switch(o){case'+':return z+y[i];case'−':return z-y[i];case'×':return z*y[i];case'max':return Math.max(z,y[i]);case'abs':return Math.abs(z);case'D':return x[i-4]??0;case'M':return (z+(x[i-1]??0)+(x[i-2]??0)+(x[i-3]??0))/4;default:return 0}})}
const trace=(a,seq)=>run(a,seq).map(clip),dist=(a,b)=>a.reduce((s,x,i)=>s+Math.abs(x-b[i]),0)/a.length;
const ref=[0,0,0,.25,.65,.95,1,.9,.45,0,0,0,0,0,.1,.4,.6,.5,.3,.05,0,0,0,0,0,0,.8,.9,.2,0,.3,.9,.1,0,0,0,0,0,0,0];
const probe=[0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0];
function evolve(previous='v',hist=[],samples=[],seed=27){
const sample=samples.slice(-80),seq=[...ref,...Array(16).fill(0),...sample],rng=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296),pick=a=>a[Math.floor(rng()*a.length)];
const archive=[previous,...hist.slice(-5),'v'].map(e=>trace(e,seq)).concat([seq.map(x=>1-x)]),seen=new Set([previous,...hist,'v'].map(code));
const leaf=()=>pick(['v','v','v','0.5','1']);
function make(depth){if(depth<=0||rng()<.25)return leaf();let o=pick(ops);return ops.indexOf(o)<4?[o,make(depth-1),make(depth-1)]:[o,make(depth-1)]}
function mutate(e){if(rng()<.18)return make(3);
if(!Array.isArray(e)||rng()<.36){let o=pick(ops),b=make(2);return ops.indexOf(o)<4?(rng()<.5?[o,e,b]:[o,b,e]):[o,e]}
let z=e.slice(),j=rng()<.5?1:e.length-1;z[j]=mutate(z[j]);return z}
let top=[],log=[],tested=0,passed=0,oldcode=code(previous),oldShape=oldcode.replace(/0\.5|1/g,'#');
for(let round=0;round<5;round++){
let kids=[];for(let i=0;i<48;i++){
let parent=(!top.length||rng()<.28)?previous:pick(top).e;
let e=mutate(parent),formula=code(e),size=count(e);
if(size>14||seen.has(formula)||!formula.includes('v')||formula.replace(/0\.5|1/g,'#')===oldShape)continue;
seen.add(formula);tested++;
let a=trace(e,seq),zero=trace(e,seq.map(()=>0)),lo=Math.min(...a),hi=Math.max(...a),avg=a.reduce((s,z)=>s+z,0)/a.length,nov=Math.min(...archive.map(b=>dist(a,b))),sense=dist(a,zero),jerk=dist(a.slice(1),a.slice(0,-1));
if(zero.at(-1)>.05||hi-lo<.4||avg<.08||avg>.92||nov<.085||sense<.07||jerk>.36)continue;
passed++;
kids.push({e,formula,nov,sense,score:nov+.35*sense-.011*size-.25*jerk,round:round+1,parent:code(parent)})}
top=[...top,...kids].sort((a,b)=>b.score-a.score).slice(0,6);log.push([round+1,kids.length,top[0]?.formula||'保留原式'])}
let e=top[0]?.e||previous;return {e,old:previous,log,tested,passed,winner:top[0],input:seq,oldRun:trace(previous,seq),newRun:trace(e,seq),probe:trace(e,probe),quiet:trace(e,probe.map(()=>0))}}
return {trace,evolve,code,ref,probe}}
