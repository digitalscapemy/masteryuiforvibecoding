import React from 'react';
import {TAU} from '../lib';
import {Rm, mix, mod} from './kit0104';
/** Giroskop loyang: tiga gelang bersarang berputar pada paksi berbeza, rotor laju di tengah. */
export const N0132GyroRings: React.FC = () => <Rm res={1.5} box={[1.16, 1.3, 1.16]} steps={60} k={0.85}
  cam="ro=vec3(0,.75,6.2);ta=vec3(-1.05,-.05,0);F=3.1;"
  map={`float tor(vec3 p,float r,vec2 b){vec2 q=vec2(length(p.xy)-r,p.z);vec2 w=abs(q)-b;return length(max(w,0.))+min(max(w.x,w.y),0.)-.012;}
float rod(vec3 p,float l,float r){vec2 w=vec2(length(p.xz)-r,abs(p.y)-l);return length(max(w,0.))+min(max(w.x,w.y),0.);}
vec2 map(vec3 p){float a=TAU*T;vec2 h=vec2(9.,0.);vec3 q=p;q.xz*=rot(a);float d=tor(q,.98,vec2(.035,.06));d=min(d,rod(q-vec3(0,-1.10,0),.13,.03));if(d<h.x)h=vec2(d,1);
q.yz*=rot(a+.5);d=min(tor(q,.80,vec2(.03,.05)),rod(q.yxz-vec3(.89,0,0).yxz*0.,.96,.02)>0.?max(rod(q.yxz,.96,.022),.80-length(q)):9.);if(d<h.x)h=vec2(d,2);
q.xz*=rot(a*2.);d=min(tor(q,.62,vec2(.026,.042)),max(rod(q,.80,.02),.60-length(q)));if(d<h.x)h=vec2(d,1);
q.xy*=rot(.35);d=rod(q,.60,.028);vec3 s=q;s.xz*=rot(-a*6.);float k=rod(s,.05,.40)-.02;float n=mod(atan(s.z,s.x),1.0472)-.5236;float R=length(s.xz);k=max(k,-max(max(abs(abs(s.y)-.0)-.2,.0),max(.16-R,max(R-.30,(abs(n)-.30)*R))));d=min(d,min(k,length(q)-.13));if(d<h.x)h=vec2(d,3);return h;}`}
  bg={`vec3 bg(vec3 ro,vec3 rd,vec2 p){vec3 c=mix(vec3(.030,.095,.075),vec3(.004,.016,.014),smoothstep(.1,1.9,length(p-vec2(.66,.1))));float w=abs(length(p-vec2(.66,.04))-1.02);c+=vec3(.5,.36,.14)*.10*smoothstep(.012,.0,w);float a=atan(p.y-.04,p.x-.66);float tk=smoothstep(.006,.0,abs(fract(a/TAU*72.)-.5)/72.*6.28-.0)*smoothstep(.02,.0,abs(length(p-vec2(.66,.04))-.985)-.018);c+=vec3(.5,.36,.14)*.16*tk;if(rd.y<-.02){vec3 q=ro+rd*((-1.24-ro.y)/rd.y);float r=length(q.xz);float f=fbm(vec2(q.x*1.3,q.z*9.));vec3 s=mix(vec3(.045,.018,.010),vec3(.17,.075,.035),f)*smoothstep(7.,.5,r);s*=1.-.75*smoothstep(.95,.1,r);c=mix(c,s,smoothstep(.95,.35,-1.24-q.z*0.+1.9-.0)*smoothstep(-9.,-1.5,q.z));}return c;}`}
  shade={`vec3 shade(vec3 q,vec3 n,vec3 rd,float id){vec3 r=reflect(rd,n);float f=pow(1.-max(dot(n,-rd),0.),4.);vec3 e=stu(r,vec3(.012,.02,.016),vec3(.42,.38,.28));e+=vec3(1.,.9,.65)*1.2*smoothstep(.75,.95,sin(r.y*7.+r.x*2.));vec3 b=id<1.5?vec3(1.,.66,.24):id<2.5?vec3(.95,.52,.26):vec3(.92,.90,.84);vec3 c=e*mix(b,vec3(1.),f)*mix(.4,1.,ao(q,n));return c+b*.045;}`} />;
