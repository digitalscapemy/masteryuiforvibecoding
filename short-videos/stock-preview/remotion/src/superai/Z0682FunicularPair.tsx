import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** dua kereta funikular mengimbangi satu sama lain di bukit | satu naik satu turun */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const R = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const N = (n: number) => Array.from({length: n}, (_, i) => i);
/** Lengkung licin (Catmull-Rom) melalui titik. */
const sm = (p: number[][], z = false) => {
  const n = p.length, g = (i: number) => (z ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]);
  let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`;
  for (let i = 0; i < (z ? n : n - 1); i++) { const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2); d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`; }
  return d + (z ? 'Z' : '');
};
const Bg: React.FC<{c: string[]; r?: [number, number, number]; id?: string; a?: number}> = ({c, r, id = 'bg', a = 0}) => (
  <>
    <defs>{r ? <radialGradient id={id} gradientUnits="userSpaceOnUse" cx={r[0]} cy={r[1]} r={r[2]}>{c.map((k, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</radialGradient>
      : <linearGradient id={id} x1={0} y1={0} x2={a} y2={1}>{c.map((k, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</linearGradient>}</defs>
    <rect x={-5} y={-5} width={W + 10} height={H + 10} fill={`url(#${id})`} />
  </>
);
/** Tekstur butir kertas statik. */
const Gr: React.FC<{n?: number; c?: string; o?: number; s?: number}> = ({n = 420, c = '#000000', o = 0.07, s = 91}) => { const r = mulberry32(s); let d = ''; for (let i = 0; i < n; i++) d += `M${(r() * W).toFixed(0)} ${(r() * H).toFixed(0)}l${(1 + r() * 4).toFixed(1)} ${(r() * 3 - 1.5).toFixed(1)}`; return <path d={d} stroke={c} strokeWidth={2.4} strokeLinecap="round" opacity={o} fill="none" />; };

const A0 = [330, 900], A1 = [1600, 250], HO = R(5, 26, (r) => ({u: r(), s: r() > 0.5 ? 1 : -1, d: 110 + r() * 260, w: 60 + r() * 50, h: 60 + r() * 70}));
const S0: React.FC = () => {
  const t = useT();
const IK = '#3f2a1b', k = 0.5 - 0.5 * Math.cos(TAU * t), dx = A1[0] - A0[0], dy = A1[1] - A0[1], an = Math.atan2(dy, dx) * 180 / Math.PI, L = Math.hypot(dx, dy), nx = -dy / L, ny = dx / L, P = (u: number, o = 0) => [A0[0] + dx * u + nx * o, A0[1] + dy * u + ny * o];
const car = (u: number, o: number, c: string, i: number) => { const p = P(u, o); return <g key={i} transform={`translate(${p[0]} ${p[1]}) rotate(${an})`}>{N(2).map((j) => <circle key={j} cx={-52 + j * 104} cy={-8} r={15} fill="#f5e6c6" stroke={IK} strokeWidth={6} />)}<g transform={`translate(0 -16)`}><path d="M-92 0L92 0L120 -56L-64 -56Z" fill={IK} /></g><g transform={`rotate(${-an}) translate(0 -46)`}>{N(3).map((j) => { const y = 34 - j * 30, x = -58 + j * 58; return <g key={j}><path d={`M${x - 32} ${y}V${y - 92}H${x + 32}V${y}Z`} fill={c} stroke={IK} strokeWidth={6} /><rect x={x - 21} y={y - 78} width={42} height={40} fill="#f5e6c6" stroke={IK} strokeWidth={5} /><path d={`M${x - 14} ${y - 44}l16 -26M${x} ${y - 44}l14 -22`} stroke={IK} strokeWidth={2.5} /><path d={N(6).map((m) => `M${x - 26 + m * 10} ${y - 30}v24`).join('')} stroke={IK} strokeWidth={2.5} /><path d={`M${x - 40} ${y - 92}H${x + 40}L${x + 30} ${y - 106}H${x - 30}Z`} fill={IK} /></g>; })}</g></g>; };
const pass = (k - 0.5), bow = 46 * Math.exp(-((pass / 0.13) ** 2));
return <>
  <Bg c={['#f6ead0', '#eedbb2', '#dfc592']} />{N(44).map((i) => <path key={i} d={`M0 ${14 + i * 9}H${1920}`} stroke={IK} strokeWidth={1.1} opacity={0.24 - i * 0.004} />)}<circle cx={420} cy={250} r={104} fill="#f6ead0" stroke={IK} strokeWidth={4} />{N(36).map((i) => <path key={i} d={`M420 ${-124 + 0}V${-150 - (i % 2) * 24}`} stroke={IK} strokeWidth={3} transform={`rotate(${i * 10 + t * 20} 420 250) translate(0 250)`} />)}
  {N(3).map((i) => <g key={i} transform={`translate(${mod(i * 740 + 2220 * t, 2220) - 200} ${110 + i * 70})`}><path d="M-120 20C-130 -14 -92 -32 -66 -22C-56 -60 -2 -66 14 -36C40 -54 78 -40 76 -12C104 -16 124 2 114 20Z" fill="#f6ead0" stroke={IK} strokeWidth={4} />{N(5).map((j) => <path key={j} d={`M${-90 + j * 8} ${12 - j * 7}h${170 - j * 26}`} stroke={IK} strokeWidth={1.6} />)}</g>)}
  <path d="M-20 1100V960L330 930L1600 284L1940 210V1100Z" fill="#e6cfa0" stroke={IK} strokeWidth={6} />{N(64).map((i) => { const u = i / 63, x = mix(-20, 1940, u), y = x < 330 ? 960 - (x + 20) * 0.086 : x < 1600 ? 930 - (x - 330) * 0.5087 : 284 - (x - 1600) * 0.218; return <path key={i} d={`M${x} ${y + 6}q${-20 - (i % 3) * 10} 60 ${-60 - (i % 4) * 16} ${120 + (i % 5) * 40}`} stroke={IK} strokeWidth={2} fill="none" opacity={0.5} />; })}
  {HO.slice().sort((a, b) => b.d * b.s - a.d * a.s).filter((h) => h.s > 0).map((h, i) => { const p = P(0.12 + h.u * 0.86, 70 + h.d), g = 'h'; return <g key={g + i} transform={`translate(${p[0]} ${p[1] + 60})`}><path d={`M${-h.w / 2} 0V${-h.h}L0 ${-h.h - 44}L${h.w / 2} ${-h.h}V0Z`} fill="#f3e2bd" stroke={IK} strokeWidth={5} /><path d={`M${-h.w / 2 - 8} ${-h.h + 4}L0 ${-h.h - 48}L${h.w / 2 + 8} ${-h.h + 4}L0 ${-h.h - 26}Z`} fill={i % 3 ? IK : '#a8372a'} />{N(4).map((j) => <path key={j} d={`M${h.w / 2 - 4 - j * 6} ${-h.h + 8}V-4`} stroke={IK} strokeWidth={2} />)}{N(2).map((j) => <rect key={j} x={-h.w / 2 + 9 + j * 22} y={-h.h + 18} width={13} height={20} fill={IK} />)}</g>; })}
  {N(50).map((i) => { const p = P(i / 49, 0); return <path key={i} d={`M${p[0] - nx * 66} ${p[1] - ny * 66}L${p[0] + nx * 66} ${p[1] + ny * 66}`} stroke={IK} strokeWidth={7} opacity={0.75} />; })}
  {[-46, -14, 14, 46].map((o, i) => <path key={i} d={sm(N(41).map((j) => { const u = j / 40, b = 30 * Math.exp(-(((u - 0.5) / 0.13) ** 2)) * (o < 0 ? -1 : 1); return P(u, o + b * 0.9); }))} stroke={IK} strokeWidth={6} fill="none" />)}
  {[[k, -30 - bow * 0.62], [1 - k, 30 + bow * 0.62]].map(([u, o], i) => { const p = P(0.07 + u * 0.86, o), q = P(0.98, o); return <path key={i} d={`M${p[0]} ${p[1] - 14}L${q[0]} ${q[1] - 14}`} stroke="#a8372a" strokeWidth={4} />; })}
  {car(0.07 + k * 0.86, -30 - bow * 0.62, '#a8372a', 0)}{car(0.07 + (1 - k) * 0.86, 30 + bow * 0.62, '#c98a4a', 1)}
  {[[A1[0] + 60, A1[1] + 4], [A0[0] - 90, A0[1] + 42]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><path d="M-90 0V-110H90V0Z" fill="#f3e2bd" stroke={IK} strokeWidth={6} /><path d="M-110 -106L0 -170L110 -106Z" fill="#a8372a" stroke={IK} strokeWidth={6} /><path d="M-54 0V-60A20 20 0 0 1 -14 -60V0ZM14 0V-60A20 20 0 0 1 54 -60V0Z" fill={IK} /><g transform={`rotate(${(i ? -1 : 1) * 360 * (k * 2)} 0 -138)`}><circle cy={-138} r={17} fill="#f3e2bd" stroke={IK} strokeWidth={5} /><path d="M-17 -138H17M0 -155V-121" stroke={IK} strokeWidth={4} /></g></g>)}<Gr c={IK} o={0.16} n={600} />
</>;
};

export const Z0682FunicularPair: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
