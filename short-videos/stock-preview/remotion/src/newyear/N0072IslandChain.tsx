import React from 'react';
import {TAU} from '../lib';
import {Gl, mix} from './kit0104';
/** Empat pulau tropika berbentuk 2028, buih ombak berlapis dan awan lalu. */
export const N0072IslandChain: React.FC = () => <Gl font="round" thin={0.17} thick={0.17} gap={54} ln={5} res={1.4} body={`
void mainImage(out vec4 o,vec2 p){vec2 q=p*1.36-vec2(0,.02);float n=fbm(q*5.)-.5;float d=num(q).x+.10*n;
vec3 deep=vec3(.01,.16,.33),mid=vec3(.02,.47,.60),sh=vec3(.33,.86,.80);float w=ns(q*24.+.5*vec2(cos(TAU*T),sin(TAU*T)))*.5+ns(q*52.-.5*vec2(sin(TAU*T),cos(TAU*T)))*.5;
vec3 c=mix(sh,mid,smoothstep(.03,.17,d+.05*n));c=mix(c,deep,smoothstep(.15,.55,d+.25*(fbm(q*1.3+4.)-.5)));c+=.07*(w-.5);c+=.55*vec3(.9,1.,1.)*smoothstep(.72,.9,w)*smoothstep(.5,.0,abs(d-.25))*.3;
for(int i=0;i<3;i++){float f=fract(T*2.+float(i)/3.);float r=mix(.20,.025,f);float ln=abs(d-r+.018*sin(q.x*19.+q.y*15.)+.03*(ns(q*16.)-.5));c=mix(c,vec3(1.),smoothstep(.013*(1.-.3*f),.003,ln)*sin(f*3.1416)*(.5+.5*ns(q*40.)));}
vec3 sd=mix(vec3(.98,.90,.70),vec3(.86,.72,.48),ns(q*70.)*.5+smoothstep(.02,-.02,d)*.2);c=mix(c,sd*.8,smoothstep(.028,.012,d)*.6);c=mix(c,sd,smoothstep(.014,.004,d));
vec2 g=q*30.;vec2 i=floor(g);float tr=0.;float cv=0.;for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 k=i+vec2(x,y);vec2 e=g-k-.5-.55*(vec2(h2(k),h2(k+5.))-.5)*2.;e+=.05*vec2(sin(TAU*(2.*T+h2(k))),0.);float a=atan(e.y,e.x);float r=length(e);float s=smoothstep(.72,.55,r*(1.+.33*sin(a*7.+h2(k)*6.)));if(s>tr){tr=s;cv=h2(k+2.)+.5*dot(normalize(e+1e-3),vec2(-.6,.7));}}
float gr=smoothstep(-.022,-.034,d);vec3 gc=mix(vec3(.05,.22,.06),vec3(.36,.60,.15),sat(cv*.7+.2));c=mix(c,mix(vec3(.10,.24,.07),gc,tr),gr);c=mix(c,c*.7,smoothstep(.03,0.,abs(d+.03))*gr);
vec2 cw=p*1.15+vec2(.7*cos(TAU*T),.3*sin(TAU*T))+2.;float s1=fbm(cw+vec2(-.13,.15));c*=1.-.4*smoothstep(.56,.72,s1);float s2=fbm(cw);c=mix(c,vec3(1.),smoothstep(.57,.76,s2)*.9);o=vec4(pow(c,vec3(.9)),1);}`} />;
