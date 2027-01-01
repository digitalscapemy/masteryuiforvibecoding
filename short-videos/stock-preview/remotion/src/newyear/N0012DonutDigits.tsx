import React from 'react';
import {TAU} from '../lib';
import {Rm, clamp, mix} from './kit0104';
/** Donat berglasir bentuk 2028, setiap satu berpusing perlahan. */
export const N0012DonutDigits: React.FC = () => <Rm res={1.5} font="round" thin={0.3} thick={0.3} gap={50} ln={4.9} box={[2.5, 0.78, 0.45]} k={0.85}
  cam="ro=vec3(0,.45,6.);ta=vec3(0,.04,0);F=3.2;"
  map={`vec2 map(vec3 p){float s=150./140.;float i=clamp(floor(p.x/s+2.),0.,3.);float cx=(i-1.5)*s;vec3 q=p;q.x-=cx;q.y-=.045*max(0.,sin(TAU*(2.*T-i*.14)));q.xz*=rot(.5*sin(TAU*(T-i*.16)));q.x=clamp(q.x,-.54,.54);float d=num(vec2(q.x+cx,q.y)).x;float a=ext(d+.13,q.z,.02)-.145;float w=.02*sin(q.x*13.+i*3.)+.018*sin(q.y*17.+i);float g=ext(d+.135,q.z-.03,.02)-.147;g=max(g,-(q.z-.03-w));vec2 r=vec2(a,0.);if(g<a)r=vec2(g,1.+i);return r;}`}
  bg={`vec3 bg(vec3 ro,vec3 rd,vec2 p){vec3 c=mix(vec3(.95,.62,.30),vec3(1.,.80,.45),sat(p.y*.5+.6));float a=atan(p.y+.2,p.x);c=mix(c,vec3(1.,.72,.36),.5*smoothstep(-.1,.1,sin(a*16.+TAU*T)));if(rd.y<0.){vec3 w=ro+rd*((-.72-ro.y)/rd.y);float d=num(vec2(w.x,-.42)).x;c*=1.-.45*smoothstep(.5,-.05,d)*smoothstep(.9,.0,abs(w.z));}return c;}`}
  shade={`vec3 shade(vec3 q,vec3 n,vec3 rd,float id){vec3 l=normalize(vec3(-.6,.9,.8));float s=150./140.;float i=clamp(floor(q.x/s+2.),0.,3.);vec3 b=vec3(.60,.27,.07);b=mix(b,vec3(.85,.55,.24),smoothstep(.06,.0,abs(q.z+.02)));if(id>.5){b=i<.5?vec3(.95,.16,.36):i<1.5?vec3(.16,.06,.03):i<2.5?vec3(.28,.72,.62):vec3(.95,.90,.80);
vec2 g=q.xy*15.;vec2 c=floor(g);float h=h2(c);vec2 f=(fract(g)-.5)*rot(h*6.3);float cp=length(vec2(max(abs(f.x)-.24,0.),f.y));if(h>.42&&n.z>.25)b=mix(b,h>.85?vec3(1.,.8,.1):h>.7?vec3(.1,.45,.95):h>.55?vec3(1.):vec3(1.,.35,.1),smoothstep(.15,.1,cp));}
float d=max(dot(n,l),0.);vec3 c=b*(.42+.95*d)*mix(.5,1.,ao(q,n));vec3 r=reflect(rd,n);if(id>.5)c+=.75*smoothstep(.9,.97,dot(r,l))+stu(r,vec3(0),vec3(.25))*.1;else c+=b*.3*fbm(q.xy*22.);return c;}`} />;
