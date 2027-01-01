// @ts-nocheck
import React from 'react';
import {W, H, TAU, wave} from '../lib';
import {Scene, sin, max, fr, al, LG, pt, P, C, R, L, at, N, rn, fill} from './G0801CaneRollers';

/* satu garisan berterusan: ladang, lori, gudang, kedai, peti sejuk */
const NV = '#123a5f', IB = '#eaf7fd';
const PTS = (() => { const p = []; const ln = (...q) => q.forEach((v) => p.push(v)); const arc = (x, y, r, a, b, n = 14, ry = r) => { for (let i = 0; i <= n; i++) { const k = a + (b - a) * (i / n); p.push([x + Math.cos(k) * r, y + Math.sin(k) * ry]); } }; const B = 760; ln([-60, B], [60, B]);
  for (let i = 0; i < 4; i++) { const x = 90 + i * 58; ln([x, B]); arc(x - 16, B - 46, 17, 1.2, -4.2, 10, 30); ln([x, B - 60]); arc(x + 16, B - 82, 17, 3.6, 8.9, 10, 30); ln([x, B]); } ln([330, B]);
  ln([390, B]); arc(440, B, 32, Math.PI, 3 * Math.PI, 22); ln([600, B]); arc(640, B, 32, Math.PI, 3 * Math.PI, 22); ln([716, B], [716, B - 76], [676, B - 138], [622, B - 138], [622, B - 30], [622, B - 196], [380, B - 196], [380, B - 30], [716, B - 30], [716, B]);
  ln([800, B], [800, B - 210], [940, B - 300], [1080, B - 210], [1080, B], [1010, B], [1010, B - 130], [870, B - 130], [870, B - 88], [1010, B - 88], [1010, B - 44], [870, B - 44], [870, B], [1150, B]);
  ln([1190, B], [1190, B - 200]); for (let i = 0; i < 5; i++) arc(1216 + i * 52, B - 200, 26, Math.PI, 0, 8, -26); ln([1450, B - 200], [1450, B - 256], [1190, B - 256], [1190, B - 200], [1220, B - 120], [1300, B - 120], [1300, B - 40], [1220, B - 40], [1220, B - 120]); ln([1350, B - 120], [1350, B], [1420, B], [1420, B - 120], [1350, B - 120], [1450, B - 60], [1450, B], [1530, B]);
  ln([1570, B], [1570, B - 310]); arc(1600, B - 320, 30, Math.PI, 1.5 * Math.PI, 6); ln([1710, B - 350]); arc(1710, B - 320, 30, 1.5 * Math.PI, 2 * Math.PI, 6); ln([1740, B - 200], [1570, B - 200], [1610, B - 200], [1610, B - 250], [1610, B - 130], [1610, B - 200], [1740, B - 200], [1740, B], [1980, B]); return p; })();
const LEN = (() => { const l = [0]; for (let i = 1; i < PTS.length; i++) l.push(l[i - 1] + Math.hypot(PTS[i][0] - PTS[i - 1][0], PTS[i][1] - PTS[i - 1][1])); return l; })(), TOT = LEN[LEN.length - 1];
const PA = (d) => { let lo = 0, hi = LEN.length - 1; while (hi - lo > 1) { const m = (lo + hi) >> 1; LEN[m] <= d ? (lo = m) : (hi = m); } const k = (d - LEN[lo]) / (LEN[hi] - LEN[lo] || 1); return [PTS[lo][0] + (PTS[hi][0] - PTS[lo][0]) * k, PTS[lo][1] + (PTS[hi][1] - PTS[lo][1]) * k]; };
const BG = (c) => { fill(c, LG(c, 0, 0, 0, H, '#ffffff', IB, '#c9e8f7')); N(5, (i) => C(c, 200 + i * 400, 560, 190, al('#a8dcf4', 0.3))); P(c, PTS, null, al(NV, 0.9), 7, true); R(c, 110, 930, 1700, 12, al(NV, 0.15), 6); N(18, (i) => L(c, 110 + i * 100, 952, 110 + i * 100, i % 3 ? 966 : 978, al(NV, 0.35), 4)); };
const snow = (c, x, y, r, a, k, w) => at(c, x, y, a, 1, () => N(6, (i) => at(c, 0, 0, (i / 6) * TAU, 1, () => { L(c, 0, 0, 0, -r, k, w); L(c, 0, -r * 0.62, r * 0.24, -r * 0.86, k, w); L(c, 0, -r * 0.62, -r * 0.24, -r * 0.86, k, w); })));
const DRAW = (c, t) => {
  for (let m = 0; m < 3; m++) { const d = fr(t + m / 3) * TOT; c.beginPath(); for (let i = 0; i <= 60; i++) { const q = PA(max(0, d - 620 + (i / 60) * 620)); i ? c.lineTo(...q) : c.moveTo(...q); } pt(c, null, al('#3fb8f0', 0.28), 24); c.beginPath(); for (let i = 0; i <= 60; i++) { const q = PA(max(0, d - 420 + (i / 60) * 420)); i ? c.lineTo(...q) : c.moveTo(...q); } pt(c, null, '#3fb8f0', 9); const q = PA(d); C(c, q[0], q[1], 30, '#3fb8f0'); snow(c, q[0], q[1], 20, t * TAU * 2, '#ffffff', 4); }
  rn(46, 3).forEach((d) => { const u = fr(d.a + t * (1 + (d.i % 2))), x = fr(d.b + 0.02 * sin(TAU * (t + d.c))) * W, y = -40 + u * 1160; snow(c, x, y, 8 + d.d * 15, d.e * 6 + t * TAU * (d.i % 2 ? 1 : -1), al('#8fcdec', 0.75), 2.5 + d.d * 1.5); });
  // bar suhu stabil
  const v = 0.34 + 0.015 * wave(t, 3); R(c, 110, 930, 1700 * 0.55, 12, al('#3fb8f0', 0.6), 6); const x = 110 + 1700 * (0.4 + 0.02 * wave(t, 2)); P(c, [[x, 924], [x - 20, 894], [x + 20, 894]], '#3fb8f0'); R(c, 110 + 1700 * 0.34, 930, 1700 * 0.14, 12, NV, 6);
};
export const G0877ColdChainLine = () => <Scene bg={BG} d={DRAW} />;
