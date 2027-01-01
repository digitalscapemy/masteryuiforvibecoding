import React from 'react';
import {TAU} from '../lib';
import {Gl, mix, mod} from './kit0104';
/** Lapisan tule lut sinar berpusar lembut dari pusat, lipatan lilac dan perak seperti gaun dari atas. */
export const N0185TulleSwirl: React.FC = () => <Gl res={1.5} body={`
void mainImage(out vec4 o,vec2 p){float a=TAU*T;vec2 q=p-vec2(.0,.0);float r=length(q),th=atan(q.y,q.x);vec3 c=mix(vec3(.25,.19,.40),vec3(.13,.10,.26),smoothstep(0.,2.,r));
for(int i=0;i<7;i++){float k=float(i);float n=7.+k*2.;float tw=th+(.55+.10*k)*log(r+.10)*(mod(k,2.)<1.?1.:-.8)+.16*sin(a+k*.9)+k*.7;float ph=n*tw-a*(mod(k,2.)<1.?1.:-1.);float R=.46+.24*k+.045*sin(ph)+.03*sin(ph*2.+1.)+.03*sin(a+k);float f=.5+.5*sin(ph+1.2*sin(r*3.+k));float d=smoothstep(.012,-.006,r-R)*smoothstep(.06,.20,r);
vec2 m=vec2(tw*n*3.,r*64.);float mesh=.72+.28*(smoothstep(.5,.95,abs(sin(m.x*3.)))+smoothstep(.5,.95,abs(sin(m.y*2.))))*.5;vec3 k1=mix(vec3(.60,.45,.88),vec3(.98,.95,1.),pow(f,2.6));k1=mix(k1,vec3(.80,.84,.95),.22*k/6.);float al=(.10+.34*pow(f,2.)+.16*smoothstep(R-.20,R,r))*d*mesh;c=mix(c,k1,al);float hem=smoothstep(.010,.0,abs(r-R+.008))*smoothstep(.06,.20,r);c+=vec3(.72,.64,.90)*hem*.42*(.4+.6*f);
c*=1.-.22*smoothstep(.10,.0,r-R)*smoothstep(-.001,.004,r-R);}
float gl=pow(ns(vec2(th*34.,r*40.)+7.),24.)*3.;gl*=.5+.5*sin(a*2.+ns(p*19.)*18.);c+=vec3(1.,.96,1.)*max(gl,0.);
float ce=smoothstep(.20,.03,r);c=mix(c,vec3(.95,.91,1.),ce*.55);c+=vec3(.55,.42,.80)*.30*exp(-r*r*3.);c*=1.05-.16*r*r*.5;o=vec4(c,1);}`} />;
