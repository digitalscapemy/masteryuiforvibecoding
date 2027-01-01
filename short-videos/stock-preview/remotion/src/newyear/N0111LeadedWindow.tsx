import React from 'react';
import {TAU} from '../lib';
import {Gl, mix} from './kit0104';
/** Tingkap kaca warna berpalang timah: 2028 ambar antara kepingan biru dan rubi, cahaya pagi beralih. */
export const N0111LeadedWindow: React.FC = () => <Gl font="geo" thin={0.2} thick={0.2} gap={44} ln={4.9} res={1.4} body={`
vec4 vo(vec2 p){vec2 i=floor(p),f=fract(p);vec2 mg,mr;float md=8.;for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 g=vec2(x,y);vec2 o=vec2(h2(i+g),h2(i+g+17.3))*.8+.1;vec2 r=g+o-f;float d=dot(r,r);if(d<md){md=d;mr=r;mg=g;}}float e=8.;for(int y=-2;y<3;y++)for(int x=-2;x<3;x++){vec2 g=mg+vec2(x,y);vec2 o=vec2(h2(i+g),h2(i+g+17.3))*.8+.1;vec2 r=g+o-f;if(dot(mr-r,mr-r)>.00001)e=min(e,dot(.5*(mr+r),normalize(r-mr)));}return vec4(i+mg,e,md);}
void mainImage(out vec4 o,vec2 p){vec2 q=p*1.36;float d=num(q).x;bool in1=d<0.;vec4 v=vo(in1?q*vec2(3.3,3.3)+40.:p*2.35+7.);float id=h2(v.xy),id2=h2(v.xy+5.);float ed=v.z/(in1?4.49:2.35);
vec3 a;if(in1)a=mix(vec3(1.,.62,.06),vec3(1.,.86,.28),id);else{a=id<.34?vec3(.03,.20,.72):id<.58?vec3(.02,.46,.62):id<.74?vec3(.68,.03,.12):id<.88?vec3(.36,.07,.55):vec3(.06,.50,.22);a=mix(a,a*1.7+.03,id2*.5);}
float tx=ns(p*34.+id*40.)*.5+ns(p*11.+id*9.)*.5;vec2 L=vec2(1.25*sin(TAU*T),.35+.45*cos(TAU*T));float lg=.38+1.25*exp(-dot((p-L)*vec2(.62,.9),(p-L)*vec2(.62,.9))*1.25);float ray=.85+.25*sin(atan(p.y-1.6,p.x+.6*sin(TAU*T))*26.)*.5;
vec3 c=a*lg*ray*(.72+.55*tx)*(.82+.36*id2);c+=a*.25*pow(tx,4.);c+=vec3(1.,.95,.8)*.16*smoothstep(.80,.93,ns(p*48.+id*7.))*lg;
float ld=min(ed,abs(d)*.95)-(abs(d)*.95<ed?.013:.0095);float fr=min(1.-abs(p.y)-.028,1.778-abs(p.x)-.028);float bar=min(abs(fract(p.x/1.19+.5)-.5)*1.19-.011,abs(abs(p.y)-.76)-.011);ld=min(ld,fr);if(!in1)ld=min(ld,bar);
float m=smoothstep(.003,-.003,ld);float hl=smoothstep(-.012,-.002,ld);vec3 le=mix(vec3(.035,.036,.042),vec3(.16,.165,.18),hl*(.5+.5*sin(p.x*20.+p.y*26.)));c=mix(c,le,m);c=mix(c,c*.55,smoothstep(.016,0.,ld)*(1.-m)*.6);o=vec4(pow(c,vec3(.8)),1);}`} />;
