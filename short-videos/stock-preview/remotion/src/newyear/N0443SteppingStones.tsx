import React from 'react';
import {mulberry32, TAU, useT, wave} from '../lib';
import {cam, ez, fr, LG, mix, pg, Svg} from './N0401Kit';

/** Low-poly isometrik: 9 batu timbul bergilir dari kolam membentuk laluan ke pulau bercahaya, kemudian tenggelam dari awal. */
const P = cam(-0.62, 0.62, 900, 560, 1);
const SS = (() => { const r = mulberry32(12); return Array.from({length: 9}, (_, i) => { const u = i / 8, n = 7; return {x: -640 + 1130 * u, z: 250 * Math.sin(u * 5.2) + 30, r: Array.from({length: n}, () => 62 + r() * 20), h: r() * 12, a: r()}; }); })();
const TW = (() => { const r = mulberry32(5), g: {p: number[][]; c: number; ph: number}[] = [], N = 23, M = 17, v = Array.from({length: M + 1}, () => Array.from({length: N + 1}, () => [(r() - 0.5) * 90, (r() - 0.5) * 90])); for (let j = 0; j < M; j++) for (let i = 0; i < N; i++) { const q = (a: number, b: number) => [-2070 + a * 180 + v[b][a][0], -1560 + b * 180 + v[b][a][1]]; g.push({p: [q(i, j), q(i + 1, j), q(i, j + 1)], c: r(), ph: r()}); g.push({p: [q(i + 1, j), q(i + 1, j + 1), q(i, j + 1)], c: r(), ph: r()}); } return g; })();
export const N0443SteppingStones: React.FC = () => {
  const t = fr(useT() + 0.55);
  const poly = (cx: number, cz: number, rs: number[], y0: number, y1: number, c: [string, string, string], k: string, tp = 0.82) => { const n = rs.length, top = rs.map((r, i) => P(cx + r * tp * Math.cos((i * TAU) / n), y1, cz + r * tp * Math.sin((i * TAU) / n))), bot = rs.map((r, i) => P(cx + r * Math.cos((i * TAU) / n), y0, cz + r * Math.sin((i * TAU) / n))); return <g key={k}>{rs.map((_, i) => { const j = (i + 1) % n, q = [top[i], top[j], bot[j], bot[i]], cr = (q[1][0] - q[0][0]) * (q[2][1] - q[0][1]) - (q[1][1] - q[0][1]) * (q[2][0] - q[0][0]); return cr < 0 && <polygon key={i} points={pg(q)} fill={mix(c[1], c[2], i / n)} />; })}{rs.map((_, i) => { const j = (i + 1) % n, ce = P(cx, y1 + 6, cz); return <polygon key={`t${i}`} points={pg([top[i], top[j], ce])} fill={mix(c[0], '#ffffff', 0.28 * (0.5 + 0.5 * Math.cos((i * TAU) / n + 2)))} />; })}</g>; };
  const pine = (x: number, z: number, s: number, k: string) => <g key={k}>{[0, 1, 2].map((i) => { const b = (40 + i * 46) * s, h = (140 - i * 10) * s, r0 = (74 - i * 17) * s, ap = P(x, b + h, z), ring = Array.from({length: 6}, (_, j) => P(x + r0 * Math.cos((j * TAU) / 6), b, z + r0 * Math.sin((j * TAU) / 6))); return ring.map((p, j) => { const q = ring[(j + 1) % 6], cr = (q[0] - p[0]) * (ap[1] - p[1]) - (q[1] - p[1]) * (ap[0] - p[0]); return cr > 0 ? null : <polygon key={`${i}${j}`} points={pg([p, q, ap])} fill={mix('#1f6b57', '#6fc49a', j / 6)} />; }); })}</g>;
  const gl = 0.6 + 0.4 * wave(t, 2);
  return (
    <Svg bg="#7fb9b0">
      <defs><LG i="bg" s={['#cfe8df', '#6fb0a8@0.5', '#2f7d80']} /><LG i="mi" s={['#eef8f2/0.95', '#eef8f2/0.35@0.5', '#eef8f2/0']} /></defs>
      <rect width={1920} height={1080} fill="url(#bg)" />
      {TW.map((w, i) => <polygon key={i} points={pg(w.p.map(([x, z]) => P(x, 0, z)))} fill={mix('#3f9a98', '#8fd0c2', 0.25 + 0.35 * w.c + 0.2 * wave(t, 2, w.ph))} opacity={0.6} />)}
      {[3, 2, 1, 0].map((i) => poly(-900 + 0 * i, -60 + i * 0, [250, 220, 260, 230, 250, 240, 210, 236], -30, 40, ['#8cc98a', '#5b7a6a', '#35564f'], `i${i}`)).slice(0, 1)}{pine(-960, -140, 1.1, 'p1')}{pine(-840, -180, 0.8, 'p2')}{pine(-1030, 20, 0.9, 'p3')}
      {poly(720, -70, [260, 240, 270, 236, 256, 246, 228], -30, 70, ['#b9dd8a', '#6f8f72', '#3f6b5e'], 'is')}
      {(() => { const [x, y] = P(720, 76, -70); return <g transform={`translate(${x} ${y})`}><circle cy={-120} r={260} fill="#fff6c4" opacity={0.16 * gl} /><circle cy={-120} r={160} fill="#fff6c4" opacity={0.24 * gl} /><path d="M-64 0V-130L0 -196L64 -130V0H30V-116L0 -148L-30 -116V0Z" fill="#e9dcc0" /><path d="M0 -196L64 -130V0H30V-116L0 -148Z" fill="#b8a888" /><path d="M-30 0V-116L0 -148L30 -116V0Z" fill="#fff3b0" /></g>; })()}{pine(840, -190, 1, 'p4')}{pine(900, -40, 0.75, 'p5')}
      {SS.map((s, i) => { const a = 0.04 + i * 0.045, u = ez(t, a, a + 0.07), d = ez(t, 0.74 + i * 0.022, 0.8 + i * 0.022), y = -46 + 78 * (u - d) + 3 * wave(t, 3, s.a) * u, rp = [fr((t - a) / 0.16), (t - a) / 0.16]; return <g key={i}>{rp[1] > 0 && rp[1] < 1.4 && [0, 0.3].map((o) => { const v = rp[1] - o; return v > 0 && v < 1 && <polygon key={o} points={pg(Array.from({length: 12}, (_, j) => P(s.x + (70 + 130 * v) * Math.cos((j * TAU) / 12), 1, s.z + (70 + 130 * v) * Math.sin((j * TAU) / 12))))} fill="none" stroke="#e6fff6" strokeWidth={6 * (1 - v) + 1} opacity={1 - v} />; })}{y > -4 && <><polygon points={pg(s.r.map((r, j) => P(s.x + (r + 14) * Math.cos((j * TAU) / 7), 0, s.z + (r + 14) * Math.sin((j * TAU) / 7))))} fill="#dff7ee" opacity={0.6} />{poly(s.x, s.z, s.r, 0, Math.max(0.5, y + s.h * u), ['#a9b8b4', '#6f8481', '#45605f'], 'r')}{i % 3 === 1 && <polygon points={pg([0, 1, 2].map((j) => P(s.x + 34 * Math.cos(j * 2.1), y + s.h + 7, s.z + 34 * Math.sin(j * 2.1))))} fill="#7fb96a" />}</>}</g>; })}
      {[0, 1, 2].map((i) => <ellipse key={i} cx={fr(t + i / 3) * 2900 - 500} cy={170 + i * 90} rx={480} ry={70} fill="url(#mi)" opacity={0.6 * Math.sin(Math.PI * fr(t + i / 3))} />)}
    </Svg>
  );
};
