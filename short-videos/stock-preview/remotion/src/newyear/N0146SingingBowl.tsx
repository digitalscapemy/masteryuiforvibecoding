import React from 'react';
import {TAU} from '../lib';
import {Gl, mix} from './kit0104';
/** Mangkuk logam dari atas: gelombang berdiri menari di air, titis melompat, kain jingga. */
export const N0146SingingBowl: React.FC = () => <Gl res={1.4} body={`
float wv(vec2 p){float r=length(p);float a=atan(p.y,p.x);float e=.55+.45*cos(TAU*T);float w=0.;w+=sin(r*58.-TAU*8.*T)*smoothstep(.10,.60,r)*.35;w+=cos(a*12.)*sin(r*46.)*cos(TAU*10.*T)*smoothstep(.16,.60,r)*.85;w+=cos(a*4.+.4)*cos(TAU*6.*T)*smoothstep(.3,.62,r)*.5;return w*e*.0075;}
void mainImage(out vec4 o,vec2 p){vec2 c0=vec2(-.28,.0);vec2 q=p-c0;float r=length(q);float a=atan(q.y,q.x);
vec2 w=p*rot(.35);float fd=sin(w.x*3.2+1.4*sin(w.y*1.3)+fbm(w*1.5)*3.);float tx=sin(p.x*520.)*.5+sin(p.y*520.)*.5;vec3 c=mix(vec3(.45,.12,.02),vec3(.93,.42,.08),.5+.5*fd);c*=.90+.05*tx;vec2 md=q*rot(.0);float bd=abs(r-1.22);c=mix(c,vec3(.98,.78,.30),smoothstep(.014,.008,bd));float pt=abs(fract(a/TAU*32.)-.5)*2.;c=mix(c,vec3(.98,.78,.30),smoothstep(.02,.0,abs(r-1.30-.05*pt)-.005));c*=1.-.62*smoothstep(1.08,.72,length(q-vec2(.07,-.09)));
float R0=.90,R1=.76,R2=.66;
if(r<R0){float rr=(r-R1)/(R0-R1);vec3 b;float hm=ns(q*30.)*.5+ns(q*13.)*.5;if(r>R1){float pr=sin(rr*3.1416);vec3 n=normalize(vec3(q/r*(rr-.5)*2.2+.16*(hm-.5),.75));float s=dot(n,normalize(vec3(-.5,.7,.6)));b=mix(vec3(.22,.11,.02),vec3(.93,.68,.26),smoothstep(-.3,.9,s));b+=vec3(1.,.92,.66)*pow(max(s,0.),20.)*.8;b+=vec3(.5,.35,.1)*.35*pow(abs(cos(a*1.-.6)),10.);b*=.88+.12*sin(r*420.)*.5;}
else{float k=(r-R2)/(R1-R2);float s=.5+.5*dot(q/r,normalize(vec2(.5,-.7)));b=mix(vec3(.10,.045,.01),vec3(.62,.38,.10),s)*(.55+.45*k)*(.85+.3*hm);b+=vec3(1.,.85,.5)*.5*pow(s,8.)*(.4+.6*k);}
c=b;
if(r<R2){vec2 e=vec2(.004,0);float h=wv(q);vec2 g=vec2(wv(q+e.xy)-h,wv(q+e.yx)-h)/e.x;vec3 n=normalize(vec3(-g*1.5,1.));vec2 u=q-n.xy*.11;float ur=length(u);float ua=atan(u.y,u.x);vec3 bt=mix(vec3(.40,.24,.06),vec3(.13,.07,.02),smoothstep(0.,R2,ur))*(.8+.4*ns(u*24.));bt+=vec3(.6,.4,.12)*.4*smoothstep(.012,.0,abs(ur-.30))+vec3(.6,.4,.12)*.35*smoothstep(.01,0.,abs(ur-.16-.03*cos(ua*8.)));bt+=vec3(.9,.8,.5)*.55*pow(sat(1.-abs(dot(g,vec2(.7,-.7)))*3.),5.)*.5;
vec3 rf=reflect(vec3(0,0,-1),n);vec3 sk=mix(vec3(.02,.16,.30),vec3(.50,.80,.95),smoothstep(-.35,.45,rf.x*-.5+rf.y*.8));c=mix(bt,sk,.40);float sp=dot(n,normalize(vec3(-.25,.35,.95)));c+=1.15*smoothstep(.992,.999,sp);c+=.5*smoothstep(.975,.99,dot(n,normalize(vec3(.3,-.1,.95))))*vec3(.8,.95,1.)*.5;c*=1.-.45*smoothstep(R2-.07,R2,r);}
for(int i=0;i<22;i++){float k=float(i);float sa=floor(h1(k)*12.)/12.*TAU+.13*(h1(k+4.)-.5);float f=fract(T*4.+h1(k+9.));float jr=.50+.10*h1(k+2.)-f*.16*h1(k+6.);vec2 s=vec2(cos(sa),sin(sa))*jr;float z=f*(1.-f)*4.;float sz=(.008+.012*h1(k+3.))*(1.+z*.7);float en=.55+.45*cos(TAU*T);vec2 d=q-s-vec2(-.02,.03)*z;float l=length(d);c*=1.-.35*en*smoothstep(sz*1.3,0.,length(q-s-vec2(.03,-.04)*z));c=mix(c,vec3(.62,.86,.96)+1.*smoothstep(sz*.5,0.,length(d-vec2(-.3,.3)*sz)),smoothstep(sz,sz*.7,l)*en*step(.05,f));}}
c*=1.-.5*smoothstep(.012,.0,abs(r-R0))*step(R0,r);
vec2 m=(p-vec2(1.18,-.1))*rot(-1.05);float ml=max(abs(m.x)-.52,abs(m.y)-.050);float ms=smoothstep(.06,-.02,max(abs(m.x+.05)-.52,abs(m.y+.05)-.05));if(r>R0)c*=1.-.45*ms;if(ml<0.){float s=m.y/.05;vec3 wd=mix(vec3(.16,.07,.03),vec3(.58,.32,.15),sqrt(1.-s*s)*(.6+.5*s))*(.85+.3*ns(vec2(m.x*9.,m.y*90.)));if(m.x<-.12)wd=mix(vec3(.28,.03,.03),vec3(.80,.16,.12),sqrt(1.-s*s)*(.6+.5*s));c=mix(c,wd,smoothstep(0.,-.006,ml));}
o=vec4(pow(c,vec3(.88)),1);}`} />;
