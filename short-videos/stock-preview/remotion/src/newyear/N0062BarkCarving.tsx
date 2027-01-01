import React from 'react';
import {TAU} from '../lib';
import {Gl, clamp, mix} from './kit0104';
/** Cukil kayu: kulit pokok tua berukir 2028, bayang dedaun beralih. */
export const N0062BarkCarving: React.FC = () => <Gl font="block" thin={0.15} thick={0.15} gap={44} ln={4.9} res={1.5} body={`
void mainImage(out vec4 o,vec2 p){vec2 q=p*1.45-vec2(0,-.03);q+=.012*vec2(sin(q.y*9.),sin(q.x*7.));float d=num(q).x;
float tx=p.x/1.5;float in1=smoothstep(1.02,1.,abs(tx)+.03*sin(p.y*5.+sign(p.x))+.015*sin(p.y*13.));
float wr=.10*exp(-abs(d)*6.)*sign(d);float v=asin(clamp(tx,-.999,.999))*13.;
float n=fbm(vec2(v*.8,p.y*1.6))*3.2+.35*sin(p.y*7.+v);float ph=v+n+wr*9.;float rg=abs(fract(ph)-.5)*2.;
float li=.34+.30*tx+.10*sin(p.y*3.);float gap=ns(vec2(floor(ph)*3.7,p.y*3.5+h1(floor(ph))*9.));
float b=smoothstep(li-.03,li+.03,rg*(.72+.55*gap));float fine=abs(fract(ph*3.+n)-.5)*2.;b*=smoothstep(.10,.16,fine+.25*gap);
vec2 w=.05*vec2(cos(TAU*T),sin(TAU*T));vec2 lp=p*rot(.5)*1.5+w*2.;float lf=0.;for(int k=0;k<2;k++){vec2 g=lp*(1.7+float(k)*.9)+float(k)*4.;vec2 i=floor(g);vec2 f=(fract(g)-.5)*rot(h2(i)*6.3+.25*sin(TAU*(T+h2(i+3.))));float l=abs(f.y)*1.5-.20*(1.-pow(abs(f.x)*2.2,2.));lf=max(lf,smoothstep(.02,-.02,l)*step(.35,h2(i+7.)));}
vec3 dk=vec3(.10,.045,.02),lt=vec3(.93,.60,.28);vec3 c=mix(dk,lt,b);c=mix(c,mix(dk,vec3(.55,.27,.10),b),lf);
float cut=smoothstep(.006,-.006,d);float gr=step(.30,abs(fract(q.x*26.+.6*sin(q.y*8.)+2.*ns(q*3.))-.5)*2.);vec3 wd=mix(vec3(.86,.66,.40),vec3(1.,.90,.68),gr);wd=mix(wd,wd*vec3(.66,.52,.42),lf);float sh=smoothstep(.006,-.006,num(q+vec2(-.035,.035)).x);c=mix(c,mix(dk,wd,sh),cut);c=mix(c,dk,smoothstep(.022,.016,abs(d-.012)));
vec3 bg=vec3(.16,.36,.30);float s=abs(fract(p.y*13.+.5*sin(p.x*4.))-.5)*2.;bg=mix(vec3(.06,.16,.14),bg,smoothstep(.25,.3,s));c=mix(bg,c,in1);c=mix(c,dk,smoothstep(.02,.012,abs(abs(tx)+.03*sin(p.y*5.+sign(p.x))+.015*sin(p.y*13.)-1.01)));o=vec4(c,1);}`} />;
