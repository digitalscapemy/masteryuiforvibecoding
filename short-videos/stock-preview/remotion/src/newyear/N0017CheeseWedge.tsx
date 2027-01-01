import React from 'react';
import {TAU} from '../lib';
import {Rm, mix, mod} from './kit0104';
/** Blok keju kuning ditebuk tembus bentuk 2028, cahaya hijau di belakang. */
export const N0017CheeseWedge: React.FC = () => <Rm font="block" thin={0.19} thick={0.19} gap={44} ln={4.7} box={[2.55, 0.98, 0.5]} steps={48} res={1.5}
  cam="float a=-.28+.42*sin(TAU*T);ro=vec3(sin(a)*6.,1.15,cos(a)*6.);ta=vec3(0,-.02,0);F=2.5;"
  map={`vec2 map(vec3 p){float b=bx(p,vec3(2.42,.86,.36))-.06;float d=num(p.xy).x-.005;b=max(b,-(d)*1.);for(int i=0;i<5;i++){float k=float(i);vec3 c=vec3(h1(k+3.)*4.8-2.4,(mod(k,2.)*2.-1.)*(.86+.08*h1(k)),(h1(k+20.)-.5)*.8);b=max(b,-(length(p-c)-(.12+.12*h1(k+7.))));}return vec2(b,1);}`}
  bg={`vec3 bg(vec3 ro,vec3 rd,vec2 p){vec3 c=mix(vec3(.10,.28,.20),vec3(.22,.46,.30),sat(.6+p.y*.5));if(rd.y<-.01){vec3 w=ro+rd*((-.93-ro.y)/rd.y);if(w.z>-3.){float s=smoothstep(.5,-.1,bx(vec3(w.x-.3,0,w.z+.25),vec3(2.35,.1,.3)));float y=fract(w.z*.9);float g=fbm(vec2(w.x*.9,w.z*9.));c=mix(vec3(.34,.17,.07),vec3(.60,.35,.17),g)*(.75+.25*smoothstep(0.,.03,y));c*=1.-.65*s;float lt=smoothstep(.02,-.04,num(vec2(w.x+.25*(w.z-.5),.55-(w.z-.4)*.8)).x)*step(.4,w.z)*smoothstep(2.4,.6,w.z);c+=vec3(.5,.42,.12)*lt*.6;}}return c;}`}
  shade={`vec3 shade(vec3 q,vec3 n,vec3 rd,float id){vec3 l=normalize(vec3(.5,.95,.65));vec3 b=mix(vec3(.98,.60,.08),vec3(1.,.74,.20),fbm(q.xy*3.+q.z*5.));float d=max(dot(n,l),0.);float in1=smoothstep(.06,-.02,num(q.xy).x)*step(abs(n.z),.6);vec3 c=b*(.30+.85*d*mix(.35,1.,shd(q,l,1.2)))*mix(.55,1.,ao(q,n));c+=b*vec3(1.,.55,.12)*in1*.5*(.7+.3*sin(TAU*T));c+=vec3(1.,.9,.6)*.25*pow(max(dot(reflect(rd,n),l),0.),24.);c+=b*.16*pow(1.-max(dot(n,-rd),0.),3.);return c;}`} />;
