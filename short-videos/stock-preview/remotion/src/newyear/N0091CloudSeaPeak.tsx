import React from 'react';
import {TAU} from '../lib';
import {Gl, mix, mod} from './kit0104';
/** Puncak gunung menembusi lautan awan waktu subuh, kabus mengalir berlapis. */
export const N0091CloudSeaPeak: React.FC = () => <Gl res={1.25} body={`
float rg(float x,float s,float h){return h*(.5*abs(sin(x*s+1.3))+.28*abs(sin(x*s*2.3+.4))+.13*abs(sin(x*s*5.1))+.06*ns(vec2(x*s*14.,1.)));}
void mainImage(out vec4 o,vec2 p){vec2 a=vec2(cos(TAU*T),sin(TAU*T));vec2 sn=vec2(.62,.16);float ds=length(p-sn);
vec3 c=mix(vec3(1.,.66,.45),vec3(.22,.26,.55),smoothstep(-.1,1.,p.y));c=mix(c,vec3(.94,.48,.50),smoothstep(.45,.15,abs(p.y-.28))*.5);c+=vec3(1.,.82,.5)*(.55*exp(-ds*3.)+.9*smoothstep(.075,.065,ds));
float ci=fbm(vec2(p.x*.9+.35*a.x,p.y*4.)+3.);c=mix(c,vec3(1.,.74,.62),smoothstep(.45,.8,ci)*.55*smoothstep(.1,.5,p.y));
for(int i=0;i<5;i++){float k=float(i);float y0=.14-k*.19;float x=p.x+k*3.7;float pk=k==2.?1.05*exp(-pow((p.x+.78)*1.9,2.)):0.;float m=y0-.16+rg(x,.9+k*.25,.30-.02*k)+pk*(.62+.10*ns(vec2(p.x*9.,2.)));
if(p.y<m){float d=m-p.y;float ri=ns(vec2(p.x*16.+d*7.,d*9.+k*5.));float sd=smoothstep(.35,.62,ri+.22*sin(p.x*5.+k));vec3 r=mix(vec3(.20,.19,.38),vec3(.95,.60,.50),sd*.75);r=mix(r,vec3(1.,.90,.84),pk>0.?smoothstep(.40,.0,d+.10*ri)*.9*(.5+.5*sd):0.);r=mix(r,vec3(.96,.62,.52),.62-.14*k);c=mix(c,r,smoothstep(0.,.004,d));}
float n=fbm(vec2(p.x*(1.5+k*.25)+k*7.+.34*a.x*(mod(k,2.)*2.-1.),p.y*5.+k*3.+.10*a.y))+.5*fbm(vec2(p.x*4.2-.25*a.y+k,p.y*11.+.12*a.x))*.6;float e=y0-.07+.19*n;float f=smoothstep(e+.05,e-.17,p.y);float up=smoothstep(e-.16,e+.02,p.y);vec3 fc=mix(vec3(.62,.52,.72),vec3(1.,.84,.74),up*.9+.25*n-.1);fc=mix(fc,vec3(1.,.93,.80),exp(-length((p-vec2(.62,y0))*vec2(1.,2.))*1.7)*.55);c=mix(c,fc,f*.97);}
c*=1.05-.10*dot(p*vec2(.4,.6),p*vec2(.4,.6));o=vec4(c,1);}`} />;
