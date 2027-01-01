import React from 'react';
import {TAU} from '../lib';
import {Gl, mix} from './kit0104';
/** Kerajang aluminium renyuk ditekan atas 2028; cahaya ungu dan putih menyapu kedutan. */
export const N0137FoilPress: React.FC = () => <Gl font="round" thin={0.22} thick={0.22} gap={46} ln={4.9} res={1.4} body={`
float cru(vec2 p){float h=0.,a=1.;for(int i=0;i<3;i++){vec2 g=floor(p),f=fract(p);float m1=9.,m2=9.;for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 s=vec2(x,y);float l=length(s+vec2(h2(g+s),h2(g+s+6.))-f);if(l<m1){m2=m1;m1=l;}else m2=min(m2,l);}h+=a*(m2-m1);a*=.46;p=rot(.7)*p*1.9+4.;}return h;}
float ht(vec2 q){float d=num(q).x;float b=smoothstep(.055,-.055,d)*.115;float k=mix(1.,.30,smoothstep(.02,-.05,d));k*=1.+1.1*exp(-pow((d-.05)*16.,2.));return b+cru(q*1.75)*.034*k;}
void mainImage(out vec4 o,vec2 p){vec2 q=p*1.36;vec2 e=vec2(.007,0);float h=ht(q);vec3 n=normalize(vec3(h-ht(q+e.xy),h-ht(q+e.yx),e.x*.95));
float a=TAU*T;vec3 r=reflect(vec3(p*.18,-1.)*vec3(1.,1.,1.),n);r=normalize(r);
float s1=dot(r,normalize(vec3(sin(a)*1.1,.65,.9)));float s2=dot(r,normalize(vec3(-sin(a)*1.2,-.45+.3*cos(a),.8)));
vec3 c=mix(vec3(.10,.09,.14),vec3(.58,.58,.65),smoothstep(-.3,.9,r.y*.55+r.x*.25+r.z*.35));c+=vec3(1.)*.95*smoothstep(.72,.98,s1);c+=vec3(.50,.30,.95)*.38*smoothstep(.66,.98,s2);c+=vec3(.15,.45,1.)*.30*smoothstep(.55,.95,-r.x*.8+r.z*.3);
c*=.80+.30*smoothstep(0.,.11,h);float d=num(q).x;c*=1.-.30*exp(-pow((d-.045)*22.,2.));c*=1.08-.16*dot(p*vec2(.5,.9),p*vec2(.5,.9));o=vec4(pow(c,vec3(.95)),1);}`} />;
