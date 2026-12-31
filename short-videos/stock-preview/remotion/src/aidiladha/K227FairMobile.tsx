import React from 'react';
import {H, TAU, W, wave} from '../lib';
import {Ctx, P2, P3} from '../ramadan/M201CompassConstruct';
import {at, E, lin, P, Pg, R, rad, Scene, shadow} from './K201ParcelFold';

/** Mobil kinetik: tiga bungkusan berlainan saiz seimbang pada lengan yang berputar, bayangnya di dinding galeri. */
const CX = 1180, st = (g: Ctx) => {
  g.fillStyle = lin(g, 0, 0, W, 900, '#ffffff', '#f1f0ec', '#d9d7d1'); g.fillRect(0, 0, W, H); g.fillStyle = lin(g, 0, 880, 0, H, '#c9c5bc', '#e9e6df'); g.fillRect(0, 880, W, 200); g.fillStyle = '#bdb8ae'; g.fillRect(0, 874, W, 8); g.fillStyle = 'rgba(255,255,255,0.7)'; g.fillRect(0, 858, W, 16);
  Pg(g, [[0, 120], [520, 0], [1040, 0], [140, 874], [0, 874]], 'rgba(255,255,255,0.55)'); Pg(g, [[620, 0], [800, 0], [0, 690], [0, 540]], 'rgba(200,196,188,0.14)');
};
type N = {p: P3; q: P3; kind: 0 | 1 | 2 | 3; s: number; c: string; a: number};
const build = (t: number) => {
  const rods: [P3, P3][] = [], items: N[] = [], node = (top: P3, drop: number, L: number, R0: number, ang: number, tl: number) => { const c: P3 = [top[0], top[1] + drop, top[2]]; rods.push([top, c]); const co = Math.cos(ang), si = Math.sin(ang), a: P3 = [c[0] - co * L, c[1] - tl * L, c[2] - si * L], b: P3 = [c[0] + co * R0, c[1] + tl * R0, c[2] + si * R0]; rods.push([a, b]); return [a, b] as [P3, P3]; };
  const A = t * TAU, o: P3 = [0, -60, 0], tl = (k: number, ph: number) => 0.055 * wave(t, k, ph); const it = (p: P3, d: number, kind: N['kind'], s: number, c: string, a: number) => { const q: P3 = [p[0], p[1] + d, p[2]]; rods.push([p, q]); items.push({p, q, kind, s, c, a}); };
  const [a1, b1] = node(o, 170, 420, 280, A + 0.35, tl(2, 0)); it(a1, 130, 0, 1.45, '#d8372b', A); const [a2, b2] = node(b1, 120, 210, 330, -A * 2 + 1, tl(2, 0.3)); it(a2, 90, 1, 1, '#1b1b1d', -A * 2); const [a3, b3] = node(b2, 130, 170, 170, A * 3 + 2, tl(3, 0.6)); it(a3, 70, 0, 0.86, '#f4f1ea', A * 3); it(b3, 120, 2, 0.9, '#d8372b', A * 3); const [a4, b4] = [a1, a2]; void a4; void b4;
  return {rods, items};
};
const pj = (p: P3): P2 => { const f = 1700 / (1700 + p[2]); return [CX + p[0] * f, 60 + p[1] * f]; };
const cube = (g: Ctx, x: number, y: number, s: number, a: number, c: string, sh: boolean) => { const S = 58 * s, v = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([u, w]) => [(u * Math.cos(a) - w * Math.sin(a)) * S, (u * Math.sin(a) + w * Math.cos(a)) * S * 0.28]), h = 96 * s; if (sh) { const xs = v.map((q) => q[0]); g.fillStyle = 'rgba(70,64,58,0.17)'; g.fillRect(x + Math.min(...xs), y - S * 0.28, Math.max(...xs) - Math.min(...xs), h + S * 0.5); return; }
  const dk = c === '#f4f1ea' ? ['#e3dfd5', '#bdb8ac', '#ffffff'] : ['#c02d23', '#8d1d17', '#f0594b'], rb = c === '#f4f1ea' ? '#d8372b' : '#fbf8f0'; for (let i = 0; i < 4; i++) { const A = v[i], B = v[(i + 1) % 4]; if (A[0] <= B[0]) continue; const l = Math.max(0, Math.min(1, (A[1] - B[1]) / (S * 0.8) + 0.5)); const q: P2[] = [[x + A[0], y + A[1]], [x + B[0], y + B[1]], [x + B[0], y + B[1] + h], [x + A[0], y + A[1] + h]]; Pg(g, q, l > 0.5 ? dk[0] : dk[1]); Pg(g, q, `rgba(255,255,255,${0.2 * l})`); const m = (k: number): P2 => [A[0] + (B[0] - A[0]) * k + x, A[1] + (B[1] - A[1]) * k + y]; Pg(g, [m(0.42), m(0.58), [m(0.58)[0], m(0.58)[1] + h], [m(0.42)[0], m(0.42)[1] + h]], rb); }
  Pg(g, v.map(([u, w]) => [x + u, y + w] as P2), dk[2]); const M = (i: number, k: number): P2 => { const A = v[i], B = v[(i + 1) % 4]; return [x + A[0] + (B[0] - A[0]) * k, y + A[1] + (B[1] - A[1]) * k]; }; Pg(g, [M(0, 0.42), M(0, 0.58), M(2, 0.42), M(2, 0.58)], rb); Pg(g, [M(1, 0.42), M(1, 0.58), M(3, 0.42), M(3, 0.58)], rb); };
const draw = (g: Ctx, t: number, sh: boolean) => {
  const {rods, items} = build(t); for (const [a, b] of rods) { const A = pj(a), B = pj(b), v = a[0] === b[0] && a[2] === b[2]; Pg(g, [A, B], null, sh ? 'rgba(70,64,58,0.15)' : v ? '#55524e' : '#1b1b1d', v ? 2.6 : 8, false); if (!v && !sh) for (const q of [A, B]) E(g, q[0], q[1], 8, 8, '#1b1b1d'); }
  for (const i of items.sort((a, b) => b.q[2] - a.q[2])) { const [x, y] = pj(i.q), f = 1700 / (1700 + i.q[2]), w = Math.cos(i.a), S = i.s * f; if (i.kind === 0) cube(g, x, y + 14, S, i.a, i.c, sh); else at(g, x, y, () => { const c = sh ? 'rgba(70,64,58,0.17)' : i.c; g.scale(Math.abs(w) < 0.06 ? 0.06 : w, 1); if (i.kind === 1) { P(g, 'M0 0C-50 10 -92 70 -92 130C-92 196 -46 226 0 226C46 226 92 196 92 130C92 70 50 10 0 0Z', c); if (!sh) { P(g, 'M-52 128C-52 96 -26 84 -6 90C10 74 44 80 54 98L40 108V150H26V130H-24V150H-40V132C-48 132 -52 130 -52 128Z', '#fbf8f0'); } } else P(g, 'M0 0C34 30 60 74 60 116C60 160 32 184 0 184C-32 184 -60 160 -60 116C-60 74 -34 30 0 0Z', c); }, 0, S); }
};
const dr = (g: Ctx, t: number) => { g.save(); g.translate(-190, 70); draw(g, t, true); g.restore(); draw(g, t, false); shadow(g, CX - 60, 970, 520, 34, 0.16); };
export const K227FairMobile: React.FC = () => <Scene st={st} dr={dr} grain={0.05} />;
