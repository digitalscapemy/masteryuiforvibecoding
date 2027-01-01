import React from 'react';
import {Gl} from './kit0104';
/** Kopi berpusar dari atas, buih susu 2028; gaya cat air lembut. */
export const N0004LatteFoam: React.FC = () => <Gl font="script" thin={0.16} thick={0.2} gap={18} ln={4.6} body={`
void mainImage(out vec4 o,vec2 p){vec2 c=p-vec2(0,0);float r=length(c*vec2(.86,1.));
vec3 tb=mix(vec3(.62,.78,.84),vec3(.80,.90,.91),fbm(p*2.)+.2*fbm(p*9.));tb*=.9+.15*fbm(p*vec2(30.,4.));
float sh=smoothstep(1.75,1.2,length((p-vec2(.06,-.1))*vec2(.78,.93)));tb*=1.-.5*sh;
float sau=smoothstep(1.47,1.46,r);vec3 cer=mix(vec3(.93,.95,.94),vec3(.72,.80,.83),smoothstep(1.2,1.46,r)*.5+.35*sat(dot(normalize(c),vec2(.6,-.8))));cer=mix(cer,vec3(.16,.34,.52),smoothstep(.012,.006,abs(r-1.4)));
vec3 col=mix(tb,cer,sau);col*=1.-.45*smoothstep(1.3,1.1,length((c+vec2(-.05,.06))*vec2(.86,1.)))*step(1.12,r);
vec3 rim=mix(vec3(1.),vec3(.75,.84,.87),sat(.5-.6*dot(normalize(c),vec2(-.5,.8))));col=mix(col,rim,smoothstep(1.13,1.12,r));
float R1=1.04;float a=.55*exp(-1.1*r)*6.*sin(TAU*T)*.12;vec2 q=rot(a)*c;vec2 fl=.22*vec2(cos(TAU*T),sin(TAU*T));
float f=fbm(q*2.4+fl+1.3*fbm(q*2.+4.-fl));float sp=.5+.5*sin(atan(q.y,q.x)*3.+r*11.-TAU*T*3.+f*5.);
vec3 cf=mix(vec3(.25,.11,.05),vec3(.56,.30,.14),f*1.1);cf=mix(cf,vec3(.78,.53,.33),smoothstep(.55,1.,sp)*smoothstep(.45,1.,r)*.75);
vec2 w=c*1.72+.014*vec2(sin(c.y*17.+TAU*T),cos(c.x*15.+TAU*T));w.y-=.02;float d=num(w).x+.05*(fbm(c*9.+fl)-.5);
float mk=smoothstep(.07,-.05,d);cf=mix(cf,vec3(.80,.56,.36),smoothstep(.24,.02,d)*.7);vec3 mc=mix(vec3(.97,.90,.80),vec3(1.,.985,.95),smoothstep(0.,-.09,d));mc*=.93+.1*fbm(c*26.);cf=mix(cf,mc,mk);
float bb=h2(floor(c*60.));vec2 bf=fract(c*60.)-.5;cf+=.12*step(.93,bb)*smoothstep(.1,.0,abs(length(bf)-.25))*smoothstep(.6,1.,r);
cf*=1.-.5*smoothstep(.86,R1,r)*(.6+.5*dot(normalize(c),vec2(-.4,.8)));cf+=.12*smoothstep(.5,0.,length(c-vec2(-.5,.55)));
col=mix(col,cf,smoothstep(R1,R1-.01,r));
float ed=fbm(p*5.);col*=.94+.12*ed;o=vec4(col,1);}`} />;
