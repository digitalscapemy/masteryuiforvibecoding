// @ts-nocheck
import React from 'react';
import {H, TAU, pulse, mulberry32} from '../lib';
import {Scene, PI, sin, floor, fr, ss, sh, al, LG, pt, P, M, C, E, R, at, leaf, N, Sp, put, fill} from './G0801CaneRollers';

/* rak bank makanan terisi baris demi baris */
const CRM = '#fff4e2', CO = '#f08a6a';
const IT = [
  (c, k) => { const q = [['#e0553a', '#ffd9a8'], ['#7f9a4a', '#f2f0c4'], ['#e0a83a', '#fff0c8']][k % 3]; R(c, -42, -118, 84, 118, '#c9ccc8', 8); R(c, -42, -100, 84, 82, q[0]); R(c, -42, -100, 30, 82, sh(q[0], 0.12)); C(c, 0, -60, 25, q[1]); if (k % 3 === 0) { C(c, 0, -58, 14, '#d8342a'); leaf(c, 0, -70, -0.7, 15, 5, '#4f8a3a'); } else if (k % 3 === 1) N(3, (i) => C(c, -12 + i * 12, -60, 8, '#5f8a3a')); else M(c, [[-14, -62], [0, -74], [14, -62], [8, -46], [-8, -46]], '#e0802a'); E(c, 0, -118, 42, 9, '#e6e8e4'); },
  (c, k) => { const q = ['#c9402f', '#e8a22a', '#8a3f6b'][k % 3]; R(c, -38, -130, 76, 130, al('#dff0ea', 0.9), 16); R(c, -33, -108, 66, 103, q, 12); R(c, -33, -108, 18, 103, al('#ffffff', 0.35), 8); R(c, -40, -146, 80, 24, '#7a8a5a', 6); R(c, -26, -78, 52, 40, CRM, 4); R(c, -16, -62, 32, 6, al('#7a5a3a', 0.5), 3); },
  (c) => { M(c, [[-76, -4], [-82, -48], [-50, -84], [0, -76], [50, -84], [82, -48], [76, -4]], LG(c, 0, -84, 0, 0, '#e0a05a', '#b8702f')); N(4, (i) => { c.beginPath(); c.arc(-46 + i * 31, -50, 15, 3.7, 5.8); pt(c, null, '#ffdfa8', 7); }); },
  (c, k) => { R(c, -46, -152, 92, 152, ['#f2d9a8', '#cfe0c8', '#f6c4a8'][k % 3], 6); R(c, -46, -152, 92, 26, ['#b8702f', '#6b8a4a', '#c9503a'][k % 3], 6); C(c, 0, -72, 30, CRM); N(4, (i) => [-1, 1].forEach((s) => leaf(c, 0, -52 - i * 10, -PI / 2 + s * 0.6, 19, 6, '#c98a2a'))); },
  (c) => { R(c, -66, -52, 132, 52, '#c98a4a', 6); N(3, (i) => R(c, -66, -50 + i * 17, 132, 13, '#dca464', 3)); N(4, (i) => C(c, -44 + i * 29, -66, 21, ['#e0352a', '#8fb83a', '#f0902a', '#e0352a'][i])); N(3, (i) => C(c, -30 + i * 29, -92, 19, ['#f0902a', '#e0352a', '#8fb83a'][i])); },
  (c) => { R(c, -36, -120, 72, 120, '#ffffff', 5); P(c, [[-36, -120], [36, -120], [20, -152], [-20, -152]], '#eef2f4'); R(c, -22, -162, 44, 12, '#5f9ac4', 3); R(c, -36, -92, 72, 46, '#5f9ac4'); E(c, 0, -68, 13, 16, '#ffffff'); }];
const ITS = IT.flatMap((f, a) => N(3, (k) => Sp(190, 200, (c) => { c.translate(0, 90); f(c, k); })));
const RW = N(3, (j) => { const r = mulberry32(j + 2), o = []; let x = 110; while (x < 1830) { const a = floor(r() * 6), w = [100, 94, 176, 108, 146, 88][a]; if (x + w > 1840) break; o.push({x: x + w / 2, a, k: floor(r() * 3), q: r()}); x += w + 10; } return o; });
const BG = (c) => { fill(c, '#f7c9a8'); N(12, (i) => R(c, i * 160, 0, 158, H, i % 2 ? '#f9d2b4' : '#f6c3a0')); N(3, (j) => { const y = 340 + j * 320; R(c, 60, y - 262, 1800, 262, '#e0a27c'); R(c, 60, y - 262, 1800, 30, al('#8a4f32', 0.25)); }); R(c, 30, 40, 40, 1040, '#a8643f'); R(c, 1850, 40, 40, 1040, '#a8643f'); R(c, 30, 34, 1860, 44, '#b8744c', 6); };
const DRAW = (c, t) => {
  N(3, (j) => { const y = 340 + j * 320; RW[j].forEach((o, i) => { const n = RW[j].length, d = (j % 2 ? n - 1 - i : i) / n, p = fr(t - j * 0.1 + 0.2), up = ss(0.04 + d * 0.26, 0.11 + d * 0.26, p), dn = ss(0.66 + d * 0.2, 0.72 + d * 0.2, p), vis = up * (1 - dn); if (vis < 0.01) return; const drop = (1 - up) * -250, bo = 1 + 0.12 * pulse(p, 0.115 + d * 0.26, 0.012); at(c, o.x, y + drop + dn * 0, 0, [(0.4 + 0.6 * vis) * bo, (0.4 + 0.6 * vis) / bo], () => { E(c, 6, -2, 46, 8, al('#8a4f32', 0.35)); put(c, ITS[o.a * 3 + o.k], 0, -90); }); }); R(c, 44, y, 1832, 30, '#c98058', 4); R(c, 44, y, 1832, 9, '#e0a27c', 4); });
  // hati kecil terapung
  N(6, (i) => { const u = fr(t + i / 6), x = 300 + i * 260 + 30 * sin(TAU * (u + i * 0.3)), y = 1100 - u * 1150, s = 0.55 * sin(PI * u); at(c, x, y, 0.2 * sin(u * 9), s, () => { M(c, [[0, 44], [-46, 2], [-38, -36], [0, -18], [38, -36], [46, 2]], CRM, CO, 9); }); });
};
export const G0888PantryShelves = () => <Scene bg={BG} d={DRAW} />;
