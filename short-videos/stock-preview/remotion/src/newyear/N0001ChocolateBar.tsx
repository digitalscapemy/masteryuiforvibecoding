import React from 'react';
import {TAU} from '../lib';
import {Rm} from './kit0104';
/** Tablet coklat gelap, digit coklat susu timbul, cahaya studio menyapu. */
export const N0001ChocolateBar: React.FC = () => <Rm font="geo" thin={0.24} thick={0.24} box={[3.6, 2.1, 0.34]} steps={34} res={1.5}
  cam="float a=sin(TAU*T)*.28;ro=vec3(sin(a)*5.,-.55,cos(a)*5.);ta=vec3(0,.02,0);F=2.75;"
  map={`vec2 map(vec3 p){float d=num(p.xy).x;float a=ext(d+.045,p.z-.1,.13)-.045;vec2 c=abs(fract(p.xy/vec2(.95,.72)+vec2(.5,.5))-.5)*vec2(.95,.72);float e=min(.475-c.x,.36-c.y);float w=p.z+.02-.11*smoothstep(.0,.13,e);w*=.72;return a<w?vec2(a,1):vec2(w,0);}`}
  shade={`vec3 shade(vec3 q,vec3 n,vec3 rd,float id){float s=TAU*T;vec3 l=normalize(vec3(sin(s)*1.4,1.1,1.5));vec3 b=id>.5?vec3(.36,.15,.055):vec3(.085,.03,.016);float d=max(dot(n,l),0.)*mix(.35,1.,shd(q,l,1.));vec3 r=reflect(rd,n);float f=pow(1.-max(dot(n,-rd),0.),4.);vec3 c=b*(d*1.6+.35)*ao(q,n);c+=stu(r,vec3(.01),vec3(.16,.12,.1))*(.1+.5*f)*(id>.5?1.1:.7);c+=vec3(1.,.8,.6)*pow(max(dot(r,l),0.),26.)*.5;return c;}`}
  bg={`vec3 bg(vec3 ro,vec3 rd,vec2 p){return vec3(.03,.012,.008);}`} post="col=pow(col,vec3(1.3))*.85;col*=1.1-.35*dot(p*vec2(.45,.7),p*vec2(.45,.7));" />;
