import React from 'react';
import {H, TAU} from '../lib';
import {Gl, mix, mod} from './kit0104';
/** Berlian bertatah rapat 2028 dengan rim platinum atas baldu hitam, kilau berkelip. */
export const N0104DiamondPave: React.FC = () => <Gl font="round" thin={0.24} thick={0.24} ln={4.6} res={1.5} body={`
void mainImage(out vec4 o,vec2 p){vec2 q=p*1.28;float d=num(q).x;vec2 L=vec2(sin(TAU*T),.5*cos(TAU*T));
float vn=ns(p*260.)*.5+ns(p*90.)*.5;vec3 c=vec3(.016,.013,.024)+vec3(.05,.035,.075)*vn*smoothstep(1.7,.1,length(p-vec2(.7*L.x,.5)));c*=1.-.75*smoothstep(.16,-.05,num(q+vec2(-.04,.06)).x);
if(d<.035){float rw=smoothstep(.035,.026,d);float e=sat(1.-abs(d+.0)/.03);vec2 g1=vec2(num(q+vec2(.006,0)).x-d,num(q+vec2(0,.006)).x-d)/.006;
if(d>-.028){float h=(d-.003)/.03;vec3 n=normalize(vec3(g1*h*1.3,1.));float s=dot(n.xy,normalize(vec2(-.5+.5*L.x,.9)));vec3 m=mix(vec3(.16,.17,.20),vec3(.95,.96,1.),smoothstep(-.3,.75,s+.35*sin(dot(q,vec2(9.,5.))+TAU*T)));m+=1.1*smoothstep(.9,1.,s);c=mix(c,m,rw);}
else{float S=17.;vec2 a=q*S;vec2 r=vec2(1.,1.732),h=r*.5;vec2 u=mod(a,r)-h,v=mod(a-h,r)-h;vec2 k=dot(u,u)<dot(v,v)?u:v;vec2 id=a-k;float l=length(k);float H=h2(floor(id*7.+.5));float H2=h2(floor(id*7.+9.5));
float an=atan(k.y,k.x)+H*6.28;float se=an/TAU*8.;float si=floor(se);float sf=abs(fract(se)-.5)*2.;vec3 m=vec3(.03,.035,.05);
if(l<.49){vec2 tl=vec2(H-.5,H2-.5)*.5+L*.55;float tb=.245*(.92+.16*sf);float fa;vec2 dir;if(l<tb){fa=.62+.9*dot(tl,normalize(vec2(.6,.8)));float f2=step(.5,fract(se*.5+l*3.))*.25;fa+=f2*sin(TAU*(2.*T+H*3.));}else{float ring=step(tb+.13,l);float a2=(si+.5+ring*.5*step(.5,fract(se)))/8.*TAU;dir=vec2(cos(a2),sin(a2));fa=.42+1.15*dot(dir,normalize(vec2(-.4,.8)+tl*1.7))*(ring>.5?1.:-.8);fa+=.35*(h1(si+H*40.+ring*9.)-.5);}
fa=pow(sat(fa),1.5);vec3 tint=.5+.5*cos(TAU*(vec3(0.,.33,.67)+H+si*.13+T+l));m=mix(vec3(.10,.12,.19),vec3(1.05,1.08,1.15),fa);m=mix(m,m*(.55+tint),.34*smoothstep(.2,.8,fa));m*=smoothstep(.49,.45,l);float tw=pow(max(0.,sin(TAU*(2.*T+H*7.+H2*3.))),14.);m+=tw*smoothstep(.28,0.,l)*1.7;vec2 ab=abs(k*rot(.4));m+=tw*.9*exp(-min(ab.x,ab.y)*40.)*exp(-l*5.)*step(.7,H2);}
else m+=.30*smoothstep(.06,.0,abs(length(k)-.56))*vec3(1.,1.02,1.1);
m*=.5+.5*smoothstep(-.028,-.05,d);c=m;}}
float fl=0.;for(int i=0;i<9;i++){float k=float(i);vec2 s=vec2(h1(k+2.)*3.8-1.9,h1(k+12.)-.5);float on=smoothstep(-.02,-.06,num(s).x)*pow(max(0.,sin(TAU*(T+h1(k+5.)))),22.);vec2 z=q-s;fl+=on*(exp(-abs(z.x)*70.)*exp(-abs(z.y)*7.)+exp(-abs(z.y)*70.)*exp(-abs(z.x)*7.)+.5*exp(-length(z)*26.));}c+=fl*vec3(.95,.97,1.);o=vec4(pow(c,vec3(.8)),1);}`} />;
