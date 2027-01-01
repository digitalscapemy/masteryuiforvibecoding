// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
/** Naik a..b, turun c..d. */
const hump = (t: number, a: number, b: number, c: number, d: number) => ss(a, b, t) - ss(c, d, t);
const fr = (x: number) => ((x % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const pts = (p: number[][], z = true) => 'M' + p.map((q) => q.map((v) => v.toFixed(1)).join(' ')).join('L') + (z ? 'Z' : '');
const LG: any = ({id, c, h, d}: any) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</linearGradient>;
const RG: any = ({id, c, ...r}: any) => <radialGradient id={id} {...r}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</radialGradient>;

const ST = A(210, (i) => { const r = mulberry32(i + 31); return [Math.sqrt(r()) * 0.98, r() * TAU, r()]; });
const CN = [[[0.3, 0.2], [0.42, 0.45], [0.36, 0.75], [0.55, 0.9], [0.7, 0.72]], [[0.5, 1.8], [0.68, 2.0], [0.82, 1.8], [0.7, 1.55], [0.5, 1.8]], [[0.3, 2.9], [0.5, 2.8], [0.62, 3.1], [0.8, 3.0], [0.9, 3.25]], [[0.55, 4.0], [0.42, 4.3], [0.58, 4.5], [0.78, 4.35], [0.55, 4.0]], [[0.35, 5.2], [0.55, 5.35], [0.72, 5.15], [0.72, 5.6], [0.9, 5.7]]];

/** kubah planetarium dengan antara muka bintang | langit berputar, garis buruj dilukis | kubah | bawah ke atas | ukiran garis | navy, emas | bawah */
export const U0442DomeProjection: React.FC = () => {
  const t = useT();
  const P = (r, a) => { const b = a + TAU * t, e = Math.sin(r * Math.PI / 2); return [960 + 880 * e * Math.cos(b), 560 - 470 * (Math.cos(r * Math.PI / 2)) * 0.9 - 0 + 300 * e * Math.sin(b) * 0.55 + 20]; };
  return (
    <AbsoluteFill style={{background: '#0a1030'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><RG id="dm" cx="0.5" cy="0.25" r="0.85" c="#24418c,#14235c,#0a1236" /><LG id="wl" c="#2a2147,#0d0a22" /><clipPath id="c"><path d="M60 660A900 600 0 0 1 1860 660Q960 820 60 660Z" /></clipPath><pattern id="ht" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(18)"><path d="M0 0H8" stroke="#8fa6e8" strokeWidth="1.4" opacity=".25" /></pattern><RG id="pr" cx="0.5" cy="1" r="1" c="#ffe9b066,#ffe9b000" /></defs>
        <rect width={W} height={H} fill="#070b22" /><path d="M60 660A900 600 0 0 1 1860 660Q960 820 60 660Z" fill="url(#dm)" />
        <g clipPath="url(#c)"><rect width={W} height={H} fill="url(#ht)" />
          {A(12, (i) => <path key={i} d={pts(A(14, (j) => P(j / 13, i * TAU / 12)), false)} fill="none" stroke="#d9b45b" strokeWidth={1.8} opacity={0.35} />)}{[0.25, 0.5, 0.75, 0.97].map((r) => <path key={r} d={pts(A(61, (j) => P(r, j * TAU / 60)))} fill="none" stroke="#d9b45b" strokeWidth={1.8} opacity={0.35} />)}
          {ST.map(([r, a, m], i) => { const [x, y] = P(r, a); return <circle key={i} cx={x} cy={y} r={1.4 + m * m * 4} fill="#fff4d2" opacity={0.55 + 0.4 * wave(t, 2 + (i % 3), m)} />; })}
          {CN.map((c, i) => { const q = fr(t - i * 0.2), k = hump(q, 0.02, 0.16, 0.5, 0.62), p = c.map(([r, a]) => P(r, a)); return <g key={i}><path d={pts(p, false)} fill="none" stroke="#ffd77a" strokeWidth={5} pathLength={100} strokeDasharray={`${100 * k} 200`} opacity={0.25 + 0.75 * k} strokeLinejoin="round" />{p.map(([x, y], j) => <g key={j} transform={`translate(${x} ${y}) scale(${0.8 + 0.6 * k})`}><path d="M0 -16L3.5 -3.5L16 0L3.5 3.5L0 16L-3.5 3.5L-16 0L-3.5 -3.5Z" fill="#fff1c0" /></g>)}</g>; })}
          <path d="M960 1000L200 300Q960 -60 1720 300Z" fill="url(#pr)" opacity={0.5 + 0.12 * wave(t, 3)} /></g>
        <path d="M60 660A900 600 0 0 1 1860 660" fill="none" stroke="#d9b45b" strokeWidth={9} /><path d="M36 664A924 622 0 0 1 1884 664" fill="none" stroke="#d9b45b" strokeWidth={3} />
        <path d="M0 655Q60 656 60 660Q960 820 1860 660L1920 655V1080H0Z" fill="url(#wl)" /><path d="M60 660Q960 820 1860 660" fill="none" stroke="#d9b45b" strokeWidth={6} />{A(41, (i) => { const u = i / 40, x = 60 + u * 1800; return <path key={i} d={`M${x} ${664 + 80 * 4 * u * (1 - u) * 1}v54`} stroke="#d9b45b" strokeWidth={2} opacity={0.5} />; })}
        {A(4, (j) => A(13 + j * 2, (i) => { const n = 13 + j * 2, u = (i + 0.5) / n, x = 960 + (u - 0.5) * (1560 + j * 170); return Math.abs(x - 960) < 190 ? null : <path key={`${j}${i}`} d={`M${x - 42} ${900 + j * 62 + 30 * 4 * u * (1 - u)}q0 -62 42 -62t42 62Z`} fill={['#1c1840', '#231d4d', '#2b2359', '#332a66'][j]} stroke="#d9b45b" strokeWidth={2} strokeOpacity={0.45} />; }))}
        <g stroke="#d9b45b" strokeWidth={4}><path d="M900 1090L925 960H995L1020 1090Z" fill="#1c1840" /><circle cx={960} cy={900} r={62} fill="#14235c" /><path d="M898 900H1022" /><circle cx={960} cy={862} r={13} fill="#fff1c0" /><circle cx={925} cy={878} r={9} fill="#fff1c0" /><circle cx={995} cy={878} r={9} fill="#fff1c0" /></g>
      </svg>
    </AbsoluteFill>
  );
};
