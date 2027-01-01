import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Daun tumbuh berturutan sepanjang bingkai, kilau emas berlari; selepas penuh, daun menguncup semula. */
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const k = cl((v - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (v: number) => ((v % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const RG: React.FC<{id: string; c: string[]; o?: number[]; cx?: number; cy?: number; r?: number; u?: number[]}> = ({id, c, o, cx = 0.5, cy = 0.5, r = 0.5, u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx, cy, r})}>{c.map((k, i) => <stop key={i} offset={o ? o[i] : i / (c.length - 1)} stopColor={k} />)}</radialGradient>;
/** Lekuk bola golf: titik Fibonacci pada sfera, diputar `a` (radian) ikut arah gerak `dir`, sebagai satu path. */
const dimples = (r: number, a: number, dir = 0, n = 0, tilt = 0.4) => {
  const N = n || (r > 150 ? 300 : r > 45 ? 190 : 90), s = r * (1.72 / Math.sqrt(N)), ca = Math.cos(a), sa = Math.sin(a), cd = Math.cos(dir), sd = Math.sin(dir), f = (v: number) => v.toFixed(r > 60 ? 1 : 2);
  let d = '';
  for (let i = 0; i < N; i++) {
    const y0 = 1 - (2 * (i + 0.5)) / N, q = Math.sqrt(1 - y0 * y0), g = i * 2.399963 + tilt, x0 = q * Math.cos(g), z0 = q * Math.sin(g);
    const u = x0 * ca + z0 * sa, z = -x0 * sa + z0 * ca; if (z < 0.12) continue;
    const x = (u * cd - y0 * sd) * r * 0.985, y = (u * sd + y0 * cd) * r * 0.985, R = s * 0.94, e = R * z, h = Math.hypot(x, y) || 1, ux = x / h, uy = y / h;
    d += `M${f(x - uy * R)} ${f(y + ux * R)}A${f(e)} ${f(R)} ${((Math.atan2(uy, ux) * 180) / Math.PI).toFixed(0)} 1 0 ${f(x + uy * R)} ${f(y - ux * R)}A${f(e)} ${f(R)} ${((Math.atan2(uy, ux) * 180) / Math.PI).toFixed(0)} 1 0 ${f(x - uy * R)} ${f(y + ux * R)}Z`;
  }
  return d;
};

export const P0196GoldFoilFrame: React.FC = () => {
  const t = useT();
  const u = fr(t + 0.45), gw = (k: number) => ss(0.02 + k * 0.3, 0.12 + k * 0.3, u) * (1 - ss(0.72 + k * 0.14, 0.82 + k * 0.14, u)), hx = 1010 * 0.5 + 200, N = 30;
  return (
    <AbsoluteFill style={{background: '#fbf6ea'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><RG id="b" cx={0.5} cy={0.5} r={0.8} c={['#fffdf7', '#faf4e6', '#e9dcc0']} /><linearGradient id="g" gradientUnits="userSpaceOnUse" x1={0} y1={0} x2={480} y2={270} spreadMethod="repeat" gradientTransform={`translate(${480 * 2 * t} ${270 * 2 * t})`}>{[['#b57f22', 0], ['#e9bf58', 0.25], ['#fff6cc', 0.45], ['#e0aa3a', 0.6], ['#9c6a16', 0.85], ['#b57f22', 1]].map(([c, o]) => <stop key={o} offset={o} stopColor={String(c)} />)}</linearGradient></defs><rect width={W} height={H} fill="url(#b)" />{A(60, (i) => <path key={i} d={`M${(i * 397) % W} ${(i * 211) % H}l${24 + (i % 4) * 9} ${(i % 3) * 4 - 4}`} stroke="#c9b288" strokeWidth={2} opacity={0.18} />)}<g stroke="url(#g)" fill="none"><rect x={130} y={100} width={1660} height={880} rx={16} strokeWidth={9} /><rect x={154} y={124} width={1612} height={832} rx={9} strokeWidth={3} /></g>
        <g fill="url(#g)">{[[1, 1], [-1, 1], [1, -1], [-1, -1]].map(([sx, sy], q) => A(N, (i) => { const k = i / (N - 1), L = 760 + 380, d = k * L, horiz = d > 380, r0 = mulberry32(i + 3)(), X = horiz ? 142 - 960 + (d - 380) * 0.98 : 142 - 960, Y = horiz ? 112 - 540 : 112 - 540 + (380 - d) * 1.02, g = gw(Math.abs(k - 0.33) * 1.1), sh = 0.5 + 0.5 * wave(t, 2, -(sx * X + sy * Y) / 1100), a = horiz ? 90 : 0, w = 1 + 0.25 * r0; return A(3, (m) => <path key={`${q}${i}${m}`} d={m === 2 ? 'M-6 -52a9 9 0 1 0 18 0a9 9 0 1 0 -18 0' : 'M0 0Q-21 -34 0 -78Q21 -34 0 0Z'} transform={`translate(960 540) scale(${sx} ${sy}) translate(${X.toFixed(1)} ${Y.toFixed(1)}) rotate(${(a + [-44, 44, 12][m] + 4 * wave(t, 2, k)).toFixed(1)}) scale(${(g * w).toFixed(3)})`} fill={`hsl(${41 + 6 * sh} ${66 + 18 * sh}% ${(39 + 40 * sh ** 2).toFixed(1)}%)`} />); }))}
          {[[960, 112, 0], [960, 968, 180]].map(([x, y, a], i) => { const g = ss(0.3, 0.44, u) * (1 - ss(0.7, 0.8, u)); return <g key={i} transform={`translate(${x} ${y}) rotate(${a}) scale(${0.25 + 0.75 * g})`}><path d="M-58 -70H58Q54 -36 18 -22L8 66L0 92L-8 66L-18 -22Q-54 -36 -58 -70Z" stroke="#fbf6ea" strokeWidth={9} />{i === 0 && null}</g>; })}{[[130, 540], [1790, 540]].map(([x, y], i) => { const g = ss(0.34, 0.48, u) * (1 - ss(0.68, 0.78, u)); return <g key={i} transform={`translate(${x} ${y}) scale(${0.3 + 0.7 * g})`}><circle r={66} stroke="#fbf6ea" strokeWidth={11} /><path d={dimples(56, t * TAU, 0.3, 64)} fill="#fbf6ea" opacity={0.85} /></g>; })}</g>
        {A(30, (i) => { const r = mulberry32(i + 8), s = Math.max(0, wave(t, 2, r())) ** 2, e = r() > 0.5, x = e ? 130 + r() * 1660 : r() > 0.5 ? 130 : 1790, y = e ? (r() > 0.5 ? 100 : 980) : 100 + r() * 880; return <path key={i} d="M0 -26L5 -5L26 0L5 5L0 26L-5 5L-26 0L-5 -5Z" transform={`translate(${x + (r() - 0.5) * 90} ${y + (r() - 0.5) * 90}) scale(${s})`} fill="#fff8dc" stroke="#e0b048" strokeWidth={1.500} />; })}
      </svg>
    </AbsoluteFill>
  );
};
