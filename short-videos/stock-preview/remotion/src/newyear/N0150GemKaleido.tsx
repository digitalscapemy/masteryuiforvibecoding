import React from 'react';
import {TAU} from '../lib';
import {Gl, mix, mod} from './kit0104';
/** Kaleidoskop: serpihan permata bercermin dua belas sektor, berputar dan berubah corak. */
export const N0150GemKaleido: React.FC = () => <Gl res={1.5} body={`
vec3 pal(float h){return h<.2?vec3(.93,.04,.42):h<.4?vec3(.0,.66,.68):h<.56?vec3(1.,.70,.12):h<.72?vec3(.42,.08,.80):h<.86?vec3(.05,.26,.88):vec3(1.,.90,.94);}
vec3 gm(vec2 p){vec3 c=vec3(0);vec2 i=floor(p),f=fract(p);float m1=9.,m2=9.;vec2 id,mr;for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 g=vec2(x,y);vec2 o=.5+.38*vec2(sin(TAU*(h2(i+g)+T)),cos(TAU*(h2(i+g+7.)+T)));vec2 r=g+o-f;float l=dot(r,r);if(l<m1){m2=m1;m1=l;id=i+g;mr=r;}else if(l<m2)m2=l;}float e=sqrt(m2)-sqrt(m1);float h=h2(id+2.);vec3 b=pal(h);float a=atan(mr.y,mr.x);float n=5.+floor(h2(id+9.)*4.);float s=a/TAU*n+h*3.;float fa=floor(s);float l=.5+.5*sin(fa*2.4+h*9.+TAU*(T+h));float r=sqrt(m1);float tb=step(r,.20);l=mix(l,.62+.38*sin(TAU*(2.*T+h*5.)),tb);c=b*(.20+.95*l)+vec3(1.)*pow(l,6.)*.42;c+=.16*smoothstep(.04,.0,abs(fract(s)-.5)*-1.+.5)*(1.-tb);c*=smoothstep(.0,.07,e);c+=vec3(1.,.85,.5)*.35*smoothstep(.07,.03,e)*smoothstep(.0,.03,e);return c;}
void mainImage(out vec4 o,vec2 p){float r=length(p);float a=atan(p.y,p.x)+TAU/6.*T;float s=TAU/12.;float k=mod(a,s*2.);k=abs(k-s);vec2 q=r*vec2(cos(k),sin(k));q=rot(.4)*q*2.35+vec2(1.3,.6)+.42*vec2(cos(TAU*T),sin(TAU*T));
vec3 c=gm(q);float ln=min(k,s-k)*r;c*=.80+.20*smoothstep(0.,.012,ln);c*=1.10-.24*smoothstep(.5,2.,r);
float st=0.;for(int i=0;i<3;i++){float rr=.32+float(i)*.46;vec2 z=r*vec2(cos(k),sin(k))-rr*vec2(cos(mod(float(i),2.)*s),sin(mod(float(i),2.)*s));float t2=pow(.5+.5*sin(TAU*(2.*T+float(i)*.33)),4.);st+=t2*(exp(-abs(z.x)*60.)*exp(-abs(z.y)*13.)+exp(-abs(z.y)*60.)*exp(-abs(z.x)*13.)+.6*exp(-length(z)*34.));}c+=st*vec3(1.,.97,.9);c+=vec3(1.,.9,.95)*.55*exp(-r*9.);o=vec4(pow(c,vec3(.82)),1);}`} />;
