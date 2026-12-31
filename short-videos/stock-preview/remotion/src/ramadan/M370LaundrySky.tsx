import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Mendongak antara dua blok lama sebelum raya: baju raya di ampaian berkibar merentas langit, merpati melintas. */
const N = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const VX = 960, VY = 150; // titik lenyap di langit
const at = (x: number, y: number, k: number): [number, number] => [VX + (x - VX) * k, VY + (y - VY) * k];
const pp = (p: [number, number][]) => p.map((q) => q.map((v) => v.toFixed(1)).join(',')).join(' ');
const r = mulberry32(370);
type G = {k: number; c: string; d: string; w: number};
// jenis pakaian: titik dalam unit [-1..1] x [0..1]
const SHAPE: [number, number][][] = [
  [[-0.42, 0], [-0.16, 0], [0, 0.05], [0.16, 0], [0.42, 0], [1, 0.34], [0.84, 0.46], [0.5, 0.3], [0.56, 1], [-0.56, 1], [-0.5, 0.3], [-0.84, 0.46], [-1, 0.34]],
  [[-0.36, 0], [0.36, 0], [0.44, 0.1], [0.62, 1], [0.12, 1], [0, 0.32], [-0.12, 1], [-0.62, 1], [-0.44, 0.1]],
  [[-0.8, 0], [0.8, 0], [0.8, 1], [-0.8, 1]],
  [[-0.38, 0], [-0.14, 0], [0, 0.07], [0.14, 0], [0.38, 0], [0.96, 0.4], [0.76, 0.54], [0.46, 0.36], [0.46, 0.78], [-0.46, 0.78], [-0.46, 0.36], [-0.76, 0.54], [-0.96, 0.4]],
];
const COL = [['#f27d72', '#c9554f'], ['#5fb7a8', '#3a8d82'], ['#f6c65b', '#cf9a35'], ['#8e7cc3', '#66559b'], ['#f3a7bd', '#cf7793'], ['#fff6e6', '#d8c8b4'], ['#4f8fc9', '#34699c'], ['#9fc46a', '#729643']];
const LINES = [{y: 150, d: 412, s: 0.52, n: 6}, {y: 290, d: 540, s: 0.68, n: 6}, {y: 478, d: 720, s: 0.92, n: 6}, {y: 706, d: 940, s: 1.26, n: 5}].map((l) => ({...l, x0: 960 - l.d, x1: 960 + l.d})).map((l, q) => ({...l, it: N(l.n, (i) => ({k: [0, 1, 2, 3, 0, 1, 3, 2][(i * 3 + q * 2) % 8], c: (i * 3 + q * 5) % 8, ph: r()}))}));
const Cloth: React.FC<{k: number; c: number; w: number; h: number; t: number; ph: number}> = ({k, c, w, h, t, ph}) => {
  const f = (u: number, v: number): [number, number] => [u * w * (1 + 0.05 * wave(t, 2, ph + v)) + v * v * (w * 0.4 * (0.4 + wave(t, 2, ph - v * 0.2))) + Math.sin(6.283 * (t * 3 + ph - v * 0.8 + u * 0.2)) * w * 0.09 * v, v * h * (0.93 + 0.07 * wave(t, 2, ph + 0.3 + u * 0.1)) - v * v * h * 0.1 * wave(t, 2, ph - 0.1 + u * 0.12)];
  const S = SHAPE[k], sm = (p: [number, number][]) => { const o: [number, number][] = []; p.forEach((a, i) => { const b = p[(i + 1) % p.length], n = Math.max(1, Math.round(Math.hypot(a[0] - b[0], (a[1] - b[1]) * 1.4) * 6)); for (let q = 0; q < n; q++) o.push(f(a[0] + ((b[0] - a[0]) * q) / n, a[1] + ((b[1] - a[1]) * q) / n)); }); return pp(o); };
  const [A, B] = COL[c], id = `k${k}${c}${Math.round(ph * 1e5)}`;
  return (
    <g><clipPath id={id}><polygon points={sm(S)} /></clipPath><polygon points={sm(S)} fill={A} />
      <g clipPath={`url(#${id})`}>{N(4, (i) => { const u = -0.75 + i * 0.5; return <polygon key={i} points={pp([...N(9, (q) => f(u + 0.05 * wave(t, 2, ph + q * 0.06), q / 8)), ...N(9, (q) => f(u + 0.2 + 0.09 * wave(t, 2, ph + q * 0.09 + 0.2), 1 - q / 8))])} fill={B} opacity={0.5} />; })}
        {k === 2 && N(4, (i) => <polygon key={i} points={pp([...N(7, (q) => f(-0.9 + q * 0.3, 0.12 + i * 0.24)), ...N(7, (q) => f(0.9 - q * 0.3, 0.2 + i * 0.24))])} fill="#fff6e6" opacity={0.6} />)}
        {(k === 0 || k === 3) && <><polygon points={pp([f(-0.07, 0.02), f(0.07, 0.02), f(0.05, 0.4), f(-0.05, 0.4)])} fill="#fff6e6" opacity={0.85} />{N(3, (i) => { const [x, y] = f(0, 0.1 + i * 0.1); return <circle key={i} cx={x} cy={y} r={w * 0.035} fill={B} />; })}<polygon points={pp([...N(7, (q) => f(-0.6 + q * 0.2, k ? 0.7 : 0.88)), ...N(7, (q) => f(0.6 - q * 0.2, k ? 0.76 : 0.95))])} fill="#fff6e6" opacity={0.65} /></>}</g>
      {[k === 2 ? -0.7 : -0.32, k === 2 ? 0.7 : 0.32].map((u) => <rect key={u} x={u * w - w * 0.035} y={-h * 0.05} width={w * 0.07} height={h * 0.11} rx={w * 0.02} fill="#b9793f" />)}</g>
  );
};
const LV = [400, 470, 560, 680, 850, 1090]; // jarak skrin setiap tingkat dari titik lenyap (atas -> dekat)
const Wall: React.FC<{s: number; t: number}> = ({s, t}) => {
  const c = s < 0 ? ['#e8926a', '#c0674a', '#f9cfa6', '#d9805a'] : ['#f0cf9f', '#cf9f6c', '#fdeccb', '#e3ba86'];
  const q = (d: number, z: number): [number, number] => [VX + s * d, VY + z * d];
  return (
    <g><polygon points={pp([[VX + s * 400, -40], [VX + s * 1000, -40], [VX + s * 1000, 1120], [VX + s * 400, 1120]])} fill={c[0]} />
      {LV.slice(0, 5).map((d0, row) => { const d1 = LV[row + 1], a = d0 + (d1 - d0) * 0.2, b = d0 + (d1 - d0) * 0.8; return <g key={row}>{N(12, (i) => { const z0 = -0.62 + i * 0.27, z1 = z0 + 0.15, o = wave(t, 1, row * 0.23 + i * 0.31); return <g key={i}>{i % 2 === 0 && <polygon points={pp([q(d0, z0 - 0.06), q(d1, z0 - 0.06), q(d1, z1 + 0.06), q(d0, z1 + 0.06)])} fill={c[3]} opacity={0.6} />}<polygon points={pp([q(a, z0 - 0.025), q(b, z0 - 0.025), q(b, z1 + 0.025), q(a, z1 + 0.025)])} fill={c[2]} /><polygon points={pp([q(a + 4, z0), q(b - 5, z0), q(b - 5, z1), q(a + 4, z1)])} fill="#4b3a4c" /><polygon points={pp([q(a + 4, z0), q(b - 5, z0), q(b - 5, z1), q(a + 4, z1)])} fill="#ffd386" opacity={0.45 + 0.4 * o} /><path d={`M${q((a + b) / 2, z0).join(' ')}L${q((a + b) / 2, z1).join(' ')}M${q(a + 4, (z0 + z1) / 2).join(' ')}L${q(b - 5, (z0 + z1) / 2).join(' ')}`} stroke={c[2]} strokeWidth={2 + row} />
          {row > 1 && i % 3 === 1 && <g><polygon points={pp([q(b, z0 - 0.05), q(b + 12 + row * 5, z0 - 0.05), q(b + 12 + row * 5, z1 + 0.05), q(b, z1 + 0.05)])} fill={s < 0 ? '#3f9a8c' : '#c9554f'} /><path d={N(7, (k) => { const z = z0 - 0.04 + k * 0.037; return `M${q(b, z).join(' ')}L${q(b + 12 + row * 5, z).join(' ')}`; }).join('')} stroke="#fff6e6" strokeWidth={2 + row} /></g>}</g>; })}
        <rect x={s > 0 ? VX + d0 - 3 : VX - d0 - 4 - row * 2.4} y={-40} width={7 + row * 2.4} height={1180} fill={c[1]} /><rect x={s > 0 ? VX + d0 + 4 + row * 2 : VX - d0 - 8 - row * 4} y={-40} width={4 + row} height={1180} fill={c[2]} opacity={0.8} /></g>; })}
      <rect x={s > 0 ? VX + 388 : VX - 402} y={-40} width={14} height={1180} fill={c[1]} /></g>
  );
};
export const M370LaundrySky: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#7cc4ea'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="s" gradientUnits="userSpaceOnUse" cx={960} cy={560} r={900}><stop offset="0" stopColor="#c9ecf6" /><stop offset="1" stopColor="#4fa4dc" /></radialGradient><radialGradient id="g" gradientUnits="userSpaceOnUse" cx={960} cy={120} r={760}><stop offset="0" stopColor="#fff6d6" stopOpacity="0.85" /><stop offset="1" stopColor="#fff6d6" stopOpacity="0" /></radialGradient></defs>
        <rect width={W} height={H} fill="url(#s)" />
        {[[760, 860, 1.5, 0], [1180, 960, 1.1, 0.4], [1030, 560, 0.8, 0.7]].map(([x, y, s, p], i) => <g key={i} transform={`translate(${x + wave(t, 1, p) * 50} ${y}) scale(${s})`} fill="#fff" opacity={0.85}><ellipse rx={150} ry={34} cy={16} /><circle cx={-60} cy={-6} r={46} /><circle cx={10} cy={-26} r={58} /><circle cx={78} cy={0} r={40} /></g>)}
        <Wall s={-1} t={t} /><Wall s={1} t={t} /><rect width={W} height={H} fill="url(#g)" opacity={0.6 + 0.08 * wave(t, 1)} />
        {N(5, (i) => { const u = (t + i / 5) % 1, x = 420 + u * 1080, y = 1130 - u * 1200 + Math.sin(i * 3) * 60, f = wave(t, 10, i * 0.3), s = 0.95 - u * 0.5; return <g key={i} transform={`translate(${x} ${y}) rotate(-46) scale(${s})`}><path d={`M-6 -6L${-26} ${-56 * (0.5 + 0.5 * f) - 8}L22 -4ZM-6 6L${-26} ${56 * (0.5 + 0.5 * f) + 8}L22 4Z`} fill="#dfe8ef" /><path d="M-46 -9L-20 -6C0 -14 24 -10 40 0C24 10 0 14 -20 6L-46 9Z" fill="#fff" /></g>; })}
        {LINES.map((l, q) => { const sag = 46 * l.s * 1.3, ly = (u: number) => l.y + Math.sin(u * Math.PI) * (sag + wave(t, 1, q * 0.2) * 7 * l.s) + (q % 2 ? u : 1 - u) * 26 * l.s; return (
          <g key={q}><path d={'M' + N(25, (i) => `${l.x0 + ((l.x1 - l.x0) * i) / 24} ${ly(i / 24)}`).join('L')} stroke="#5a4650" strokeWidth={2 + 3.4 * l.s} fill="none" />{[0, 1].map((u) => <circle key={u} cx={l.x0 + (l.x1 - l.x0) * u} cy={ly(u)} r={11 * l.s} fill="#5a4650" />)}
            {l.it.map((g, i) => { const u = (i + 0.75) / (l.n + 0.5), e = (ly(u + 0.01) - ly(u - 0.01)) / ((l.x1 - l.x0) * 0.02); return <g key={i} transform={`translate(${l.x0 + (l.x1 - l.x0) * u} ${ly(u)}) rotate(${Math.atan(e) * 57.3})`}><Cloth k={g.k} c={g.c} w={104 * l.s} h={230 * l.s} t={t} ph={g.ph} /></g>; })}
            {q < 3 && N(15, (i) => { const u = (i + 0.5) / 15; return <circle key={i} cx={l.x0 + (l.x1 - l.x0) * u} cy={ly(u) - 7 * l.s} r={5 * l.s} fill={i % 2 ? '#fff3c0' : '#ff9d7a'} opacity={0.6 + 0.4 * wave(t, 3, i / 5)} />; })}</g>); })}
      </svg>
    </AbsoluteFill>
  );
};
