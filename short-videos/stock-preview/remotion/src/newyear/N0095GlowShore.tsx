import React from 'react';
import {TAU} from '../lib';
import {Gl, mix} from './kit0104';
/** Pantai tengah malam dari tebing: ombak biolum biru pecah, bintang di langit. */
export const N0095GlowShore: React.FC = () => <Gl res={1.25} body={`
void mainImage(out vec4 o,vec2 p){vec2 a=vec2(cos(TAU*T),sin(TAU*T));float hz=.42;vec3 c;
if(p.y>hz){float h=(p.y-hz)/(1.-hz);c=mix(vec3(.05,.13,.26),vec3(.008,.014,.05),h);vec2 g=p*58.;vec2 i=floor(g);float s=step(.965,h2(i));c+=s*smoothstep(.34,.0,length(fract(g)-.5-.5*(vec2(h2(i+3.),h2(i+8.))-.5)))*(.5+.5*sin(TAU*(2.*T+h2(i+1.)*9.)))*vec3(.8,.9,1.);float mw=exp(-pow((p.y-.75-.32*p.x)*3.2,2.));c+=mw*fbm(p*4.+2.)*vec3(.20,.24,.42)*.75;float m=.05*abs(sin(p.x*1.7+1.))+.04*abs(sin(p.x*4.3))+.02*ns(vec2(p.x*12.,0.));m*=.35+1.3*smoothstep(.7,-.6,p.x);c=mix(c,vec3(.015,.03,.07),1.-smoothstep(hz+m,hz+m+.004,p.y));}
else{float z=.42/(hz-p.y+.045);vec2 w=vec2(p.x*z*1.25,z*2.6);float sh=1.62+.20*sin(w.x*.8)+.08*sin(w.x*2.1+1.);float y=w.y;
float d=y-sh;float mv=.34*sin(TAU*T);float e=d-mv*smoothstep(3.,0.,d)*.5;
vec3 sea=mix(vec3(.008,.07,.15),vec3(.01,.03,.08),smoothstep(0.,5.,d));float r=ns(vec2(w.x*5.,y*16.)+a)*ns(vec2(w.x*11.,y*30.)-a.yx);sea+=vec3(.05,.20,.32)*r*.9;c=sea;
float gl=0.;for(int i=0;i<4;i++){float k=float(i);float f=fract(T*2.+k/4.);float yp=mix(4.6,.0,f);float n=.16*sin(w.x*1.3+k*2.)+.08*sin(w.x*3.1-k)+.14*(ns(vec2(w.x*3.,k*7.))-.5);float q=e-yp-n;float am=smoothstep(0.,.25,f)*(1.-smoothstep(.86,1.,f));float cr=exp(-abs(q)*mix(4.5,11.,f))*(.35+.65*ns(vec2(w.x*9.+k*3.,f*6.)));float tr=exp(-max(q,0.)*2.6)*step(0.,q)*fbm(vec2(w.x*6.,q*9.+k*5.))*.9;gl+=am*(cr*1.25+tr*1.5);}
c+=gl*vec3(.04,.55,1.)*1.1+pow(gl,3.)*vec3(.35,.5,.45)*.55;
float wet=smoothstep(.06,-.05,e+.03*sin(w.x*4.)+.03*(ns(w*vec2(6.,4.))-.5));vec3 sd=mix(vec3(.045,.055,.085),vec3(.10,.10,.13),ns(w*vec2(38.,46.)));float lp=exp(-abs(e+.02)*6.);sd+=vec3(.02,.30,.62)*lp*.55;vec2 sg=w*vec2(70.,60.);float sp=step(.97,h2(floor(sg)))*smoothstep(.34,.05,length(fract(sg)-.5))*exp(-abs(e)*1.6);sd+=sp*vec3(.2,.8,1.)*(.5+.5*sin(TAU*(3.*T+h2(floor(sg)+4.)*5.)));c=mix(c,sd,wet);float fo=exp(-abs(e)*26.)*(.6+.4*ns(vec2(w.x*16.,0.)));c+=fo*vec3(.25,.80,1.)*.8;}
o=vec4(pow(c,vec3(.72)),1);}`} />;
