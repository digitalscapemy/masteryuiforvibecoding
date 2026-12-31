import React from 'react';
import {H, mulberry32, TAU, W, wave} from '../lib';
import {Ctx, P2, mixc, P3, css, clamp} from '../ramadan/M201CompassConstruct';
import {at, E, glow, lin, P, Pg, Scene} from './K201ParcelFold';

/** Kaca berwarna: kawah amber di tengah, wap berpilin ke kiri dan kanan sebagai jalur kaca; cahaya mengalir di dalamnya. */
const CX = 960, LD = '#0c0f18', r0 = mulberry32(77), RN = Array.from({length: 600}, () => r0());
const st = (g: Ctx) => { g.fillStyle = LD; g.fillRect(0, 0, W, H); };
type T = {p: P2[]; c: P3; ph: number; k: number}; let TS: T[] | null = null;
const KB: P3[] = [[18, 52, 140], [28, 78, 188], [14, 38, 104], [44, 110, 214], [20, 64, 150]], AM: P3[] = [[226, 140, 30], [246, 176, 58], [200, 104, 22], [255, 204, 104]], IC: P3[] = [[132, 176, 206], [98, 152, 196], [166, 190, 204], [82, 134, 184]], RB: P3[] = [[176, 34, 40], [214, 66, 40], [140, 22, 34]];
const spine = (s: number, u: number, j: number): P2 => { const b = j * 1.0; return [CX + s * (b - 2) * 134 * (1 + 0.7 * u) + 58 * Math.sin(u * 7.4 + b * 2.1), 530 - u * 510]; };
const build = () => { const o: T[] = []; // latar kobalt: bilah kipas
  const N = 26, R5 = [0, 330, 520, 720, 950, 1230]; for (let j = 1; j < 6; j++) for (let i = 0; i < N; i++) { const a0 = (i / N) * TAU + (j % 2) * 0.12, a1 = ((i + 1) / N) * TAU + (j % 2) * 0.12, q = (a: number, r: number): P2 => [CX + Math.cos(a) * r * 1.12, 620 + Math.sin(a) * r * 0.86]; const m = (a0 + a1) / 2; o.push({p: [q(a0, R5[j - 1] || 1), q(m, R5[j - 1] || 1), q(a1, R5[j - 1] || 1), q(a1, R5[j]), q(m, R5[j] + 8), q(a0, R5[j])], c: KB[Math.floor(RN[i * 5 + j] * 5)], ph: j * 0.16 + RN[i + j * 30] * 0.2, k: 0}); }
  for (const s of [1]) for (let j = 4; j >= 0; j--) for (let i = 0; i < 13; i++) { const u0 = i / 13, u1 = (i + 1) / 13, w = (u: number) => 20 + 28 * u, nm = (u: number): P2 => { const a = spine(s, u - 0.01, j), b = spine(s, u + 0.01, j), l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l]; }, e = (u: number, d: number): P2 => { const p = spine(s, u, j), n = nm(u); return [p[0] + n[0] * w(u) * d, p[1] + n[1] * w(u) * d]; }, um = (u0 + u1) / 2; o.push({p: [e(u0, -1), e(um, -1), e(u1, -1), e(u1, 1), e(um, 1), e(u0, 1)], c: j % 2 === 1 && i % 3 === 1 ? AM[3] : IC[(i + j) % 4], ph: -u0 * 1.2 - j * 0.37, k: 1}); }
  return o; };
