// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

const fr = (x: number) => ((x % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const LG: any = ({id, c, h, d}: any) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</linearGradient>;

/** kolam awam dipanaskan dewan data | haba mengalir bawah tanah, wap dan pelampung | pekan | keratan rentas | flat vektor | turquoise, jingga | atas */
export const U0575HeatedPool: React.FC = () => {
  const t = useT();
  const wl = (x, p = 0) => 398 + 9 * Math.sin(TAU * (x / 480 - t * 2) + p) + 5 * Math.sin(TAU * (x / 300 + t) + p), fl = (x, c, k) => { const y = wl(x), s = (wl(x + 30) - wl(x - 30)) / 60 * 57; return <g key={k} transform={`translate(${x + 14 * wave(t, 1, k * 0.3)} ${y}) rotate(${s})`}><ellipse rx={74} ry={26} fill={c} /><path d="M-74 0A74 26 0 0 0 -40 22L-26 -24A74 26 0 0 0 -74 0ZM74 0A74 26 0 0 0 40 -22L26 24A74 26 0 0 0 74 0Z" fill="#fff" /><ellipse cy={-5} rx={36} ry={9} fill="#1f9fb0" /></g>; };
  const PH = 'M1210 872H1120V640H1010', PC = 'M560 640H470V972H1210';
  return (
    <AbsoluteFill style={{background: '#cfeef2'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="sk" c="#dff5f5,#bfe6ec" /><LG id="wt" c="#5fd6d8,#1f9fb0" /><LG id="sm" c="#ffffff00,#ffffffcc" /></defs><rect width={W} height={H} fill="url(#sk)" />
        <path d="M0 340V120Q480 -40 960 120T1920 120V-10H0Z" fill="#f4fbfb" /><path d="M0 120Q480 -40 960 120T1920 120" stroke="#2f7f8c" strokeWidth={14} fill="none" />{A(8, (i) => <g key={i}><rect x={80 + i * 240} y={170} width={150} height={160} rx={8} fill="#9fdbe4" /><path d={`M${100 + i * 240} 300l60 -110h28l-60 110Z`} fill="#fff" opacity={0.55} /></g>)}
        <path d="M0 350H1920V1080H0Z" fill="#e0b98c" /><path d="M0 350H1920V384H0Z" fill="#f7efe2" />{A(46, (i) => { const r = mulberry32(i + 5); return <ellipse key={i} cx={r() * W} cy={760 + r() * 300} rx={8 + r() * 16} ry={6 + r() * 7} fill="#c99a68" />; })}
        <path d="M270 350H1330V700Q1330 730 1300 730H980L760 660H300Q270 660 270 630Z" fill="#f7efe2" /><path d={'M300 640V' + wl(300) + A(51, (i) => `L${300 + i * 20} ${wl(300 + i * 20).toFixed(1)}`).join('') + 'V700H985L765 630H300Z'} fill="url(#wt)" />{A(9, (i) => { const r = mulberry32(i + 2), x = 340 + i * 105; return <path key={i} d={`M${x} ${480 + r() * 90}q20 -14 40 0t40 0`} stroke="#c9f5f2" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.35 + 0.35 * wave(t, 2, r())} />; })}
        {A(14, (i) => { const r = mulberry32(i + 21), u = fr(r() + t * 2), x = 1000 - 40 * u + (r() - 0.5) * 50; return <circle key={i} cx={x - 90 * u + 10 * Math.sin(u * 9 + i)} cy={650 - 230 * u} r={5 + r() * 8} fill="#eafffb" opacity={Math.sin(Math.PI * u) * 0.9} />; })}
        {fl(470, '#ff8a3d', 0)}{fl(760, '#ffcf4a', 1)}{fl(1130, '#ff6f61', 2)}<path d="M1268 320V470M1312 320V470M1268 360H1312M1268 410H1312M1268 455H1312" stroke="#8aa4ad" strokeWidth={9} strokeLinecap="round" />
        {A(10, (i) => { const r = mulberry32(i + 50), x = 340 + i * 96 + r() * 30, u = fr(t + r()); return <path key={i} d={`M${x} ${370 - 190 * u}q24 -24 0 -48t0 -48`} stroke="#fff" strokeWidth={15} strokeLinecap="round" fill="none" opacity={0.8 * Math.sin(Math.PI * u)} />; })}
        <g fill="none" strokeLinejoin="round"><path d={PC} stroke="#155e74" strokeWidth={44} /><path d={PC} stroke="#4fc0e0" strokeWidth={30} /><path d={PC} stroke="#e6fbff" strokeWidth={10} strokeDasharray="34 46" strokeDashoffset={-80 * 7 * t} strokeLinecap="round" /><path d={PH} stroke="#a33a12" strokeWidth={44} /><path d={PH} stroke="#ff8a3d" strokeWidth={30} /><path d={PH} stroke="#fff0cf" strokeWidth={10} strokeDasharray="34 46" strokeDashoffset={-80 * 7 * t} strokeLinecap="round" /></g>
        <g><rect x={1190} y={780} width={670} height={250} rx={18} fill="#22405a" /><rect x={1210} y={800} width={630} height={210} rx={10} fill="#31587a" /><g transform="translate(1290 905)"><rect x={-58} y={-82} width={116} height={164} rx={8} fill="#f7efe2" /><path d={'M-40 -60' + A(8, (i) => `L${i % 2 ? -40 : 40} ${-60 + i * 17}`).join('')} stroke="#ff8a3d" strokeWidth={8} fill="none" strokeLinejoin="round" /></g>{[0, 1, 2, 3].map((j) => <g key={j} transform={`translate(${1376 + j * 114} 816)`}><rect width={98} height={178} rx={6} fill="#16293c" />{A(6, (i) => <g key={i}><rect x={8} y={8 + i * 28} width={82} height={21} rx={3} fill="#3d6384" />{[0, 1, 2].map((k) => <circle key={k} cx={52 + k * 14} cy={18.5 + i * 28} r={4.5} fill={k ? '#7df0c0' : '#ffb347'} opacity={0.3 + 0.7 * Math.max(0, wave(t, 2 + (i + k) % 3, (i * 3 + j * 5 + k) * 0.17))} />)}</g>)}</g>)}</g><g transform="translate(1120 760)"><circle r={42} fill="#a33a12" /><circle r={31} fill="#fff0cf" /><g transform={`rotate(${360 * 4 * t})`}>{[0, 1, 2].map((i) => <path key={i} d="M0 0Q18 -4 18 -25Q0 -26 0 0Z" fill="#ff8a3d" transform={`rotate(${i * 120})`} />)}</g></g>
      </svg>
    </AbsoluteFill>
  );
};
