import React from 'react';
import {TAU} from '../lib';
import {Rm, mix, sm} from './kit0104';
/** Krom cermin Y2K di gurun senja magenta; langit dan matahari terpantul pada digit. */
export const N0103ChromeDesert: React.FC = () => <Rm font="geo" thin={0.25} thick={0.25} gap={42} res={1.5} box={[2.25, 0.72, 0.36]} steps={46}
  cam="float a=.30*sin(TAU*T);ro=vec3(sin(a)*6.,.02,cos(a)*6.);ta=vec3(0,.12,0);F=2.85;"
  map={`vec2 map(vec3 p){float d=num(p.xy).x;return vec2(ext(d+.11,p.z,.10)-.11,1);}`}
  bg={`vec3 sk(vec3 r){float y=r.y;vec3 c=mix(vec3(1.,.42,.10),vec3(.72,.05,.36),smoothstep(0.,.25,y));c=mix(c,vec3(.10,.03,.34),smoothstep(.18,.75,y));vec2 s=vec2(atan(r.x,-r.z),y-.13);float d=length(s);float st=step(.35,fract(s.y*34.+.3))+step(.04,s.y);c=mix(c,vec3(1.,.86,.28),smoothstep(.205,.20,d)*sat(st)*step(0.,-r.z));c+=vec3(1.,.35,.2)*.45*exp(-d*3.5)*step(0.,-r.z);float cl=fbm(vec2(atan(r.x,-r.z)*2.+.35*sin(TAU*T),y*13.));c=mix(c,vec3(1.,.55,.50),smoothstep(.5,.75,cl)*.55*smoothstep(.02,.2,y)*smoothstep(.8,.3,y));return c*c*1.15;}
vec3 gd(vec3 ro,vec3 rd){vec3 w=ro+rd*((-.74-ro.y)/min(rd.y,-.002));float f=exp(-length(w.xz)*.07);float h=.5+.5*sin(w.z*4.+1.6*sin(w.x*.9)+.8*sin(w.x*2.3)+.5*ns(w.xz*2.));float sm=smoothstep(.15,.8,h);vec3 c=mix(vec3(.22,.035,.10),vec3(.95,.34,.10),sm*.8);c*=.85+.3*ns(w.xz*40.);float d=num(vec2(w.x-.1,-.5)).x;c*=1.-.65*smoothstep(.35,-.1,d)*smoothstep(1.1,0.,abs(w.z-.05));return mix(vec3(.85,.15,.10),c*c*1.5+.02,f);}
vec3 bg(vec3 ro,vec3 rd,vec2 p){float x=atan(rd.x,-rd.z);float m=.035*abs(sin(x*7.+1.))+.05*smoothstep(.06,.0,abs(abs(fract(x*.55+.1)-.5)-.28)-.05);if(rd.y<-.012)return gd(ro,rd);vec3 c=sk(rd);return mix(c,vec3(.17,.02,.11),smoothstep(m+.002,m,rd.y));}`}
  shade={`vec3 shade(vec3 q,vec3 n,vec3 rd,float id){vec3 r=reflect(rd,n);vec3 e=r;e.z=-abs(e.z);vec3 c=r.y>-.02?sk(e):mix(vec3(.05,.01,.05),vec3(.75,.22,.07),exp(r.y*4.5))*.8;c=mix(c,vec3(.02,.005,.05),smoothstep(.035,.0,abs(r.y+.005))*.85);float f=pow(1.-max(dot(n,-rd),0.),4.);c=c*1.15+.07;c+=vec3(1.,.9,1.)*.9*smoothstep(.94,.98,dot(r,normalize(vec3(-.5,.75,.45))));c=mix(c,vec3(.9,.8,1.),f*.35);return c;}`} />;
