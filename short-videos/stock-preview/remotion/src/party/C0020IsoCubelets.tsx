import React from 'react';
import {H, mulberry32, TAU, W} from '../lib';
import {Cv, el, fillAll, mod, poly, put, rg, sh, X} from './C0001TissueSquares';

/** Kiub kecil jatuh dan melantun menuruni pelantar isometrik. */
const U = 46, iso = (x: number, y: number, z: number): number[] => [1230 + (x - y) * U * 0.866, 400 + (x + y) * U * 0.5 - z * U];
const box = (c: X, x: number, y: number, z: number, a: number, b: number, h: number, col: string) => { poly(c, [iso(x, y, z + h), iso(x + a, y, z + h), iso(x + a, y + b, z + h), iso(x, y + b, z + h)], sh(col, 0.2)); poly(c, [iso(x, y + b, z + h), iso(x + a, y + b, z + h), iso(x + a, y + b, z), iso(x, y + b, z)], sh(col, -0.06)); poly(c, [iso(x + a, y, z + h), iso(x + a, y + b, z + h), iso(x + a, y + b, z), iso(x + a, y, z)], sh(col, -0.24)); };
const ST = [[-1, -4, 6, 5, 8], [-1, 1, 6, 5, 5.5], [-1, 6, 6, 5, 3], [-1, 11, 6, 5, 0.7]], C = ['#ff8f7a', '#1aa6a0', '#ffc93c', '#ffffff', '#f2557a'], r = mulberry32(201);
const A = Array.from({length: 64}, (_, i) => ({p: i / 64 + r() * 0.01, x: -0.5 + r() * 4.6, c: C[i % 5], s: 0.42 + r() * 0.3, f: r()}));
const hs = (y: number) => (y < 1 ? 8 : y < 6 ? 5.5 : y < 11 ? 3 : y < 16 ? 0.7 : -6);
export const C0020IsoCubelets: React.FC = () => <Cv d={(c, t) => {
  put(c, 'b', (k) => { fillAll(k, '#ffd9c7'); el(k, 900, 700, 1100, 1100, rg(k, 900, 700, 1100, 'rgba(255,240,228,1)', 'rgba(255,217,199,0)')); const [sx, sy] = iso(3, 10, -5); k.save(); k.translate(sx - 100, sy - 40); k.scale(1, 0.5); el(k, 0, 0, 620, 620, rg(k, 0, 0, 620, 'rgba(170,80,60,.3)', 'rgba(170,80,60,0)')); k.restore(); });
  put(c, 'st', (k) => ST.forEach(([x, y, a, b, h], i) => box(k, x, y, -5, a, b, h + 5, ['#2bb3a9', '#ffb38f', '#2bb3a9', '#ffb38f'][i])));
  // setiap kiub: empat lantunan, satu untuk setiap aras, kemudian jatuh keluar
  const L = A.map((o) => { const u = mod(o.p + t) * 5.4, n = Math.floor(u), f = u - n; let y, z; if (n === 0) { y = -1.5 + o.f * 0.8; z = 8 + 12 * (1 - f * f); } else { y = -1.5 + o.f * 0.8 + (n - 1 + f) * 5; const z0 = [8, 5.5, 3, 0.7, -6][n - 1], z1 = [8, 5.5, 3, 0.7, -9][Math.min(n, 4)]; z = z0 + (z1 - z0) * f * f + 3.6 * 4 * f * (1 - f) * 0.62; if (n === 4 || n === 5) { const g = u - 4; y = -1.5 + o.f * 0.8 + (3 + g) * 5; z = 0.7 + 9 * g - 15 * g * g; } } return {...o, y, z, u}; }).sort((a, b) => a.y + a.x - b.y - b.x);
  for (const o of L) { const g = hs(o.y + 0.3); if (o.z >= g - 0.1 && g > -5) { const q = iso(o.x + 0.25, o.y + 0.25, g); c.save(); c.translate(q[0], q[1]); c.scale(1, 0.5); const d = o.z - g, R = U * (0.55 + d * 0.06); el(c, 0, 0, R, R, `rgba(90,30,30,${Math.max(0.04, 0.3 - d * 0.03)})`); c.restore(); } const al = o.u > 5 ? 1 - (o.u - 5) / 0.4 : 1; c.globalAlpha = Math.max(0, al); box(c, o.x, o.y, o.z, o.s, o.s, o.s, o.c); c.globalAlpha = 1; }
  void TAU;
}} />;
