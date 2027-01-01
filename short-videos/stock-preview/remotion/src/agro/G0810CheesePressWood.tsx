// @ts-nocheck
import React from 'react';
import {W, H, TAU, wave, mulberry32} from '../lib';
import {Scene, PI, sin, cos, abs, min, max, fr, lp, al, pt, P, M, C, E, R, L, at, N, rn, fill, hatch} from './G0801CaneRollers';

/* cukilan kayu: penekan keju bertuas */
const IV = '#f3e7c8', BK = '#1d1713', MU = '#d99a24';
const wood = (c, pts, k = BK, ang = 0, gap = 13, w = 3) => { P(c, pts, k); const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]), b = [min(...xs), min(...ys), max(...xs) - min(...xs), max(...ys) - min(...ys)]; hatch(c, (c) => pts.forEach((p, i) => (i ? c.lineTo(...p) : c.moveTo(...p))), ang, gap, IV, w, b); P(c, pts, null, BK, 8); };
const BG = (c) => { fill(c, IV); N(64, (i) => at(c, 640, 380, (i / 64) * TAU, 1, () => P(c, [[300, -3], [1700, -13 - (i % 3) * 5], [1700, 13 + (i % 3) * 5], [300, 3]], MU))); R(c, 0, 900, W, 180, BK); N(7, (j) => N(24, (i) => { const r = rn(1, j * 40 + i)[0]; L(c, r.a * W, 922 + j * 24, r.a * W + 50 + r.b * 130, 922 + j * 24 + (r.c - 0.5) * 6, IV, 2 + r.d * 3.5); })); };
const DRAW = (c, t) => {
  const s = 0.5 - 0.5 * cos(TAU * t), dy = 44 * s, piv = [300, 300], a = 0.02 + 0.075 * s;
  wood(c, [[250, 130], [350, 130], [350, 900], [250, 900]], BK, PI / 2, 15, 3.4); wood(c, [[180, 880], [1130, 880], [1130, 950], [180, 950]], BK, 0.02, 12, 3); wood(c, [[930, 760], [990, 760], [1010, 900], [910, 900]], BK, PI / 2, 12, 3);
  wood(c, [[430, 716], [1040, 760], [1040, 800], [430, 756]], BK, 0.07, 10, 2.6); wood(c, [[470, 740], [530, 740], [520, 890], [480, 890]], BK, PI / 2, 12, 3);
  // acuan dan keju
  const top = 520 + dy; R(c, 500, top - 30, 300, 40, IV, 4, BK, 8); N(11, (i) => L(c, 512 + i * 27, top - 24, 512 + i * 27, top + 4, BK, 4)); R(c, 520, 520, 260, 208, '#f0c75e', 8, BK, 8); N(13, (i) => { const x = 530 + i * 20; L(c, x, 528, x, 720, BK, 2 + 6 * abs(i - 4) / 9); }); [556, 660].forEach((y) => { R(c, 510, y, 280, 26, IV, 4, BK, 6); N(9, (i) => L(c, 525 + i * 31, y + 6, 545 + i * 31, y + 20, BK, 3)); });
  R(c, 512, 500 + dy, 276, 34, BK, 6); L(c, 526, 513 + dy, 772, 513 + dy, IV, 4); L(c, 526, 523 + dy, 700, 523 + dy, IV, 3);
  // batang tekan berskru
  const ry = 300 + 350 * sin(a) + 12; R(c, 624, ry, 52, 500 + dy - ry, IV, 0, BK, 8); N(9, (i) => { const y = ry + 12 + fr(i / 9 + t) * (480 + dy - ry); L(c, 628, y, 672, y - 14, BK, 5 * min(1, 8 * sin(PI * fr(i / 9 + t)))); });
  at(c, piv[0], piv[1], a, 1, () => { wood(c, [[-70, -32], [1360, -24], [1360, 24], [-70, 32]], BK, 0, 11, 3); R(c, -18, -18, 36, 36, MU, 18, BK, 7); });
  // pemberat batu tergantung (tali kekal menegak)
  const ex = piv[0] + cos(a) * 1320, ey = piv[1] + sin(a) * 1320, sw = 8 * wave(t, 2, 0.1); L(c, ex, ey, ex + sw, ey + 190, BK, 9); L(c, ex, ey, ex + sw, ey + 190, IV, 3); at(c, ex + sw, ey + 260, 0, 1, () => { M(c, [[-96, 20], [-80, -52], [-10, -84], [78, -56], [100, 24], [56, 84], [-50, 86]], IV, BK, 9); N(9, (i) => L(c, -60 + i * 17, 66 - abs(i - 4) * 4, -18 + i * 13, 10 + (i % 3) * 12, BK, 5)); R(c, -16, -102, 32, 34, MU, 6, BK, 6); });
  // whey menitis
  N(5, (i) => { const u = fr(i / 5 + t * 3), y = 806 + u * u * 96; if (y < 900) { c.beginPath(); const q = min(1, u * 5); c.moveTo(1030, y - 24 * q); c.quadraticCurveTo(1030 + 18 * q, y, 1030, y + 8 * q); c.quadraticCurveTo(1030 - 18 * q, y, 1030, y - 24 * q); pt(c, IV, BK, 4); } }); N(8, (i) => { const u = fr(i / 8 + t * 2); C(c, 546 + ((i * 53) % 210), lp(732, 752, u * u), 6 * sin(PI * u) + 2, IV, BK, 3); });
  P(c, [[950, 880], [1112, 880], [1092, 1020], [970, 1020]], IV, BK, 9); N(6, (i) => L(c, 976 + i * 22, 896, 982 + i * 19, 1006, BK, 3 + i)); E(c, 1031, 882, 80, 16, BK, IV, 5); E(c, 1031, 884, 62, 9, IV); N(2, (i) => { const u = fr(i / 2 + t * 3); E(c, 1031, 884, 10 + u * 46, 2 + u * 6, null, BK, 3.5 * sin(PI * u)); });
};
const FG = (c) => { const r = mulberry32(6); N(420, () => R(c, r() * W, r() * H, 1 + r() * 5, 1 + r() * 2.5, al(IV, 0.5))); };
export const G0810CheesePressWood = () => <Scene bg={BG} d={DRAW} fg={FG} />;
