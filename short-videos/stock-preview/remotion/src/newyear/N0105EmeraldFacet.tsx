import React from 'react';
import {TAU} from '../lib';
import {Rm, mix} from './kit0104';
/** Zamrud potongan langkah 2028: faset rata, cahaya dalaman bergerak, sutera hijau. */
export const N0105EmeraldFacet: React.FC = () => <Rm font="block" thin={0.24} thick={0.24} gap={40} res={1.5} box={[2.2, 0.72, 0.36]} steps={50}
  cam="float a=.34*sin(TAU*T);ro=vec3(sin(a)*6.,.75,cos(a)*6.);ta=vec3(0,0,0);F=3.7;"
  map={`vec2 map(vec3 p){float d=num(p.xy).x;float a=max(d,abs(p.z)-.26);a=max(a,(d+abs(p.z)-.17)*.7071);a=max(a,(d*1.7+abs(p.z)-.115)*.507);return vec2(a,1);}`}
  bg={`vec3 bg(vec3 ro,vec3 rd,vec2 p){vec2 q=p*vec2(1.,1.2);float f=fbm(q*1.1+.12*vec2(cos(TAU*T),sin(TAU*T)));float s=sin(q.x*3.+q.y*5.+f*9.);float t=sin(q.x*1.3-q.y*2.6+f*6.);vec3 c=mix(vec3(.002,.022,.014),vec3(.02,.16,.09),smoothstep(-.8,1.,s*.6+t*.5));c+=vec3(.10,.38,.24)*pow(sat(s*.5+.5),7.)*.55;float d=num(p*1.62+vec2(-.05,.20)).x;return c*(1.-.7*smoothstep(.35,-.1,d));}`}
  shade={`vec3 shade(vec3 q,vec3 n,vec3 rd,float id){vec3 r=refract(rd,n,.63);float g=0.;vec3 col=vec3(0);vec3 u=q;vec3 dir=r;for(int i=0;i<3;i++){u+=dir*.26;vec3 k=floor(u*vec3(6.2,6.2,5.)+.5);float h=h3(k+.3);vec3 fn=normalize(vec3(h-.5,h3(k+4.1)-.5,.55*(h3(k+8.7)-.5)+.25));float s=dot(fn,normalize(vec3(sin(TAU*T)*.9,.8,.5)));g+=pow(sat(s*1.25),3.)*(1.-.22*float(i));dir=reflect(dir,fn);}
float dp=sat(-num(q.xy).x/.12);col=mix(vec3(.0,.20,.085),vec3(.0,.055,.03),dp*.8);col+=vec3(.02,.62,.27)*g*.75+vec3(.45,1.,.62)*pow(g,4.)*.30;float f=pow(1.-max(dot(n,-rd),0.),4.);vec3 rf=reflect(rd,n);col+=(.10+.7*f)*stu(rf,vec3(.0,.03,.02),vec3(.35,.6,.45));float ed=smoothstep(.62,.95,length(fwidth(n))*2.5);col+=vec3(.5,1.,.72)*ed*.35;return col;}`} />;
