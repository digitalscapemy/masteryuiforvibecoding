import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

type A = any;
const arr = (n: number, f: A) => Array.from({length: n}, (_, i) => f(i));
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const fr = (x: number) => ((x % 1) + 1) % 1;
const ease = (k: number) => { const c = cl(k); return c * c * (3 - 2 * c); };
/** Naik licin 0→1 antara fasa a dan b. */
const win = (t: number, a: number, b: number) => ease((t - a) / (b - a));
const S = ({bg = '#000', children}: A) => <AbsoluteFill style={{background: bg}}><svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const LG = ({id, s, x = 0, y = 1, u, o}: A) => <linearGradient id={id} x1={0} y1={0} x2={x} y2={y} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {})}>{s.map((c: A, i: number) => <stop key={i} offset={Array.isArray(c) ? c[0] : i / (s.length - 1)} stopColor={Array.isArray(c) ? c[1] : c} stopOpacity={Array.isArray(c) ? c[2] ?? 1 : o ? o[i] : 1} />)}</linearGradient>;
const speckD = (seed: number, n: number, r0 = 0.6, r1 = 2, b = [0, 0, W, H]) => { const r = mulberry32(seed); return arr(n, () => { const x = b[0] + r() * b[2], y = b[1] + r() * b[3], s = r0 + r() * (r1 - r0); return `M${x.toFixed(1)} ${y.toFixed(1)}h${s.toFixed(1)}v${s.toFixed(1)}h${(-s).toFixed(1)}z`; }).join(''); };

const SP = [speckD(5, 1300, 1, 2.6), speckD(6, 1100, 1, 2.6)];
export const P0205LinePainting = () => {
  const t = fr(useT() + 0.34), q = win(t, 0.02, 0.76), fade = 1 - win(t, 0.84, 0.97), x = -900 + q * 3300, roll = q * 3300;
  return <S bg="#2e8f6b"><g transform="rotate(-14 960 540)"><rect x={-300} y={470} width={2600} height={1100} fill="#2a66b8" /><rect x={-300} y={470} width={1000} height={1100} fill="#235aa6" />
      <path d={SP[0]} fill="#ffffff" opacity={0.1} /><path d={SP[1]} fill="#0a2030" opacity={0.16} />
      <rect x={690} y={500} width={34} height={1100} fill="#ffffff" opacity={0.96} /><rect x={1500} y={500} width={34} height={1100} fill="#fff" opacity={0.96} />
      <path d="M-400 470H2400" stroke="#8fc3ff" strokeWidth={3} strokeDasharray="26 18" opacity={0.8} /><path d="M-400 506H2400" stroke="#8fc3ff" strokeWidth={3} strokeDasharray="26 18" opacity={0.8} />
      <g opacity={fade}><rect x={-700} y={471} width={Math.max(0, x + 700 - 30)} height={35} fill="#ffffff" /><rect x={x - 430} y={471} width={400} height={35} fill="url(#wet)" /></g><LG id="wet" s={['#cfe6ff', '#cfe6ff']} o={[0, 0.85]} x={1} y={0} />
      <g transform={`translate(${x} 488)`}><ellipse cx={190} cy={40} rx={300} ry={130} fill="#0b2a3a" opacity={0.28} />
        {[[40, -92], [40, 92], [300, -92], [300, 92]].map(([a, b], i) => <g key={i}><rect x={a - 44} y={b - 15} width={88} height={30} rx={9} fill="#1b222c" /><path d={arr(6, (k: number) => { const w = fr(k / 6 + roll / 300) * 80 - 40; return `M${a + w} ${b - 15}v30`; }).join('')} stroke="#4a5666" strokeWidth={4} /></g>)}
        <rect x={-10} y={-74} width={360} height={148} rx={26} fill="#f2832f" /><rect x={-10} y={-74} width={360} height={46} rx={23} fill="#ffa552" /><rect x={18} y={-52} width={130} height={104} rx={52} fill="#fbfbf7" /><circle cx={83} cy={0} r={36} fill="#dfe6ea" /><circle cx={83} cy={0} r={27} fill="#ffffff" /><path d={`M83 0m-18 0a18 18 0 1 0 36 0a13 13 0 1 0 -26 0`} stroke="#b9c8d2" strokeWidth={5} fill="none" transform={`rotate(${t * 720} 83 0)`} />
        <rect x={180} y={-48} width={130} height={96} rx={14} fill="#33404f" /><g transform="translate(245 0)">{arr(8, (k: number) => <rect key={k} x={-4} y={-36} width={8} height={18} rx={4} fill="#8fa3b5" transform={`rotate(${k * 45 + t * 1080})`} />)}<circle r={14} fill="#f2c14e" /></g>
        <rect x={-46} y={-22} width={42} height={44} rx={8} fill="#48586a" /><path d={arr(9, (k: number) => `M-46 ${-16 + k * 4}l${-26 - 8 * Math.abs(wave(t, 9, k * 0.31))} ${(k - 4) * 1.1}`).join('')} stroke="#fff" strokeWidth={3} opacity={fade * 0.9} />
        <path d="M350 -50L520 -74M350 50L520 74M520 -96V96" stroke="#2a333f" strokeWidth={15} strokeLinecap="round" fill="none" /><path d="M520 -96V-46M520 46V96" stroke="#f25f4c" strokeWidth={22} strokeLinecap="round" /></g>
      {[[1240, 250], [420, 240], [900, 300]].map(([a, b], i) => <g key={i} transform={`translate(${a} ${b})`}><ellipse cx={12} cy={14} rx={42} ry={40} fill="#0c3a30" opacity={0.35} /><circle r={38} fill="#ff8a3c" /><circle r={25} fill="#fff" /><circle r={15} fill="#ff8a3c" /><circle r={6} fill="#9c4410" /></g>)}</g></S>;
};
