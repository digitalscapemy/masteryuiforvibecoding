import React from 'react';
import {TAU} from '../lib';
import {Gl, mix} from './kit0104';
/** Jalur kertas berdiri atas permukaan putih membentuk 2028; cahaya berputar memanjangkan bayang. */
export const N0164EdgePaper: React.FC = () => <Gl font="round" thin={0.02} thick={0.02} gap={54} ln={5} res={1.15} body={`
void mainImage(out vec4 o,vec2 p){vec2 q=p*1.36;float a=TAU*T;vec2 L=vec2(cos(a),sin(a));float HT=.17,w=.012;vec4 n0=num(q).x>9.?vec4(0):vec4(num(q),0,0);float base=n0.x;
vec2 v=q*vec2(.062,.062);float hit=-1.,d=0.;if(base<.24)for(int i=0;i<16;i++){float h=(1.-float(i)/15.);vec2 s=q-q*h*.085-vec2(0,-.018)*h;d=num(s).x;if(abs(d+.0)<w*1.0||d<-.012+w){hit=h;q=s;break;}}
vec3 c;if(hit<-.5){float sh=0.;if(base<.38)for(int i=1;i<22;i++){float h=float(i)/21.;if(base>h*.34+.03)continue;vec2 s=q-L*h*.34;float e=num(s).x;sh=max(sh,smoothstep(w*1.6,-.002,e)*(1.-h*.62));}float ao_=exp(-max(base-w,0.)*26.);c=vec3(.97,.955,.94)*(1.-.46*sh)*(1.-.26*ao_)+vec3(.05,.0,-.03)*sh;c=mix(c,c*vec3(1.05,.86,.80),.55*ao_);c*=.985+.02*fbm(p*60.);}
else{vec2 e=vec2(.004,0);vec2 g=normalize(vec2(num(q+e.xy).x-num(q-e.xy).x,num(q+e.yx).x-num(q-e.yx).x)+1e-5);if(hit>.985){c=vec3(1.,.985,.96);}else{float l=dot(g,-L);c=mix(vec3(.66,.20,.17),vec3(1.,.50,.40),.5+.5*l);c*=.62+.38*hit;c+=.10*pow(max(l,0.),3.);}}
c*=1.03-.16*dot(p*.62,p*.62);c*=1.+.05*dot(p,L);o=vec4(c,1);}`} />;
