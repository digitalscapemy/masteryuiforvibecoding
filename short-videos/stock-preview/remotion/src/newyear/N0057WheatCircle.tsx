import React from 'react';
import {TAU} from '../lib';
import {Gl, mix} from './kit0104';
/** Ladang gandum emas dari udara: 2028 sebagai tanaman rebah, gelombang angin menyapu. */
export const N0057WheatCircle: React.FC = () => <Gl font="geo" thin={0.2} thick={0.2} gap={46} ln={4.7} res={1.5} body={`
void mainImage(out vec4 o,vec2 p){vec2 q=p*1.3-vec2(0,.02);q+=.012*vec2(ns(p*9.),ns(p*9.+4.));vec2 nd=num(q);float d=nd.x;
float a=.35;vec2 r=rot(a)*p;float row=fract(r.y*17.);float st=ns(vec2(r.x*26.,r.y*190.))*.55+ns(vec2(r.x*60.,r.y*420.))*.45;
float wd=sin(TAU*(2.*T-dot(p,vec2(.55,.2)))+3.*fbm(p*1.6+.35*vec2(cos(TAU*T),sin(TAU*T))));wd=smoothstep(-.2,1.,wd);
vec3 c=mix(vec3(.50,.32,.06),vec3(.93,.70,.22),st);c=mix(c,vec3(1.,.88,.50),wd*.45*(.5+st));c*=.86+.14*smoothstep(0.,.25,row);
float tr=min(abs(r.y-.66),abs(r.y+.74));float tk=smoothstep(.012,.006,abs(tr-.022));c=mix(c,vec3(.34,.24,.08),tk*.8);
vec2 e=vec2(.01,0);vec2 gr=vec2(num(q+e.xy).x-num(q-e.xy).x,num(q+e.yx).x-num(q-e.yx).x);gr/=max(length(gr),1e-4);vec2 tg=vec2(-gr.y,gr.x);
float ly=ns(vec2(dot(q,tg)*7.,d*150.))*.6+ns(vec2(dot(q,tg)*14.,d*330.))*.4;float li=.5+.5*dot(tg,vec2(cos(TAU*T),sin(TAU*T)));vec3 f=mix(vec3(.60,.43,.15),vec3(.99,.88,.55),ly*.75+.25*li);f*=.9+.18*li;
float k=smoothstep(.006,-.006,d+.01*(ns(q*70.)-.5));float sh=smoothstep(.05,0.,-num(q+vec2(-.028,.034)).x)*k;f*=1.-.55*sh;c*=1.-.3*smoothstep(.04,0.,d)*(1.-k);c=mix(c,f,k);
float cs=fbm(p*.9+vec2(.5*cos(TAU*T),.35*sin(TAU*T))+5.);c*=mix(.62,1.08,smoothstep(.36,.58,cs));c*=1.1-.16*dot(p*vec2(.56,1.),p*vec2(.56,1.));o=vec4(pow(c,vec3(.92)),1);}`} />;
