// @ts-nocheck
import React from 'react';
import {W, H, TAU, wave} from '../lib';
import {Scene, PI, sin, cos, fr, al, pt, P, M, C, E, R, L, at, clip, leaf, grain, N, rn, fill} from './G0801CaneRollers';

/* kotak mancis retro: beca buah berjalan */
const CR = '#f5e6c4', TE = '#0f7f86', RD = '#dd3b22', YE = '#f2b02a', IK = '#1f2a33';
const BG = (c) => { fill(c, CR); R(c, 34, 34, W - 68, H - 68, TE, 20); R(c, 54, 54, W - 108, H - 108, CR, 12); R(c, 66, 66, W - 132, H - 132, '#f7cf6a', 8); N(32, (i) => at(c, 960, 800, -PI + (i / 31) * PI, 1, () => i % 2 && P(c, [[0, 0], [1300, -52], [1300, 52]], '#f2b02a'))); [[86, 86], [W - 86, 86], [86, H - 86], [W - 86, H - 86]].forEach(([x, y]) => { C(c, x, y, 34, RD); C(c, x, y, 20, CR); C(c, x, y, 9, TE); }); };
const fruit = (c) => { N(15, (i) => { const r = i < 7 ? 0 : i < 12 ? 1 : 2, q = i - [0, 7, 12][r]; const x = -174 + q * 58 + r * 30, y = -24 - r * 46; if ((i * 3) % 5 === 0) { C(c, x, y, 34, '#2f8a4a', IK, 6); N(3, (k) => { c.beginPath(); c.ellipse(x, y, 10 + k * 11, 33, 0, 0, TAU); pt(c, null, '#8fd06a', 4); }); } else { M(c, [[x - 32, y + 4], [x - 14, y - 26], [x + 16, y - 26], [x + 33, y], [x + 12, y + 24], [x - 18, y + 24]], i % 2 ? YE : '#f07a2a', IK, 6); E(c, x - 8, y - 12, 9, 5, '#fff6dc', null, 0, -0.4); } }); };
const DRAW = (c, t) => {
  clip(c, (c) => c.roundRect(66, 66, W - 132, H - 132, 8), () => {
    // bandar parallax
    N(2, (m) => { const x0 = (-fr(t) + m) * 1920; N(8, (i) => { const r = rn(1, i + 3)[0], x = x0 + i * 240, h = 250 + r.a * 220; R(c, x, 800 - h, 216, h, ['#e8a24a', '#e07a4a', '#d9c07a'][i % 3]); P(c, [[x - 14, 800 - h], [x + 108, 740 - h], [x + 230, 800 - h]], ['#b8402a', '#a8562c', '#8a6a3a'][i % 3]); N(3, (a) => N(3, (b) => { c.beginPath(); c.roundRect(x + 24 + a * 62, 830 - h + b * 76, 42, 54, [20, 20, 0, 0]); pt(c, al(IK, 0.55)); })); }); });
    N(2, (m) => { const x0 = (-fr(t * 2) + m) * 1920; N(5, (i) => { const x = x0 + i * 384 + 100; R(c, x - 9, 560, 18, 250, '#7a4a22'); N(7, (k) => leaf(c, x, 560, -2.9 + k * 0.5 + 0.06 * wave(t, 2, k * 0.1), 130, 24, k % 2 ? '#2f8a4a' : '#1f6a3c', CR)); }); });
    R(c, 0, 800, W, 300, '#c98a4c'); R(c, 0, 800, W, 14, IK); N(26, (i) => R(c, i * 80 - fr(t * 60) * 80, 920, 50, 12, CR, 6));
    const bob = 4 * wave(t, 8), rot = t * TAU * 7; const wh = (x, y, r) => { C(c, x, y, r, null, IK, 20); C(c, x, y, r - 16, null, RD, 8); at(c, x, y, rot, 1, () => N(14, (i) => L(c, 0, 0, cos(i * TAU / 14) * (r - 12), sin(i * TAU / 14) * (r - 12), IK, 4))); C(c, x, y, 16, YE, IK, 6); };
    E(c, 1000, 952, 520, 18, al(IK, 0.3)); wh(1330, 830, 108); wh(700, 842, 96);
    // rangka
    [[1330, 830, 1190, 640], [1190, 640, 1010, 820], [1010, 820, 1330, 830], [1010, 820, 1140, 560], [1190, 640, 1120, 600], [1010, 820, 880, 720]].forEach(([a, b, d, e]) => { L(c, a, b, d, e, IK, 24); L(c, a, b, d, e, TE, 12); }); M(c, [[1080, 556], [1130, 536], [1210, 544], [1214, 562], [1140, 574]], IK); at(c, 1010, 820, rot * 0.5714285, 1, () => { C(c, 0, 0, 34, YE, IK, 6); L(c, 0, 0, 62, 0, IK, 12); L(c, 0, 0, -62, 0, IK, 12); R(c, 46, -12, 44, 16, RD, 5); R(c, -90, -4, 44, 16, RD, 5); }); c.setLineDash([12, 9]); c.lineDashOffset = -t * 21 * 30; L(c, 1012, 788, 1330, 802, IK, 7); c.lineDashOffset = t * 21 * 30; L(c, 1012, 852, 1330, 856, IK, 7); c.setLineDash([]);
    at(c, 0, bob, 0, 1, () => { R(c, 500, 660, 460, 130, RD, 14, IK, 10); R(c, 520, 680, 420, 90, '#f0553a', 8); N(6, (i) => { C(c, 560 + i * 68, 725, 24, YE, IK, 5); C(c, 560 + i * 68, 725, 9, TE); }); at(c, 730, 664, 0, 1, () => fruit(c)); L(c, 524, 664, 524, 360, IK, 13); L(c, 936, 664, 936, 360, IK, 13); N(8, (i) => { const x = 470 + i * 65, f = 18 * wave(t, 4, i * 0.14); P(c, [[x + 20 * (1 - i / 4), 290], [x + 65 + 20 * (1 - (i + 1) / 4), 290], [x + 65, 366], [x, 366]], i % 2 ? CR : TE, IK, 7); M(c, [[x, 366], [x + 65, 366], [x + 50 + f * 0.3, 402], [x + 32 + f * 0.4, 412], [x + 14 + f * 0.3, 402]], i % 2 ? CR : TE, IK, 6); }); at(c, 960, 420, 0.13 * wave(t, 3), 1, () => { L(c, 0, -20, 0, 70, IK, 6); C(c, 0, 20, 24, CR, IK, 6); L(c, 0, 20, 12, 8, RD, 5); c.beginPath(); c.arc(0, 84, 38, 0, PI); c.closePath(); pt(c, YE, IK, 6); }); });
    P(c, [[950, 700], [880, 620]], null, IK, 14, true);
  });
};
const FG = (c) => grain(c, 0.2, 9);
export const G0855FruitTricycle = () => <Scene bg={BG} d={DRAW} fg={FG} />;
