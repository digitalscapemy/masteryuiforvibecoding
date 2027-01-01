import React from 'react';
import {TAU} from '../lib';
import {Rm, mix} from './kit0104';
/** Emas pejal berkilat 2028 atas lantai cermin hitam, jalur cahaya studio menyapu. */
export const N0101GoldPolish: React.FC = () => <Rm font="round" thin={0.22} thick={0.22} res={1.5} box={[2.15, 0.68, 0.3]} steps={46}
  cam="float a=.36*sin(TAU*T);ro=vec3(sin(a)*6.,.32,cos(a)*6.);ta=vec3(0,-.03,0);F=3.05;"
  map={`vec2 map(vec3 p){return vec2(ext(num(p.xy).x+.05,p.z,.15)-.05,1);}`}
  bg={`vec3 gq;vec3 ev(vec3 r){vec3 c=mix(vec3(.05,.02,.01),vec3(.62,.44,.26),smoothstep(-.55,.55,r.y+.25*r.z));c*=.75+.55*smoothstep(-.5,.5,gq.y);float s=r.x*3.4+r.y*1.6+gq.x*.55+gq.y*1.5+2.2*sin(TAU*T);c+=vec3(1.,.90,.68)*2.1*smoothstep(.82,.97,sin(s))*smoothstep(-.35,.3,r.y);c+=vec3(1.,.95,.82)*2.6*smoothstep(.72,.86,r.y);c+=vec3(.9,.35,.12)*.55*smoothstep(.55,.95,-r.x);return c;}
vec3 bg(vec3 ro,vec3 rd,vec2 p){vec3 c=mix(vec3(.05,.022,.055),vec3(.004,.003,.010),sat(length(p*vec2(.5,.8)-vec2(0,-.1))));if(rd.y<0.){vec3 w=ro+rd*((-.63-ro.y)/rd.y);vec3 r=vec3(rd.x,-rd.y,rd.z);c=vec3(.012,.007,.014)+vec3(.10,.05,.03)*exp(-length(w.xz)*.5);float rx=.035*(ns(w.xz*vec2(3.,22.))-.5);float ac=0.;for(int i=0;i<5;i++){float z=.18-.09*float(i);float tt=(z-w.z)/r.z;if(tt>0.){vec3 q=w+r*tt;q.x+=rx;float d=num(q.xy).x;ac=max(ac,smoothstep(.02,-.03,d)*(1.-.10*float(i)));c=mix(c,ev(normalize(vec3(q.x*.3,.3+.5*(q.y),1.)))*vec3(.9,.5,.16)*.20,smoothstep(.02,-.03,d)*exp(-(q.y+.63)*1.5)*.5);}}}return c;}`}
  shade={`vec3 shade(vec3 q,vec3 n,vec3 rd,float id){vec3 r=reflect(rd,n);gq=q;r.y+=.02*sin(q.x*9.);float f=pow(1.-max(dot(n,-rd),0.),5.);vec3 c=ev(r)*mix(vec3(1.,.58,.17),vec3(1.,.93,.78),f);c*=mix(.45,1.,ao(q,n));return c+vec3(.10,.045,.008);}`} />;
