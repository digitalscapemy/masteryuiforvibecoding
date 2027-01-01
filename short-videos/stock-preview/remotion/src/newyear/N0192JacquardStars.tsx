import React from 'react';
import {TAU} from '../lib';
import {Gl, mix, mod} from './kit0104';
/** Kain jacquard penuh bingkai: bintang lapan penjuru bertukar arah antara hijau zamrud dan benang emas. */
export const N0192JacquardStars: React.FC = () => <Gl res={1.5} body={`
float s8(vec2 p,float r,float m){p=abs(p);if(p.y>p.x)p=p.yx;float a=atan(p.y,p.x);float l=length(p);float k=mix(1.,m,abs(a)/(TAU/16.)>1.?2.-a/(TAU/16.):a/(TAU/16.));return l-r*mix(1.,m,1.-abs(1.-a/(TAU/16.)));}
void mainImage(out vec4 o,vec2 p){float a=TAU*T;float h=.5*sin(p.x*1.9+p.y*1.1-a)+.25*sin(p.x*3.3-p.y*1.9+a+1.);float hx=.5*1.9*cos(p.x*1.9+p.y*1.1-a)+.25*3.3*cos(p.x*3.3-p.y*1.9+a+1.);vec2 q=(p+.018*vec2(h,hx*.4))*1.55+vec2(.31,.0);float S=.62;
vec2 ng=vec2(96.);vec2 th=q*ng;q=(floor(th)+.5)/ng;vec2 id=floor(q/S);vec2 f=q-(id+.5)*S;float ck=mod(id.x+id.y,2.);float ph=sin(a-(id.x*.7+id.y*.5)*0.-length(vec2(id))*.0+ck*3.14159);float dir=(ck<1.?1.:-1.);f*=rot(dir*a/8.);
float d=s8(f,.285+.015*ph,.56);float g=smoothstep(.004,-.004,d);float d2=s8(f*rot(.3927),.20+.012*ph,.55);g=mix(g,0.,smoothstep(.004,-.004,d2));float d3=s8(f,.125,.58);g=mix(g,1.,smoothstep(.004,-.004,d3));g=mix(g,0.,smoothstep(.004,-.004,length(f)-.035));g=max(g,smoothstep(.004,-.004,abs(d-.030)-.005));
vec2 cf=q-floor(q/S+.5)*S;float c4=abs(cf.x)+abs(cf.y)-.085-.01*ph;g=max(g,smoothstep(.004,-.004,c4)*(1.-smoothstep(.004,-.004,c4+.045)));
vec2 w=fract(th);float ov=mod(floor(th.x)+floor(th.y)*(g>.5?2.:3.),g>.5?5.:4.)<1.?1.:0.;float tx=g>.5?w.y:w.x;float thr=.58+.42*sin(tx*3.14159);thr*=g>.5?.86+.14*sin(w.x*6.28+w.y*3.):.86+.14*sin(w.y*6.28+w.x*3.);
float li=.5+.5*(hx*.62);float sh=g>.5?pow(sat(li),2.2):pow(sat(1.-li*.8),1.6);vec3 gr=mix(vec3(.005,.10,.07),vec3(.05,.42,.29),sh);vec3 go=mix(vec3(.42,.26,.05),vec3(1.,.84,.44),sh);go+=vec3(1.,.95,.72)*pow(sat(li),9.)*.5;vec3 c=mix(gr,go,g);c=mix(c,mix(go*.55,gr*1.5,g),ov*.34);c*=thr;c*=1.08-.13*dot(p*.6,p*.6);o=vec4(pow(c,vec3(.92)),1);}`} />;