const dr = (g: Ctx, t: number) => {
  TS = TS || build(); const tl = (p: P2[], c: P3, l: number) => { const k = clamp(l, 0, 1), d = mixc([c[0] * 0.62, c[1] * 0.62, c[2] * 0.66], [Math.min(255, c[0] * 1.12 + 34), Math.min(255, c[1] * 1.12 + 34), Math.min(255, c[2] * 1.06 + 30)], k); Pg(g, p, css(d), LD, 9); const cx = p.reduce((a, q) => a + q[0], 0) / p.length, cy = p.reduce((a, q) => a + q[1], 0) / p.length; Pg(g, p.map(([x, y]) => [cx + (x - cx) * 0.62 - 3, cy + (y - cy) * 0.62 - 4] as P2), `rgba(255,255,255,${0.05 + 0.13 * k})`); };
  for (const q of TS) tl(q.p, q.c, q.k ? 0.5 + 0.5 * wave(t, 2, q.ph) : 0.42 + 0.34 * wave(t, 1, q.ph)); glow(g, CX, 560, 560, '255,190,90', 0.3 + 0.06 * wave(t, 2));
  // api rubi/amber
  for (let i = 0; i < 9; i++) { const x = CX - 300 + i * 75, h = 104 + 46 * Math.sin(((i + 0.5) / 9) * Math.PI) + 16 * wave(t, 4, i * 0.31), l = 0.55 + 0.45 * wave(t, 4, i * 0.31), sw = 10 * wave(t, 2, i * 0.17); tl([[x - 40, 1000], [x - 44, 950], [x - 22 + sw * 0.4, 1000 - h * 0.75], [x + sw, 1000 - h * 1.25], [x + 24 + sw * 0.4, 1000 - h * 0.7], [x + 44, 950], [x + 40, 1000]], RB[i % 3], l); tl([[x - 20, 1000], [x - 20, 968], [x + sw * 0.6, 1000 - h * 0.66], [x + 20, 968], [x + 20, 1000]], AM[(i + 1) % 4], 1 - l * 0.6); }
  // kawah: jalur kaca amber
  const rw = [560, 616, 680, 744, 800, 842], hw = [350, 392, 400, 368, 292, 170]; for (let j = 0; j < 5; j++) for (let i = 0; i < 8; i++) { const f = (w: number, n: number) => CX + w * Math.sin(((n / 8) * 2 - 1) * 1.45) / Math.sin(1.45), o = 0; void o; tl([[f(hw[j], i), rw[j]], [f(hw[j], i + 1), rw[j]], [f(hw[j + 1], i + 1), rw[j + 1]], [f(hw[j + 1], i), rw[j + 1]]], j === 1 ? (i % 2 ? KB[3] : IC[1]) : AM[(i + j * 3) % 4], 0.5 + 0.42 * wave(t, 2, i / 8 + j * 0.12) - Math.abs(i - 3) * 0.05); }
  Pg(g, [[CX - 384, 528], [CX + 384, 528], [CX + 384, 562], [CX - 384, 562]], '#f2b950', LD, 10); P(g, `M${CX - 370} 538H${CX + 370}`, null, 'rgba(255,255,255,0.4)', 6); for (const s of [-1, 1]) { P(g, `M${CX + s * 388} 600C${CX + s * 500} 570 ${CX + s * 500} 700 ${CX + s * 396} 690`, null, LD, 44); P(g, `M${CX + s * 388} 600C${CX + s * 500} 570 ${CX + s * 500} 700 ${CX + s * 396} 690`, null, '#d98a24', 25); } for (let i = 0; i < 9; i++) E(g, CX - 320 + i * 80, 545, 11, 11, i % 2 ? '#2a62c8' : '#c03a2c', LD, 4);
  Pg(g, [[CX - 420, 1000], [CX + 420, 1000], [CX + 420, 1030], [CX - 420, 1030]], '#8f5a1c', LD, 9);
  // bingkai tepi kaca kecil
  for (let i = 0; i < 24; i++) for (const y of [0, H - 50]) { const l = 0.5 + 0.5 * wave(t, 1, i / 12 + (y ? 0.5 : 0)); tl([[i * 80, y], [i * 80 + 80, y], [i * 80 + 80, y + 50], [i * 80, y + 50]], i % 3 === 0 ? RB[1] : i % 3 === 1 ? AM[1] : KB[3], l); } for (let i = 0; i < 13; i++) for (const x of [0, W - 50]) { const l = 0.5 + 0.5 * wave(t, 1, i / 6 + (x ? 0.5 : 0)); tl([[x, 50 + i * 75.4], [x + 50, 50 + i * 75.4], [x + 50, 125.4 + i * 75.4], [x, 125.4 + i * 75.4]], i % 3 === 0 ? AM[1] : i % 3 === 1 ? KB[3] : RB[1], l); }
  const sx = -500 + t * 2900; P(g, `M${sx} -40H${sx + 260}L${sx - 160} 1120H${sx - 420}Z`, lin(g, sx - 200, 0, sx + 200, 0, 'rgba(255,240,200,0)', 'rgba(255,240,200,0.16)', 'rgba(255,240,200,0)'), null, 0, false); void at;
};
export const K296CauldronGlass: React.FC = () => <Scene st={st} dr={dr} ph={0.1} grain={0.08} />;
