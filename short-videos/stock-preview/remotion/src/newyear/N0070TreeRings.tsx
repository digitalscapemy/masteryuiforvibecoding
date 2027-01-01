import React from 'react';
import {TAU} from '../lib';
import {Gl, mix} from './kit0104';
/** Potongan kayu: gegelang tahunan membengkok mengelilingi 2028 dan mengembang keluar. */
export const N0070TreeRings: React.FC = () => <Gl font="geo" thin={0.12} thick={0.12} gap={42} ln={5} res={1.5} body={`
void mainImage(out vec4 o,vec2 p){vec2 q=p*1.5-vec2(0,.0);vec2 w=q+.05*vec2(fbm(q*1.7)-.5,fbm(q*1.7+7.)-.5)*2.;float d=num(w).x;float R=length(q*vec2(.42,.86));
float an=atan(q.y,q.x);float e=d*(1.+.09*sin(an*5.)+.05*sin(an*11.));float f=e*9.5-2.*T;float s=fract(f);float id=floor(f)+2.*T;float k=h1(floor(f-0.)+2.*floor(T)+.5);k=.5+.5*sin(e*23.);
float late=smoothstep(.25,.93,s)*smoothstep(1.,.95,s);vec3 a=vec3(.93,.74,.48),b=vec3(.52,.28,.12);vec3 c=mix(a,b,late*(.55+.35*k));c*=.9+.18*ns(vec2(an*60.,e*14.));c*=.94+.1*fbm(q*30.);
float ray=smoothstep(.985,1.,ns(vec2(an*46.,R*2.)));c=mix(c,c*.72,ray*.5);
float hw=(1.-smoothstep(.1,1.6,R*1.6));c=mix(c,c*vec3(.90,.66,.50),hw*.55);
for(int i=0;i<4;i++){float a0=h1(float(i)+2.)*6.28;float cr=abs(sin(an-a0))*R*1.1+.012*fbm(vec2(R*9.,float(i)))*2.;float on=step(0.,cos(an-a0))*smoothstep(.45,.8,R);c*=1.-.75*on*(1.-smoothstep(.003,.004+.014*sat(R-.45),cr));}
float in1=smoothstep(.006,-.006,d);float sh=smoothstep(.03,-.05,num(w+vec2(-.03,.035)).x);vec3 dg=mix(vec3(.10,.04,.02),vec3(.27,.12,.05),sh);dg+=vec3(.9,.45,.12)*.45*smoothstep(-.06,-.015,d)*(.5+.5*sin(TAU*T-q.x*1.5));c=mix(c,dg,in1);c*=1.-.35*smoothstep(.05,0.,d)*(1.-in1);
float bd=R+.025*sin(an*9.)+.02*sin(an*17.)+.012*sin(an*41.);float bk=smoothstep(.985,1.,bd);vec3 br=mix(vec3(.10,.06,.035),vec3(.36,.23,.14),ns(vec2(an*40.,bd*26.)));c=mix(c,br,bk);vec3 bg=mix(vec3(.06,.10,.07),vec3(.12,.20,.13),fbm(p*3.));c=mix(c,bg,smoothstep(1.09,1.1,bd+.01*ns(vec2(an*60.,0.))));
c*=1.08+.1*dot(p,vec2(-.4,.5));o=vec4(pow(c,vec3(.9)),1);}`} />;
