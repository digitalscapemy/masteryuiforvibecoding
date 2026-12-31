import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Shebeke Azerbaijan: kepingan kayu berlidah dan kaca warna bercantum tanpa paku, kemudian terurai semula. */
const CX = 1300, CY = 540, S = 128; // sel segi enam
const COL = ['#d9382e', '#1f63c4', '#f0a92a', '#1d9467', '#e7e1cf'];
const hex = (q: number, r: number) => ({x: CX + S * Math.sqrt(3) * (q + r / 2), y: CY + S * 1.5 * r});
const RAD = 2;
const CELLS = Array.from({length: 2 * RAD + 1}, (_, a) => Array.from({length: 2 * RAD + 1}, (_, b) => ({q: a - RAD, r: b - RAD}))).flat().filter((c) => Math.abs(c.q + c.r) <= RAD).map((c) => ({...c, ...hex(c.q, c.r)}));
const pt = (x: number, y: number, r: number, a: number) => [x + Math.cos(a) * r, y + Math.sin(a) * r];
const pd = (p: number[][]) => 'M' + p.map((v) => `${v[0].toFixed(1)} ${v[1].toFixed(1)}`).join('L') + 'Z';
type G = {d: string; c: string; x: number; y: number; o: number; rot: number; dist: number};
const GL: G[] = [], WD: (G & {len: number; a: number})[] = [];
const rnd = mulberry32(5);
const seen = new Set<string>();
for (const c of CELLS) {
  const st: number[][] = []; for (let k = 0; k < 12; k++) st.push(pt(0, 0, k % 2 ? S * 0.33 : S * 0.6, (k * TAU) / 12 + Math.PI / 6));
  const di = Math.hypot(c.x - CX, c.y - CY) / 460;
  GL.push({d: pd(st), c: COL[(Math.abs(c.q * 2 + c.r) + 5) % 3], x: c.x, y: c.y, o: di, rot: 60, dist: 1});
  for (let k = 0; k < 6; k++) { // layang antara bucu bintang
    const a = (k * TAU) / 6 + Math.PI / 6 + Math.PI / 6, am = a, p = [pt(0, 0, S * 0.33, am), pt(0, 0, S * 0.6, am - Math.PI / 6), pt(0, 0, S, am - Math.PI / 6), pt(0, 0, S * 0.866, am), pt(0, 0, S, am + Math.PI / 6), pt(0, 0, S * 0.6, am + Math.PI / 6)];
    const m = pt(0, 0, S * 0.66, am);
    GL.push({d: pd(p.map((v) => [v[0] - m[0], v[1] - m[1]])), c: COL[3 + ((k + c.q + 9) % 2)], x: c.x + m[0], y: c.y + m[1], o: di + 0.06 + k * 0.012, rot: 40 * (k % 2 ? 1 : -1), dist: 1});
  }
  const bar = (x0: number, y0: number, x1: number, y1: number, o: number) => { const mx = (x0 + x1) / 2, my = (y0 + y1) / 2, key = `${Math.round(mx / 4)},${Math.round(my / 4)}`; if (seen.has(key)) return; seen.add(key); WD.push({d: '', c: ['#8a532c', '#7a4524', '#9a6236'][Math.floor(rnd() * 3)], x: mx, y: my, o, rot: rnd() > 0.5 ? 90 : -90, dist: 1, len: Math.hypot(x1 - x0, y1 - y0), a: (Math.atan2(y1 - y0, x1 - x0) * 180) / Math.PI}); };
  for (let k = 0; k < 6; k++) { const a = (k * TAU) / 6 + Math.PI / 6, A = pt(c.x, c.y, S, a), B = pt(c.x, c.y, S, a + TAU / 6), C = pt(c.x, c.y, S * 0.6, a), D0 = pt(c.x, c.y, S * 0.33, a + Math.PI / 6), E = pt(c.x, c.y, S * 0.6, a + TAU / 6); bar(A[0], A[1], B[0], B[1], di + 0.02); bar(C[0], C[1], D0[0], D0[1], di + 0.04); bar(D0[0], D0[1], E[0], E[1], di + 0.05); bar(C[0], C[1], A[0], A[1], di + 0.05); }
}
const mxO = Math.max(...GL.map((g) => g.o), ...WD.map((g) => g.o));
const ss = (x: number) => { const k = Math.min(1, Math.max(0, x)); return k * k * k * (k * (6 * k - 15) + 10); };

