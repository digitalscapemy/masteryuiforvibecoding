// @ts-nocheck
import React from 'react';
import {W, H, TAU, pulse, mulberry32} from '../lib';
import {Scene, PI, sin, cos, floor, ss, al, LG, RG, pt, P, M, C, E, R, L, at, leaf, N, shadow, Sp, put, fill} from './G0801CaneRollers';

/* kolaj kertas: cop kayu menekan meterai daun hijau pada sijil kosong */
const GR = '#1f6b45';
const seal = (c, s, k = GR) => at(c, 0, 0, 0, s, () => { P(c, N(48, (i) => { const a = (i / 48) * TAU, r = i % 2 ? 108 : 120; return [cos(a) * r, sin(a) * r]; }), k); C(c, 0, 0, 92, null, '#fbf6e8', 6); N(3, (i) => leaf(c, 0, 52, -PI / 2 + (i - 1) * 0.72, 104, 30, '#fbf6e8', k)); L(c, 0, 52, 0, 72, '#fbf6e8', 8); });
const PG = Sp(820, 1000, (c) => { shadow(c, al('#3a2410', 0.4), 22, 6, 14, () => R(c, -360, -440, 720, 880, '#fbf6e8', 6)); R(c, -330, -410, 660, 820, null, 4, al(GR, 0.7), 6); R(c, -314, -394, 628, 788, null, 2, al('#c9a24a', 0.9), 3); [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => at(c, a * 300, b * 380, 0, [a, b], () => N(3, (i) => leaf(c, 0, 0, PI + 0.2 + i * 0.5, 74, 18, al(GR, 0.75), '#fbf6e8')))); R(c, -170, -320, 340, 30, al(GR, 0.75), 15); N(6, (i) => R(c, -250, -220 + i * 46, [500, 500, 420, 500, 460, 300][i], 14, '#d9cfb4', 7)); L(c, -250, 300, -40, 300, '#a89878', 4); });
const BG = (c) => { fill(c, LG(c, 0, 0, W, H, '#c98f56', '#a86c38')); const r = mulberry32(4); N(9, (i) => { R(c, 0, i * 122, W, 118, al(i % 2 ? '#d9a268' : '#b87a42', 0.5)); N(7, () => { const y = i * 122 + r() * 116, x = r() * W; c.beginPath(); c.moveTo(x, y); c.bezierCurveTo(x + 200, y + 10, x + 400, y - 10, x + 640, y + 4); pt(c, null, al('#7a4820', 0.25), 2 + r() * 3); }); L(c, 0, i * 122, W, i * 122, al('#5f3414', 0.5), 4); }); shadow(c, al('#3a2410', 0.5), 18, 6, 12, () => { C(c, 300, 820, 130, '#25302a'); }); C(c, 300, 820, 104, GR); C(c, 300, 820, 104, RG(c, 270, 790, 150, al('#7fd0a0', 0.5), al('#7fd0a0', 0))); N(4, (i) => leaf(c, 90 + i * 60, 160 + i * 34, 0.5 + i * 0.3, 170, 44, ['#3f8f5c', '#5fa873', '#2c7a4a', '#7fbf8a'][i], '#e6f2dc')); };
const DRAW = (c, t) => {
  const s = t * 3, n = floor(s), u = s - n, hit = 0.3, dn = u < hit ? (u / hit) ** 2.4 : 1 - ss(hit + 0.1, hit + 0.34, u), sl = ss(0.72, 1, u), X = 1230, Y = 560;
  const page = (x, y, a, st) => at(c, x, y, a, 1, () => { put(c, PG, 0, 0); if (st) at(c, 150, 250, -0.12, 1, () => seal(c, 1)); });
  page(X - 10, Y + 8, 0.05, false); if (sl > 0) page(X, Y, 0.02, false); c.save(); page(X + sl * 1500, Y - sl * 90, 0.02 + sl * 0.3, u > hit); c.restore();
  // percik dakwat
  const q = pulse(u, hit + 0.04, 0.05); if (q > 0.02 && u > hit) at(c, X + 150, Y + 250, 0, 1, () => N(14, (i) => { const a = (i / 14) * TAU; L(c, cos(a) * (140 + 60 * (u - hit) * 9), sin(a) * (140 + 60 * (u - hit) * 9), cos(a) * (170 + 60 * (u - hit) * 9), sin(a) * (170 + 60 * (u - hit) * 9), al(GR, q), 7); }));
  // cop (pandangan 3/4)
  const h = (1 - dn) * 300, x = X + 150 + (1 - dn) * 120, y = Y + 250 - h; E(c, x + h * 0.25 + 16, Y + 262 + h * 0.15, 126 + h * 0.1, 60 + h * 0.1, al('#3a2410', 0.34 - h * 0.0006)); at(c, x, y, 0.1 * (1 - dn), 1, () => { R(c, -124, -44, 248, 50, '#174f34', 12); R(c, -132, -92, 264, 60, LG(c, -132, 0, 132, 0, '#8f5a2c', '#e6b070', '#b87a42', '#6b3e1a'), 14); M(c, [[-44, -88], [-38, -160], [-62, -230], [-48, -310], [0, -338], [48, -310], [62, -230], [38, -160], [44, -88]], LG(c, -62, 0, 62, 0, '#7a4820', '#f0c48a', '#c98f56', '#5f3414')); E(c, -18, -284, 12, 30, al('#ffffff', 0.5), null, 0, 0.2); R(c, -46, -130, 92, 14, '#c9a24a', 6); });
};
export const G0860LeafStamp = () => <Scene bg={BG} d={DRAW} />;
