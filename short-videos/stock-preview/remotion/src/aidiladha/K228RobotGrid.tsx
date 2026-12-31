import React from 'react';
import {H, mulberry32, TAU, W, wave} from '../lib';
import {Ctx, P2, mix, smooth} from '../ramadan/M201CompassConstruct';
import {at, E, glow, lin, P, Pg, R, rad, Scene, shadow} from './K201ParcelFold';

/** Gudang dari atas: robot rendah mengangkat rak bungkusan mengikut laluan grid ke pintu pengeluaran. */
const C = 120, GX = 60, GY = 60, gp = (i: number, j: number): P2 => [GX + i * C, GY + j * C];
const SH = [[1, 1], [2, 1], [3, 1], [1, 3], [2, 3], [3, 3], [1, 5], [2, 5], [3, 5], [1, 7], [2, 7], [3, 7], [6, 1], [7, 1], [6, 7], [7, 7]];
const st = (g: Ctx) => {
  g.fillStyle = lin(g, 0, 0, W, H, '#262b38', '#1b1f2a', '#11141c'); g.fillRect(0, 0, W, H); for (let i = 0; i <= 16; i++) for (let j = 0; j <= 9; j++) { const [x, y] = gp(i, j); if (i < 12) { R(g, x - 57, y - 57, 114, 114, 8, i === 10 ? 'rgba(127,224,160,0.05)' : 'rgba(255,255,255,0.018)', 'rgba(255,255,255,0.045)', 1.5); R(g, x - 5, y - 5, 10, 10, 2, 'rgba(127,224,160,0.32)'); } }
  for (const y of [0, 2, 4, 6, 8]) Pg(g, [gp(0, y), gp(9, y)], null, 'rgba(127,224,160,0.13)', 3, false); for (const x of [0, 4.5, 9]) if (x !== 4.5) Pg(g, [gp(x, 0), gp(x, 8)], null, 'rgba(127,224,160,0.13)', 3, false);
  for (const j of [1, 4, 7]) { const [x, y] = gp(10.15, j); R(g, x - 60, y - 100, 104, 200, 14, '#2e3546', '#ffb547', 4); for (let k = 0; k < 6; k++) Pg(g, [[x - 48, y - 84 + k * 34], [x + 32, y - 84 + k * 34]], null, 'rgba(255,181,71,0.25)', 5, false); }
  g.fillStyle = rad(g, 700, 540, 1300, 'rgba(120,200,255,0.07)', 'rgba(0,0,0,0.35)'); g.fillRect(0, 0, W, H);
};
const shelf = (g: Ctx, x: number, y: number, i: number, up = 0) => at(g, x - up * 5, y - up * 7, () => { shadow(g, 8 + up * 12, 12 + up * 16, 66, 66, 0.55); R(g, -48, -48, 96, 96, 7, '#3c4458', '#59637c', 3); const q = mulberry32(i * 13 + 5); for (let a = 0; a < 2; a++) for (let b = 0; b < 2; b++) { const X = -42 + a * 44, Y = -42 + b * 44, c = ['#e0ab6a', '#c98f50', '#f0e2c8'][Math.floor(q() * 3)], rb = ['#ff7a5c', '#5cd6a0', '#ffb547'][Math.floor(q() * 3)]; R(g, X, Y, 40, 40, 4, c); g.fillStyle = 'rgba(0,0,0,0.16)'; g.fillRect(X + 28, Y + 2, 10, 36); g.fillStyle = rb; g.fillRect(X + 16, Y, 8, 40); g.fillRect(X, Y + 16, 40, 8); E(g, X + 20, Y + 20, 6, 6, 'rgba(255,255,255,0.85)'); } }, 0, 1 + 0.05 * up);
const bot = (g: Ctx, x: number, y: number, a: number, c: string, t: number, p: number) => at(g, x, y, () => { glow(g, 0, 0, 120, c, 0.35); R(g, -44, -40, 88, 80, 22, lin(g, 0, -40, 0, 40, '#e9eef6', '#aab4c6')); R(g, -30, -28, 60, 56, 14, '#2b3242'); R(g, 34, -24, 8, 48, 4, `rgba(${c},${0.7 + 0.3 * wave(t, 8, p)})`); for (const [u, v] of [[-26, -42], [18, -42], [-26, 36], [18, 36]]) R(g, u, v, 20, 7, 3, '#12151d'); E(g, 0, 0, 12, 12, null, `rgba(${c},0.9)`, 4); }, a);
// laluan: senarai titik grid + tempoh; bawa rak antara index c0..c1
const RT = [{p: [[2, 3], [2, 2], [9, 2], [9, 1], [10.1, 1], [9, 1], [9, 2], [2, 2], [2, 3]], c: '127,224,160', s: 4, o: 0}, {p: [[3, 5], [3, 4], [9, 4], [10.1, 4], [9, 4], [3, 4], [3, 5]], c: '92,190,255', s: 8, o: 0.36}, {p: [[7, 7], [7, 6], [9, 6], [9, 7], [10.1, 7], [9, 7], [9, 6], [7, 6], [7, 7]], c: '255,181,71', s: 15, o: 0.68}, {p: [[0, 0], [5, 0], [5, 4], [5, 8], [0, 8], [0, 4], [0, 0]], c: '200,150,255', s: -1, o: 0.1}];
const pose = (q: (typeof RT)[0], t: number) => { const L = q.p.slice(1).map((b, i) => Math.hypot(b[0] - q.p[i][0], b[1] - q.p[i][1])), S = L.reduce((a, b) => a + b, 0) + 0.45 * L.length; let d = ((t + q.o) % 1) * S; for (let i = 0; i < L.length; i++) { const w = L[i] + 0.45; if (d <= w) { const u = smooth(Math.max(0, Math.min(1, (d - 0.22) / L[i]))), a = q.p[i], b = q.p[i + 1]; return {x: mix(a[0], b[0], u), y: mix(a[1], b[1], u), i, u, a: Math.atan2(b[1] - a[1], b[0] - a[0])}; } d -= w; } return {x: q.p[0][0], y: q.p[0][1], i: 0, u: 0, a: 0}; };
const dr = (g: Ctx, t: number) => {
  RT.forEach((q, i) => { g.setLineDash([14, 16]); g.lineDashOffset = -t * 900 * 1; g.lineDashOffset = -((t * 30) % 1) * 30; Pg(g, q.p.map(([a, b]) => gp(a, b)), null, `rgba(${q.c},${0.55})`, 5, false); g.setLineDash([]); void i; });
  SH.forEach(([x, y], i) => { if (RT.some((q) => q.s === i)) { const [a, b] = gp(x, y); R(g, a - 50, b - 50, 100, 100, 8, null, 'rgba(127,224,160,0.5)', 3); return; } shelf(g, ...gp(x, y), i); });
  RT.forEach((q, i) => { const o = pose(q, t), [x, y] = gp(o.x, o.y), n = q.p.length - 1; const last = n; for (let k = 3; k > 0; k--) { const b = pose(q, (t - k * 0.006 + 1) % 1), [bx, by] = gp(b.x, b.y); E(g, bx, by, 34, 34, `rgba(${q.c},${0.1 / k})`); } bot(g, x, y, o.a, q.c, t, i / 4); if (q.s >= 0) { void last; shelf(g, x, y, q.s, 1); const mid = Math.abs(o.i + o.u - n / 2); glow(g, ...gp(10.15, q.p[Math.floor(n / 2)][1]), 190, '255,190,90', 0.7 * Math.exp(-mid * mid * 6)); } });
  // panel data tenang di kanan
  at(g, 1560, 250, () => { for (let k = 0; k < 3; k++) { const v = 0.55 + 0.35 * wave(t, 1 + k, k / 3); R(g, 0, k * 44, 260, 14, 7, 'rgba(255,255,255,0.07)'); R(g, 0, k * 44, 260 * v, 14, 7, ['#7fe0a0', '#5cbeff', '#ffb547'][k]); } });
  const sc = ((t * 2) % 1) * 1400 - 100; g.fillStyle = lin(g, sc - 160, 0, sc, 0, 'rgba(127,224,160,0)', 'rgba(127,224,160,0.07)'); g.fillRect(sc - 160, 0, 160, H);
};
export const K228RobotGrid: React.FC = () => <Scene st={st} dr={dr} grain={0.05} />;
