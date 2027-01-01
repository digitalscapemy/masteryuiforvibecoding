import React from 'react';
import {TAU} from '../lib';
import {Gl, mix} from './kit0104';
/** Opal berapi ditatah 2028 dengan garis emas dalam kayu eboni; warna api bergerak. */
export const N0122OpalInlay: React.FC = () => <Gl font="geo" thin={0.23} thick={0.23} gap={44} ln={4.9} res={1.4} body={`
vec3 hu(float h){return .5+.5*cos(TAU*(h+vec3(0.,.33,.67)));}
vec2 vr(vec2 p){vec2 i=floor(p),f=fract(p);float m=9.;vec2 b;for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 g=vec2(x,y);vec2 o=vec2(h2(i+g),h2(i+g+9.));float d=length(g+o-f);if(d<m){m=d;b=i+g;}}return b;}
void mainImage(out vec4 o,vec2 p){vec2 q=p*1.36;float d=num(q).x;
float y=p.y*2.6;float gr=ns(vec2(p.x*3.+.6*fbm(p*2.),p.y*64.))*.6+ns(vec2(p.x*9.,p.y*190.))*.4;vec3 c=mix(vec3(.022,.014,.012),vec3(.115,.070,.052),gr);c+=vec3(.16,.10,.07)*pow(gr,4.)*.6;c*=.6+.75*exp(-dot(p-vec2(-.6,.5),p-vec2(-.6,.5))*.55);
if(d<.04){if(d>-.004){float h=(d-.018)/.022;vec2 g=vec2(num(q+vec2(.006,0)).x-d,num(q+vec2(0,.006)).x-d)/.006;float s=dot(normalize(vec3(g*h,.8)),normalize(vec3(-.5+.5*sin(TAU*T),.8,.7)));vec3 au=mix(vec3(.34,.17,.03),vec3(1.,.80,.38),smoothstep(-.1,.95,s));au+=vec3(1.,.95,.75)*smoothstep(.93,1.,s);c=mix(c,au,smoothstep(.04,.034,d));c*=1.-.6*smoothstep(.008,-.004,d);}
else{vec3 m=mix(vec3(.62,.74,.80),vec3(.90,.86,.84),fbm(q*3.));for(int i=0;i<3;i++){float k=float(i);vec2 v=vr((q+.05*k)*(7.+6.*k)+vec2(k*9.)+.35*vec2(fbm(q*5.+k),fbm(q*5.+k+7.)));float a=h2(v)*TAU;float vis=pow(.5+.5*cos(a+TAU*T+dot(q,vec2(1.3,.7))+k),3.);float stp=.75+.25*sin(dot(q,vec2(cos(a),sin(a)))*120.);vec3 f=hu(h2(v+3.)*.85+.1*sin(TAU*T)+.05*k);f=f*f*1.5;m=mix(m,f*stp,vis*(.72-.14*k));}
m*=.82+.3*smoothstep(-.115,-.0,-abs(d+.06));float s2=smoothstep(.10,.02,abs(dot(q,vec2(.5,.86))-.28-.5*sin(TAU*T)))*.18;m+=s2;m*=1.-.5*smoothstep(-.03,-.004,d);c=m;}}
else c*=1.-.5*smoothstep(.09,.04,d);o=vec4(pow(c,vec3(.78)),1);}`} />;
