import React from 'react';
import {TAU} from '../lib';
import {Gl, PIL, mix} from './kit0104';
/** Kerajang hologram 2028 timbul atas kertas lilac; pelangi beralih ikut sudut cahaya. */
export const N0119HoloFoil: React.FC = () => <Gl font="round" thin={0.27} thick={0.27} gap={42} ln={4.9} res={1.5} body={`${PIL}
vec3 hu(float h){return .5+.5*cos(TAU*(h+vec3(0.,.33,.67)));}
void mainImage(out vec4 o,vec2 p){vec2 q=p*1.36-vec2(0,.02);float d=num(q).x;vec2 L=vec2(cos(TAU*T),sin(TAU*T));
vec3 c=mix(vec3(.80,.72,.95),vec3(.93,.84,.98),smoothstep(-1.,1.,p.y+.4*p.x));c*=.965+.05*ns(p*190.)+.02*ns(p*36.);vec2 g=abs(fract(rot(.785)*p*3.)-.5);float pt=smoothstep(.47,.49,max(g.x,g.y));c=mix(c,c*vec3(.93,.90,.99),pt*.6);
c*=1.-.42*smoothstep(.10,-.06,num(q+vec2(-.035,.05)).x);
if(d<.006){vec2 a=q*3.6;vec2 i=floor(a),f=fract(a);float m1=9.,m2=9.;vec2 id;for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 s=vec2(x,y);vec2 r=s+vec2(h2(i+s),h2(i+s+7.))-f;float l=dot(r,r);if(l<m1){m2=m1;m1=l;id=i+s;}else if(l<m2)m2=l;}
vec3 n=vec3(h2(id+3.)-.5,h2(id+11.)-.5,1.3);vec4 b=pil(q,.075);n=normalize(vec3(n.xy*.75+b.xy*1.5,b.z*1.1));
float an=dot(n.xy,L)*1.25+dot(q,vec2(.35,.22));float gr=sin(dot(q,normalize(n.xy+.01))*190.)*.035;vec3 h=hu(an+gr+T);h=mix(h,vec3(1.),.34);float sp=pow(sat(dot(normalize(n),normalize(vec3(L*.55+vec2(-.15,.35),1.)))),26.);
vec3 m=h*(.62+.42*n.z)+sp*.85;m=mix(m,hu(an*1.6+.3)*1.1,.28);vec2 k=q*52.;vec2 ki=floor(k);float tw=pow(max(0.,sin(TAU*(2.*T+h2(ki)*9.))),16.)*step(.8,h2(ki+2.))*smoothstep(.42,.0,length(fract(k)-.5));m+=tw*1.5;m*=.86+.14*smoothstep(.0,.03,sqrt(m2)-sqrt(m1));float e=smoothstep(-.014,-.003,d);m=mix(m,vec3(1.)*(.72+.5*dot(b.xy,normalize(vec2(-.5,.8)))),e*.75);c=mix(c,m,smoothstep(.005,-.002,d));}
o=vec4(c,1);}`} />;
