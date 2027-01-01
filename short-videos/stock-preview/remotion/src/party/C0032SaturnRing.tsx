import React from 'react';
import {H, mulberry32, TAU, W} from '../lib';
import {Cv, el, fillAll, flip, mod, poly, put, rg, sh, sm} from './C0001TissueSquares';

/** Gelang planet daripada cebisan kertas mengelilingi bola kertas renyuk. */
const CX = 1220, CY = 520, TI = -0.32, r = mulberry32(321), C = ['#ffcf6b', '#f7a68c', '#ffffff', '#b98bff', '#ffdf9e'];
const A = Array.from({length: 2300}, () => { let R = 390 + r() * 320; if (R > 520 && R < 560) R += 46; return {R, a: r() * TAU, k: R < 520 ? 2 : 1, h: (r() - 0.5) * 9, s: 3 + r() ** 2 * 8, c: C[Math.floor(r() * 5)], f: 1 + Math.floor(r() * 4), q: r() * TAU}; });
const P: number[][] = [], n = 260; for (let i = 0; i < n; i++) { const y = 1 - (2 * (i + 0.5)) / n, a = i * 2.39996, q = Math.sqrt(1 - y * y), d = 0.93 + r() * 0.11; P.push([q * Math.cos(a) * d, y * d, q * Math.sin(a) * d]); }
export const C0032SaturnRing: React.FC = () => <Cv d={(c, t) => {
  put(c, 'b', (k) => { fillAll(k, rg(k, CX, CY, 1500, '#5a2f8f', '#2c1357', '#130726')); const q = mulberry32(8); for (let i = 0; i < 260; i++) { const s = 0.6 + q() * 1.8; el(k, q() * W, q() * H, s, s, `rgba(255,235,210,${0.2 + q() * 0.6})`); } });
  const ct = Math.cos(TI), st = Math.sin(TI), E = 0.3;
  const pt = (o: (typeof A)[0]) => { const a = o.a + TAU * o.k * t, u = o.R * Math.cos(a), v = o.R * Math.sin(a) * E + o.h; return {x: CX + u * ct - v * st, y: CY + u * st + v * ct, d: Math.sin(a), a}; };
  const dr = (fr: boolean) => { for (const o of A) { const p = pt(o); if (p.d > 0 !== fr) continue; const g = TAU * o.f * t + o.q, sd = !fr && Math.hypot(p.x - CX, p.y - CY) < 300 ? 0.35 : 0, lit = 0.5 + 0.5 * Math.cos(p.a + 2.4); flip(c, p.x, p.y, o.q, g, 0, 1 + 0.35 * p.d, () => { c.fillStyle = sh(o.c, -0.5 * (1 - lit) - sd + 0.25 * Math.abs(Math.cos(g)) * lit); c.fillRect(-o.s, -o.s * 0.6, o.s * 2, o.s * 1.2); }); } };
  dr(false);
  // bola kertas renyuk: faset kecil dilorek ikut normal
  const a0 = TAU * t, R = 262, Q = P.map(([x, y, z]) => { const u = x * Math.cos(a0) + z * Math.sin(a0), w = -x * Math.sin(a0) + z * Math.cos(a0); return [u, y, w]; });
  el(c, CX, CY, R * 0.96, R * 0.96, '#8a5a78');
  Q.map((p, i) => ({p, i})).filter((o) => o.p[2] > -0.25).sort((p, q) => p.p[2] - q.p[2]).forEach(({p, i}) => { const m = (i * 7919) % 97 / 97, l = Math.max(0, -0.55 * p[0] - 0.5 * p[1] + 0.66 * p[2] + (m - 0.5) * 0.55), s = 0.21, b = [0, 1, 2, 3, 4].map((j) => { const q = (j / 5) * TAU + m * 6, f = s * (0.8 + 0.5 * (((i * 31 + j * 17) % 11) / 11)); let x = p[0] + f * Math.cos(q) * Math.max(0.35, Math.abs(p[2])), y = p[1] + f * Math.sin(q); const h = Math.hypot(x, y); if (h > 1) { x /= h; y /= h; } return [CX + x * R, CY + y * R]; }); poly(c, b, sh('#f2b59c', (l - 0.55) * 0.95)); });
  el(c, CX, CY, R * 1.02, R * 1.02, rg(c, CX - 90, CY - 90, R * 1.5, 'rgba(255,220,200,0)', 'rgba(60,20,80,.08)', 'rgba(30,5,60,.72)'));
  dr(true); void mod; void sm;
}} />;
