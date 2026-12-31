import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v = menegak. */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string}> = ({id, s, v, d}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2}>{stops(s)}</linearGradient>; };
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const L = <T,>(n: number, seed: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const mod = (a: number, b = 1) => ((a % b) + b) % b;
/** Palang tumpul: pusat x,y, separuh lebar r, separuh tebal w. */
const plus = (x: number, y: number, r: number, w = r * 0.36) => `M${x - w} ${y - r}h${2 * w}v${r - w}h${r - w}v${2 * w}h${w - r}v${r - w}h${-2 * w}v${w - r}h${w - r}v${-2 * w}h${r - w}z`;

/** Gouache: pesawat apung ambulans meluncur atas tasik gunung; bukit, air dan jejak bergerak berkala. */
const RG = (seed: number, n: number, wl: number, y: number, a: number) => { const h = L(n, seed, (r) => r()); return (o: number) => { let d = `M${o} ${H}`; for (let i = 0; i <= n; i++) d += `L${o + (i * wl) / n} ${y - h[i % n] * a}`; return d + `L${o + wl} ${H}Z`; }; };
const M1 = RG(4, 9, 2400, 470, 260), M2 = RG(8, 14, 2400, 560, 170);
const BR = L(90, 5, (r) => [r() * 2100 - 90, r(), 30 + r() * 180, r(), r()]);
export const D042FloatPlane: React.FC = () => {
  const t = useT(), wy = 640, b = wave(t, 4), Tr = N(40);
  return (
    <Sv bg="#9fd3d0">
      <defs><G id="sk" v s="0 #57a6b5, .6 #a8d9cf, 1 #f6e7b8" /><G id="wt" v s="0 #9ad6cf, .25 #4aa7ad, 1 #155e70" /><pattern id="br" width={300} height={170} patternUnits="userSpaceOnUse">{L(40, 6, (r, i) => <path key={i} d={`M${r() * 300} ${r() * 170}q30 ${r() * 8 - 4} ${40 + r() * 60} 0`} stroke={r() > 0.5 ? '#fff' : '#124450'} strokeWidth={2 + r() * 4} opacity={0.055} fill="none" />)}</pattern></defs>
      <rect width={W} height={wy} fill="url(#sk)" />
      {[[200, 150, 1.2], [1000, 90, 0.9], [1700, 230, 1.4]].map(([x, y, s], i) => <g key={i} transform={`translate(${mod(x / 2500 - t) * 2500 - 300} ${y}) scale(${s})`}><path d="M-200 26Q-170 -22 -110 -10Q-84 -60 -10 -46Q50 -80 92 -30Q160 -40 210 24Q120 40 0 36T-200 26Z" fill="#fdf6df" /><path d="M-170 24Q-100 2 -40 14T80 4T190 24Q120 40 0 36T-170 24Z" fill="#e6cfae" opacity={0.7} /></g>)}
      <g transform={`translate(${-t * 2400} 0)`}><path d={M1(0) + M1(2400)} fill="#5f97a0" /><path d={M1(0) + M1(2400)} fill="#f7efdc" opacity={0.8} transform="translate(0 -6) scale(1 1)" clipPath="inset(0 0 72% 0)" /></g><g transform={`translate(${-t * 2400} 0)`}><path d={M2(0) + M2(2400)} fill="#3b7a7c" /></g>
      <g transform={`translate(${-mod(t * 2) * 2400} 0)`}>{[0, 2400].map((o) => Tr.map((i) => <g key={`${o}${i}`} transform={`translate(${o + i * 60 + ((i * 37) % 30)} ${wy + 6}) scale(${0.55 + ((i * 7) % 5) * 0.13})`}><path d="M0 -150L-40 0H40Z" fill={i % 3 ? '#1f5a54' : '#2d7263'} /><path d="M0 -150L-40 0H-8Z" fill="#4d9276" opacity={0.6} /></g>))}</g>
      <rect y={wy} width={W} height={H - wy} fill="url(#wt)" /><path d={`M0 ${wy}H1920V${wy + 16}Q960 ${wy + 26} 0 ${wy + 14}Z`} fill="#f2e3b4" opacity={0.55} />
      {BR.map((q, i) => { const k = Math.pow(q[1], 1.3), y = wy + 24 + k * 400, sp = k > 0.5 ? 4 : k > 0.2 ? 3 : 2, x = mod(q[0] / 2300 - t * sp) * 2300 - 190, w = q[2] * (0.5 + k); return <path key={i} d={`M${x} ${y}q${w * 0.5} ${-4 - k * 10} ${w} 0q${-w * 0.4} ${8 + k * 12} ${-w} 0z`} fill={q[3] > 0.45 ? '#c9efe4' : '#0f4c5c'} opacity={0.25 + 0.4 * q[4]} />; })}
      <g transform={`translate(1000 ${570 + 7 * b}) rotate(${-2.5 + 1.2 * wave(t, 4, 0.25)}) scale(1.1)`}>
        <path d="M-330 196Q0 176 330 200Q200 236 -80 232Q-280 226 -330 196Z" fill="#0f4c5c" opacity={0.45} />
        {N(9).map((i) => { const p = mod(i / 9 + t * 6); return <g key={i}><ellipse cx={-240 - p * 420} cy={192 + p * 22} rx={30 + 90 * p} ry={(10 + 26 * p) * Math.sin(Math.PI * Math.min(1, p + 0.15))} fill="#f6fff8" opacity={0.85 * (1 - p)} /><circle cx={-230 - p * 300} cy={176 - 170 * p * (1 - p)} r={12 * (1 - p)} fill="#f6fff8" /></g>; })}
        <path d="M-90 60L-150 150M70 60L110 150M-90 60L40 150" stroke="#8a5a26" strokeWidth={13} /><path d="M-280 150H250Q300 150 320 128Q316 190 250 198H-60L-100 184H-240Q-280 180 -280 150Z" fill="#e8b13a" /><path d="M-280 162H300Q286 192 250 198H-60L-100 184H-240Q-274 180 -280 162Z" fill="#b77f22" />
        <path d="M-420 -30L-400 -150H-340L-290 -36Z" fill="#1f8f78" /><path d="M-420 -36H-300V-20H-430Z" fill="#fbf5e2" /><path d="M-420 -30Q-300 -60 -150 -70L-60 -120H110Q150 -112 176 -66L270 -40Q296 -20 290 20Q270 56 200 62H-60Q-260 50 -420 -4Z" fill="#fbf5e2" /><path d="M-414 -14Q-200 10 292 4Q286 50 200 62H-60Q-260 50 -420 -4Z" fill="#e8b13a" /><path d="M-300 20Q-100 40 288 26Q270 56 200 62H-60Q-190 56 -300 20Z" fill="#b77f22" opacity={0.7} />
        <path d="M80 -108H106Q134 -100 156 -62L84 -56Z" fill="#1c4b5c" /><path d="M-40 -106H66V-54H-64Z" fill="#1c4b5c" /><path d="M-30 -100L-4 -100L-36 -60H-54Z" fill="#fff" opacity={0.25} /><path d={plus(-120, -26, 27)} fill="#1f8f78" /><path d="M10 -106V56" stroke="#c9b98e" strokeWidth={4} />
        <path d="M-20 0L70 -140" stroke="#8a5a26" strokeWidth={9} /><path d="M-110 -134Q30 -168 220 -134Q230 -122 210 -118H-90Q-116 -120 -110 -134Z" fill="#1f8f78" /><path d="M-100 -126H216Q222 -120 210 -118H-90Z" fill="#12604f" />
        <path d="M284 -24Q316 -20 318 4Q316 26 286 32Z" fill="#8a5a26" /><ellipse cx={322} cy={4} rx={12} ry={104} fill="#fff" opacity={0.35} /><ellipse cx={322} cy={4} rx={5} ry={104 * Math.abs(wave(t, 23)) + 8} fill="#3b2a18" />
      </g>
      {[0, 1, 2].map((i) => { const x = mod(i * 0.05 - t + 0.3) * 2200 - 140, f = 14 * wave(t, 7, i / 3); return <path key={i} d={`M${x - 34} ${330 + i * 34 - f}Q${x - 12} ${322 + i * 34} ${x} ${334 + i * 34}Q${x + 12} ${322 + i * 34} ${x + 34} ${330 + i * 34 - f}`} stroke="#fdf6df" strokeWidth={7} fill="none" strokeLinecap="round" />; })}
      <rect width={W} height={H} fill="url(#br)" />
    </Sv>
  );
};
