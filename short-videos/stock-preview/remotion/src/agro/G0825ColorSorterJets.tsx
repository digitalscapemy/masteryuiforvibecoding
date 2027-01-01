// @ts-nocheck
import React from 'react';
import {W, H, TAU, wave} from '../lib';
import {Scene, PI, sin, abs, fr, cl, lp, ss, mix, al, LG, P, C, E, R, L, at, N, rn, band, fill} from './G0801CaneRollers';

/* tirai bijirin diimbas; jet udara menolak biji gelap */
const GN = rn(520, 5), NG = '#43ff8a';
const BG = (c) => { fill(c, LG(c, 0, 0, W, 0, '#050807', '#0c1411', '#060a08')); N(30, (i) => L(c, 0, i * 38, W, i * 38, al(NG, 0.035), 2)); P(c, [[930, 0], [1670, 0], [1640, 130], [960, 130]], LG(c, 0, 0, 0, 130, '#39443f', '#1a211e')); R(c, 950, 118, 700, 18, '#5f6f68', 6); [[800], [1700]].forEach(([x], i) => { R(c, x, 440, 110, 220, LG(c, x, 0, x + 110, 0, '#2c3733', '#111715'), 18); N(5, (k) => C(c, x + (i ? 24 : 86), 470 + k * 40, 11, '#0a0f0d', NG, 3)); }); P(c, [[930, 1080], [960, 900], [1400, 900], [1420, 1080]], '#111a16', al(NG, 0.5), 3); P(c, [[1470, 1080], [1460, 900], [1790, 900], [1830, 1080]], '#1c1110', al('#ff5a4a', 0.5), 3); };
const DRAW = (c, t) => {
  const YS = 560, beam = 0.75 + 0.25 * wave(t, 8); N(5, (k) => { L(c, 886, 470 + k * 40, 1724, 470 + k * 40, al(NG, 0.1), 16); L(c, 886, 470 + k * 40, 1724, 470 + k * 40, al(NG, 0.5 * beam), 2.5); });
  const sc = 470 + 160 * (0.5 + 0.5 * wave(t, 4)); R(c, 900, sc - 30, 812, 60, LG(c, 0, sc - 30, 0, sc + 30, al(NG, 0), al(NG, 0.3), al(NG, 0)));
  GN.forEach((d) => { const bad = d.i % 11 === 0, sp = 2 + (d.i % 2), u = fr(d.a + t * sp), y = -40 + (u * 0.55 + u * u * 0.45) * 1180; let x = 975 + d.b * 640 * (bad ? 0.75 : 1), a = d.c * TAU + u * 9; if (!bad) x = lp(x, 985 + (d.b) * 400, ss(660, 950, y)); const hit = bad ? cl((y - 690) / 300) : 0; x = bad ? lp(x, 1500 + d.b * 260, hit ** 0.8) : x; const on = y > 440 && y < 680; const l = 15, k = bad ? '#3a2418' : mix('#e9e4d4', '#ffffff', d.d);
    at(c, x, y, a, 1, () => { E(c, 0, 0, l, 6.4, bad ? '#7c3a24' : k); E(c, -3, -2, l * 0.55, 2.3, al('#ffffff', bad ? 0.25 : 0.7)); });
    if (bad && on) { const q = 24 + 6 * sin(u * 90); [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([p, r]) => P(c, [[x + p * q, y + r * (q - 11)], [x + p * q, y + r * q], [x + p * (q - 11), y + r * q]], null, '#ff5a4a', 4, true)); }
    if (bad && hit > 0 && hit < 0.5) { const s = 1 - hit * 2; N(5, (j) => { const yy = 712 + (j - 2) * 9; L(c, 900, 712, x - 10, yy, al('#bff8ff', 0.5 * s), 3); }); C(c, 905, 712, 26 * s, al('#dffcff', 0.8 * s)); } });
  R(c, 800, 690, 110, 46, '#2c3733', 10); N(4, (k) => R(c, 896, 696 + k * 9, 16, 5, '#bff8ff'));
  // timbunan bawah
  band(c, (x) => 1002 - 34 * sin(((x - 960) / 440) * PI) + 2 * sin(x * 0.2 + TAU * t * 4), '#efeadc', H, 8, 960, 1400); N(90, (i) => { const r = rn(1, i)[0], x = 965 + r.a * 430; E(c, x, 1010 - 30 * sin(((x - 960) / 440) * PI) + r.b * 60, 14, 6, r.c > 0.5 ? '#ffffff' : '#d8d1bd', null, 0, r.d * 6); });
  // panel UI kiri: bar turun naik
  N(14, (i) => { const v = 40 + 90 * abs(sin(TAU * (t * (1 + (i % 3)) + i * 0.17))); R(c, 120 + i * 30, 940 - v, 16, v, al(i % 5 === 2 ? '#ff5a4a' : NG, 0.55), 4); }); L(c, 110, 950, 550, 950, al(NG, 0.5), 3);
};
export const G0825ColorSorterJets = () => <Scene bg={BG} d={DRAW} />;
