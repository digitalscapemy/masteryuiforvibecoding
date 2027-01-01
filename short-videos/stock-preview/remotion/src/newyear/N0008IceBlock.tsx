import React from 'react';
import {TAU} from '../lib';
import {Rm} from './kit0104';
/** Digit ais lut sinar atas bar biru, buih dan biasan. */
export const N0008IceBlock: React.FC = () => <Rm res={1.5} font="geo" thin={0.22} thick={0.22} box={[2.2, 0.72, 0.34]}
  cam="float a=.34*sin(TAU*T);ro=vec3(sin(a)*5.,.35,cos(a)*5.);ta=vec3(0,.06,0);F=2.9;" post="col=pow(col,vec3(1.45));"
  map={`vec2 map(vec3 p){float d=num(p.xy).x;float b=.012*ns(p.xy*9.)+.008*ns(p.yx*23.);return vec2(ext(d+.05,p.z,.2)-.05+b-.01,1);}`}
  bg={`float bk(vec2 q,float s){vec2 i=floor(q),f=fract(q)-.5;float h=h2(i);f+=.25*vec2(h-.5,h2(i+7.)-.5);return step(.55,h)*smoothstep(s,s-.07,length(f))*(.45+.55*h)*(.75+.25*sin(TAU*(T+h*5.)));}
vec3 bg(vec3 ro,vec3 rd,vec2 p){vec2 q=rd.xy/max(-rd.z,.2);if(rd.z>-.1)q=rd.xy*2.;vec3 c=mix(vec3(.004,.02,.07),vec3(.02,.13,.30),smoothstep(-.5,.5,q.y));c+=vec3(.15,.55,1.)*bk(q*6.+vec2(T*0.,0),.36)*.5+vec3(.9,.5,.2)*bk(q*4.+3.3,.4)*.22;float y=-.3;if(rd.y<-.1){float tt=(-.72-ro.y)/rd.y;vec3 w=ro+rd*tt;float fd=num(vec2(w.x,-.48)).x;c=mix(vec3(.01,.05,.12),vec3(.05,.3,.55),smoothstep(3.,0.,length(w.xz)))+vec3(.3,.75,1.)*.5*smoothstep(.25,-.1,fd)*smoothstep(1.,0.,abs(w.z-.1));c+=.15*vec3(.3,.7,1.)*pow(fbm(w.xz*5.+.2*vec2(cos(TAU*T),sin(TAU*T))),2.);}return c;}`}
  shade={`vec3 shade(vec3 q,vec3 n,vec3 rd,float id){float f=pow(1.-max(dot(n,-rd),0.),3.);vec3 r1=refract(rd,n,.77);vec3 q2=q+r1*.38;float d2=num(q2.xy).x;vec3 n2=normalize(vec3(num(q2.xy+vec2(.01,0)).x-d2,num(q2.xy+vec2(0,.01)).x-d2,-.012));vec3 r2=normalize(r1+.55*n2*smoothstep(-.12,0.,d2));vec3 c=bg(q2,r2,vec2(0))*1.3+vec3(.10,.24,.34);
c+=vec3(.5,.8,1.)*.55*smoothstep(-.05,.01,d2);float cr=fbm(q.xy*6.+q.z*3.);c+=vec3(.6,.85,1.)*.5*smoothstep(.03,0.,abs(cr-.5))*smoothstep(.4,.7,fbm(q.xy*2.+9.));
vec2 g=q2.xy*11.;g.y-=2.*T;vec2 i=floor(g);float h=h2(i);float b=length(fract(g)-.5-.2*vec2(h-.5,0));c+=.7*step(.72,h)*smoothstep(.17*h,.1*h,b);
c=mix(c,stu(reflect(rd,n),vec3(.03,.12,.25),vec3(.5,.85,1.)),.12+.75*f);return c;}`} />;
