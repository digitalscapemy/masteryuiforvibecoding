import React from 'react';
import {H, TAU} from '../lib';
import {Gl, mix, mod} from './kit0104';
/** Kain sutera merah delima penuh bingkai beralun, 2028 emas bercetak dan lipatan berkilau. */
export const N0172SilkBanner: React.FC = () => <Gl font="geo" thin={0.088} thick={0.088} gap={48} ln={5} res={1.5} body={`
float hh(vec2 q){return .15*sin(q.x*2.3-TAU*T+q.y*1.5)+.070*sin(q.x*4.1+q.y*2.9-TAU*T*2.+1.)+.030*sin(q.x*8.3-q.y*5.1-TAU*T*2.)+.012*sin(q.x*15.+q.y*7.+TAU*T*3.);}
void mainImage(out vec4 o,vec2 p){float e=.006,h=hh(p);vec2 g=vec2(hh(p+vec2(e,0))-h,hh(p+vec2(0,e))-h)/e;vec2 q=p-g*.075;vec3 n=normalize(vec3(-g*1.5,1.));vec3 L=normalize(vec3(-.55,.65,.62));float df=max(dot(n,L),0.);vec3 H=normalize(L+vec3(0,0,1));float sp=pow(max(dot(n,H),0.),26.);float an=pow(max(0.,1.-abs(dot(normalize(vec2(g.x,.3)),vec2(.72,.69)))),3.);
vec2 m=num(q*1.30);float gd=smoothstep(.006,-.006,m.x);gd=max(gd,smoothstep(.006,-.006,abs(m.x-.045)-.007));vec2 dq=vec2(mod(q.x+q.y,.30)-.15,mod(q.x-q.y,.30)-.15);float dm=smoothstep(.006,-.004,max(abs(dq.x),abs(dq.y))-.022)*smoothstep(.10,.14,m.x);
vec3 rb=mix(vec3(.24,.0,.05),vec3(.88,.05,.14),df);rb+=vec3(1.,.42,.44)*sp*.62+vec3(.55,.06,.12)*an*.6;vec3 gl=mix(vec3(.42,.22,.04),vec3(1.,.79,.32),smoothstep(.15,1.,df));gl+=vec3(1.,.93,.66)*sp*.95;vec3 k=mix(rb,gl,max(gd,dm*.42));k*=.95+.05*sin(q.y*900.);k*=1.+.03*sin(q.x*1100.);k*=.98+1.1*h;o=vec4(k,1);}`} />;
