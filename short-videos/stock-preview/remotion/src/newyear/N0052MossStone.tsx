import React from 'react';
import {TAU} from '../lib';
import {Gl, mix} from './kit0104';
/** Lumut timbul berbulu di atas batu sungai, cahaya celah daun lalu perlahan. */
export const N0052MossStone: React.FC = () => <Gl font="round" thin={0.23} thick={0.23} ln={4.5} res={1.25} body={`
float ms(vec2 q,float d){float f=.5*ns(q*26.)+.3*ns(q*58.)+.2*ns(q*120.);float b=sat(-(d+.03*(ns(q*14.)-.5))/.13);return b>0.?.11*sqrt(1.-(1.-b)*(1.-b))+.035*f*smoothstep(0.,.3,b):0.;}
float rk(vec2 q){return .16*fbm(q*1.7+3.)+.035*fbm(q*9.);}
void mainImage(out vec4 o,vec2 p){vec2 q=p*1.25-vec2(0,-.04);float d=num(q).x;vec2 e=vec2(.005,0);float m=ms(q,d),h=rk(q)+m;
vec3 n=normalize(vec3(h-rk(q+e.xy)-ms(q+e.xy,num(q+e.xy).x),h-rk(q+e.yx)-ms(q+e.yx,num(q+e.yx).x),e.x*1.5));
vec3 l=normalize(vec3(-.55,.6,.6));float k=smoothstep(.0,.03,m);
vec3 st=mix(vec3(.20,.21,.21),vec3(.47,.46,.42),fbm(q*4.));st=mix(st,vec3(.62,.60,.50),smoothstep(.62,.75,ns(q*7.+4.))*.5);st=mix(st,vec3(.30,.36,.22),smoothstep(.5,.75,fbm(q*2.+8.))*.7);
vec3 g=mix(vec3(.10,.20,.03),vec3(.42,.62,.11),ns(q*58.)*.6+ns(q*15.)*.5);g=mix(g,vec3(.70,.80,.25),smoothstep(.75,.95,ns(q*120.))*.6);
vec3 c=mix(st,g,k);float df=max(dot(n,l),0.);vec2 w=p+.05*vec2(cos(TAU*T),sin(TAU*T));
float lg=smoothstep(.42,.62,fbm(w*1.9+vec2(.5*sin(TAU*T),.3*cos(TAU*T))+2.));
float sh=smoothstep(.10,-.05,num(q+vec2(.05,-.06)).x)*(1.-k);c*=(.26+.5*df)+lg*vec3(1.,.92,.66)*(.15+1.15*df);c*=1.-.6*sh;
vec2 gd=q*17.;vec2 i=floor(gd);float hh=h2(i);vec2 f=fract(gd)-.5-.6*(vec2(hh,h2(i+5.))-.5);float dr=length(f);float on=step(.8,h2(i+2.))*k;c=mix(c,c*.5+.25,on*smoothstep(.13,.11,dr)*.6);c+=on*(1.3*smoothstep(.045,.02,length(f-vec2(-.04,.04)))+.5*smoothstep(.03,.0,abs(dr-.1))*step(f.y,0.))*(.55+.45*sin(TAU*(2.*T+hh*7.)));
c*=1.15-.28*dot(p*vec2(.56,1.),p*vec2(.56,1.));o=vec4(pow(c,vec3(.78)),1);}`} />;
