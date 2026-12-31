import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Voxel isometrik: bungkusan meluncur turun gelongsor pusat isihan ke timbunan yang semakin tinggi, kemudian timbunan mendap semula. */
const ss = (x: number) => { const v = Math.min(1, Math.max(0, x)); return v * v * (3 - 2 * v); };
const U = 46, P = (x: number, y: number, z: number): [number, number] => [1210 + (x - y) * U * 0.866, 620 + (x + y) * U * 0.5 - z * U];
const f = (v: number[][]) => 'M' + v.map(([a, b, c]) => P(a, b, c).map((n) => n.toFixed(1)).join(' ')).join('L') + 'Z';
const Cube: React.FC<{x: number; y: number; z: number; s?: number; h?: number; w?: number; c: string[]; tape?: boolean}> = ({x, y, z, s = 1, h, w, c, tape}) => { const a = w ?? s, b = s, k = h ?? s; return <g strokeLinejoin="round" strokeWidth={1.5}><path d={f([[x, y, z + k], [x + a, y, z + k], [x + a, y + b, z + k], [x, y + b, z + k]])} fill={c[0]} stroke={c[0]} /><path d={f([[x, y + b, z], [x + a, y + b, z], [x + a, y + b, z + k], [x, y + b, z + k]])} fill={c[1]} stroke={c[1]} /><path d={f([[x + a, y, z], [x + a, y + b, z], [x + a, y + b, z + k], [x + a, y, z + k]])} fill={c[2]} stroke={c[2]} />{tape && <g><path d={f([[x + a * 0.4, y, z + k + 0.01], [x + a * 0.6, y, z + k + 0.01], [x + a * 0.6, y + b, z + k + 0.01], [x + a * 0.4, y + b, z + k + 0.01]])} fill="#fff3c4" /><path d={f([[x + a * 0.4, y + b, z + k * 0.55], [x + a * 0.6, y + b, z + k * 0.55], [x + a * 0.6, y + b, z + k], [x + a * 0.4, y + b, z + k]])} fill="#f7dc8c" /></g>}</g>; };
const YL = ['#ffd766', '#f0a830', '#c97a1c'], CR = ['#fff0cf', '#e6c894', '#c09c66'], PK = ['#ff9ac2', '#e0659a', '#b04278'], PU = ['#8c6cf0', '#5f42c4', '#412a96'], DP = ['#5a3fb0', '#3b2684', '#291a62'], ST = ['#c9bcff', '#8f7de0', '#6a58bd'];
const r = mulberry32(345);
const PILE: {x: number; y: number; z: number; c: string[]; o: number}[] = [];
[[5, 0], [4, 1], [3, 2], [1.6, 3]].forEach(([n, z]) => { for (let a = 0; a < n; a++) for (let b = 0; b < n; b++) { const off = (5 - n) * 0.62; if (r() > 0.08 || !z) PILE.push({x: 1.2 + off + a * 1.24 + (r() - 0.5) * 0.16, y: 0.4 + off + b * 1.24 + (r() - 0.5) * 0.16, z: z * 1.08, c: [YL, CR, PK, YL, CR][Math.floor(r() * 5)], o: 0}); } });
PILE.forEach((p, i) => (p.o = i / PILE.length));
const DRAW = [...PILE].sort((a, b) => a.z - b.z || a.x + a.y - b.x - b.y);
export const W345ParcelChute: React.FC = () => {
  const t = useT(), up = 0.3 + 0.72 * ss(t / 0.78), sink = ss((t - 0.8) / 0.2), lev = up - sink * 0.72;
  return (
    <AbsoluteFill style={{background: '#3a2389'}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><radialGradient id="b345" cx=".6" cy=".5" r=".75"><stop offset="0" stopColor="#7a58e6" /><stop offset=".55" stopColor="#4c31ab" /><stop offset="1" stopColor="#23145c" /></radialGradient></defs>
      <rect width={W} height={H} fill="url(#b345)" />
      {/* lantai voxel */}
      {Array.from({length: 12}, (_, y) => Array.from({length: 12}, (_, x) => { const a = x - 3, b = y - 3, z = -0.6 + 0.1 * wave(t, 1, (x + y) / 14); return <Cube key={`${y}${x}`} x={a} y={b} z={z} s={0.97} h={0.5} c={(x + y) % 2 ? DP : PU} />; }))}
      {/* menara + gelongsor, dari belakang ke depan */}
      <Cube x={-2.8} y={0.6} z={0} s={1.9} h={9} w={1.9} c={ST} />{[1.5, 3.5, 5.5, 7.5].map((z) => <path key={z} d={f([[-2.5, 2.51, z], [-1.2, 2.51, z], [-1.2, 2.51, z + 1], [-2.5, 2.51, z + 1]])} fill={wave(t, 3, z * 0.2) > 0 ? '#ffd766' : '#3b2684'} />)}
      {Array.from({length: 22}, (_, i) => { const u = i / 21, x = -0.9 + u * 3.2, z = 8.4 - u * 4.1 - Math.sin(u * Math.PI) * 0.5; return <g key={i}><Cube x={x} y={0.7} z={z - 0.22} s={1.7} w={0.17} h={0.22} c={['#ff9ac2', '#c74f86', '#a03a70']} /></g>; })}
      {[0, 1, 2, 3, 4].map((i) => { const q = (t * 5 + i / 5) % 1; if (q > 0.62) return null; const u = q / 0.62, x = -0.9 + u * 3.0, z = 8.4 - u * 4.1 - Math.sin(u * Math.PI) * 0.5; return t < 0.86 || q > (t - 0.86) * 8 ? <Cube key={i} x={x} y={1.0} z={z} s={0.95} c={[YL, CR, PK, CR, YL][i]} tape /> : null; })}
      {Array.from({length: 22}, (_, i) => { const u = i / 21, x = -0.9 + u * 3.2, z = 8.4 - u * 4.1 - Math.sin(u * Math.PI) * 0.5; return <Cube key={i} x={x} y={2.4} z={z - 0.22} s={0.16} w={0.17} h={0.7} c={['#ffc2da', '#e0659a', '#b04278']} />; })}
      {/* timbunan */}
      {DRAW.map((p, i) => { const k = (lev - p.o) * 9; if (k <= 0) return null; const e = Math.min(1, k), fall = sink > 0 ? 0 : 1 - e; return <Cube key={i} x={p.x} y={p.y} z={p.z + fall * fall * 3.4 - (sink > 0 ? (1 - e) * 1.1 : 0)} s={1.1 * (sink > 0 ? Math.max(0.05, e) : Math.min(1, k * 3))} c={p.c} tape />; })}
      {/* robot pengisih kecil di depan */}
      {[[5.8, 7.4, 0], [8.0, 6.2, 0.5]].map(([x, y, ph], i) => { const m = 1.1 * wave(t, 1, ph), b = 0.05 * wave(t, 12, ph); return <g key={i}><Cube x={x + m} y={y} z={-0.05} s={1} h={0.35} c={['#46e0c4', '#22a892', '#127869']} /><Cube x={x + m + 0.14} y={y + 0.14} z={0.32 + b} s={0.72} c={CR} tape /></g>; })}
      {[0, 1, 2, 3, 4, 5, 6].map((i) => { const q = (t * 2 + i / 7) % 1, [x, y] = P(-4 + i * 1.7, 9.4 - i * 0.4, 1 + q * 7); return <path key={i} d={`M${x} ${y - 9}l9 5v10l-9 5 -9 -5v-10Z`} fill="#ffd766" opacity={Math.sin(q * Math.PI) * 0.55} />; })}
    </svg></AbsoluteFill>
  );
};
