import React from 'react';
import {TAU} from '../lib';
import {Gl, mix} from './kit0104';
/** Kaca fros dengan 2028 jernih; lampu bandar bokeh tajam melalui digit, kabur di luar. */
export const N0125FrostedPane: React.FC = () => <Gl font="round" thin={0.22} thick={0.22} gap={46} ln={4.9} res={1.25} body={`
vec3 ct(vec2 p,float bl){vec3 c=mix(vec3(.13,.09,.22),vec3(.02,.04,.13),smoothstep(-.5,.9,p.y));c+=vec3(.55,.22,.14)*.45*exp(-pow((p.y+.42)*2.3,2.));
for(int L=0;L<2;L++){float k=float(L);float s=3.1+k*1.5;vec2 g=p*s+vec2(k*3.7+.45*sin(TAU*T+k),k*2.1);vec2 i=floor(g);for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 v=i+vec2(x,y);float h=h2(v+k*11.);if(h<.34)continue;vec2 o=.5+.62*(vec2(h2(v+3.),h2(v+5.))-.5);float r=(.13+.17*h2(v+7.))*(1.+bl*.8);float d=length(g-v-o);float yy=(v.y+.5)/s;float on=(1.-.65*smoothstep(-.1,1.,yy))*(.6+.4*sin(TAU*(T*(1.+floor(h*3.))+h*9.)));vec3 cl=h<.62?vec3(1.,.66,.24):h<.76?vec3(1.,.28,.22):h<.90?vec3(.35,.72,1.):vec3(.75,1.,.72);float w=mix(.03,.24,bl);float dk=smoothstep(r+w*.5,r-w,d)*(.72+.45*smoothstep(r*.6,r,d)*(1.-bl));c+=cl*dk*on*(.80-.1*k)*(1.-.35*bl);}}return c;}
void mainImage(out vec4 o,vec2 p){vec2 q=p*1.36;float d=num(q).x;float fz=ns(p*150.)*.5+ns(p*330.)*.5;vec2 j=(vec2(ns(p*75.),ns(p*75.+9.))-.5)*.05;
vec3 f=ct(p+j,1.)*.86+vec3(.115,.13,.17)*(.72+.5*fz);f+=.05*smoothstep(1.4,0.,length(p-vec2(-.9,.7)));
vec3 cl=ct(p*.96,0.)*1.25;float k=smoothstep(.004,-.004,d);
vec2 g=p*vec2(13.,10.);vec2 gi=floor(g);float h=h2(gi);float run=step(.80,h);vec2 dc=vec2(.5+.3*(h2(gi+4.)-.5),.5+.3*(h2(gi+6.)-.5));vec2 e=(fract(g)-dc)*vec2(1.,1.25);float r=.11+.20*h2(gi+2.);float dr=length(e);float drm=step(h,.30)*(1.-k)*smoothstep(r,r-.05,dr);vec3 dv=ct(p*.96-e*.55,0.)*1.1+.35*smoothstep(.09,.03,length(e-vec2(-.35,.4)*r))+.12*smoothstep(0.,-r,e.y);f=mix(f,dv,drm);
float u=p.x*24.;float ui=floor(u);if(h1(ui+3.)>.80&&d>.0){float f2=fract(T+h1(ui));float hy=1.1-2.3*f2;float ux=fract(u)-.5+.12*sin(p.y*22.+ui);float tr=smoothstep(.20,.10,abs(ux))*smoothstep(hy-.01,hy+.02,p.y)*smoothstep(hy+.95,hy,p.y);f=mix(f,ct(p*.96,.25),tr*.85);float hd=length(vec2(ux/24.,(p.y-hy)*.8));f=mix(f,ct(p*.96-vec2(ux*.03,0.),0.)*1.2+.25*smoothstep(.006,.0,length(vec2(ux/24.+.004,(p.y-hy)*.8-.006))),smoothstep(.0125,.009,hd));}
vec3 c=mix(f,cl,k);float ed=abs(d);float s=dot(normalize(vec2(num(q+vec2(.01,0)).x-d,num(q+vec2(0,.01)).x-d)+1e-5),vec2(-.6,.8));c+=smoothstep(.014,.0,ed)*(.20+.55*max(s,0.)*(.6+.4*sin(TAU*T+q.x)))*vec3(.85,.93,1.);c*=1.-.25*smoothstep(.03,0.,-d)*k;o=vec4(pow(c,vec3(.86)),1);}`} />;