export const M109ShebekeAssembly: React.FC = () => {
  const t = useT();
  const apart = (o: number) => { const q = (o / mxO) * 0.22; return 1 - ss((t - 0.06 - q) / 0.17) + ss((t - 0.66 - (0.22 - q) * 0.6) / 0.19); };
  const whole = ss((t - 0.4) / 0.08) * (1 - ss((t - 0.66) / 0.08));
  const place = (g: G, z: number) => { const h = apart(g.o), dx = (g.x - CX) * 0.62 * h, dy = (g.y - CY) * 0.5 * h + 0; return {h, tf: `translate(${g.x + dx} ${g.y + dy - 20 * h * z}) rotate(${g.rot * h}) scale(${1 + 0.1 * h * z})`, sh: `translate(${g.x + dx + 14 + 40 * h} ${g.y + dy + 18 + 60 * h}) rotate(${g.rot * h})`}; };
  return (
    <AbsoluteFill style={{background: '#e9dcc4'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fbf3e2" /><stop offset="0.5" stopColor="#ecdcc0" /><stop offset="1" stopColor="#bf9d76" /></linearGradient>
          <linearGradient id="sheen" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.75" /><stop offset="0.35" stopColor="#fff" stopOpacity="0.1" /><stop offset="1" stopColor="#000" stopOpacity="0.25" /></linearGradient>
          <pattern id="gr" width="70" height="16" patternUnits="userSpaceOnUse"><path d="M0 4Q30 0 70 5M0 11Q40 15 70 10" fill="none" stroke="#3d1f0d" strokeWidth="1.3" opacity="0.5" /></pattern>
          <pattern id="wall" width="140" height="120" patternUnits="userSpaceOnUse"><path d="M10 20l30 3M80 66l34 -4M30 98l22 3M104 16l16 2" stroke="#a37d50" strokeWidth="1.6" opacity="0.25" /></pattern>
          <filter id="soft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="9" /></filter>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" /><rect width={W} height={H} fill="url(#wall)" />
        {/* cahaya warna jatuh di dinding bila siap */}
        <g opacity={whole * 0.55} filter="url(#soft)" transform="translate(-540 170) skewX(-10)">{GL.filter((g) => g.x < CX + 160).map((g, i) => <path key={i} d={g.d} transform={`translate(${g.x} ${g.y}) scale(0.92)`} fill={g.c} opacity={0.7} />)}</g>
        <g fill="#5a3a20" opacity={0.17}>{WD.map((g, i) => <rect key={i} x={-g.len / 2} y={-8} width={g.len} height={16} transform={place(g, 1).sh + ` rotate(${g.a})`} />)}{GL.map((g, i) => <path key={'g' + i} d={g.d} transform={place(g, 1).sh} />)}</g>
        {GL.map((g, i) => { const p = place(g, 1); return <g key={i} transform={p.tf}><path d={g.d} fill={g.c} fillOpacity={0.88} /><path d={g.d} fill="url(#sheen)" opacity={0.75} /><path d={g.d} fill="none" stroke="#fff" strokeOpacity={0.65} strokeWidth={2} /></g>; })}
        {WD.map((g, i) => { const p = place(g, 1.6), L = g.len / 2 + 5; return <g key={i} transform={p.tf + ` rotate(${g.a})`}><path d={`M${-L} 0L${-L + 9} -9H${L - 9}L${L} 0L${L - 9} 9H${-L + 9}Z`} fill={g.c} stroke="#3d1f0d" strokeWidth={1.6} /><path d={`M${-L + 9} -9H${L - 9}L${L} 0L${L - 9} 9H${-L + 9}Z`} fill="url(#gr)" /><path d={`M${-L + 10} -6.5H${L - 10}`} stroke="#f0bf86" strokeWidth={2.6} opacity={0.75} /></g>; })}
        <rect x={-700 + ss((t - 0.44) / 0.2) * 2900} y={-100} width={170} height={1300} fill="#fff" opacity={0.2 * whole} transform="rotate(14 960 540)" />
      </svg>
    </AbsoluteFill>
  );
};
