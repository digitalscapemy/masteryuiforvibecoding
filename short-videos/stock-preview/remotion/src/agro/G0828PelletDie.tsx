// @ts-nocheck
import React from 'react';
import {W, H, TAU, wave, mulberry32} from '../lib';
import {Scene, PI, sin, cos, abs, max, fr, sh, al, LG, P, C, L, at, mesh, N, rn, fill} from './G0801CaneRollers';

/* poligon rendah: acuan gelang mengeluarkan pelet hijau */
const CX = 760, CY = 520, PL = rn(90, 8);
const ring = (R0, R1, z0, z1, n, k) => { const v = [], f = []; for (let i = 0; i < n; i++) { const a = (i / n) * TAU; [[R0, z0], [R1, z0], [R1, z1], [R0, z1]].forEach(([r, z]) => v.push([cos(a) * r, sin(a) * r, z])); } for (let i = 0; i < n; i++) { const a = i * 4, b = ((i + 1) % n) * 4; f.push({i: [a, a + 1, b + 1, b], k}, {i: [a + 1, a + 2, b + 2, b + 1], k: sh(k, i % 2 ? 0.06 : -0.06)}, {i: [b, b + 3, a + 3, a], k: sh(k, -0.2)}); } return [v, f]; };
const DIE = ring(0.72, 1, -0.55, 0.55, 30, '#9fb4bd'), RO = ring(0.03, 0.3, -0.5, 0.5, 12, '#ff8a3a');
const BG = (c) => { fill(c, LG(c, 0, 0, 0, H, '#f2e9c9', '#d6dca8')); const r = mulberry32(5); N(16, (i) => N(6, (j) => { const x = i * 130 - 40, y = j * 130 - 20; P(c, [[x, y], [x + 130, y], [x, y + 130]], al(r() > 0.5 ? '#ffffff' : '#b8c47a', 0.16)); })); P(c, [[0, 900], [W, 840], [W, H], [0, H]], '#8a9a52'); P(c, [[0, 900], [700, 878], [500, H], [0, H]], '#96a65c'); P(c, [[380, 960], [1240, 930], [1400, 1040], [460, 1070]], al('#3d4a1c', 0.35)); P(c, [[470, 560], [1050, 560], [1160, 1000], [360, 1000]], '#3f5f57'); P(c, [[470, 560], [760, 560], [700, 1000], [360, 1000]], '#4f766c'); };
const DRAW = (c, t) => {
  const ry = -0.52, rx = -0.1, o = {x: CX, y: CY, s: 370, rx, ry, d: 5, amb: 0.5, li: [-0.6, -0.7, -0.6]}; const Z = (v, a) => v.map(([x, y, z]) => [x * cos(a) - y * sin(a), x * sin(a) + y * cos(a), z]);
  const pr = (x, y, z) => { const X = x * cos(ry) + z * sin(ry), Zz = -x * sin(ry) + z * cos(ry), Y = y * cos(rx) - Zz * sin(rx), zz = y * sin(rx) + Zz * cos(rx), p = 5 / (5 + zz); return [CX + X * 370 * p, CY + Y * 370 * p, zz]; };
  // untaian pelet keluar di belakang dahulu
  const str = (front) => { for (let i = 0; i < 44; i++) for (let j = 0; j < 5; j++) { const a0 = (i / 44) * TAU + j * 0.07, a = a0 + t * TAU, z = -0.42 + j * 0.21; const na = fr((a - 0.2) / TAU), l = 0.05 + 0.24 * na; const A = pr(cos(a), sin(a), z), B2 = pr(cos(a) * (1 + l), sin(a) * (1 + l), z); if ((cos(a) * sin(-ry) + 0 > 0) === front) continue; L(c, A[0], A[1], B2[0], B2[1], '#3f5f1c', 15); L(c, A[0] - 1, A[1] - 2, B2[0] - 1, B2[1] - 2, j % 2 ? '#8fb83c' : '#7aa52f', 10); } };
  str(true); mesh(c, Z(DIE[0], t * TAU), DIE[1], o); N(44, (i) => N(5, (j) => { const a = (i / 44) * TAU + j * 0.07 + t * TAU, q = pr(cos(a) * 1.005, sin(a) * 1.005, -0.42 + j * 0.21); if (cos(a) < -0.1) C(c, q[0], q[1], 7, '#3b4a50'); })); str(false);
  [0.9, 0.9 + PI].forEach((b) => mesh(c, Z(RO[0], t * TAU * 3).map(([x, y, z]) => [x + cos(b) * 0.4, y + sin(b) * 0.4, z]), RO[1], o));
  const hb = pr(0, 0, -0.62); C(c, hb[0], hb[1], 40, '#33474f'); N(6, (i) => { const a = (i / 6) * TAU; P(c, [[hb[0], hb[1]], [hb[0] + cos(a) * 34, hb[1] + sin(a) * 34], [hb[0] + cos(a + 1.05) * 34, hb[1] + sin(a + 1.05) * 34]], sh('#5f7c86', 0.3 * cos(a + 2))); });
  // pisau
  const k0 = pr(cos(0.2) * 1.06, sin(0.2) * 1.06, 0), q = 6 * wave(t, 20); at(c, k0[0] + 20, k0[1] + 6, 0.1 + 0.02 * q, 1, () => { P(c, [[0, -16], [230, -50], [230, 30], [30, 26]], '#dfe8ec'); P(c, [[0, -16], [230, -10], [230, 30], [30, 26]], '#a8bac2'); P(c, [[230, -60], [330, -60], [330, 42], [230, 42]], '#ff8a3a'); });
  PL.forEach((d) => { const u = fr(d.a + t * 3), x = k0[0] + 10 + (d.b - 0.3) * 80 + u * (60 + d.c * 260), y = k0[1] + 20 + u * u * 340 - sin(PI * u) * 40 * d.d; if (y < 1000) at(c, x, y, d.e * 6 + u * 8, 1, () => { P(c, [[-15, -8], [13, -8], [17, 0], [13, 8], [-15, 8]], '#6f9a2c'); P(c, [[-15, -8], [13, -8], [17, 0], [-13, 0]], '#9cc64a'); }); });
  const pile = [[820, 1030], [900, 960], [1000, 900], [1090, 876], [1200, 920], [1300, 986], [1380, 1030]]; P(c, pile, '#5f8426'); rn(110, 5).forEach((d) => { const x = 840 + d.a * 520, h = 145 * (1 - abs(x - 1095) / 285); at(c, x, 1028 - d.b * max(0, h), d.c * 6, 1, () => { P(c, [[-16, -8], [14, -8], [18, 0], [14, 8], [-16, 8]], ['#6f9a2c', '#5f8426', '#83b038'][d.i % 3]); P(c, [[-16, -8], [14, -8], [18, 0], [-14, 0]], ['#9cc64a', '#83b038', '#b4dc5e'][d.i % 3]); }); });
};
export const G0828PelletDie = () => <Scene bg={BG} d={DRAW} />;
