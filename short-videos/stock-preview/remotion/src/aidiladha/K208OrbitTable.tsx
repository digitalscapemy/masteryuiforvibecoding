import React from 'react';
import {H, mulberry32, TAU, W, wave} from '../lib';
import {Ctx, mod1} from '../ramadan/M201CompassConstruct';
import {at, E, glow, lin, P, Pg, rad, Scene, steam} from './K201ParcelFold';

/** Periuk kongsi sebagai matahari; rumah-rumah kecil mengorbit dan menerima titis cahaya. */
const CX = 760, CY = 560, r = mulberry32(3), ST = Array.from({length: 240}, () => ({x: r() * W, y: r() * H, s: 0.7 + r() * 2.2, p: r(), k: 1 + Math.floor(r() * 3)}));
const OB = [{a: 330, b: 132, k: 1, n: 2, s: 0.72}, {a: 520, b: 226, k: -1, n: 3, s: 0.86}, {a: 700, b: 330, k: 1, n: 4, s: 1}], TL = -0.16;
const st = (g: Ctx) => { g.fillStyle = lin(g, 0, 0, W, H, '#2b2466', '#1c1a4d', '#100e30'); g.fillRect(0, 0, W, H); for (let i = 7; i > 0; i--) E(g, CX, CY, 130 * i, 130 * i, i % 2 ? 'rgba(120,90,220,0.07)' : 'rgba(30,20,90,0.12)'); for (const [x, y, q, c] of [[1640, 220, 210, '#3b3183'], [1780, 930, 150, '#352c78'], [130, 130, 120, '#392f80']] as const) { E(g, x, y, q, q, c); E(g, x - q * 0.2, y - q * 0.2, q * 0.76, q * 0.76, 'rgba(120,100,230,0.16)'); E(g, x + q * 0.3, y + q * 0.25, q * 0.17, q * 0.17, 'rgba(10,8,50,0.3)'); E(g, x - q * 0.4, y + q * 0.35, q * 0.1, q * 0.1, 'rgba(10,8,50,0.3)'); } };
const pt = (o: (typeof OB)[0], a: number): [number, number] => { const x = Math.cos(a) * o.a, y = Math.sin(a) * o.b; return [CX + x * Math.cos(TL) - y * Math.sin(TL), CY + x * Math.sin(TL) + y * Math.cos(TL)]; };
const C = [['#ff9d5c', '#d96a3a'], ['#7fe0c0', '#42a98d'], ['#ffd36b', '#dba032'], ['#f58ba8', '#c65b80']];
const planet = (g: Ctx, i: number, s: number, lit: number, t: number) => at(g, 0, 0, () => {
  const [a, b] = C[i % 4]; glow(g, 0, 0, 120, '255,190,110', 0.4 * lit); E(g, 0, 14, 62, 56, b); at(g, 0, 0, () => E(g, 0, 8, 62, 52, a)); E(g, -20, 18, 13, 8, b); E(g, 24, 30, 9, 6, b); E(g, 14, 2, 7, 4, b);
  P(g, 'M-26 -38H26V-82H-26Z', '#fff4dc'); P(g, 'M26 -38H8V-82H26Z', '#e3cfae'); P(g, 'M-36 -80L0 -116L36 -80Z', b); P(g, 'M0 -116L36 -80H8Z', 'rgba(0,0,0,0.16)'); P(g, 'M-7 -38V-60H9V-38Z', lit > 0.4 ? '#ffb43c' : '#6a4a6a'); 
  P(g, 'M46 -26L58 -72L70 -26Z', '#3aa08a'); E(g, 58, -30, 3, 10, '#5a3a4a'); at(g, -48, -28, () => E(g, 0, -12, 15, 17, '#3aa08a'), 0.06 * wave(t, 2)); P(g, 'M-14 -104V-126H-4V-114', b);
}, 0, s);
const dr = (g: Ctx, t: number) => {
  for (const s of ST) { const k = 0.5 + 0.5 * wave(t, s.k, s.p); E(g, s.x, s.y, s.s * (0.6 + 0.6 * k), s.s * (0.6 + 0.6 * k), `rgba(255,240,220,${0.25 + 0.65 * k})`); }
  for (const o of OB) at(g, CX, CY, () => { g.setLineDash([2, 17]); E(g, 0, 0, o.a, o.b, null, 'rgba(255,220,170,0.5)', 4.5); g.setLineDash([]); }, TL);
  glow(g, CX, CY - 20, 470 + 20 * wave(t, 2), '255,150,70', 0.5);
  at(g, CX, CY - 20, () => { for (let i = 0; i < 24; i++) { const a = (i * TAU) / 24 + (t * TAU) / 24 * 2, L = 206 + (i % 2 ? 20 : 44) + 14 * wave(t, 3, i / 6); Pg(g, [[Math.cos(a - 0.05) * 178, Math.sin(a - 0.05) * 178], [Math.cos(a) * L, Math.sin(a) * L], [Math.cos(a + 0.05) * 178, Math.sin(a + 0.05) * 178]], i % 2 ? '#ffb04f' : '#ff7e3d'); } });
  const ob = OB.flatMap((o, j) => Array.from({length: o.n}, (_, i) => { const a = o.k * t * TAU + (i * TAU) / o.n + j * 0.7; return {o, a, i: i + j, j, p: pt(o, a), d: Math.sin(a)}; })).sort((a, b) => a.d - b.d);
  const lit = (q: (typeof ob)[0]) => Math.max(0, wave(t, 3, q.i * 0.23 + q.j * 0.31));
  const draw = (q: (typeof ob)[0]) => at(g, q.p[0], q.p[1], () => planet(g, q.i, q.o.s * (0.86 + 0.2 * q.d), lit(q), t));
  ob.filter((q) => q.d < 0).forEach(draw);
  E(g, CX, CY - 20, 178, 178, rad(g, CX - 50, CY - 80, 300, '#ffe08a', '#ff9d42', '#f0662f')); 
  at(g, CX, CY, () => { P(g, 'M-104 -36H104C112 40 84 92 40 92H-40C-84 92 -112 40 -104 -36Z', lin(g, -104, 0, 104, 0, '#8c3b52', '#5b2347', '#3c1739')); P(g, 'M-104 -8H-134V24H-100M104 -8H134V24H100', null, '#5b2347', 13); E(g, 0, -36, 112, 24, '#3c1739'); E(g, 0, -34, 98, 17, '#ffcf66'); for (let i = 0; i < 6; i++) E(g, -66 + i * 26, -34 + 5 * Math.cos(i * 2.2), 9 + 4 * wave(t, 4, i / 6), 5, '#fff1b8'); P(g, 'M-80 6C-78 44 -62 66 -42 76', null, 'rgba(255,190,170,0.5)', 10); });
  steam(g, CX, CY - 44, 150, 200, t, 10, '255,240,210', 0.22, 5);
  for (const q of ob) for (let k = 0; k < 2; k++) { const u = mod1(t * 2 + k / 2 + q.i * 0.17), a = Math.sin(u * Math.PI), sx = CX, sy = CY - 40, x = sx + (q.p[0] - sx) * u, y = sy + (q.p[1] - 30 - sy) * u - 120 * a; glow(g, x, y, 34, '255,205,110', 0.7 * a); at(g, x, y, () => P(g, 'M0 -13C9 0 9 9 0 11C-9 9 -9 0 0 -13Z', '#fff0b0'), 0, a); }
  ob.filter((q) => q.d >= 0).forEach(draw);
};
export const K208OrbitTable: React.FC = () => <Scene st={st} dr={dr} grain={0.09} />;
