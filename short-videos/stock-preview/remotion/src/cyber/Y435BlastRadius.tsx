import React from 'react';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

/** Low-poly rupa bumi: kawah insiden merah memancarkan riak; gelang pembendungan biru menahannya. */
const NX = 34, NY = 24, r0 = mulberry32(51), J = Array.from({length: (NX + 1) * (NY + 1)}, () => [(r0() - 0.5) * 0.7, (r0() - 0.5) * 0.7, r0()]);
const RING = 5.4;
const mix = (a: number[], b: number[], k: number) => a.map((v, i) => Math.round(v + (b[i] - v) * k));
export const Y435BlastRadius: React.FC = () => {
  const t = useT();
  const V = J.map(([dx, dy, q], n) => { const i = n % (NX + 1), j = Math.floor(n / (NX + 1)), x = i - NX / 2 + dx, y = j - NY / 2 + dy, d = Math.hypot(x, y * 1.05); let z = q * 0.9 + 0.5 * Math.sin(x * 0.5) * Math.cos(y * 0.45) + Math.max(0, d - 8) * 0.24 * (0.6 + q);
    if (d < RING) z = -2.4 * Math.exp(-((d / 1.9) ** 2)) + 1.3 * Math.exp(-(((d - 2.7) / 0.8) ** 2)) + q * 0.3; let heat = 0; for (let k = 0; k < 3; k++) { const e = (t * 2 + k / 3) % 1, w = Math.exp(-(((d - e * RING) / 0.55) ** 2)) * (d < RING + 0.4 ? 1 : 0) * Math.sin(Math.PI * Math.min(1, e * 1.05)); z += 0.85 * w; heat = Math.max(heat, w); }
    const wall = Math.exp(-(((d - RING) / 0.42) ** 2)); z += 0.9 * wall; heat = Math.max(heat, Math.exp(-((d / 2.3) ** 2)));
    const Y = y * 0.96, dep = 1 / (1.18 - Y * 0.034); return {x: 960 + x * 63 * dep, y: 590 + Y * 40 * dep - z * 34 * dep, z, d, heat, wall}; });
  const tri: {d: string; c: string; k: number}[] = [];
  for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) { const a = V[j * (NX + 1) + i], b = V[j * (NX + 1) + i + 1], c = V[(j + 1) * (NX + 1) + i + 1], e = V[(j + 1) * (NX + 1) + i]; for (const [p, q, s] of (i + j) % 2 ? [[a, b, c], [a, c, e]] : [[a, b, e], [b, c, e]]) { const sl = (q.z - p.z) * 0.32 + (p.z - s.z) * 0.2, li = Math.max(0, Math.min(1, 0.5 + sl)), h = (p.heat + q.heat + s.heat) / 3, w = (p.wall + q.wall + s.wall) / 3; let col = mix([46, 92, 140], [214, 238, 250], li); col = mix(col, [30, 58, 96], Math.max(0, Math.min(0.6, (-(p.y + q.y + s.y) / 3 + 330) / 420))); col = mix(col, mix([150, 16, 34], [255, 122, 74], li), Math.min(1, h * 1.25)); col = mix(col, [96, 236, 255], Math.min(0.75, w * 0.8) * (0.75 + 0.25 * wave(t, 3))); tri.push({d: `M${p.x.toFixed(1)} ${p.y.toFixed(1)}L${q.x.toFixed(1)} ${q.y.toFixed(1)}L${s.x.toFixed(1)} ${s.y.toFixed(1)}Z`, c: `rgb(${col})`, k: j}); } }
  const RP = (q: number, z = 0) => { const x = RING * Math.cos(q), Y = RING * Math.sin(q) * 0.96, dep = 1 / (1.18 - Y * 0.034); return [960 + x * 63 * dep, 590 + Y * 40 * dep - z * 34 * dep]; };
  const post = (from: number, to: number) => Array.from({length: 24}, (_, i) => i).filter((i) => { const s = Math.sin((i / 24) * TAU); return s >= from && s < to; }).map((i) => { const q = (i / 24) * TAU, a = RP(q, 0.4), b = RP(q, 2.5), n = RP(q + TAU / 24, 2.4), n0 = RP(q + TAU / 24, 0.7), g = 0.35 + 0.65 * pulse(t * 2, i / 24, 0.12); return <g key={i}><path d={`M${a[0]} ${a[1] - 10}L${b[0]} ${b[1] + 6}L${n[0]} ${n[1] + 4}L${n0[0]} ${n0[1]}Z`} fill="#8ff4ff" opacity={0.16 + 0.22 * g} /><path d={`M${b[0]} ${b[1] + 6}L${n[0]} ${n[1] + 4}`} stroke="#d8fdff" strokeWidth={4} opacity={0.5 + 0.5 * g} /><path d={`M${a[0] - 9} ${a[1] + 8}L${b[0]} ${b[1]}L${a[0] + 9} ${a[1] + 8}Z`} fill="#eaffff" /><path d={`M${b[0]} ${b[1]}L${a[0] + 9} ${a[1] + 8}H${a[0]}Z`} fill="#6fc4d8" /><circle cx={b[0]} cy={b[1]} r={7} fill="#fff" /></g>; });
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: '#bfe0f0'}}>
      <defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#12294a" /><stop offset="1" stopColor="#5f9cc4" /></linearGradient><radialGradient id="gl"><stop offset="0" stopColor="#ff7a4a" stopOpacity="0.75" /><stop offset="1" stopColor="#ff3f3f" stopOpacity="0" /></radialGradient></defs>
      <rect width={W} height={H} fill="url(#sk)" />
      {Array.from({length: 11}, (_, i) => { const x = i * 200 - 40, h = 90 + ((i * 67) % 120); return <g key={i}><path d={`M${x - 150} 330L${x} ${330 - h}L${x + 150} 330Z`} fill="#4d86b0" /><path d={`M${x} ${330 - h}L${x + 150} 330H${x + 20}Z`} fill="#2f5f8a" /><path d={`M${x} ${330 - h}L${x + 42} ${330 - h * 0.72}L${x + 6} ${330 - h * 0.66}L${x - 34} ${330 - h * 0.76}Z`} fill="#e6f6ff" /></g>; })}
      {tri.filter((q) => q.k < 12).map((q, i) => <path key={i} d={q.d} fill={q.c} stroke={q.c} strokeWidth={1.2} />)}
      {post(-2, 0)}
      {tri.filter((q) => q.k >= 12).map((q, i) => <path key={i} d={q.d} fill={q.c} stroke={q.c} strokeWidth={1.2} />)}
      <ellipse cx={960} cy={600} rx={330} ry={210} fill="url(#gl)" opacity={0.6 + 0.2 * wave(t, 4)} />
      {/* hablur teras */}
      {[[-46, 0, 120], [40, 8, 150], [0, 22, 96]].map(([dx, dy, h], i) => { const y = 630 + dy, q = h * (1 + 0.05 * wave(t, 4, i * 0.3)); return <g key={i}><path d={`M${960 + dx} ${y - q}L${960 + dx - 26} ${y - q * 0.3}L${960 + dx} ${y + 10}Z`} fill="#ffb08a" /><path d={`M${960 + dx} ${y - q}L${960 + dx + 26} ${y - q * 0.3}L${960 + dx} ${y + 10}Z`} fill="#c0203a" /></g>; })}
      {Array.from({length: 18}, (_, i) => { const e = (t * 3 + i * 0.618) % 1, a = i * 2.4; return <path key={i} transform={`translate(${960 + Math.cos(a) * (40 + 150 * e)} ${600 + Math.sin(a) * 40 - 330 * e}) rotate(${e * 300})`} d="M0 -11L9 7H-9Z" fill={i % 2 ? '#ff7a4a' : '#ffd0a0'} opacity={Math.sin(Math.PI * e)} />; })}
      {post(0, 2)}
    </svg>
  );
};
