import React from 'react';
import {H, mulberry32, TAU, W} from '../lib';
import {Cv, edge, el, fillAll, mix, mod, poly, put, rg} from './C0001TissueSquares';

/** Permata bersegi berguling: mesh brilian 3D, lorek setiap faset. */
const V: number[][] = [], F: number[][] = []; { const n = 8; for (let i = 0; i < n; i++) { const a = (i / n) * TAU; V.push([0.58 * Math.cos(a), 0.42, 0.58 * Math.sin(a)]); } for (let i = 0; i < n; i++) { const a = ((i + 0.5) / n) * TAU; V.push([Math.cos(a), 0.06, Math.sin(a)]); } V.push([0, -0.95, 0]); F.push([0, 1, 2, 3, 4, 5, 6, 7]); for (let i = 0; i < n; i++) { const j = (i + 1) % n; F.push([i, n + i, j], [n + i, n + j, j], [n + i, 2 * n, n + j]); } }
const C = [['#5a0018', '#ff2f5e', '#ffd0dc'], ['#00402a', '#16c47f', '#d2ffe9'], ['#07195e', '#3d74ff', '#d5e2ff'], ['#5a3200', '#ffae22', '#fff0c8'], ['#35105f', '#a45cff', '#eddcff']], r = mulberry32(251);
const A = Array.from({length: 58}, (_, i) => { const z = r() ** 1.4; return {z, x: edge(r(), 0.5), y: r(), s: 20 + z * 84, k: 1 + (z > 0.6 ? 1 : 0), a: r() * TAU, b: r() * TAU, ka: 1 + Math.floor(r() * 2), kb: r() < 0.5 ? 1 : -1, c: C[i % 5]}; }).sort((a, b) => a.z - b.z);
export const C0025TumblingGems: React.FC = () => <Cv d={(c, t) => {
  put(c, 'b', (k) => fillAll(k, rg(k, W / 2, H * 0.45, 1250, '#5b57c9', '#37318f', '#1b1656')));
  for (const o of A) {
    const a = o.a + TAU * o.ka * t, b = o.b + TAU * o.kb * t, x = o.x * W, y = mod(o.y + o.k * t) * (H + 260) - 130, ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
    const Q = V.map(([u, v, w]) => { const v1 = v * ca - w * sa, w1 = v * sa + w * ca; return [x + o.s * (u * cb - v1 * sb), y - o.s * (u * sb + v1 * cb), w1]; });
    const fs = F.map((f) => { const [p, q, s] = [Q[f[0]], Q[f[1]], Q[f[f.length > 3 ? 3 : 2]]], k = o.s, ux = (q[0] - p[0]) / k, uy = (q[1] - p[1]) / k, uz = q[2] - p[2], vx = (s[0] - p[0]) / k, vy = (s[1] - p[1]) / k, vz = s[2] - p[2]; let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx; const m = Math.hypot(nx, ny, nz) || 1; nx /= m; ny /= m; nz /= m; const cz = f.reduce((e, i) => e + Q[i][2], 0) / f.length, cx = f.reduce((e, i) => e + Q[i][0] - x, 0), cy = f.reduce((e, i) => e + Q[i][1] - y, 0); if (nx * cx + ny * cy + nz * cz * k < 0) { nx = -nx; ny = -ny; nz = -nz; } return {f, z: cz, nx, ny, nz}; }).sort((p, q) => p.z - q.z);
    for (const g of fs) { const l = Math.max(0, -0.45 * g.nx - 0.62 * g.ny + 0.64 * g.nz), sp = Math.max(0, l) ** 14, front = g.nz > 0, v = front ? 0.2 + 0.7 * l : 0.15 + 0.5 * Math.abs(g.nx * 0.7 + g.ny * 0.5), col = v < 0.55 ? mix(o.c[0], o.c[1], v / 0.55, front ? 0.84 : 1) : mix(o.c[1], o.c[2], (v - 0.55) / 0.45, front ? 0.88 : 1); poly(c, g.f.map((i) => Q[i]), col); if (sp > 0.2) { c.fillStyle = `rgba(255,255,255,${sp * 0.9})`; c.fill(); } c.lineWidth = 0.9; c.strokeStyle = 'rgba(255,255,255,.28)'; c.stroke(); if (sp > 0.82 && front && o.z > 0.3) { const e = g.f.reduce((s, i) => [s[0] + Q[i][0] / g.f.length, s[1] + Q[i][1] / g.f.length], [0, 0]), R = o.s * 1.1 * (sp - 0.82) / 0.18; el(c, e[0], e[1], R, R * 0.06, 'rgba(255,255,255,.85)'); el(c, e[0], e[1], R * 0.06, R, 'rgba(255,255,255,.85)'); } }
  }
}} />;
