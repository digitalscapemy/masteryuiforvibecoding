import React from 'react';
import {TAU} from '../lib';
import {Gl, mix, mod} from './kit0104';
/** Celup ikat shibori penuh bingkai: cincin dan jaluran indigo mengembang dan menguncup pada kain putih. */
export const N0194ShiboriIndigo: React.FC = () => <Gl res={1.5} body={`
vec2 hv(vec2 p){return fract(sin(vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3))))*43758.5453);}
float rg(vec2 p,float se,float br){float r=length(p),a=atan(p.y,p.x);float n=ns(vec2(cos(a),sin(a))*2.6+se*7.)*.5+ns(vec2(cos(a),sin(a))*9.+se*3.)*.28+ns(vec2(cos(a),sin(a))*26.+se)*.16;r+=(n-.46)*.17;r/=br;float v=.5+.5*cos(r*26.);v=smoothstep(.18,.82,v);float sp=ns(vec2(a*19.+se*9.,r*3.4));v=mix(v,v*.45+.55*sp,.34);return mix(v,1.,smoothstep(.78,1.02,r))*1.;}
void mainImage(out vec4 o,vec2 p){float a=TAU*T;vec2 q=p+.020*vec2(sin(p.y*4.+a),cos(p.x*3.6+a));q+=.05*(vec2(fbm(p*2.4),fbm(p*2.4+7.))-.5);vec2 g=vec2(1.02,.98);q+=vec2(.51,.0);float rw=floor(q.y/g.y+.5);q.x+=.51*mod(rw,2.);vec2 id=floor(q/g+.5);vec2 f=q-id*g;float br=.415+.035*sin(a+id.x*1.9+id.y*2.7);float v=rg(f,hv(id+3.1).x+id.x*.3+id.y*.7,br);
float nx=1.;float wr=pow(abs(ns(vec2(atan(f.y,f.x)*13.,length(f)*1.6)+id*5.)-.5)*2.,.7);wr=mix(wr,.5,smoothstep(.34,.47,length(f)));float deep=.55+.45*fbm(p*3.2+2.);float k=v*(.72+.28*wr);k=mix(k,1.,.10*deep);k*=.84+.22*fbm(p*14.);k=sat(k);
vec3 c=mix(vec3(.965,.972,.975),vec3(.56,.72,.86),smoothstep(.0,.35,k));c=mix(c,vec3(.13,.29,.59),smoothstep(.25,.68,k));c=mix(c,vec3(.035,.085,.28),smoothstep(.62,1.02,k));
float cw=.5+.5*sin(p.x*620.),cy=.5+.5*sin(p.y*620.);c*=.94+.06*mix(cw,cy,step(.5,fract(p.x*49.+floor(p.y*98.)*.5)));float h=sin(p.x*1.5+p.y*2.1-a)+.5*sin(p.x*3.2-p.y*1.3+a);c*=.95+.07*h;float ca=pow(1.-abs(sin(p.x*3.+2.*sin(p.y*2.+a)+a)*.5+sin(p.y*4.-2.*sin(p.x*1.6-a))*.5),7.);c+=vec3(.55,.75,.95)*ca*.16;o=vec4(c,1);}`} />;
