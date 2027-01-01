import React from 'react';
import {H, TAU} from '../lib';
import {Gl, mix, mod} from './kit0104';
/** Teater bayang: 2028, bintang dan awan sebagai bayang pada skrin kain jingga, pelita bergoyang di belakang. */
export const N0181ShadowScreen: React.FC = () => <Gl font="geo" thin={0.095} thick={0.095} gap={46} ln={5} res={1.4} body={`
float st5(vec2 p,float r){float a=atan(p.x,p.y);float k=TAU/5.;a=mod(a+k*.5,k)-k*.5;vec2 q=length(p)*vec2(cos(a),abs(sin(a)));vec2 A=vec2(r,0),B=.42*r*vec2(cos(k*.5),sin(k*.5));vec2 e=B-A;vec2 w=q-A;return (w.x*e.y-w.y*e.x)/length(e);}
float cld(vec2 p){float d=length(p)-.13;d=min(d,length(p-vec2(.15,-.03))-.10);d=min(d,length(p+vec2(.15,.03))-.095);d=min(d,length(p-vec2(.06,.06))-.11);return max(d,-p.y-.09);}
void mainImage(out vec4 o,vec2 p){float a=TAU*T;vec2 L=vec2(.34*sin(a),.10*cos(a*2.)+.06);float fl=1.+.035*sin(a*7.)+.025*sin(a*11.+1.);
float sw=.012*sin(p.x*5.+a)*(.5+.5*p.y);vec2 w=p+vec2(sw,sw);float z=1.05+.05*sin(a);vec2 q=(w+L*.10)/z;vec3 c=mix(vec3(1.,.80,.42),vec3(.86,.34,.08),smoothstep(.0,1.75,length(w-L*.9)))*fl;c+=vec3(1.,.86,.52)*.55*exp(-dot(w-L*.9,w-L*.9)*3.2);
float wv=.035*sin(p.x*520.)*sin(p.y*520.);c*=.97+wv+.03*fbm(p*9.);
float m=num(q*1.64+vec2(0,.05)).x;float sh=smoothstep(.016,-.010,m);
for(int i=0;i<9;i++){float f=float(i);vec2 ps=vec2(-1.5+f*.375,.68+.13*sin(f*2.4));float zz=1.02+.13*h1(f)+.07*sin(a+f);vec2 u=(w+L*(.06+.14*h1(f+3.)))/zz-ps;u*=rot(.25*sin(a+f*1.3));float bl=.010+.016*h1(f+3.);float d=mod(f,3.)<2.?st5(u,.085+.03*h1(f+7.)):cld(u*1.3);sh=max(sh,smoothstep(bl,-bl,d)*.94);float str=max(abs(w.x+L.x*.1-ps.x*zz)-.0035,ps.y*zz+.03-w.y);sh=max(sh,smoothstep(.004,-.004,str)*.55);}
float gr=w.y+.72+.05*sin(w.x*3.)+.03*sin(w.x*7.+1.);sh=max(sh,smoothstep(.014,-.014,gr));for(int i=0;i<24;i++){float f=float(i);float x=-1.7+f*.148+.04*h1(f);vec2 u=w+L*.05-vec2(x,-.74+.05*sin(x*-3.));float ben=.06*sin(a+f*.7);u.x-=ben*u.y*u.y*6.;float H=.14+.12*h1(f+2.);float d=max(abs(u.x)-.010*(1.-u.y/H),max(u.y-H,-u.y-.05));sh=max(sh,smoothstep(.006,-.006,d));}
c=mix(c,vec3(.10,.025,.02),sh*.94);
float fr=max(abs(p.x)-1.60,abs(p.y)-.90);vec3 wd=mix(vec3(.20,.07,.03),vec3(.36,.14,.05),fbm(p*vec2(3.,40.)));wd+=vec3(.5,.22,.06)*smoothstep(.02,.0,abs(fr-.018))*.5;c*=1.-.5*smoothstep(-.10,0.,fr);c=mix(c,wd,smoothstep(-.003,.003,fr));
float cv=abs(p.x)-1.44-.05*sin(p.y*3.+a*.0)-.17*smoothstep(.2,-1.,-p.y)*0.;float cf=.5+.5*sin(p.x*74.+sin(p.y*3.)*1.5+.6*sin(a)*(.5-.5*p.y));vec3 cu=mix(vec3(.16,.01,.03),vec3(.56,.05,.09),cf);c=mix(c,cu,smoothstep(.0,.008,cv));o=vec4(c,1);}`} />;
