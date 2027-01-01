import React from 'react';
import {H, TAU, W, wave} from '../lib';
import {al, arr, bike3, cam, clipP, Ctx, Cv, draw3, lg, mix, P3, poly, rg, sh} from './kit1720';

/** Terrain 3D: jalan mengelilingi bibir kawah bertasik turquoise, basikal mengitari. */
const nz = (a: number, k: number) => Math.sin(a * 5 + k) * 0.5 + Math.sin(a * 11 + k * 2.3) * 0.3 + Math.sin(a * 23 + k * 4.1) * 0.2;
const PR: [number, number][] = [[520, -210], [640, -120], [790, 40], [930, 190], [1000, 214], [1150, 214], [1230, 180], [1480, 20], [1850, -190], [2400, -400]], NA = 110;
const pt = (a: number, j: number): P3 => { const [r, z] = PR[j], k = j === 4 || j === 5 ? 0.05 : j === 0 ? 0 : 0.6, rr = r + nz(a, j) * 60 * k, zz = z + nz(a, j + 7) * 70 * (k < 0.1 ? 0 : k); return [rr * Math.cos(a), rr * Math.sin(a), zz]; };
const draw = (c: Ctx, t: number) => {
  c.fillStyle = lg(c, 0, 0, 0, H, [[0, '#f2b38b'], [0.5, '#f7dcc0'], [1, '#6fb0b8']]); c.fillRect(0, 0, W, H); c.fillStyle = '#4a97a6'; c.fillRect(0, 330, W, 750); for (let i = 0; i < 46; i++) { const y = 340 + i * 16; c.fillStyle = al('#d5f0ee', 0.16); c.fillRect(((i * 397) % 1900) + 40 * wave(t, 1, i * 0.13), y, 120 + (i * 53) % 220, 2 + i * 0.07); }
  const cm = cam([0, 0, 0], -1.2 + 0.16 * wave(t, 1), 0.56, 3500, 1560, 960, 560), g = (p: P3[]) => clipP(cm, p, 60), sun = 2.4, road = (q: number, r = 1075, z = 218): P3 => [r * Math.cos(q), r * Math.sin(q), z];
  const fs: {z: number; f: () => void}[] = [];
  for (let i = 0; i < NA; i++) { const a = (i / NA) * TAU, b = ((i + 1) / NA) * TAU; for (let j = 0; j < PR.length - 1; j++) { const A = pt(a, j), B = pt(b, j), D = pt(b, j + 1), E = pt(a, j + 1), inn = j < 4, lit = 0.5 + 0.5 * Math.cos(a - sun) * (inn ? -1 : 1), n = 0.5 + 0.5 * nz(a * 1.7, j * 3), base = j === 4 ? '#5d5a63' : j < 2 ? '#b98a5e' : j < 4 ? '#7b5548' : j < 7 ? '#4b6a45' : j < 8 ? '#3d6b4d' : '#2f5b4b', col = mix(sh(base, -0.5), sh(base, 0.24), lit * 0.75 + n * 0.25); fs.push({z: cm([(A[0] + D[0]) / 2, (A[1] + D[1]) / 2, (A[2] + D[2]) / 2])[3], f: () => poly(c, g([A, B, D, E]), col, col, 1.2)}); } }
  for (let i = 0; i < 9; i++) { const q = (i / 9) * TAU + t * TAU, p = road(q), d = cm(p)[3]; fs.push({z: d - 130, f: () => { poly(c, g([road(q - 0.1, 1055, 219), road(q + 0.1, 1055, 219), road(q + 0.1, 1105, 219), road(q - 0.1, 1105, 219)]), '#00000055'); draw3(c, bike3({x: p[0], y: p[1], z: 218, h: q + Math.PI / 2, lean: -0.16, a: t * 360 * 26, k: t * 360 * 10 + i * 40, c: {f: ['#ffd23f', '#ff5a5f', '#ffffff', '#3ec1d3'][i % 4], tire: '#16151a', rim: '#3a3a44', sp: '#f2f2f2'}, n: 8, s: 0.92}), cm, {hi: 0.45, min: 0.9}); }}); }
  for (let i = 0; i < 48; i++) { const a = (i / 48) * TAU; fs.push({z: cm(road(a))[3] - 20, f: () => poly(c, g([road(a, 1071), road(a + 0.06, 1071), road(a + 0.06, 1079), road(a, 1079)]), '#f6ead2')}); }
  const lake = arr(61, (i) => { const a = (i / 60) * TAU; return [548 * Math.cos(a), 548 * Math.sin(a), -186] as P3; }), lc = cm([0, 0, -186]); fs.sort((p, q) => q.z - p.z); let done = false;
  for (const f of fs) { if (!done && f.z < lc[3] + 380) { done = true; poly(c, g(lake), rg(c, lc[0], lc[1], 300, [[0, '#4fe0d2'], [0.6, '#1fb5b5'], [1, '#0e7f90']]), '#d9fff3', 4); for (let i = 0; i < 4; i++) { const q = (t * 2 + i / 4) % 1; poly(c, g(lake.map(([x, y, z]) => [x * q, y * q, z + 1] as P3)), undefined, al('#eafff9', 0.5 * (1 - q)), 2); } } f.f(); }
  for (let i = 0; i < 16; i++) { const q = (t * 2 + i / 16) % 1, a = i * 2.4, p = cm([150 * Math.cos(a) * (1 + q), 150 * Math.sin(a) * (1 + q), -180 + q * 900]), r = (70 + q * 190) * p[2] * 1.6, o = 0.34 * Math.sin(Math.PI * q); c.fillStyle = rg(c, p[0], p[1], r, [[0, al('#ffffff', o)], [1, '#ffffff00']]); c.fillRect(p[0] - r, p[1] - r, 2 * r, 2 * r); }
};
export const P0839CraterLoop: React.FC = () => <Cv draw={draw} />;
