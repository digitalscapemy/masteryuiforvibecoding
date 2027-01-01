import React from 'react';
import {TAU} from '../lib';
import {Gl, PIL, mix} from './kit0104';
/** Keluli Damascus beralun 2028 dengan kilau bergerak atas kulit coklat berjahit. */
export const N0126DamascusSteel: React.FC = () => <Gl font="block" thin={0.21} thick={0.21} gap={48} ln={4.95} res={1.5} body={`${PIL}
void mainImage(out vec4 o,vec2 p){vec2 q=p*1.38;float d=num(q).x;
vec2 i=floor(p*26.),f=fract(p*26.);float m1=9.,m2=9.;for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 g=vec2(x,y);float l=length(g+vec2(h2(i+g),h2(i+g+5.))-f);if(l<m1){m2=m1;m1=l;}else if(l<m2)m2=l;}float pb=smoothstep(.0,.22,m2-m1);vec3 c=mix(vec3(.10,.042,.018),vec3(.38,.19,.095),pb*(.5+.5*fbm(p*3.)));c+=.05*smoothstep(.5,.1,m1);c*=.7+.55*exp(-dot(p-vec2(-.5+.3*sin(TAU*T),.4),p-vec2(-.5+.3*sin(TAU*T),.4))*.6);
float bx2=max(abs(p.x)-1.66,abs(p.y)-.88);float sl=abs(bx2);float al=abs(p.x)-1.66>abs(p.y)-.88?p.y:p.x;float st=smoothstep(.011,.007,sl)*smoothstep(.36,.30,abs(fract(al*15.)-.5));c*=1.-.45*smoothstep(.030,.008,sl);c=mix(c,vec3(.86,.70,.45)*(.7+.5*smoothstep(-.01,.01,bx2)),st);
c*=1.-.72*smoothstep(.13,-.05,num(q+vec2(-.04,.055)).x);
if(d<.006){vec4 b=pil(q,.045);vec2 w=q*vec2(1.6,2.2);float n=fbm(w*1.6+1.7*vec2(fbm(w*1.2+2.),fbm(w*1.2+8.))+.10*vec2(cos(TAU*T),sin(TAU*T)));float l=sin(n*64.+q.y*7.);float l2=sin(n*131.+q.x*3.);float pt=smoothstep(-.35,.45,l)*.75+.25*smoothstep(-.2,.6,l2);float br=ns(vec2(q.x*240.,q.y*9.))*.5+ns(vec2(q.x*90.,q.y*4.))*.5;vec3 m=mix(vec3(.13,.14,.16),vec3(.66,.69,.74),pt)*(.72+.4*br);
float sw=q.x*.9+q.y*.55-2.9*sin(TAU*T);m+=vec3(.55,.60,.68)*exp(-sw*sw*2.2)*(.25+.75*pt);m+=vec3(.20,.22,.26)*exp(-pow(q.y*2.-.6*sin(TAU*T+q.x),2.));float eg=1.-b.z;float s=dot(b.xy,normalize(vec2(-.5,.8)));m=mix(m,vec3(.22,.24,.28)+vec3(.85,.90,1.)*smoothstep(.1,.9,s),smoothstep(.05,.4,eg));c=mix(c,m,smoothstep(.005,-.002,d));}
o=vec4(pow(c,vec3(.80)),1);}`} />;
