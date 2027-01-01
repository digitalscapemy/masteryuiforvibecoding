import React from 'react';
import {H, TAU, W, wave} from '../lib';
import {arr, bike3, cam, Ctx, Cv, draw3, lg, mod, poly, P2, P3, rg, sh} from './kit1720';

/** Velodrom kayu 3D: empat basikal trek mengelilingi selekoh bersendeng. */
const A = 900, R = 520, WID = 420, LEN = 4 * A + TAU * R, N = 120;
/** u jarak sepanjang garis dalam, v jarak naik sendeng -> titik, arah, sendeng */
const at = (u: number, v: number): [P3, number, number] => {
  u = mod(u, LEN); let x = 0, y = 0, h = 0, nx = 0, ny = 0, b = 0; const q = Math.PI * R;
  if (u < 2 * A) { x = -A + u; y = -R; h = 0; ny = -1; b = 0.22 + 0.45 * Math.abs(u / A - 1) ** 3; }
  else if (u < 2 * A + q) { const a = (u - 2 * A) / R - Math.PI / 2; x = A + R * Math.cos(a); y = R * Math.sin(a); h = a + Math.PI / 2; nx = Math.cos(a); ny = Math.sin(a); b = 0.67; }
  else if (u < 4 * A + q) { const w = u - 2 * A - q; x = A - w; y = R; h = Math.PI; ny = 1; b = 0.22 + 0.45 * Math.abs(w / A - 1) ** 3; }
  else { const a = (u - 4 * A - q) / R + Math.PI / 2; x = -A + R * Math.cos(a); y = R * Math.sin(a); h = a + Math.PI / 2; nx = Math.cos(a); ny = Math.sin(a); b = 0.67; }
  return [[x + nx * v * Math.cos(b), y + ny * v * Math.cos(b), v * Math.sin(b)], h, b];
};
const draw = (c: Ctx, t: number) => {
  const cm = cam([60, 0, 20], -1.5 + 0.14 * wave(t, 1), 0.66, 2900, 1640, 960, 540), g = (p: P3[]) => p.map((q) => cm(q).slice(0, 2) as P2);
  c.fillStyle = '#0f1626'; c.fillRect(0, 0, W, H);
  c.fillStyle = rg(c, 960, 560, 1200, [[0, '#2b3d63'], [1, '#0c1220']]); c.fillRect(0, 0, W, H);
  // tempat duduk kosong
  for (let r = 7; r >= 0; r--) { const p = arr(61, (i) => { const [q, h] = at((i / 60) * LEN, WID), o = 90 + r * 78; return [q[0] + Math.sin(h) * o, q[1] - Math.cos(h) * o, q[2] + 40 + r * 52] as P3; }); poly(c, g(p), sh('#22345a', r * 0.025), '#3b5388', 3); }
  // papan trek
  const seg = arr(N, (i) => { const a = (i / N) * LEN, b = ((i + 1) / N) * LEN, q = g([at(a, 0)[0], at(b, 0)[0], at(b, WID)[0], at(a, WID)[0]]), z = cm(at(a, WID / 2)[0])[3], h = at(a, 0)[1]; return {q, z, a, b, l: 0.5 + 0.5 * Math.cos(h - 0.6)}; }).sort((x, y) => y.z - x.z);
  for (const s of seg) { const k = (-0.32 + 0.38 * s.l); poly(c, s.q, sh('#dca45f', k), sh('#dca45f', k), 1.2); for (let v = 20; v < WID; v += 40) { const q = g([at(s.a, v)[0], at(s.b, v)[0]]); poly(c, q, undefined, '#8a5a2855', 1, false); } }
  const line = (v: number, w: number, col: string) => poly(c, g(arr(161, (i) => at((i / 160) * LEN, v)[0])), undefined, col, w);
  line(24, 5, '#15181f'); line(74, 4, '#d8342c'); line(200, 4, '#2c62c9'); line(WID, 7, '#e9edf6');
  poly(c, g(arr(121, (i) => at((i / 120) * LEN, -4)[0])), '#3c86c6'); poly(c, g(arr(121, (i) => at((i / 120) * LEN, -95)[0])), lg(c, 300, 300, 1500, 800, [[0, '#16324f'], [1, '#22496b']]), '#dfeaf5', 2.5);
  { const q = [at(A * 1.05, 0)[0], at(A * 1.05 + 46, 0)[0], at(A * 1.05 + 46, WID)[0], at(A * 1.05, WID)[0]]; poly(c, g(q), '#f5f5f5'); }
  const bs = [['#ff5a3c', 0, 50], ['#ffd23f', 0.075, 60], ['#35d0ba', 0.15, 50], ['#f4f4f4', 0.5, 70], ['#b388ff', 0.575, 60], ['#ff7ab6', 0.65, 60]] as const;
  const segs = bs.flatMap(([f, o, v], i) => { const u = (o + t * 2) * LEN + 30 * wave(t, 2, i * 0.2), vv = v + 40 + 40 * wave(t, 1, i * 0.17), [p, h, b] = at(u, vv), sdw = g(arr(9, (j) => at(u - 130 + j * 36, vv + (j % 8 ? 26 : 0))[0])); poly(c, sdw, '#00000055'); return bike3({x: p[0], y: p[1], z: p[2], h, lean: -b - 0.12, kind: 'track', a: t * 360 * 22, k: t * 360 * 8 + i * 50, c: {f, rim: '#20242c', sp: '#cfd6e2'}, n: 8, disc: '#111', s: 1}); });
  draw3(c, segs, cm, {hi: 0.5, min: 1.2});
  // lampu
  for (let i = 0; i < 4; i++) { const x = 260 + i * 470, k = 0.75 + 0.25 * wave(t, 1, i * 0.25); c.fillStyle = lg(c, 0, 0, 0, 560, [[0, `rgba(200,225,255,${0.2 * k})`], [1, 'rgba(200,225,255,0)']]); c.beginPath(); c.moveTo(x - 20, 0); c.lineTo(x + 20, 0); c.lineTo(x + 260, 600); c.lineTo(x - 260, 600); c.fill(); }
};
export const P0802VelodromeBanking: React.FC = () => <Cv draw={draw} />;
