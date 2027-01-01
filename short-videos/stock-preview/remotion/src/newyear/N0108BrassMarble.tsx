import React from 'react';
import {TAU} from '../lib';
import {Gl, PIL, mix} from './kit0104';
/** Loyang berus 2028 terpasang atas marmar putih; bayang panjang berpusing ikut matahari. */
export const N0108BrassMarble: React.FC = () => <Gl font="geo" thin={0.19} thick={0.19} gap={48} ln={4.8} res={1.5} body={`${PIL}
void mainImage(out vec4 o,vec2 p){vec2 q=p*1.33-vec2(0,.02);float a=.25+.95*sin(TAU*T);vec2 ld=vec2(sin(a),.75*cos(a)*.6+.35);
vec2 w=p*1.2+vec2(.3,.1);float n=fbm(w*1.5);float v1=abs(fbm(w*1.3+n*1.9)-.5);float v2=abs(fbm(w*rot(.9)*2.4+n*2.4+6.)-.5);vec3 c=mix(vec3(.93,.92,.90),vec3(.82,.82,.83),smoothstep(.35,.75,n));c=mix(c,vec3(.50,.50,.54),smoothstep(.055,.0,v1)*.55);c=mix(c,vec3(.72,.60,.38),smoothstep(.022,.0,v2)*.55);c=mix(c,vec3(.64,.64,.67),smoothstep(.09,.0,v2)*.25);
vec2 tl=abs(fract(p*vec2(.5,.62)+vec2(.0,.5))-.5);float j=min((.5-tl.x)/.5,(.5-tl.y)/.62);c*=1.-.35*smoothstep(.006,.002,j);
float sh=0.;for(int i=1;i<12;i++){float k=float(i)/11.;float d=num(q+ld*.34*k).x;sh=max(sh,smoothstep(.012+.05*k,-.012-.03*k,d)*(1.-.35*k));}c*=1.-.62*sh*vec3(.92,.88,.80);c*=.93+.16*dot(p,ld*.5);
float d=num(q).x;c*=1.-.35*smoothstep(.05,0.,d)*step(0.,d);
if(d<.004){vec4 b=pil(q,.022);vec3 N=b.xyz;float br=ns(vec2(q.x*9.,q.y*420.))*.6+ns(vec2(q.x*26.,q.y*900.))*.4;vec3 T1=vec3(1,0,0);vec3 L=normalize(vec3(ld*1.2,1.1));vec3 Hh=normalize(L+vec3(0,0,1));float th=dot(Hh.xy,vec2(0,1))+.10*(br-.5)-.55*(q.y-.35*sin(TAU*T));float sp=exp(-th*th*14.);float ba=exp(-pow(q.y*1.3+.5*sin(TAU*T+q.x*.6)-.1,2.)*9.);vec3 m=mix(vec3(.50,.30,.07),vec3(.93,.70,.30),.35+.55*br);m+=vec3(1.,.86,.52)*(.42*sp+.30*ba)*(.7+.5*br);float eg=1.-N.z;m=mix(m,vec3(.36,.19,.03)+vec3(1.,.86,.5)*smoothstep(.0,.9,dot(N.xy,normalize(ld)))*1.35,smoothstep(.05,.45,eg));c=mix(c,m,smoothstep(.004,-.002,d));}
o=vec4(pow(c,vec3(1.05)),1);}`} />;
