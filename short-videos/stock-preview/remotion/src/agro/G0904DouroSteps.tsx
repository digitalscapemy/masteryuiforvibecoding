// @ts-nocheck
import React from 'react';
import {W, H, TAU, wave} from '../lib';
import {Scene, PI, sin, max, fr, lp, ss, al, LG, RG, P, M, C, E, R, L, at, clip, grain, N, hill, band, line, fill} from './G0801CaneRollers';

/* garis kontur: teres anggur menuruni selekoh sungai */
const CR = '#f6edda', WN2 = '#7a2340', MS = '#5f7a3a', TL = '#2f8a94';
const riv = (v) => [lp(760, 1500, v) + 330 * sin(v * 4.4 + 0.5), lp(470, 1130, v ** 1.15), lp(26, 250, v ** 1.35)];
const side = (x0, s) => 0;
const BG = (c) => { fill(c, LG(c, 0, 0, 0, 560, '#f7c9a0', CR, '#fbe9cc')); C(c, 1480, 210, 80, '#f09a5a'); C(c, 1480, 210, 120, null, al('#f09a5a', 0.6), 4); C(c, 1480, 210, 160, null, al('#f09a5a', 0.35), 3); [[400, 90, 3, '#d9b0a0'], [450, 80, 7, '#c09a94']].forEach(([y, a, s, k]) => { band(c, (x) => y + a * hill(x, s), k, H, 12); N(6, (j) => line(c, (x) => y + a * hill(x, s) + 12 + j * 13, al(CR, 0.5), 2.5)); });
  // lereng kiri & kanan berteres
  const slope = (pts, k, flip) => { P(c, pts, k); }; const Lm = (v) => { const q = riv(v); return q[0] - q[2] / 2; }, Rm = (v) => { const q = riv(v); return q[0] + q[2] / 2; };
  [-1, 1].forEach((s) => { const m = s < 0 ? Lm : Rm, ex = s < 0 ? -40 : W + 40, top = (x) => (s < 0 ? 330 + 0.13 * x + 50 * sin(x / 210 + 1) : 300 + 0.16 * (W - x) + 46 * sin(x / 190)); const bank = N(50, (i) => { const v = i / 49; return [m(v), riv(v)[1]]; }); P(c, [[ex, H + 60], [ex, top(ex)], ...N(26, (i) => { const x = lp(ex, m(0), i / 25); return [x, lp(top(x), riv(0)[1], ss(0.6, 1, i / 25))]; }), ...bank], s < 0 ? '#8a9a4a' : '#a8a050'); clip(c, (c) => { c.moveTo(ex, H + 60); c.lineTo(ex, top(ex)); N(26, (i) => { const x = lp(ex, m(0), i / 25); c.lineTo(x, lp(top(x), riv(0)[1], ss(0.6, 1, i / 25))); }); bank.forEach((p) => c.lineTo(...p)); }, () => { for (let j = 0; j < 42; j++) { const h = (j / 42) ** 0.86, pt2 = (u) => { const v = u, b = [m(v), riv(v)[1]], X = lp(b[0], ex, h), Y = lp(b[1], top(ex) + 40 + v * 330, h) - 60 * sin(h * PI) * (0.4 + 0.6 * v) + 12 * sin(v * 17 + j * 0.5 + s); return [X, Y]; }; const q = N(44, (i) => pt2(i / 43)); M(c, q.map(([a, b]) => [a, b + 5]), null, al(WN2, 0.35), 5, true); M(c, q, null, j % 2 ? MS : '#7f9440', 3 + 4 * (1 - h), true); q.forEach((p, i) => i % 1 === 0 && C(c, p[0], p[1] - 5, 2.6 + 4.4 * (i / 43), (i + j) % 7 === 0 ? WN2 : (i + j) % 3 ? '#4f6a2f' : '#9cb052')); } }); });
  // quinta putih
  at(c, 420, 560, 0, 1, () => { R(c, 0, -60, 130, 64, '#ffffff', 0, WN2, 4); P(c, [[-10, -60], [65, -96], [140, -60]], '#c9583a', WN2, 4); N(3, (i) => R(c, 18 + i * 38, -42, 18, 24, TL)); R(c, 130, -40, 70, 44, '#f3e6cc', 0, WN2, 4); P(c, [[124, -40], [165, -64], [206, -40]], '#c9583a', WN2, 4); }); };
const DRAW = (c, t) => {
  const bk = N(60, (i) => riv(i / 59)); P(c, [...bk.map((q) => [q[0] - q[2] / 2, q[1]]), ...bk.slice().reverse().map((q) => [q[0] + q[2] / 2, q[1]])], LG(c, 0, 470, 0, H, '#8fd0cf', TL, '#1f6470'));
  clip(c, (c) => { bk.forEach((q, i) => (i ? c.lineTo(q[0] - q[2] / 2, q[1]) : c.moveTo(q[0] - q[2] / 2, q[1]))); bk.slice().reverse().forEach((q) => c.lineTo(q[0] + q[2] / 2, q[1])); }, () => { N(9, (j) => { const o = (j - 4) / 9; c.setLineDash([30 + j * 4, 26]); c.lineDashOffset = -t * (56 + j * 4) * 5; M(c, bk.map((q) => [q[0] + q[2] * o + 6 * sin(q[1] / 30 + TAU * t * 2 + j), q[1]]), null, al('#eafaf4', 0.5), 3.5, true); c.setLineDash([]); }); });
  // perahu rabelo
  const v = lp(0.03, 1.02, fr(t + 0.45)), q = riv(v), q2 = riv(v + 0.01), s = lp(0.16, 1.25, v ** 1.4); N(6, (k) => { const w = riv(max(0, v - 0.012 * (k + 1))); E(c, w[0], w[1], (26 + k * 15) * s, (5 + k * 2) * s, null, al('#ffffff', 0.6 - k * 0.09), 3); }); at(c, q[0], q[1], 0.03 * wave(t, 3), s, () => { M(c, [[-120, -22], [-60, 4], [70, 4], [130, -34], [100, 26], [40, 40], [-60, 38], [-104, 16]], '#5a2f1c', WN2, 5); N(4, (i) => { E(c, -46 + i * 32, -6, 16, 18, '#b8763a', WN2, 4); L(c, -46 + i * 32, -24, -46 + i * 32, 12, WN2, 3); }); L(c, 6, 4, 6, -190, '#5a2f1c', 7); M(c, [[-64, -176], [76, -182], [92 + 8 * wave(t, 4), -110], [72, -50], [-60, -46], [-46 + 8 * wave(t, 4), -110]], '#fff6e0', WN2, 5); C(c, 14, -112, 22, null, WN2, 7); });
  N(4, (i) => { const u = fr(t + i / 4), x = lp(W + 60, -60, u), y = 130 + i * 46 + 18 * sin(TAU * 2 * u), f = 12 * wave(t, 8, i * 0.3); P(c, [[x - 30, y - f], [x, y], [x + 30, y - f]], null, WN2, 5, true); });
  N(3, (i) => { const x = fr(t + i / 3) * (W + 900) - 450, y = 330 + i * 30; c.save(); c.translate(x, y); c.scale(1, 0.16); C(c, 0, 0, 380, RG(c, 0, 0, 380, al('#fff6e6', 0.7), al('#fff6e6', 0))); c.restore(); });
};
const FG = (c) => grain(c, 0.1, 3);
export const G0904DouroSteps = () => <Scene bg={BG} d={DRAW} fg={FG} />;
