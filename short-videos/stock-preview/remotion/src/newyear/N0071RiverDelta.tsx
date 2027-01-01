import React from 'react';
import {TAU} from '../lib';
import {Gl, mix} from './kit0104';
/** Hutan hujan dari udara: sungai berkilau berliku membentuk 2028. */
export const N0071RiverDelta: React.FC = () => <Gl font="script" thin={0.13} thick={0.17} gap={30} ln={4.7} res={1.4} body={`
float can(vec2 p){vec2 g=p*15.;float h=0.;vec2 i=floor(g);for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 c=i+vec2(x,y);vec2 o=vec2(h2(c),h2(c+7.3));float r=length(g-c-o);h=max(h,(1.-r*.95)*(.6+.5*h2(c+3.)));}return h;}
void mainImage(out vec4 o,vec2 p){vec2 q=p*1.3-vec2(0,.05);q+=.035*(vec2(fbm(q*2.6),fbm(q*2.6+9.))-.5);vec2 nd=num(q);float d=nd.x;float m=abs(q.y+.70+.10*sin(q.x*1.7+.6)+.03*sin(q.x*4.1))-.075-.02*sin(q.x*2.3);float l1=max(abs(q.x+1.72+.2*(q.y+.6)+.05*sin(q.y*9.))-.045,max(q.y+.45,-q.y-.72));float l2=max(abs(q.x-1.55-.5*(q.y+.5)-.04*sin(q.y*9.))-.045,max(q.y+.45,-q.y-.75));d=smin(d,smin(m,min(l1,l2),.06),.05);
float h=can(p)+.3*ns(p*60.);float hs=can(p+vec2(-.012,.014))+.3*ns((p+vec2(-.012,.014))*60.);float li=sat(.55+(h-hs)*2.4);
float kind=h2(floor(p*15.+.5));vec3 g=mix(vec3(.03,.13,.05),vec3(.16,.38,.09),h*.9);g=mix(g,g*vec3(1.5,1.15,.5),smoothstep(.5,.8,fbm(p*2.2+3.))*.7);g*=.45+1.0*li;
float edge=smoothstep(.055,.005,d);vec3 c=mix(g,vec3(.62,.50,.28)*(.8+.4*ns(p*50.)),edge*.85);c*=1.-.45*smoothstep(.10,.0,d)*step(.03,d);
float u=nd.y*9.+q.x*2.;float fl=ns(vec2(d*30.,0.)+q*13.+.6*vec2(cos(TAU*T),sin(TAU*T)));float rp=sin((q.x*.8+q.y*.3)*38.+fl*5.-TAU*3.*T);
vec3 wa=mix(vec3(.16,.42,.42),vec3(.03,.20,.27),smoothstep(0.,-.07,d));float gl=exp(-pow(length(p-vec2(1.5*sin(TAU*T),.15+.35*cos(TAU*T)))*1.15,2.));wa+=vec3(.95,.90,.70)*gl*(.55+.45*rp)*.85;wa+=.06*rp;c=mix(c,wa,smoothstep(.008,-.004,d));
float cl=fbm(p*1.1+vec2(.6*cos(TAU*T),.25*sin(TAU*T))+11.);c*=mix(.55,1.05,smoothstep(.62,.45,cl));c=mix(c,vec3(.93,.96,.95),smoothstep(.60,.80,fbm(p*1.1+vec2(.6*cos(TAU*T),.25*sin(TAU*T))+11.+vec2(.09,-.09)))*.85);o=vec4(pow(c,vec3(.68)),1);}`} />;
