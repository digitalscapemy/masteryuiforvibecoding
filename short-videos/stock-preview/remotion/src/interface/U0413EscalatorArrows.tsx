// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, pulse, useT} from '../lib';

const fr = (x: number) => ((x % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const hx = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const col = (a: string, b: string, k: number) => { const p = hx(a), q = hx(b); return `rgb(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join()})`; };
const LG: any = ({id, c, h, d}: any) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</linearGradient>;

/** eskalator dengan panel arah | anak tangga bergerak, anak panah mengalir | stesen mewah | sisi | art deco | emas, hijau tua | atas */
export const U0413EscalatorArrows: React.FC = () => {
  const t = useT();
  const s = 96, N = 16, x0 = 250, y0 = 990, slope = 0.56;
  const st = (u) => [x0 + u * s, y0 - u * s * slope];
  return (
    <AbsoluteFill style={{background: '#0c2e2a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="bg" c="#14524a,#0c2e2a,#071c1a" /><LG id="g" c="#fff0b8,#d9a441,#8d5f1c" /><LG id="gh" h c="#8d5f1c,#f3cf7a,#b47d2b" /><LG id="sd" c="#f7dc94,#a9742a" /><clipPath id="c"><path d="M250 1100V960L1560 226H1930V1100Z" /></clipPath></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        <g transform="translate(1560 1080)">{A(25, (i) => <path key={i} d="M0 0L-16 -1700H16Z" fill="#d9a441" opacity={0.07 + 0.09 * pulse(fr(i / 25), fr(t), 0.1)} transform={`rotate(${-84 + i * 4.5})`} />)}</g>
        {A(7, (i) => <g key={i}><rect x={60 + i * 300} y={-10} width={34} height={1100} fill="#0a2622" /><path d={`M${66 + i * 300} 0V1080M${88 + i * 300} 0V1080`} stroke="url(#g)" strokeWidth={3} /></g>)}
        {A(5, (i) => <path key={i} d={`M${1560 - i * 0} ${30 + i * 20}H1920`} stroke="#d9a441" strokeWidth={4} opacity={0.7} />)}
        <path d="M1560 300H1930V1090H1560Z" fill="#123f39" /><rect x={1560} y={290} width={370} height={18} fill="url(#g)" />
        <path d="M0 1036H330V1090H0Z" fill="#123f39" /><rect y={1020} width={330} height={16} fill="url(#g)" />
        <path d="M200 1090L200 1000L1560 238V1090Z" fill="#103a34" />{A(13, (i) => <path key={i} d={`M${260 + i * 104} ${1090}V${1010 - i * 58.2}`} stroke="#d9a441" strokeWidth={3} opacity={0.35} />)}
        <g clipPath="url(#c)">{A(N + 2, (i) => { const u = i - 1 + fr(t * 6), [x, y] = st(u), yy = Math.max(y, 300 - 0); return <g key={i}><path d={`M${x} ${yy - 10}h${s + 2}v${s * slope + 14}h${-s - 2}Z`} fill="url(#sd)" /><rect x={x} y={yy - 14} width={s + 2} height={10} fill="#fff4cf" />{A(7, (k) => <rect key={k} x={x + 8 + k * 13} y={yy + 4} width={4} height={s * slope - 8} fill="#7a4f17" opacity={0.6} />)}</g>; })}</g>
        <path d="M170 1100L170 1060L330 1020L1600 310H1930V420H1640L330 1154Z" fill="#0f3b35" stroke="url(#g)" strokeWidth={6} />
        {A(12, (i) => { const k = fr(i / 12 + t), x = 360 + k * 1180, y = 1068 - k * 660, b = pulse(t * 3 % 1, fr(k), 0.16); return <g key={i} transform={`translate(${x} ${y}) rotate(-29.2)`} opacity={Math.min(1, k * 12, (1 - k) * 12)}><path d="M-24 -26L8 0L-24 26H0L32 0L0 -26Z" fill={col('#a9742a', '#ffe9a6', b)} /></g>; })}
        <path d="M120 1010Q150 950 260 905L1540 176Q1570 160 1610 160H1930" fill="none" stroke="#050f0e" strokeWidth={40} strokeLinecap="round" /><path d="M120 1002Q150 940 260 895L1540 166Q1570 150 1610 150H1930" fill="none" stroke="#2c6b60" strokeWidth={8} strokeDasharray="60 36" strokeDashoffset={-96 * 6 * t} />
        <g transform="translate(1745 560)">{A(4, (i) => <path key={i} d={`M0 ${-120 + i * 26}L${120 - i * 26} 0L0 ${120 - i * 26}L${-120 + i * 26} 0Z`} fill={i % 2 ? '#123f39' : 'url(#g)'} />)}</g>
      </svg>
    </AbsoluteFill>
  );
};
