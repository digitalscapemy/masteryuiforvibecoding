import React from 'react';
import {TAU} from '../lib';
import {Gl, PIL, mix} from './kit0104';
/** Foundri dari atas: emas lebur mengalir dalam acuan pasir 2028, sejuk dan menyala semula. */
export const N0124GoldCasting: React.FC = () => <Gl font="geo" thin={0.22} thick={0.22} gap={44} ln={4.9} res={1.5} body={`${PIL}
void mainImage(out vec4 o,vec2 p){vec2 q=p*1.36-vec2(0,-.02);q+=.006*vec2(ns(p*30.)-.5,ns(p*30.+5.)-.5);vec2 nd=num(q);float d=nd.x;
float g1=ns(p*210.)*.5+ns(p*95.)*.3+ns(p*26.)*.2;vec3 c=mix(vec3(.055,.048,.046),vec3(.20,.17,.15),g1);float rk=smoothstep(.93,.97,ns(p*70.+3.));c+=rk*.10;c*=.72+.5*fbm(p*2.6);
float pl=abs(abs(p.x)-1.69)-.06;float ph2=abs(abs(p.y)-.93)-.045;float fr=min(pl,ph2);vec3 wo=mix(vec3(.15,.075,.035),vec3(.30,.17,.09),ns(vec2(p.x*(abs(p.y)>.88?4.:60.),p.y*(abs(p.y)>.88?60.:4.))));
float u=q.x*.27+.5;float ht=.5+.5*cos(TAU*(u*.9-T));float h=pow(ht,1.4);float gd=max(d,0.);vec3 glow=vec3(1.,.32,.05)*(exp(-gd*7.)*.75+exp(-gd*2.2)*.20)*(.16+h)*step(0.,d);c+=glow*(.4+g1);
float lip=smoothstep(.05,.0,d);c=mix(c,c*.45,lip*.6);
if(d<.0){vec4 b=pil(q,.06);vec2 fl=q*6.-vec2(0.,0.)+.8*vec2(cos(TAU*T),sin(TAU*T));float w=fbm(fl+2.*fbm(q*5.-.5*vec2(sin(TAU*T),cos(TAU*T))));vec3 n=normalize(vec3(b.xy*1.1+.5*vec2(fbm(fl+vec2(.1,0))-fbm(fl-vec2(.1,0)),fbm(fl+vec2(0,.1))-fbm(fl-vec2(0,.1)))*3.,b.z));
vec3 L=normalize(vec3(-.5,.75,.7));float s=dot(n,L);vec3 au=mix(vec3(.38,.19,.03),vec3(1.,.72,.24),smoothstep(-.1,.95,s));au+=vec3(1.,.93,.7)*pow(max(s,0.),22.)*1.1;au*=.8+.4*w;
vec3 hot=mix(vec3(1.,.30,.02),vec3(1.,.90,.42),smoothstep(.25,.75,w+h*.35));hot+=vec3(1.,.9,.6)*.55*smoothstep(.5,.9,w)*h;float cr=smoothstep(.48,.56,fbm(q*9.+w));vec3 m=mix(au,mix(hot,hot*vec3(.75,.30,.10),cr*(1.-h)*.8),smoothstep(.18,.62,h));m*=1.-.5*smoothstep(-.02,0.,d);c=m;}
for(int i=0;i<26;i++){float k=float(i);float f=fract(2.*T+h1(k+1.));vec2 s=vec2(h1(k+3.)*3.5-1.75,h1(k+8.)-.5);s.y+=f*.7;s.x+=.06*sin(f*9.+k);float hh=.5+.5*cos(TAU*((s.x*.27+.5)*.9-T));float r=length(q-s);c+=vec3(1.,.55,.16)*smoothstep(.016*(1.-f)+.002,.0,r)*hh*1.6*sin(f*3.14);}
if(fr<0.){c=wo*(.8+.4*smoothstep(-.04,0.,fr));}c=mix(c,c*.4,smoothstep(.05,0.,fr)*step(0.,fr));o=vec4(pow(c,vec3(.72)),1);}`} />;
