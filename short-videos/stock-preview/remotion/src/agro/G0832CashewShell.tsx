// @ts-nocheck
import React from 'react';
import {W, TAU, pulse, wave} from '../lib';
import {Scene, PI, sin, fr, win, sh, al, LG, RG, pt, P, M, C, E, R, at, leaf, N, Sp, put, rn, fill} from './G0801CaneRollers';

/* kulit gajus berkilat terbuka, isi gading; epal gajus */
const kid = (s = 1) => [[-96, -18], [-70, -66], [-10, -82], [54, -66], [94, -18], [96, 40], [62, 70], [26, 52], [22, 18], [-4, 0], [-34, 16], [-58, 44], [-92, 30]].map(([x, y]) => [x * s, y * s]);
const BG = (c) => { fill(c, RG(c, 700, 420, 1400, '#1f5a44', '#0f3528', '#071c15')); N(14, (i) => { const r = rn(1, i + 3)[0]; leaf(c, r.a * W, r.b * 380 - 60, r.c * TAU, 340, 90, al(r.d > 0.5 ? '#2c7a5a' : '#144534', 0.55), al('#5fb08a', 0.3)); }); E(c, 820, 1010, 900, 130, al('#04110c', 0.55)); R(c, 0, 1000, W, 100, al('#04110c', 0.3)); };
const nut = (c, k) => { M(c, kid(), LG(c, -90, -80, 90, 80, sh(k, 0.35), k, sh(k, -0.5))); };
const SHL = Sp(300, 260, (c) => { M(c, kid(1.14).map(([x, y]) => [x, y + 8]), '#150b05'); M(c, kid(1.14), LG(c, -100, -90, 90, 90, '#a86a3c', '#6b3c1c', '#2c1508')); M(c, kid(0.98), LG(c, -90, -70, 90, 70, '#3a1d0c', '#7a4a26')); c.beginPath(); c.moveTo(-88, -50); c.quadraticCurveTo(-10, -108, 78, -62); pt(c, null, al('#ffe0b8', 0.55), 8); });
const LID = Sp(300, 260, (c) => { M(c, kid(1.16), LG(c, -100, -90, 90, 100, '#c98a56', '#8a5228', '#3c1e0c')); N(12, (i) => { const r = rn(1, i)[0]; E(c, (r.a - 0.5) * 150, -60 + r.b * 50, 9, 4, al('#2c1508', 0.3), null, 0, r.c * 3); }); c.beginPath(); c.moveTo(-84, -48); c.quadraticCurveTo(-8, -100, 72, -58); pt(c, null, al('#fff0d8', 0.7), 9); });
const KER = Sp(280, 240, (c) => { M(c, kid(0.9).map(([x, y]) => [x + 4, y + 9]), al('#150b05', 0.6)); M(c, kid(0.9), RG(c, -20, -50, 150, '#fffaf0', '#f6e6c6', '#d6b585', '#a8804c')); c.beginPath(); c.moveTo(-74, -24); c.quadraticCurveTo(-4, -82, 70, -34); pt(c, null, '#ffffff', 9); c.beginPath(); c.moveTo(-60, 18); c.quadraticCurveTo(-20, -24, 24, 4); pt(c, null, al('#a8804c', 0.4), 5); });
const POSN = [[250, 850, -0.25, 1.15], [640, 900, 0.12, 1.3], [1050, 860, -0.1, 1.35]];
const DRAW = (c, t) => {
  // epal gajus bergantung
  at(c, 1480, -40, 0.05 * wave(t, 1), 1, () => { P(c, [[0, 0], [6, 120]], null, '#5d3a1c', 26, true); leaf(c, 0, 70, 0.5, 300, 84, '#3f9a5c', '#8fd8a0'); leaf(c, 0, 60, 2.5, 280, 80, '#2f7f4a', '#8fd8a0'); const ap = [[-70, 130], [-10, 112], [70, 128], [150, 300], [140, 470], [70, 540], [-50, 544], [-140, 470], [-142, 300]]; M(c, ap.map(([x, y]) => [x + 10, y + 14]), al('#04110c', 0.5)); M(c, ap, RG(c, -40, 250, 380, '#ffb04a', '#f0452c', '#b01f1a', '#6b0f12')); M(c, [[-90, 250], [-66, 180], [-40, 200], [-58, 320], [-86, 380]], al('#ffffff', 0.6)); N(16, (i) => { const r = rn(1, i + 5)[0]; C(c, (r.a - 0.5) * 200, 200 + r.b * 290, 3.5, al('#ffd9a0', 0.6)); }); at(c, 10, 600, 0.1, 0.92, () => put(c, LID, 0, 0, 0, 1)); });
  POSN.forEach(([x, y, a, s], i) => { const p = fr(t + 0.3 + i * 0.33), o = win(p, 0.08, 0.24, 0.78, 0.95), up = win(p, 0.2, 0.38, 0.66, 0.84); E(c, x + 10, y + 92 * s, 120 * s, 20 * s, al('#04110c', 0.6)); at(c, x, y, a, s, () => { put(c, SHL, 0, 0); if (o > 0.1) put(c, KER, 0, -up * 62, 0.25 * up + 0.08 * up * wave(t, 3, i * 0.2), 1); at(c, -110, 30, 0, 1, () => at(c, 0, 0, -1.75 * o, 1, () => put(c, LID, 110, -30, 0, 1, 1 - 0.25 * sin(PI * o)))); }); if (up > 0.5) N(3, (k) => { const q = pulse(t, fr(0.2 - i * 0.33 + k * 0.03), 0.02); at(c, x + (k - 1) * 70, y - 100 - k * 20, 0, q, () => { P(c, [[0, -28], [5, -5], [28, 0], [5, 5], [0, 28], [-5, 5], [-28, 0], [-5, -5]], '#fff6d8'); }); }); });
};
export const G0832CashewShell = () => <Scene bg={BG} d={DRAW} />;
