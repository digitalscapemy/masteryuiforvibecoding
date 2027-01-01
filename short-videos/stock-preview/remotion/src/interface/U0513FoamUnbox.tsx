// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
/** Naik a..b, turun c..d. */
const hump = (t: number, a: number, b: number, c: number, d: number) => ss(a, b, t) - ss(c, d, t);
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const pts = (p: number[][], z = true) => 'M' + p.map((q) => q.map((v) => v.toFixed(1)).join(' ')).join('L') + (z ? 'Z' : '');
const RG: any = ({id, c, ...r}: any) => <radialGradient id={id} {...r}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</radialGradient>;

/** kotak dibuka mendedahkan pelayan | kepak terbuka, pelayan naik dari busa | lantai | tiga suku | papercut | kraf, putih | kiri */
export const U0513FoamUnbox: React.FC = () => {
  const t = (useT() + 0.5) % 1;
  const k = hump(t, 0.16, 0.36, 0.7, 0.88), f = hump(t, 0.05, 0.18, 0.84, 0.95), X = 1260, by = 640, a = f * 1.0;
  const sh2 = (d, c, dx = 10, dy = 14) => <><path d={d} fill="#143a52" opacity={0.25} transform={`translate(${dx} ${dy})`} /><path d={d} fill={c} /></>;
  const fl = (s) => { const c = Math.cos(Math.PI * (1 - 0.72 * f)), q = Math.sin(Math.PI * (1 - 0.72 * f)), x0 = X + s * 290, x1 = x0 + s * 280 * c, y1 = by - 250 * q * 0.9; return pts([[x0, by], [x1, y1], [x1 + s * 34 * f, y1 + 74 * (1 - f * 0.4)], [x0, by + 54]]); };
  return (
    <AbsoluteFill style={{background: '#6fb6d9'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><RG id="bg" cx="0.65" cy="0.5" r="0.85" c="#a5dbf2,#6fb6d9,#4590b8" /></defs><rect width={W} height={H} fill="url(#bg)" />{A(12, (i) => <path key={i} d={`M${X} 620L${X + 1700 * Math.cos(i * TAU / 12 + 0.1)} ${620 + 1700 * Math.sin(i * TAU / 12 + 0.1)}L${X + 1700 * Math.cos((i + 0.5) * TAU / 12 + 0.1)} ${620 + 1700 * Math.sin((i + 0.5) * TAU / 12 + 0.1)}Z`} fill="#fff" opacity={0.1 * k} />)}
        <path d="M0 930Q480 890 960 920T1920 900V1080H0Z" fill="#2f6f92" /><path d="M0 960Q500 920 1000 950T1920 930V1080H0Z" fill="#3b83a8" /><ellipse cx={X + 20} cy={980} rx={420} ry={36} fill="#143a52" opacity={0.35} />
        {sh2(`M${X - 290} ${by - 70}H${X + 290}V${by + 40}H${X - 290}Z`, '#a8713f', 0, 0)}<path d={`M${X - 262} ${by - 46}H${X + 262}V${by + 40}H${X - 262}Z`} fill="#7c4f2a" />
        <clipPath id="c"><path d={`M0 -200H1920V${by + 60}H0Z`} /></clipPath><g clipPath="url(#c)"><g transform={`translate(${X} ${by + 300 - 410 * k}) rotate(${2 * wave(t, 2) * k})`}>{sh2('M-210 -240H210Q226 -240 226 -224V230H-226V-224Q-226 -240 -210 -240Z', '#f6f8fa')}{[0, 1, 2].map((i) => <g key={i}>{sh2(`M-196 ${-208 + i * 122}H196V${-104 + i * 122}H-196Z`, ['#3d4f66', '#4c617c', '#3d4f66'][i], 4, 6)}{A(6, (j) => <rect key={j} x={-176 + j * 30} y={-184 + i * 122} width={18} height={56} rx={5} fill="#253244" />)}<circle cx={60} cy={-156 + i * 122} r={13} fill="#5fe3a1" opacity={0.25 + 0.75 * k * (0.6 + 0.4 * wave(t, 4, i * 0.3))} /><circle cx={100} cy={-156 + i * 122} r={13} fill="#ffc94d" opacity={0.25 + 0.75 * k * (0.6 + 0.4 * wave(t, 5, i * 0.2))} /><rect x={128} y={-166 + i * 122} width={50} height={10} rx={5} fill="#8fa4bd" /></g>)}</g>
          {A(26, (i) => { const r = mulberry32(i + 5), x = X - 250 + (i % 13) * 41 + r() * 14, y = by - 20 + Math.floor(i / 13) * 30 - 46 * k * (0.5 + 0.5 * r()) - 10 * Math.abs(wave(t, 2, r())) * k; return <g key={i} transform={`translate(${x} ${y}) rotate(${r() * 180})`}><path d="M-26 0Q-26 -18 -8 -14Q4 -10 12 -16Q28 -16 26 2Q22 18 6 12Q-6 8 -14 14Q-26 14 -26 0Z" fill="#143a52" opacity={0.18} transform="translate(3 5)" /><path d="M-26 0Q-26 -18 -8 -14Q4 -10 12 -16Q28 -16 26 2Q22 18 6 12Q-6 8 -14 14Q-26 14 -26 0Z" fill={['#fff6df', '#ffe7b8', '#fffdf5'][i % 3]} /></g>; })}</g>
        {A(10, (i) => { const r = mulberry32(i + 40), u = cl((t - 0.18 - r() * 0.05) / 0.32), x = X + (r() - 0.5) * 860 * u + (r() - 0.5) * 300, y = by - 30 - 560 * u * (0.7 + r() * 0.5) + 640 * u * u; return u > 0 && u < 1 && <g key={i} transform={`translate(${x} ${y}) rotate(${u * 400 + i * 40})`} opacity={Math.min(1, (1 - u) * 6, u * 10)}><path d="M-24 0Q-24 -16 -8 -13Q4 -9 12 -15Q26 -15 24 2Q20 16 6 11Q-6 7 -13 13Q-24 13 -24 0Z" fill="#fff6df" /></g>; })}
        {sh2(`M${X - 290} ${by}H${X + 290}L${X + 276} 980H${X - 276}Z`, '#d29a5e')}<path d={`M${X - 290} ${by}H${X + 290}L${X + 289} ${by + 24}H${X - 289}Z`} fill="#b9814a" /><path d={`M${X - 46} ${by}H${X + 46}V${by + 130}l-15 -12l-16 12l-15 -12l-16 12l-15 -12l-15 12Z`} fill="#f2d9a8" /><path d={`M${X + 150} 850v60m-20 -36l20 -24l20 24M${X + 210} 850v60m-20 -36l20 -24l20 24M${X + 126} 926h108`} stroke="#8a5a2e" strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        {[-1, 1].map((s) => <g key={s}>{sh2(fl(s), s < 0 ? '#e2b07a' : '#c98f54', 6, 10)}</g>)}
      </svg>
    </AbsoluteFill>
  );
};
