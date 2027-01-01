import React from 'react';
import {TAU} from '../lib';
import {Gl, mix, mod} from './kit0104';
/** Motif batik penuh bingkai: percikan soga dan putih lilin mengembang atas nila, garis retak lilin halus. */
export const N0193BatikBurst: React.FC = () => <Gl res={1.4} body={`
vec4 burst(vec2 p,float R,float k,float ph){float r=length(p),a=atan(p.y,p.x);float e=.80+.20*sin(TAU*T+ph);float n=k;float s=TAU/n;float af=mod(a+s*.5,s)-s*.5;float w=0.,g=0.,b=0.;
for(int i=0;i<4;i++){float f=float(i);float rr=R*e*(.26+.225*f);float off=mod(f,2.)*s*.5;float aa=mod(a+off+s*.5,s)-s*.5;vec2 q=vec2(r-rr,aa*rr);float L=R*(.10+.012*f);float pet=length(q*vec2(1./L,2.5/L))-1.;float y=q.x/L;pet=max(abs(q.y)-.38*L*(1.-y*y*.8)*(1.-.35*y),abs(q.x)-L)/L;w=max(w,smoothstep(.10,.0,abs(pet)-.07)*step(r,R*1.2));g=max(g,smoothstep(.05,-.05,pet+.12));b=max(b,smoothstep(.10,-.05,(abs(q.y)-.06*L)/L+max(0.,abs(y)-.45)*2.));}
float dr=R*e*1.06;float n2=n*2.;float s2=TAU/n2;float a2=mod(a+s2*.5,s2)-s2*.5;float dt=length(vec2(r-dr,a2*dr))-R*.030;w=max(w,smoothstep(.004,-.004,dt));float cr=abs(r-R*.10*e)-.006;w=max(w,smoothstep(.004,-.002,cr));g=max(g,smoothstep(.004,-.004,r-R*.065*e));return vec4(w,g,b,r/R);}
void mainImage(out vec4 o,vec2 p){vec2 wp=p+.010*vec2(fbm(p*5.),fbm(p*5.+9.));float w=0.,g=0.,b=0.,m=9.;
vec2 C[7];C[0]=vec2(-.95,.18);C[1]=vec2(.18,-.28);C[2]=vec2(1.20,.34);C[3]=vec2(-.28,.88);C[4]=vec2(-1.60,-.80);C[5]=vec2(1.32,-.86);C[6]=vec2(-.62,-.86);
for(int i=0;i<7;i++){float f=float(i);float R=i==0?.56:i==1?.62:i==2?.56:i==3?.42:i==4?.46:i==5?.48:.34;vec2 q=(wp-C[i])*rot((mod(f,2.)<1.?1.:-1.)*TAU*T/(12.+2.*mod(f,3.))+f);if(length(q)<R*1.5){vec4 v=burst(q,R,12.+2.*mod(f,3.),f*.9);w=max(w,v.x);g=max(g,v.y);b=max(b,v.z*v.y);}m=min(m,length(q)/R);}
float isn=smoothstep(1.10,1.24,m);vec2 iq=wp*8.5;vec2 ii=floor(iq),fi=fract(iq)-.5;float pr=mod(ii.x+ii.y,2.);vec2 u=fi*rot(pr*1.5708+.35*sin(TAU*T+ii.x*.6));float lf=max(abs(u.y)-.15*(1.-u.x*u.x*6.5),abs(u.x)-.38);w=max(w,isn*smoothstep(.05,.0,abs(lf)-.028));g=max(g,isn*smoothstep(.0,-.05,lf));w=max(w,isn*smoothstep(.02,-.02,length(abs(fi)-.5)-.07));
vec3 nil=mix(vec3(.030,.055,.17),vec3(.07,.13,.33),fbm(p*3.));vec3 sog=mix(vec3(.46,.20,.055),vec3(.74,.38,.12),fbm(p*6.+4.));vec3 c=mix(nil,sog,g);c=mix(c,vec3(.19,.075,.03),b*.75);c=mix(c,vec3(.97,.91,.77),w);
float ck=abs(ns(p*3.2+fbm(p*6.)*1.6)-.5);float ck2=abs(ns(p*6.+30.+fbm(p*9.)*1.4)-.5);float cr=smoothstep(.013,.0,ck)*.8+smoothstep(.012,.0,ck2)*.45;c=mix(c,c*vec3(.40,.44,.62),cr*(.25+.75*max(w,g)));c*=.93+.07*sin(p.x*900.)*sin(p.y*900.);float li=.5+.5*sin(p.x*1.7+p.y*1.1-TAU*T);c*=.86+.24*li;o=vec4(c,1);}`} />;
