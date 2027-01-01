import React from 'react';
import {TAU} from '../lib';
import {Gl, PIL, mix} from './kit0104';
/** Papan kayu berukir, madu mengalir sepanjang alur digit. */
export const N0002HoneyFill: React.FC = () => <Gl font="round" thin={0.24} thick={0.24} ln={4.6} res={1.75} body={`${PIL}
vec3 wood(vec2 p){float y=p.y*3.+.25*fbm(p*vec2(1.2,3.));float k=floor(y);float f=fract(y);float g=fbm(vec2(p.x*1.6+k*7.,y*9.))+.35*sin((fbm(vec2(p.x*.8+k*3.,y*2.))*9.+y*6.)*3.);vec3 c=mix(vec3(.30,.15,.07),vec3(.62,.37,.19),g*.7+.2+.16*h1(k));return c*mix(.35,1.,smoothstep(0.,.035,f)*smoothstep(1.,.965,f));}
void mainImage(out vec4 o,vec2 p){p/=.92;vec2 q=p*1.27-vec2(0,.12);vec2 nd=num(q);float d=nd.x;vec3 c=wood(p);
c*=1.-.45*smoothstep(.06,0.,d)*step(0.,d);
float u=fract(nd.y)*.999;float lv=1.05-.8*pow(.5-.5*cos(TAU*(T+.06*floor(nd.y)-.09)),2.);
float e=lv-u+.012*sin(q.x*40.)+.012*sin(q.y*33.);float in1=step(d,0.);
vec3 rec=c*.33*(.6+.8*sat(num(q+vec2(-.03,.05)).x*-9.));
float w=.11;float hd=e*.6;vec2 ee=vec2(.008,0);
float hh[3];for(int i=0;i<3;i++){vec2 r=q+(i==1?ee.xy:i==2?ee.yx:vec2(0));vec2 m=num(r);float x=1.-sat(-m.x/w);hh[i]=w*sqrt(max(0.,1.-x*x));}
vec3 n=normalize(vec3((hh[0]-hh[1])/ee.x,(hh[0]-hh[2])/ee.x,.9));
vec3 l=normalize(vec3(-.5,.75,.75));float th=sat(hh[0]/w);
vec3 h=mix(vec3(1.,.62,.08),vec3(.78,.30,.01),th);h=mix(h,h*wood(p+n.xy*.06)*2.3,.35);h*=.75+.5*dot(n,l);h+=vec3(1.,.75,.25)*.5*pow(max(0.,dot(n,normalize(vec3(.5,-.7,.5)))),5.);
h+=1.1*smoothstep(.93,.97,dot(n,normalize(l+vec3(0,0,.5))));h+=.12*sin(dot(q,vec2(3.,5.))*3.-TAU*2.*T)*th;h+=.5*smoothstep(.96,.985,dot(n,normalize(vec3(.62,.3,.8))));
for(int i=0;i<14;i++){float k=float(i);vec2 b=vec2(h1(k)*4.-2.,h1(k+9.)-.5)+.02*vec2(sin(TAU*(T+h1(k))),cos(TAU*(T+h1(k))));float r=length(q-b);h+=.35*smoothstep(.018,.012,r)*smoothstep(.006,.014,r);}
vec3 g=mix(rec,h,smoothstep(0.,.012,hd));c=mix(c,g,smoothstep(.004,-.004,d));
c+=vec3(.25,.14,.05)*smoothstep(1.2,.0,length(p-vec2(-1.2,.9)));c*=1.12-.22*dot(p,p)*.5;o=vec4(pow(c,vec3(.9)),1);}`} />;
