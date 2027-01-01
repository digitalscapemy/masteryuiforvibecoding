import React from 'react';
import {TAU} from '../lib';
import {Gl, mix, mod} from './kit0104';
/** Kertas marmar penuh bingkai: dakwat teal, emas dan krim berpusar perlahan dengan corak sikat. */
export const N0197MarbledPaper: React.FC = () => <Gl res={1.5} body={`
vec2 hv(vec2 p){return fract(sin(vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3))))*43758.5453);}
void mainImage(out vec4 o,vec2 p){float a=TAU*T;vec2 q=p*1.05;
q.y+=.16*sin(q.x*5.2+.6*sin(a));q.x+=.20*sin(q.y*3.1+a*0.+.5*cos(a));
for(int i=0;i<6;i++){float f=float(i);vec2 c0=vec2(-1.45+f*.58,(mod(f,2.)<1.?.42:-.40))+.07*vec2(cos(a+f),sin(a+f*1.7));vec2 d=q-c0;float r=length(d);float k=(mod(f,2.)<1.?1.:-1.)*(3.0+.5*sin(a+f))*exp(-r*r*5.5);q=c0+d*rot(k);}
q.y+=.045*sin(q.x*17.);q.x+=.035*sin(q.y*13.+1.);float n=fbm(q*1.7+3.);float v=q.y*5.6+n*3.2+.35*sin(a);float s=fract(v*.5),id=floor(v*.5);float ln=fract(v*2.);
vec3 C[5];C[0]=vec3(.02,.30,.34);C[1]=vec3(.96,.90,.78);C[2]=vec3(.05,.50,.52);C[3]=vec3(.84,.60,.20);C[4]=vec3(.02,.14,.20);float u=mod(v,5.);int i0=int(u);int i1=int(mod(float(i0)+1.,5.));float fr=smoothstep(.90,1.,fract(u));vec3 c=mix(C[i0],C[i1],fr);float w=fwidth(v);float e=min(fract(u),1.-fract(u));
float th=abs(fract(u)-.5);c=mix(c,C[int(mod(float(i0)+3.,5.))],smoothstep(.055+w,.045,abs(th-.24))*.9);c=mix(c,vec3(.93,.74,.34),smoothstep(.035+w,.02,e));
vec2 g=q*9.;vec2 gi=floor(g);vec2 gf=fract(g)-.5;vec2 r=hv(gi);float sp=length((gf-(r-.5)*.5))-(.05+.13*r.x*r.y);if(r.x>.45)c=mix(c,r.y>.5?vec3(.97,.92,.82):vec3(.02,.20,.26),smoothstep(.03,-.01,sp));
float go=smoothstep(.05,.0,e)+float(i0==3);float gl=.5+.5*sin(p.x*3.+p.y*2.-a+n*6.);c+=vec3(.50,.36,.10)*go*pow(gl,5.)*.8;c*=.96+.05*fbm(p*90.);c*=1.04-.10*dot(p*.6,p*.6);o=vec4(c,1);}`} />;
