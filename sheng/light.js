const vertexText=[
`#version 300 es
precision highp float;
precision highp int;
uniform vec4 eye,ck;
uniform vec3 rt,up,fw;
uniform float elapsed,drawAt,riverShift,tone,age,drift,life,accent,hour;
uniform vec2 touch;
uniform float pulses[11];
struct Out{vec3 p,n,col;};
const vec3 gold=vec3(1,.68,.34),white=vec3(1,.88,.69),blue=vec3(.48,.68,.94);
const float tau=6.2831853;
#define ss smoothstep
float sq(float x){return x*x;}
float rad(vec2 v){return dot(v,v);}
float ga(vec2 a,float r){return exp(-rad(a)/(r*r));}
vec4 project(vec3 p){
 if(ck.w>.5)p.z=-p.z;
 vec3 v=p-eye.xyz;float d=dot(fw.xyz,v);
 return vec4(dot(rt.xyz,v)*ck.z,dot(up.xyz,v)*ck.z*ck.y,d*1.0007-.061,d);
}
uint hash1(uint a){a^=a>>16;a*=0x7feb352du;a^=a>>15;a*=0x846ca68bu;return a^(a>>16);}
float rand1(int a){return float(hash1(uint(a)))*2.32830643e-10;}
float nz(vec2 x){vec2 f=fract(x);f=f*f*(3.-2.*f);int n=int(int(floor(x.x))+int(floor(x.y))*1549);return mix(mix(rand1(n),rand1(n+1),f.x),mix(rand1(n+1549),rand1(n+1550),f.x),f.y);}
float on(float t,float a,float b,float c,float d){return ss(a,b,t)*(1.-ss(c,d,t));}

float sound(float x,float y,float t){
 float hit=exp(-2.2*age-1.12*abs(x-9.*(touch.x-.5)));
 return min(1.,.14+.1*sin(t*2.+x*2.5+y)+1.4*hit);
}
float act(float x,float z,float t){int j=clamp(int(round(abs(x)/.36)),0,10);return pulses[j];}
vec2 rot(vec2 p,float a){vec2 d=vec2(cos(a),sin(a));return vec2(dot(p,vec2(d.x,-d.y)),dot(p,d.yx));}
float bend(float y){return .28*sin(y*1.64+riverShift*3.)+.28*sin(y*1.12+drift);}
float river(vec2 q,float t){
 float d=abs(q.x-bend(q.y));
 for(int j=0;j<6;j++){
 float z=-3.3+float(j)*1.06,dir=j%2==0?1.:-1.;
 float v=(q.x-bend(z))*dir;
 float a=abs(q.y-z-v*(1.12+.34*sin(z+drift))-.135*sin(4.*v));
 d=min(d,.104+a*.73+max(0.,max(-v,v-1.39))+.066*v);
 float edge=abs(q.y-z-.46-v*.18-.143*sin(5.*v+z));
 d=min(d,.161+edge+.064*abs(.6-v)+max(0.,max(.27-v,v-1.13)));
 }
 return d;
}

layout(location=0) in vec4 pos;
layout(location=1) in vec4 norm;
layout(location=2) in vec3 color;
out Out o;flat out ivec2 mat;
void main(){
 vec3 p=pos.xyz/1800.;p.x+=32.*round(eye.x/32.);
 int k=int(pos.w),i=int(norm.w);float t=eye.w;
 vec3 col=color/4000.,n=norm.xyz/31500.;
if(k>=20&&k<26)p.y+=(.058+.1*exp(-1.8*age))*sin(2.*p.x+1.12*hour)*sq(col.y);
 if(k==11||k==13){
  float s=sound(col.x,col.y,t);p.x+=.055*sin(p.z*.426)*s*sin(p.z*.43+17.*t+col.y*2.);
  if(k==13)p.z+=.34*s*sin(t*2.64+col.x-1.6*col.y);
 }
 if(k==16||k==17){
  float a=act(col.x,col.y,t);float u=a*1.94+.09*sin(2.1*hour+col.x*4.+col.y);
  p.yz=rot(p.yz-vec2(0,col.y),u)+vec2(-.98*a,col.y);
  n.yz=rot(n.yz,u);col.z=a;
 }
 if(k==18){p.z+=.13*sin(1.9*t+p.x)*life;p.x+=.033*sin(t*2.2+p.x*2.+p.z+1.6*p.y);p.z+=.03*cos(t*1.8+p.y*2.+2.5*p.x);}
 if(k==28){
 float a=clamp((t-29.7)*.55,0.,2.99),j=floor(a);
 p.x+=.75-.63*j;p.z+=3.49-.29*j-min(fract(a)*1.86,1.37);
 }if(k==14){
 float walk=ss(46.,52.,t),ph=walk*25.13;
 float direction=p.x-62.45; float j=direction<0.?-1.:1.;
 if(p.z<.82){p.y+=.29*j*sin(ph)*(1.-ss(.12,.8,p.z));p.z+=.11*max(j*sin(ph+1.57),0.)*(1.-ss(.05,.52,p.z))*sin(walk*3.14159);}
 if(abs(direction)>.206)p.y-=j*.22*sin(ph)*(1.-ss(.78,1.35,p.z));
 p.x+=.036*sin(t*2.1)*p.z+walk*.28;p.z+=.022*sin(ph*2.)*walk;
 p.y+=walk*4.26;
 }

 gl_Position=project(p);o.p=p;o.n=n;o.col=col;mat=ivec2(k,i);
 if(k==6&&ck.w>.5)gl_Position=vec4(2,2,2,1);
}`,
`#version 300 es
precision highp float;
precision highp int;
uniform vec4 eye,ck;
uniform vec3 rt,up,fw;
uniform float elapsed,drawAt,riverShift,tone,age,drift,life,accent,hour;
uniform vec2 touch;
uniform float pulses[11];
struct Out{vec3 p,n,col;};
const vec3 gold=vec3(1,.68,.34),white=vec3(1,.88,.69),blue=vec3(.48,.68,.94);
const float tau=6.2831853;
#define ss smoothstep
float sq(float x){return x*x;}
float rad(vec2 v){return dot(v,v);}
float ga(vec2 a,float r){return exp(-rad(a)/(r*r));}
vec4 project(vec3 p){
 if(ck.w>.5)p.z=-p.z;
 vec3 v=p-eye.xyz;float d=dot(fw.xyz,v);
 return vec4(dot(rt.xyz,v)*ck.z,dot(up.xyz,v)*ck.z*ck.y,d*1.0007-.061,d);
}
uint hash1(uint a){a^=a>>16;a*=0x7feb352du;a^=a>>15;a*=0x846ca68bu;return a^(a>>16);}
float rand1(int a){return float(hash1(uint(a)))*2.32830643e-10;}
float nz(vec2 x){vec2 f=fract(x);f=f*f*(3.-2.*f);int n=int(int(floor(x.x))+int(floor(x.y))*1549);return mix(mix(rand1(n),rand1(n+1),f.x),mix(rand1(n+1549),rand1(n+1550),f.x),f.y);}
float on(float t,float a,float b,float c,float d){return ss(a,b,t)*(1.-ss(c,d,t));}

float sound(float x,float y,float t){
 float hit=exp(-2.2*age-1.12*abs(x-9.*(touch.x-.5)));
 return min(1.,.14+.1*sin(t*2.+x*2.5+y)+1.4*hit);
}
float act(float x,float z,float t){int j=clamp(int(round(abs(x)/.36)),0,10);return pulses[j];}
vec2 rot(vec2 p,float a){vec2 d=vec2(cos(a),sin(a));return vec2(dot(p,vec2(d.x,-d.y)),dot(p,d.yx));}
float bend(float y){return .28*sin(y*1.64+riverShift*3.)+.28*sin(y*1.12+drift);}
float river(vec2 q,float t){
 float d=abs(q.x-bend(q.y));
 for(int j=0;j<6;j++){
 float z=-3.3+float(j)*1.06,dir=j%2==0?1.:-1.;
 float v=(q.x-bend(z))*dir;
 float a=abs(q.y-z-v*(1.12+.34*sin(z+drift))-.135*sin(4.*v));
 d=min(d,.104+a*.73+max(0.,max(-v,v-1.39))+.066*v);
 float edge=abs(q.y-z-.46-v*.18-.143*sin(5.*v+z));
 d=min(d,.161+edge+.064*abs(.6-v)+max(0.,max(.27-v,v-1.13)));
 }
 return d;
}

in Out o;flat in ivec2 mat;
uniform highp sampler2D atlas,refl;
out vec4 outColor;
vec4 shade(){
vec3 p=o.p,v=eye.xyz;if(ck.w>.5)v.z=-v.z;float dist=length(v-p);v=normalize(v-p);
 vec3 n=normalize(o.n);if(dot(n,v)<0.)n=-n;
 int k=mat.x,i=mat.y;float t=eye.w;vec2 q=p.xy;vec3 col=o.col;
 int zone=int(round(eye.x/32.));q.x-=32.*float(zone);float fog=exp(-dist*.039);
 vec3 cool=vec3(.31,.71,.72),mist=vec3(.006,.011,.015);
 if(k==9)return vec4(gold*.56*fog,1);
 if(k==28)return vec4(gold*.18,1); if(k>=20){
  vec2 uv=col.xy;
  vec3 base=vec3(.97,.79,.55);float grain=.83+.2*nz(uv*730.)+.06*nz(uv*vec2(422.,13.));
  float edge=ss(.0,.24,uv.x)*ss(.0,.26,1.-uv.x);
  float layer=float(k==26?5:k==27?6:((k-20+int(drawAt))%5));float ink=texture(atlas,(vec2(uv.y,1.-uv.x)+vec2(mod(layer,2.),floor(layer*.5)))/vec2(2.,4.)).r;
  if(k==27){
   float l=ss(59.,60.,t-uv.y*16.);return vec4((gold*.91*ink*l+.017*white*grain)*fog,1);
  }
  if(k==26){float h=ss(-.02,.02,(t-29.25)*.174-.32*floor((1.-uv.x)*3.)-.32*uv.y);
   return vec4(base*grain*(.151+.151*edge)*fog*(1.-ink*h*.997),1);}
  float j=length(vec2(q.x*.59,q.y*.8));
  float lit=.18+.86*exp(-j*.42)+.092*sin(q.x*2.6+q.y);
  float readyInk=ss(.05,.20,(t-5.7)*.18+uv.y+.26*sin(j*4.)-1.);
  if(t>96.){ink=mix(ink,texture(atlas,vec2((uv.y+1.)*.5,(2.-uv.x)*.25)).r,.85);readyInk=ss(.04,.23,(t-97.)*.38+uv.y-1.);}
  float inkLife=ss(0.,.62,elapsed+uv.y*.75-.52);
  vec3 paper=base*grain*(.15+.239*edge)*lit*(1.-.33*ss(.25,.5,abs(uv.y-.5)));
  paper=mix(paper,vec3(.012,.025,.017),ink*inkLife);
  return vec4(paper*fog+mist*(1.-fog),1);
 }
 if(k==6){
  float grit=.8+.19*nz(q*147.)+.13*nz(q*2.);
  vec2 uv=gl_FragCoord.xy/vec2(ck.x,ck.x/ck.y);
  if(zone==4)uv.y+=.011*(nz(vec2(q.x*3.,q.y*11.+t*1.3))-.5);
  vec3 bounce=.22*pow(texture(refl,uv+vec2(0,.0036)*(grit-.78)).xyz,vec3(2.2));
  float h=ga(q*vec2(.7,.45),4.);
  vec2 tile=abs(fract((q+.85)/1.7)-.5)*1.7;
  float seam=zone==4?1.:.71+.29*ss(.001,.006,min(tile.x,tile.y));
  float e=zone==4?.53:.16+.28*pow(1.-abs(v.z),5.);
  vec3 floor=(white*(.002+.017*h)*grit+e*bounce)*seam;
  if(zone==4)floor=mix(floor,cool*(.017+.036*grit),.14);
  if(zone==1)floor*=.26+.74*ss(1.8,2.8,abs(q.x)+max(0.,abs(q.y+.34)-4.4));
  return vec4(floor*fog+mist*(1.-fog),1);
 }
 if(k==8||k==7){
  float side=abs(n.x)>.6?p.y:q.x;
  float x=abs(fract(side/3.55+.5)-.5)*3.55;
  float line=abs(fract(side/1.18333)-.5)*1.18333;
  float light=exp(-sq(x/(.43+.22*(7.7-p.z)+.1))*1.5-sq((p.z-2.69)/2.66));
  vec3 wall=(zone>1?cool:white)*(.004+.045*light)*(.68+.38*nz(vec2(side,p.z)*65.))*(.66+.34*ss(.0,.011,line));
  return vec4((k==7?mist*.25:wall)*fog+mist*(1.-fog),1);
 }
 if(k==10){
  float d=river(q+.04*vec2(nz(q*6.),nz(q*8.)),t);
  float g=ss(-.6,1.1,(t-20.)*1.21-q.y-3.8);
  float u=ss(-.01,.015,.208*g-d-.023*nz(q*11.));
  float water=nz(q*vec2(21.,5.)-vec2(0,t*4.))*.41+nz(q*vec2(43.,19.)-vec2(0,t*7.))*.43;
  float bank=.04+.27*ss(.13,.45,d)+.042*cos(99.*d+4.*nz(q*3.))*exp(-2.*d);
  vec3 sand=bank*vec3(.68,.38,.17)*(.28+.55*nz(q*180.)+.33*nz(q*3.6));
  vec3 w=vec3(.065,.36,.41)*(.01+water*.4)+gold*pow(water,7.)*1.83;
  return vec4(mix(sand,w,u)*fog,1);
 }
 if(k==12||k==14){
  float edge=pow(1.-abs(dot(n,v)),3.);return vec4(vec3(.007,.009,.012)+edge*(.086*gold)+.021*max(n.z,0.),1);
 }
 if(k==11||k==13){
  float s=sound(col.x,col.y,t);
  float z=abs(p.z-col.z);
  vec3 l=mix(gold,cool,ss(-2.,3.,col.x));
  return vec4((k==11?.084+.64*s*(.56+.44*cos(p.z*5.-8.*t)):.27+1.05*s+(.44+s)*pow(abs(n.x),5.))*l*fog,1);
 }
 if(k==19)return vec4(gold*(.86+.56*sin(t*2.+q.y))*fog,1);
 if(k==17)return vec4(white*(.18+1.8*col.z),1);
 vec3 h=normalize(vec3(.34,-.22,.913)+v);
 float ndl=max(.0,dot(n,normalize(vec3(.52,-.4,.87))));
 float rim=pow(1.-abs(dot(v,n)),2.);
 vec3 diffuse=col*(.08+.57*ndl+.12*rim);
 if(k==1||k==16){
  float s=k==16?col.z:0.;
  vec3 base=k==16?mix(vec3(.21,.36,.39),vec3(1.,.51,.12),ss(.0,.46,s)):gold;
  float sky=.06+.084*ndl+.19*rim+.33*pow(abs(dot(n,h)),23.)+.19*pow(abs(n.z),11.);
  diffuse=base*(sky+s*.62+.05*sin(5.71*n.z+2.3*n.x));
 }
 if(k==18){
  float flow=.5+.5*sin(p.z*2.+length(q)*2.-1.9*t);
  float g=.18+.54*life+.55*pulses[clamp(int(p.z*1.9),0,10)];
  diffuse=mix(vec3(.032,.107,.06),vec3(.37,.54,.18),col.x)*(.15+.68*abs(n.z)+.19*rim)*(.21+.69*flow*g+.2*g);
  diffuse+=gold*(.38+1.4*exp(-.76*age)*accent)*ss(.7,.97,col.x)*g;
 }
 if(k==3)diffuse*=.48+.24*nz(vec2(p.x*90.,p.z*9.));
 return vec4(diffuse*fog+mist*(1.-fog),1);
}

void main(){
 vec3 x=shade().xyz;
 x*=1.26;
 x=max(x-.002,0.);
 x=clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);
 x=pow(x,vec3(.45455));
 outColor=vec4(x,1);
}`,
`#version 300 es
precision highp float;
precision highp int;
uniform vec4 eye,ck;
uniform vec3 rt,up,fw;
uniform float elapsed,drawAt,riverShift,tone,age,drift,life,accent,hour;
uniform vec2 touch;
uniform float pulses[11];
struct Out{vec3 p,n,col;};
const vec3 gold=vec3(1,.68,.34),white=vec3(1,.88,.69),blue=vec3(.48,.68,.94);
const float tau=6.2831853;
#define ss smoothstep
float sq(float x){return x*x;}
float rad(vec2 v){return dot(v,v);}
float ga(vec2 a,float r){return exp(-rad(a)/(r*r));}
vec4 project(vec3 p){
 if(ck.w>.5)p.z=-p.z;
 vec3 v=p-eye.xyz;float d=dot(fw.xyz,v);
 return vec4(dot(rt.xyz,v)*ck.z,dot(up.xyz,v)*ck.z*ck.y,d*1.0007-.061,d);
}
uint hash1(uint a){a^=a>>16;a*=0x7feb352du;a^=a>>15;a*=0x846ca68bu;return a^(a>>16);}
float rand1(int a){return float(hash1(uint(a)))*2.32830643e-10;}
float nz(vec2 x){vec2 f=fract(x);f=f*f*(3.-2.*f);int n=int(int(floor(x.x))+int(floor(x.y))*1549);return mix(mix(rand1(n),rand1(n+1),f.x),mix(rand1(n+1549),rand1(n+1550),f.x),f.y);}
float on(float t,float a,float b,float c,float d){return ss(a,b,t)*(1.-ss(c,d,t));}

float sound(float x,float y,float t){
 float hit=exp(-2.2*age-1.12*abs(x-9.*(touch.x-.5)));
 return min(1.,.14+.1*sin(t*2.+x*2.5+y)+1.4*hit);
}
float act(float x,float z,float t){int j=clamp(int(round(abs(x)/.36)),0,10);return pulses[j];}
vec2 rot(vec2 p,float a){vec2 d=vec2(cos(a),sin(a));return vec2(dot(p,vec2(d.x,-d.y)),dot(p,d.yx));}
float bend(float y){return .28*sin(y*1.64+riverShift*3.)+.28*sin(y*1.12+drift);}
float river(vec2 q,float t){
 float d=abs(q.x-bend(q.y));
 for(int j=0;j<6;j++){
 float z=-3.3+float(j)*1.06,dir=j%2==0?1.:-1.;
 float v=(q.x-bend(z))*dir;
 float a=abs(q.y-z-v*(1.12+.34*sin(z+drift))-.135*sin(4.*v));
 d=min(d,.104+a*.73+max(0.,max(-v,v-1.39))+.066*v);
 float edge=abs(q.y-z-.46-v*.18-.143*sin(5.*v+z));
 d=min(d,.161+edge+.064*abs(.6-v)+max(0.,max(.27-v,v-1.13)));
 }
 return d;
}

out vec3 light;
void main(){int id=gl_VertexID;
float u=rand1(3*id),v=rand1(3*id+1),w=rand1(3*id+2),r=rand1(id+284617);
 float t=eye.w;int zone=int(round(eye.x/32.));vec3 p;
 float rad0=pow(u,.55)*7.7,ang=v*tau+t*.043;
 p=vec3(rad0*cos(ang),rad0*sin(ang),fract(w+.011*t)*6.7);
 float size=.004+.008*r,br=.062*r*r,clr=.62;
 if(id<30000){
 float y=fract(u+t*.051)*8.4-4.5;
 float k=float(id%6),h=k*1.06-3.3;
 float off=id%3==0?fract(t*.19+u)*1.12:0.;
 float x=bend(y)+.25*(v-.5)+.072*sin(3.*y+t*4.)+.04*sin(11.*y+6.*t);
 if(id%3==0){x=bend(h)+(mod(k,2.)==0.?off:-off)+.17*(v-.5);y=h+off*(1.12+.34*sin(h))+.135*sin(4.*off);}
 if(zone==0){
   float z=fract(u+t*.085);p=vec3((v-.5)*1.7*(.6+.43*sin(12.*z))+sin(z*6.28)*.1,-.10-z*3.,.045+3.07*(1.-z)*(1.-z));
   br=.041*exp(-.87*age)*w*float(id%7==1);size*=.71;
   if(t>96.){p.z=.055+3.05*z*z;p.y=-3.1+z*3.;br=.065*on(t,96.,97.4,99.,100.6)*w*float(id%6==2);size*=.76;}
 }else if(zone==1){
 p=vec3(x,y,.535+.023*w+.01*sin(t*7.+x*34.));br=.073*w*w*float(id%4==1)*ss(-.6,1.1,(t-20.)*1.21-y-3.8);clr=.28+v*.58;
 if(id%5==1){float a=fract(u+.14*t);p=vec3((v-.5)*2.5*a,3.4+a*.8+.055*sin(7.*a+t),.53+a*3.22);br=w*.085*on(t,27.,30.2,32.3,33.62)*float(id%3==1);}
 }else if(zone==2){
 float x0=(u-.5)*11.;float s=.95;float s2=ss(45.,51.,t);
 float peak=.42+.33*s2+.47*exp(-.65*age);float phase=x0*2.7+t*2.05+v*1.83+tone*.18;
 p=vec3(x0,1.65+2.14*(v-.5)+.47*sin(x0+t),1.61+peak*sin(phase)*cos(.61*x0)+.16*(w-.5));
 br=.077*r*s*1.;clr=.41+.48*cos(phase);size*=.85;
 }else if(zone==3){
 float x=(u-.5)*7.4,z=.65+3.56*v,a=act(x,z,t);
 p=vec3(x,-.21-a*.9+r*.14,z+.16*sin(x*2.9+t*2.3));br=(.001+.12*a)*w;
 clr=.12+.85*a;
 }else{
  float z=fract(w+t*.052);float h=(.75+v)*(.23+z*3.3);
  float a=6.283*u+t*.17+z*1.6+drift;
  p=vec3(h*cos(a),1.36+h*sin(a),.02+z*z*4.25);
  br=(.012+.075*life)*r*r;clr=.86-.42*z;
  if(id%3==1){p=vec3(x,y,.029+.017*r);br=r*.097;clr=.21;size*=.8;}
 }
 }
 p.x+=32.*float(zone);
 vec4 pos=project(p);float dep=max(.01,pos.w);float px=size*ck.x*ck.z/dep;
 float a=ss(.26,1.36,dep)*exp(-dep*.084)*(.68+.32*sin(w*21.+t*1.68));

gl_Position=pos;
gl_PointSize=clamp(px*(ck.w>.5?.5:1.)*2.65,1.55,28.);
light=mix(vec3(.37,.85,1.),vec3(1.,.73,.39),clr)*min(.96,sqrt(max(.0,br))*a*min(1.,px)*2.38);
}`,
`#version 300 es
precision highp float;
in vec3 light;out vec4 outColor;void main(){
 vec2 p=gl_PointCoord-.5;float r=dot(p,p);outColor=vec4(light*(exp(-r*31.)+.12*exp(-r*10.)),1.);}`];