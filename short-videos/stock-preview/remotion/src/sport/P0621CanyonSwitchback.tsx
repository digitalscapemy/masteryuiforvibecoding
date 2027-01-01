import React from 'react';
import {H, mulberry32, useT, W, wave} from '../lib';
import {cam, fr, G, lerp, mix, pl, seq, Sv} from './P0601StartCorral';

const C = cam({x: 0, y: 27, z: -52, pitch: 0.3, f: 1230, cy: 520});
/** Lereng: zigzag 6 larian, naik ke belakang. */
const TURN = seq(7, (i) => [i % 2 ? 23 - i * 0.9 : -23 + i * 0.9, i * 2.7, -4 + i * 8.2]);
const hAt = (z: number) => lerp(0, 16.2, (z + 4) / 49.2);
const r = mulberry32(81);
const NX = 26, NZ = 15, V = seq(NZ + 1, (j) => seq(NX + 1, (i) => { const z = -44 + j * 6.4, x = (i / NX - 0.5) * 150, side = Math.max(0, Math.abs(x) - 30) / 12; return [x + (r() - 0.5) * 3.4, hAt(z) - 0.9 + side ** 1.5 * (5 + r() * 3.2) + (r() - 0.5) * 1.5, z + (r() - 0.5) * 2.6]; }));
const TRI = (() => { const o: {p: string; c: string; x: number; z: number}[] = []; for (let j = NZ - 1; j >= 0; j--) for (let i = 0; i < NX; i++) { for (const q of [[V[j][i], V[j][i + 1], V[j + 1][i]], [V[j][i + 1], V[j + 1][i + 1], V[j + 1][i]]]) { const a = q[1].map((v, k) => v - q[0][k]), b = q[2].map((v, k) => v - q[0][k]); let n = [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; const l = Math.hypot(...n) * (n[1] < 0 ? -1 : 1); n = n.map((v) => v / l); const li = n[0] * -0.55 + n[1] * 0.62 + n[2] * -0.5, y = (q[0][1] + q[1][1] + q[2][1]) / 3, band = Math.floor(y / 4) % 2 ? 0.1 : 0; o.push({p: pl(q.map((v) => C(v[0], v[1], v[2]))), c: mix(mix('#7a2f33', '#f2a45f', 0.18 + li * 0.95 + band), '#a9a4c8', Math.max(0, (q[0][2] - 20) / 70)), x: q[0][0], z: q[0][2]}); } } return o; })();
const at = (u: number) => { const k = Math.min(5.999, fr(u) * 6), i = Math.floor(k), f = k - i; return [0, 1, 2].map((n) => lerp(TURN[i][n], TURN[i + 1][n], f)); };
/** Jalan zigzag ngarai low-poly dengan panji di setiap selekoh. */
export const P0621CanyonSwitchback: React.FC = () => {
  const t = useT(), road = TURN.map(([x, y, z]) => C(x, y + 0.1, z));
  const rib = (w: number, c: string, dy = 0) => TURN.slice(1).map((b, i) => { const a = TURN[i]; return <path key={i} d={pl([C(a[0], a[1] + dy, a[2] - w), C(b[0], b[1] + dy, b[2] - w), C(b[0], b[1] + dy, b[2] + w), C(a[0], a[1] + dy, a[2] + w)])} fill={c} />; });
  void road;
  return (
    <Sv>
      <defs><G id="s" s={[[0, '#5aa6cf'], [0.4, '#f8dfb8']]} /></defs>
      <rect width={W} height={H} fill="url(#s)" />
      {[[240, 90, 1], [1500, 60, 1.2], [930, 140, 0.7]].map(([x, y, s], i) => <path key={i} d={pl([[x - 120 * s, y], [x - 60 * s, y - 34 * s], [x + 10 * s, y - 44 * s], [x + 70 * s, y - 20 * s], [x + 130 * s, y], [x + 40 * s, y + 14 * s]])} transform={`translate(${30 * wave(t, 1, i / 3)} 0)`} fill="#fff" opacity={0.85} />)}
      {TRI.map((a, i) => <path key={i} d={a.p} fill={a.c} stroke={a.c} strokeWidth={1.2} />)}
      {rib(2.1, '#5b2a35', -0.25)}{rib(1.6, '#e9d3b4')}{rib(0.14, '#c8503f', 0.05)}
      {TURN.map(([x, y, z], i) => { const p = C(x, y, z); return <ellipse key={i} cx={p[0]} cy={p[1]} rx={p[2] * 2} ry={p[2] * 1.15} fill="#e9d3b4" />; })}
      {seq(18, (i) => { const u = fr(t / 1 + i / 18), q = at(u), p = C(q[0], q[1] + 0.35, q[2]); return <ellipse key={i} cx={p[0]} cy={p[1]} rx={p[2] * 0.55} ry={p[2] * 0.3} fill="#fff" opacity={Math.min(1, 8 * u, 8 * (1 - u))} />; })}
      {TURN.slice().reverse().map(([x, y, z], i) => { const d = x > 0 ? 1 : -1, b = C(x + d * 2.4, y, z), s = b[2], w = (q: number) => s * 0.22 * wave(t, 3, q + i * 0.17), P = (a: number, c: number, q: number) => [b[0] + d * a * s, b[1] - c * s + w(q) * (a ? 1 : 0)], c = i % 2 ? '#2f86b5' : '#f2c23e'; return <g key={i}><path d={`M${b[0]} ${b[1]}l${d * s * 4} ${s * 0.5}`} stroke="#4b2330" strokeWidth={s * 0.3} opacity={0.35} /><path d={`M${b[0]} ${b[1]}v${-s * 4.6}`} stroke="#4b2330" strokeWidth={s * 0.18} /><path d={pl([P(0, 4.6, 0), P(1.6, 4.4, 0.12), P(1.6, 2.9, 0.12), P(0, 2.8, 0)])} fill={c} /><path d={pl([P(1.6, 4.4, 0.12), P(3.1, 4.5, 0.25), P(3, 3, 0.25), P(1.6, 2.9, 0.12)])} fill={mix(c, '#2b1230', 0.28)} /></g>; })}
      {seq(4, (i) => { const x = fr(t + i / 4) * 2900 - 500; return <ellipse key={i} cx={x} cy={560 + (i % 2) * 260} rx={330} ry={70} fill="#3b1530" opacity={0.13} />; })}
      {seq(2, (i) => { const a = (t + i * 0.5) * 6.283, x = 620 + 320 * Math.cos(a), y = 240 + 60 * Math.sin(a), w = 12 * wave(t, 6, i * 0.3); return <path key={i} d={pl([[x - 46, y - w], [x - 14, y - 6], [x, y + 5], [x + 14, y - 6], [x + 46, y - w], [x + 12, y + 6], [x, y + 14], [x - 12, y + 6]])} fill="#3b1f2b" />; })}
    </Sv>
  );
};
