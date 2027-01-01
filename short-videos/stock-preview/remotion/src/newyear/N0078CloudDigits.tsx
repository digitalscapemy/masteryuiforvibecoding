import React from 'react';
import {AbsoluteFill} from 'remotion';
import {TAU, useT, wave} from '../lib';
import {Gl, Svg, mix, mod} from './kit0104';
/** Awan gebu bertukar bentuk menjadi 2028 di langit cerah; burung melintas. */
export const N0078CloudDigits: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill>
      <Gl font="round" thin={0.2} thick={0.2} gap={52} ln={5} res={1.25} body={`
float den(vec2 q){vec2 a=vec2(cos(TAU*T),sin(TAU*T));float f=fbm(q*3.1+.16*a)*.62+fbm(q*7.5-.13*a.yx+4.)*.38;float d=num(q+.13*(vec2(fbm(q*4.+.1*a),fbm(q*4.+8.))-.5)).x;float b=smoothstep(.10,-.10,d);float k=b*1.15+f*1.05-1.;return k;}
void mainImage(out vec4 o,vec2 p){vec2 q=p*1.34-vec2(0,-.04);vec3 sky=mix(vec3(.60,.83,.97),vec3(.08,.36,.80),sat(p.y*.45+.55));vec2 a=vec2(cos(TAU*T),sin(TAU*T));
float ci=fbm(vec2(p.x*.7+.5*a.x,p.y*2.6)+5.)*fbm(vec2(p.x*2.2,p.y*7.)+.2*a);sky=mix(sky,vec3(1.),smoothstep(.16,.42,ci)*.5);
float lo=fbm(vec2(p.x*1.2,p.y*2.)+.22*a+20.)-smoothstep(-.95,-.35,p.y)*.75+.1;vec3 c=mix(sky,mix(vec3(.72,.82,.93),vec3(1.),smoothstep(.1,.4,lo)),smoothstep(.0,.16,lo));
float d=den(q);float l=den(q+vec2(-.05,.065));float l2=den(q+vec2(-.02,.028));float al=smoothstep(.02,.26,d);float s=sat(.62+(d-l)*.95+(d-l2)*.9);vec3 cl=mix(vec3(.55,.67,.84),vec3(1.,.99,.96),s);cl=mix(cl,vec3(1.),.25*smoothstep(.5,0.,d));c=mix(c,cl,al);
c+=vec3(1.,.93,.75)*.22*exp(-dot(p-vec2(-1.5,.9),p-vec2(-1.5,.9))*1.2);o=vec4(c,1);}`} />
      <Svg>{Array.from({length: 7}, (_, i) => { const q = mod(t + 0.1), x = -260 + q * 2500 - [0, 70, 70, 140, 140, 210, 210][i], y = 190 - q * 90 + [0, -34, 36, -68, 72, -100, 106][i] * 0.8, f = 15 * wave(t, 12, i * 0.13); return <path key={i} d={`M${x - 30} ${y - f}Q${x - 12} ${y - f * 0.5 - 6} ${x} ${y}Q${x + 12} ${y - f * 0.5 - 6} ${x + 30} ${y - f}`} stroke="#24406e" strokeWidth={5.5} fill="none" strokeLinecap="round" strokeLinejoin="round" />; })}</Svg>
    </AbsoluteFill>
  );
};
