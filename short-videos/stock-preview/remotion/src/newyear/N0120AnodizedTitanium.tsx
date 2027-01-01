import React from 'react';
import {TAU} from '../lib';
import {Gl, PIL, mix, mod} from './kit0104';
/** Titanium teranodai: warna haba ungu ke biru ke emas mengalir pada 2028 atas plat bermesin. */
export const N0120AnodizedTitanium: React.FC = () => <Gl font="geo" thin={0.22} thick={0.22} gap={46} ln={4.9} res={1.5} body={`${PIL}
vec3 heat(float h){h=fract(h)*5.;vec3 a=vec3(.82,.58,.16),b=vec3(.62,.12,.42),c=vec3(.20,.10,.72),d=vec3(.03,.42,.90),e=vec3(.10,.72,.70);return h<1.?mix(a,b,h):h<2.?mix(b,c,h-1.):h<3.?mix(c,d,h-2.):h<4.?mix(d,e,h-3.):mix(e,a,h-4.);}
void mainImage(out vec4 o,vec2 p){vec2 q=p*1.36;float d=num(q).x;vec2 L=vec2(cos(TAU*T),sin(TAU*T));
vec2 g=p*vec2(1.9,1.9)+vec2(.5*mod(floor(p.y*1.9),2.),0.);vec2 k=fract(g)-.5;vec2 id=floor(g);float r=length(k);float a=atan(k.y,k.x);float br=ns(vec2(r*120.,1.+h2(id)*50.))*.6+ns(vec2(r*260.,a*3.))*.4;float an=pow(abs(cos(a-TAU*T-h2(id)*6.28)),9.);vec3 c=vec3(.10,.11,.125)+vec3(.11,.12,.14)*br+vec3(.42,.46,.52)*an*(.35+.65*br)*smoothstep(.02,.16,r)*.75;c*=.72+.45*smoothstep(1.7,.0,length(p-vec2(-.5,.4)));
c*=1.-.70*smoothstep(.13,-.05,num(q+vec2(-.04,.055)).x);
if(d<.006){vec4 b=pil(q,.05);float hb=ns(vec2(q.x*5.,q.y*330.))*.6+ns(vec2(q.x*12.,q.y*700.))*.4;float h=q.x*.20+.13*sin(q.y*3.+TAU*T)+.07*fbm(q*3.)+b.w*1.1-T;vec3 m=heat(h)*(.42+.62*hb);float an2=exp(-pow(q.y-.30*q.x*sin(TAU*T)-.45*sin(TAU*T+1.),2.)*9.);m+=heat(h+.08)*an2*.85*(.5+.8*hb)+.20*an2*hb;float eg=1.-b.z;vec2 ld=normalize(vec2(-.5+.5*L.x,.8));m=mix(m,heat(h+.25)*.35+vec3(.95,.97,1.)*smoothstep(.1,.95,dot(b.xy,ld))*1.2,smoothstep(.06,.5,eg));c=mix(c,m,smoothstep(.005,-.002,d));}
vec2 bp=abs(abs(p)-vec2(1.62,.86));float bl=length(bp);if(bl<.055){float ba=atan(p.y-sign(p.y)*.86,p.x-sign(p.x)*1.62);float hx=cos(mod(ba,1.0472)-.5236)*length(abs(p)-vec2(1.62,.86));vec3 s=vec3(.34,.37,.41)*(.7+.6*dot(normalize(p-sign(p)*vec2(1.62,.86)+1e-4),vec2(-.5,.8))*smoothstep(.02,.05,bl));s=mix(s,vec3(.02),smoothstep(.028,.025,hx));c=mix(c,s,smoothstep(.055,.052,bl));}
o=vec4(pow(c,vec3(.72)),1);}`} />;
