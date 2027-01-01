// @ts-nocheck
import React from 'react';
import {W, H, TAU, wave, mulberry32} from '../lib';
import {Scene, PI, sin, cos, abs, max, al, pt, M, S, C, E, R, L, at, grain, N, line, fill} from './G0801CaneRollers';

/* seni rakyat: ayam jantan dan bunga gandum simetri */
const [IN, RD, CR, OC, SG] = ['#1d2f5c', '#c8402f', '#f6ecd6', '#e0a23a', '#5f8f86'];
const tear = (c, x, y, a, l, w, k) => at(c, x, y, a, 1, () => { c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(l * 0.35, -w, l, -w, l, 0); c.bezierCurveTo(l, w, l * 0.35, w, 0, 0); pt(c, k); });
const flower = (c, x, y, r, o, k, k2) => { N(8, (i) => tear(c, x, y, (i / 8) * TAU, r * (0.72 + 0.28 * o), r * 0.34 * o, k)); N(8, (i) => tear(c, x, y, ((i + 0.5) / 8) * TAU, r * 0.66, r * 0.16 * o, k2)); C(c, x, y, r * 0.27, CR); C(c, x, y, r * 0.17, k); N(8, (i) => C(c, x + r * 1.12 * cos((i + 0.5) / 8 * TAU), y + r * 1.12 * sin((i + 0.5) / 8 * TAU), r * 0.06, CR)); };
const half = (c, t) => {
  // tangkai utama
  const sw = (p) => 0.035 * wave(t, 1, p);
  S(c, 'M40 470C300 470 560 440 700 300C800 190 860 40 820-120C800-220 740-330 600-400', null, SG, 8); S(c, 'M60-470C260-480 420-470 560-400', null, SG, 8);
  [[640, 360, 0.5], [770, 190, 0.2], [838, 20, -0.1], [810, -170, -0.4], [700, -330, -0.9], [420, 448, 1.1], [240, 468, 1.3]].forEach(([x, y, a], i) => { for (const s of [-1, 1]) { tear(c, x, y, a + s * 1.0 + sw(i * 0.1) - 0.6, 62, 17, i % 2 ? SG : '#8fb5a4'); } C(c, x, y, 8, OC); });
  flower(c, 880, 430, 66, 0.72 + 0.28 * wave(t, 1, 0.1), RD, OC); flower(c, 880, -440, 62, 0.72 + 0.28 * wave(t, 1, 0.55), OC, RD); flower(c, 560, -452, 46, 0.72 + 0.28 * wave(t, 2, 0.3), CR, RD); flower(c, 540, 470, 40, 0.72 + 0.28 * wave(t, 2, 0.7), CR, OC);
  // gandum
  [[250, -470, 0.25, 130], [130, 480, 0.1, 110]].forEach(([x, y, a, l], g) => at(c, x, y, 0, 1, () => { N(7, (i) => { for (const s of [-1, 1]) tear(c, (i - 3) * 21, 0, (x > 200 ? 0 : 0) + s * 0.7 + sw(i * 0.1 + g * 0.3), 30, 9, OC); }); }));
  // ayam
  at(c, 640, 30 + 5 * wave(t, 1, 0.2), 0, 1.1, () => { N(7, (i) => { const a = -2.35 + i * 0.25 + 0.07 * wave(t, 1, i * 0.07); at(c, 60, -10, 0, 1, () => { const q = [[0, 0], [cos(a + PI) * -60, sin(a) * 70], [cos(a) * -165 + 4, sin(a) * 150], [-cos(a) * 205, sin(a) * 110 + 26]]; M(c, q, null, [RD, OC, CR, RD, OC, SG, RD][i], 21, true); M(c, q, null, IN, 4, true); }); });
    M(c, [[-118, -128], [-84, -150], [-58, -120], [-46, -50], [10, 0], [80, -20], [104, 30], [60, 96], [-10, 110], [-80, 76], [-112, 10], [-116, -60]], RD); N(3, (i) => C(c, -108 + i * 20, -156 + abs(i - 1) * 5, 13, OC)); tear(c, -118, -122, PI - 0.2 + 0.08 * max(0, wave(t, 2)), 38, 11, OC); C(c, -90, -124, 10, CR); C(c, -91, -124, 5, IN); tear(c, -110, -104, PI / 2, 34, 11, CR);
    at(c, -20, 30, 0.06 * wave(t, 1, 0.4), 1, () => { N(5, (i) => tear(c, -30, 0, -0.7 + i * 0.35, 92 - abs(i - 2) * 9, 15, [CR, OC, IN, OC, CR][i])); C(c, -30, 0, 15, CR); C(c, -30, 0, 8, RD); }); N(6, (i) => C(c, -92 + i * 7, -84 + i * 15, 5, CR)); N(9, (i) => C(c, -70 + i * 17, 82 + 12 * sin((i / 8) * PI), 4.4, OC)); [[-14, 108], [30, 104]].forEach(([x, y]) => { L(c, x, y, x - 4, y + 50, OC, 8); [-20, 0, 20].forEach((d) => L(c, x - 4, y + 50, x - 4 + d, y + 68, OC, 6)); }); });
};
const BG = (c) => { fill(c, IN); const r = mulberry32(5); N(5, (j) => { R(c, 0, j * 216, W, 3, '#14223f'); N(34, () => { const y = j * 216 + r() * 210, a = r() * 9; line(c, (x) => y + 5 * sin(x / 210 + a) + 2 * sin(x / 60 + a), al(r() > 0.5 ? '#2c4378' : '#152447', 0.5), 1.4); }); }); R(c, 24, 24, W - 48, H - 48, null, 18, OC, 5); R(c, 38, 38, W - 76, H - 76, null, 12, al(CR, 0.7), 2); E(c, 960, 540, 420, 300, '#182850'); E(c, 960, 540, 420, 300, null, OC, 5); };
const DRAW = (c, t) => { for (const s of [1, -1]) at(c, 960, 540, 0, [s, 1], () => half(c, t)); N(44, (i) => { const a = (i / 44) * TAU, o = 0.5 + 0.5 * sin(TAU * (2 * t) - abs(((a + PI / 2) % TAU) - PI) * 4); E(c, 960 + 444 * cos(a), 540 + 322 * sin(a), 7 + 3 * o, 7 + 3 * o, i % 2 ? CR : RD); }); flower(c, 960, 210 - 20, 50, 0.72 + 0.28 * wave(t, 1, 0.8), RD, OC); flower(c, 960, 890, 50, 0.72 + 0.28 * wave(t, 1, 0.8), RD, OC); };
const FG = (c) => grain(c, 0.2, 9);
export const G0961ScandiFolk = () => <Scene bg={BG} d={DRAW} fg={FG} />;
