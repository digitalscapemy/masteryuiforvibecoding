import React from 'react';
import {AbsoluteFill} from 'remotion';
import {TAU, useT, wave} from '../lib';
import {Rm, Svg, mix} from './kit0104';
/** Pagar hijau dipangkas bentuk 2028 di taman istana; rama-rama terbang. */
const BF = Array.from({length: 7}, (_, i) => ({x: 260 + i * 235, y: 330 + (i % 3) * 120, c: ['#ffd23f', '#ff8fb1', '#ffffff', '#8fd3ff'][i % 4], k: 1 + (i % 2), ph: i * 0.17}));
export const N0056TopiaryGarden: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill>
      <Rm font="geo" thin={0.26} thick={0.26} gap={44} box={[2.45, 0.8, 0.42]} res={1.5} k={0.8} steps={40}
        cam="float a=.30*sin(TAU*T);ro=vec3(sin(a)*6.4,1.15,cos(a)*6.4);ta=vec3(0,-.02,0);F=3.35;"
        map={`vec2 map(vec3 p){float d=num(p.xy).x;float n=ns(p.xy*19.+p.z*17.)*.6+ns(p.yx*41.+p.z*33.)*.4;return vec2(ext(d+.06,p.z,.2)-.06-.045*n,n);}`}
        bg={`vec3 bg(vec3 ro,vec3 rd,vec2 p){if(rd.y<-.005){vec3 w=ro+rd*((-.66-ro.y)/rd.y);float fo=exp(-length(w.xz-ro.xz)*.035);float path=smoothstep(.02,.0,abs(w.z-1.55)-.34);vec3 g=mix(vec3(.17,.36,.05),vec3(.32,.55,.11),step(.5,fract(w.x*.5+.0*w.z)));g*=.72+.5*ns(w.xz*38.);vec3 s=mix(vec3(.66,.54,.38),vec3(.86,.76,.58),ns(w.xz*55.));vec3 c=mix(g,s,path);float d=num(vec2(w.x-.42*(-.1-w.z)*0.-.25,-.52)).x;float sh=smoothstep(.18,-.10,d)*smoothstep(-1.1,-.3,w.z)*smoothstep(.42,.2,w.z);c*=1.-.62*sh;c=mix(vec3(.62,.78,.86),c,fo);return c*.95;}
          float x=atan(rd.x,-rd.z)*3.;vec3 c=mix(vec3(.78,.90,.94),vec3(.22,.52,.86),sat(rd.y*2.2));float cl=fbm(vec2(x*1.1+.25*sin(TAU*T),rd.y*9.));c=mix(c,vec3(1.),smoothstep(.5,.75,cl)*smoothstep(.02,.2,rd.y));float hd=.055+.012*ns(vec2(x*30.,1.));c=mix(c,vec3(.10,.25,.07)*(.8+.5*ns(vec2(x,rd.y)*60.)),smoothstep(hd,hd-.006,rd.y));return c;}`}
        shade={`vec3 shade(vec3 q,vec3 n,vec3 rd,float id){vec3 l=normalize(vec3(.5,.9,.7));vec3 b=mix(vec3(.05,.15,.02),vec3(.33,.58,.10),id);b=mix(b,vec3(.55,.75,.22),smoothstep(.72,.95,id));float fl=step(.965,h3(floor(q*16.)));b=mix(b,vec3(1.,.85,.9),fl*smoothstep(.45,.3,length(fract(q*16.)-.5)));float d=max(dot(n,l),0.);return b*(.38+1.05*d)*mix(.35,1.,smoothstep(-.7,.1,q.y))*mix(.6,1.,ao(q,n));}`} />
      <Svg>{BF.map((b, i) => { const x = b.x + 90 * wave(t, b.k, b.ph) + 40 * wave(t, 3, b.ph), y = b.y + 60 * wave(t, 2, b.ph + 0.3), f = 0.35 + 0.65 * Math.abs(wave(t, 14, b.ph)); return <g key={i} transform={`translate(${x} ${y}) rotate(${20 * wave(t, b.k, b.ph + 0.25)}) scale(0.8)`}>{[-1, 1].map((s) => <g key={s} transform={`scale(${s * f} 1)`}><path d="M2 0C10 -34 44 -40 44 -16C44 -2 24 4 2 2Z" fill={b.c} stroke="#3a2a1a" strokeWidth={3} /><path d="M2 2C18 4 36 12 28 28C18 38 6 22 2 6Z" fill={b.c} stroke="#3a2a1a" strokeWidth={3} /></g>)}<path d="M0 -12V16" stroke="#3a2a1a" strokeWidth={6} strokeLinecap="round" /></g>; })}</Svg>
    </AbsoluteFill>
  );
};
