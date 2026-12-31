import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Rantaian kiub low-poly: satu blok bertukar merah, pecah, penyambung putus, kemudian dibina semula. */
type P3 = [number, number, number];
const ez = (x: number) => { const c = Math.min(1, Math.max(0, x)); return c * c * (3 - 2 * c); };
const CO = Math.cos(0.62), SO = Math.sin(0.62), CT = Math.cos(0.42), ST = Math.sin(0.42);
const pj = (p: P3) => { const x = p[0] * CO + p[2] * SO, z = -p[0] * SO + p[2] * CO, y = p[1] * CT - z * ST, d = p[1] * ST + z * CT, k = 1500 / (1500 - d); return [960 + x * k, 590 - y * k, d]; };
const FC = [[0, 1, 2, 3], [4, 7, 6, 5], [0, 4, 5, 1], [1, 5, 6, 2], [2, 6, 7, 3], [3, 7, 4, 0]], VX: P3[] = [[-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1], [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]];
const SH = (() => { const r = mulberry32(4), o: {c: P3; s: number; v: P3; a: number; ax: number}[] = []; for (let x = 0; x < 3; x++) for (let y = 0; y < 3; y++) for (let z = 0; z < 3; z++) { const c: P3 = [(x - 1) * 62, (y - 1) * 62, (z - 1) * 62]; o.push({c, s: 31, v: [c[0] * 2.6 + (r() - 0.5) * 160, c[1] * 2.4 + 60 + (r() - 0.5) * 140, c[2] * 2.6 + (r() - 0.5) * 160], a: (r() - 0.5) * 4, ax: r()}); } return o; })();
const rotv = (p: P3, a: number, m: number): P3 => { const c = Math.cos(a), s = Math.sin(a); return m > 0.5 ? [p[0] * c - p[1] * s, p[0] * s + p[1] * c, p[2]] : [p[0], p[1] * c - p[2] * s, p[1] * s + p[2] * c]; };
const shade = (c: P3, l: number) => `rgb(${c.map((v) => Math.min(255, Math.round(v * l))).join(',')})`;
export const W458ChainBreakCubes: React.FC = () => {
  const t = useT(), adv = 0, warn = ez((t - 0.12) / 0.14) * (1 - ez((t - 0.86) / 0.1)), bk = ez((t - 0.34) / 0.12) * (1 - ez((t - 0.66) / 0.18)); void adv;
  const faces: {d: number; el: React.ReactNode}[] = []; let key = 0;
  const box = (c: P3, s: P3, col: P3, rot: (p: P3) => P3 = (p) => p, tri = true, o = 1) => { const V = VX.map((v) => { const q = rot([v[0] * s[0], v[1] * s[1], v[2] * s[2]]); return [q[0] + c[0], q[1] + c[1], q[2] + c[2]] as P3; }); FC.forEach((f) => { const a = V[f[0]], b = V[f[1]], d = V[f[3]], u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], w = [d[0] - a[0], d[1] - a[1], d[2] - a[2]]; let n = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]]; const l = Math.hypot(...n) || 1; const fm = [0, 1, 2].map((q) => f.reduce((z, i) => z + V[i][q], 0) / 4 - c[q]), sg = n[0] * fm[0] + n[1] * fm[1] + n[2] * fm[2] > 0 ? 1 : -1; n = n.map((v) => (sg * v) / l); if (n[0] * -SO * CT + n[1] * ST + n[2] * CO * CT <= 0.02) return; const p = f.map((i) => pj(V[i])); const L = 0.62 + 0.42 * (n[1] * 0.85 + n[0] * -0.25 + n[2] * 0.4), dd = p.reduce((q, z) => q + z[2], 0) / 4, pt = (i: number) => `${p[i][0].toFixed(1)} ${p[i][1].toFixed(1)}`; faces.push({d: dd, el: <g key={key++} opacity={o}><path d={`M${pt(0)}L${pt(1)}L${pt(2)}L${pt(3)}Z`} fill={shade(col, L)} stroke={shade(col, L)} strokeWidth={1} />{tri && <path d={`M${pt(0)}L${pt(1)}L${pt(2)}Z`} fill={shade(col, L * 1.13)} />}</g>}); }); };
  const X = [-880, -440, 0, 440, 880], GR: P3 = [96, 108, 130], RDc: P3 = [232, 58, 58], CYc: P3 = [64, 200, 224];
  X.forEach((x, i) => { const y = 14 * wave(t, 1, i * 0.18) + (i === 2 ? 0 : -10 * bk); if (i !== 2) { box([x, y, 0], [92, 92, 92], GR); box([x, y, 0], [94, 26, 94], CYc.map((v) => v * (0.72 + 0.28 * wave(t, 2, -i * 0.2))) as P3, undefined, false); } });
  const mixC = (k: number): P3 => GR.map((v, i) => v + (RDc[i] - v) * k) as P3, sh = warn * (1 - bk) * wave(t, 40) * 4;
  SH.forEach((s) => { const c: P3 = [s.c[0] + s.v[0] * bk + sh, s.c[1] + s.v[1] * bk - 200 * bk * bk * 0.4 + 14 * wave(t, 1, 0.36), s.c[2] + s.v[2] * bk]; box(c, [s.s * (1 - 0.12 * bk), s.s * (1 - 0.12 * bk), s.s * (1 - 0.12 * bk)], mixC(warn), (p) => rotv(p, s.a * bk, s.ax)); });
  // penyambung: 3 pautan setiap celah
  [[-880, -440, 0], [-440, 0, 1], [0, 440, 2], [440, 880, 3]].forEach(([a, b, n]) => { const near = n === 1 || n === 2, cut = near ? bk : 0; for (let k = 0; k < 3; k++) { const u = (k + 1) / 4, x = a + 92 + (b - a - 184) * u, dir = n === 1 ? -1 : 1, dy = -cut * (n === 1 ? k : 2 - k) * 52 - cut * 20, y = dy + 8 * wave(t, 1, u * 0.18 + n * 0.18), col = near ? mixC(warn * 0.9).map((v) => v * 1.25) as P3 : [150, 164, 188] as P3, r = (p: P3) => rotv(p, cut * dir * (0.5 + k * 0.2), 1); const z = k % 2 ? [40, 9, 26] : [40, 26, 9]; void z; if (k % 2) { box([x, y, 24], [40, 8, 8], col, r, false); box([x, y, -24], [40, 8, 8], col, r, false); box([x - 34, y, 0], [8, 8, 30], col, r, false); box([x + 34, y, 0], [8, 8, 30], col, r, false); } else { box([x, y + 24, 0], [40, 8, 8], col, r, false); box([x, y - 24, 0], [40, 8, 8], col, r, false); box([x - 34, y, 0], [8, 30, 8], col, r, false); box([x + 34, y, 0], [8, 30, 8], col, r, false); } } });
  faces.sort((p, q) => p.d - q.d);
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><linearGradient id="b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#e2e7ee" /><stop offset="1" stopColor="#a9b4c4" /></linearGradient><radialGradient id="s"><stop offset="0" stopColor="#39445a" stopOpacity="0.55" /><stop offset="1" stopColor="#39445a" stopOpacity="0" /></radialGradient><radialGradient id="r"><stop offset="0" stopColor="#ff4a3d" stopOpacity="0.55" /><stop offset="1" stopColor="#ff4a3d" stopOpacity="0" /></radialGradient></defs>
      <rect width={W} height={H} fill="url(#b)" />{Array.from({length: 18}, (_, i) => { const x = (i % 6) * 360 - 60, y = Math.floor(i / 6) * 380 - 40; return <path key={i} d={`M${x} ${y}L${x + 360} ${y + 90 + (i % 3) * 50}L${x + 120} ${y + 390}Z`} fill={i % 2 ? '#fff' : '#7f8da3'} opacity={0.12 + 0.05 * wave(t, 1, i * 0.13)} />; })}
      {X.map((x) => { const p = pj([x, -240, 0]); return <ellipse key={x} cx={p[0]} cy={p[1]} rx={190} ry={62} fill="url(#s)" opacity={x ? 1 : 1 - 0.5 * bk} />; })}<circle cx={960} cy={590} r={420} fill="url(#r)" opacity={warn * (0.55 + 0.25 * wave(t, 8))} />
      {faces.map((f) => f.el)}
    </svg></AbsoluteFill>
  );
};
