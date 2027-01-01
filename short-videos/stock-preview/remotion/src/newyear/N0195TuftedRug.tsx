import React from 'react';
import {TAU} from '../lib';
import {Gl, mix} from './kit0104';
/** Permaidani gebu: 2028 zamrud atas krim, gelombang sapuan bulu bergerak merentas permukaan. */
export const N0195TuftedRug: React.FC = () => <Gl font="round" thin={0.125} thick={0.125} gap={50} ln={5} res={1.1} body={`
vec2 hv(vec2 p){return fract(sin(vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3))))*43758.5453);}
void mainImage(out vec4 o,vec2 p){float a=TAU*T;vec2 q=p;float ph=p.x*1.5+p.y*.7-a;float br=sin(ph)+.35*sin(p.x*3.1-p.y*2.-a+1.);vec2 dir=normalize(vec2(.9*br+.2,.55+.25*cos(ph)));
vec3 c=vec3(0);float al=0.;vec3 cc=vec3(.10,.07,.05);float dd=num(q*1.34).x;
for(int i=0;i<7;i++){float h=1.-float(i)/6.;vec2 u=q-dir*h*.026;vec2 g=u*92.;vec2 id=floor(g);vec2 f=fract(g);float be=9.;vec2 bi=id;for(int y=0;y<2;y++)for(int x=0;x<2;x++){vec2 n=vec2(x,y)*(step(.5,f)*2.-1.);vec2 r=hv(id+n);float d=length(n+.15+.7*r-f);if(d<be){be=d;bi=id+n;}}
vec2 rr=hv(bi+5.);float L=.55+.45*rr.x;vec2 cp=(bi+.5)/92.;float m=num(cp*1.34).x;float gr=step(m,0.);float hm=L*(gr>.5?1.:.80);if(h<hm&&be<.44*(1.-.45*h/hm)){vec3 k=gr>.5?mix(vec3(.01,.27,.19),vec3(.10,.60,.42),rr.y):mix(vec3(.80,.71,.57),vec3(.99,.95,.86),rr.y);float ln2=abs(m-.075);if(gr<.5&&ln2<.018)k=vec3(.86,.58,.20);float sd=.56+.66*h/hm;c=k*sd;al=1.;break;}}
c=mix(cc,c,al);float li=.5+.5*br*.74;c*=.90+.40*li;c+=vec3(.16,.15,.12)*pow(sat(li),6.)*al;float sh=smoothstep(.05,-.01,dd)*smoothstep(-.05,.0,dd);c*=1.-.30*sh;c*=1.06-.15*dot(p*.6,p*.6);o=vec4(c,1);}`} />;
