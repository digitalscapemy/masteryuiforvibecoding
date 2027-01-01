import React from 'react';
import {TAU} from '../lib';
import {Gl, mix} from './kit0104';
/** Terowong kertas berlapis: bentuk 2028 mengecil ke dalam, warna biru laut ke peach, bayang beralih. */
export const N0151LayeredCutout: React.FC = () => <Gl font="round" thin={0.1} thick={0.1} gap={52} ln={5} res={1.5} body={`
float sdx(vec2 q,float k){return num(q).x-.022*sin(q.x*5.+k*1.9+TAU*T)*.5-.014*sin(q.y*8.-k*2.3-TAU*T);}
void mainImage(out vec4 o,vec2 p){vec2 q=p*1.38-vec2(0,.01);vec2 L=vec2(cos(TAU*T)*.8-.55,1.)*.030;vec3 c=vec3(1.,.93,.80);float fb=ns(p*170.)*.5+ns(p*420.)*.5;
for(int i=0;i<8;i++){float k=float(i);float w=.028+k*.052+.007*sin(TAU*T-k*.8);float d=sdx(q,k)-w;float s=sdx(q+L*(1.+.10*k),k)-w;float sh=smoothstep(-.045,.020,s);vec3 a=k<1.?vec3(1.,.72,.55):k<2.?vec3(.98,.52,.47):k<3.?vec3(.84,.36,.48):k<4.?vec3(.58,.29,.52):k<5.?vec3(.34,.28,.56):k<6.?vec3(.17,.32,.58):k<7.?vec3(.08,.42,.60):vec3(.04,.25,.42);c*=1.-.48*sh*step(d,0.);a*=.95+.07*fb;float e=smoothstep(.007,.001,abs(d-.004));a+=.13*e;c=mix(c,a,smoothstep(-.0015,.0015,d));}
c*=1.06-.10*dot(p*vec2(.5,.8),p*vec2(.5,.8));o=vec4(c,1);}`} />;
