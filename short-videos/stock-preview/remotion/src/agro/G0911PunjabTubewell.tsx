// @ts-nocheck
import React from 'react';
import {W, TAU, wave, mulberry32} from '../lib';
import {Scene, PI, sin, cos, max, floor, fr, al, LG, pt, P, M, C, E, R, L, at, leaf, N, fill} from './G0801CaneRollers';

/* seni trak: ladang sawi dan telaga tiub */
const MU = '#ffc81e', TQ = '#12b0b8', PK = '#f0308a', IK = '#1a1a4a', GN = '#2fa84a';
const fl = (c, x, y, r, k, k2) => { N(8, (i) => at(c, x, y, (i / 8) * TAU, 1, () => E(c, 0, -r * 0.62, r * 0.25, r * 0.42, k, IK, max(2, r * 0.05)))); C(c, x, y, r * 0.28, k2, IK, max(2, r * 0.06)); };
const BG = (c) => { fill(c, '#ff8ac4'); R(c, 0, 0, W, 520, LG(c, 0, 0, 0, 520, '#12b0b8', '#7fe0d8', '#ffe9a8')); N(28, (i) => at(c, 1380, 330, (i / 28) * TAU, 1, () => i % 2 && P(c, [[120, -14], [1500, -120], [1500, 120], [120, 14]], al('#ffffff', 0.16)))); C(c, 1380, 330, 110, '#ff7a1e', IK, 8); C(c, 1380, 330, 78, MU, IK, 6); N(12, (i) => at(c, 1380, 330, (i / 12) * TAU, 1, () => C(c, 0, -95, 8, '#ffffff', IK, 3)));
  N(9, (i) => { const x = i * 230 - 30; L(c, x, 540, x, 430, '#8a4a24', 20); C(c, x, 380, 86, GN, IK, 7); N(3, (k) => C(c, x, 380, 64 - k * 20, null, k % 2 ? MU : '#8fe07a', 6)); }); R(c, 0, 520, W, 560, '#e0a80c'); };
const ROWS = (() => { const r = mulberry32(4), o = []; for (let j = 0; j < 15; j++) { const v = j / 14, y = 548 + v ** 1.35 * 520, s = 0.3 + v * 0.95, n = floor(W / (62 * s)) + 2; for (let i = 0; i < n; i++) o.push([(i - 0.5 + (j % 2) * 0.5) * 62 * s, y, s, r()]); } return o; })();
const DRAW = (c, t) => {
  ROWS.forEach(([x, y, s, a]) => { if (y > 660 && y < 980 && x > 560 && x < 1290) return; const sw = 13 * s * sin(TAU * 2 * t - x / 210 + y / 260); L(c, x, y + 44 * s, x + sw, y - 6 * s, GN, 7 * s); if (s > 0.55) { leaf(c, x + sw * 0.4, y + 24 * s, -0.6, 34 * s, 9 * s, '#5fd06a'); } N(5, (k) => C(c, x + sw + cos(k * 1.257 + a * 6) * 13 * s, y - 12 * s + sin(k * 1.257 + a * 6) * 11 * s, 8.5 * s, k % 2 ? '#ffe45a' : MU, s > 0.5 ? IK : null, 2 * s)); C(c, x + sw, y - 12 * s, 5 * s, '#ff9a1e'); });
  // rumah pam
  R(c, 600, 560, 190, 250, '#ffffff', 6, IK, 8); R(c, 584, 536, 222, 36, PK, 8, IK, 7); N(7, (i) => P(c, [[590 + i * 30, 572], [620 + i * 30, 572], [605 + i * 30, 598]], i % 2 ? MU : TQ, IK, 4)); R(c, 640, 650, 84, 160, TQ, 40, IK, 7); fl(c, 682, 724, 38, MU, PK); [[626, 622], [764, 622]].forEach(([x, y]) => fl(c, x, y, 16, PK, MU));
  // paip dan pancut
  R(c, 780, 660, 120, 52, '#5a6ad8', 8, IK, 8); R(c, 886, 648, 26, 76, MU, 6, IK, 7); const w = (v, o) => [906 + v * 230, 686 + o + v * v * 128]; P(c, [...N(14, (i) => w(i / 13, -24 + 3 * wave(t, 8, i * 0.1))), ...N(14, (i) => w(1 - i / 13, 26 + 8 * (1 - i / 13) + 3 * wave(t, 8, i * 0.1)))], '#8fe6f4', IK, 8); N(6, (k) => { c.setLineDash([26, 22]); c.lineDashOffset = -t * 48 * 14 + k * 11; P(c, N(14, (i) => w(i / 13, -14 + k * 7)), null, '#ffffff', 5, true); c.setLineDash([]); });
  // tangki
  R(c, 880, 806, 400, 150, '#f0308a', 12, IK, 9); E(c, 1080, 812, 192, 40, '#3fc4e0', IK, 8); N(5, (i) => { const u = fr(i / 5 + t * 3); c.beginPath(); c.ellipse(1130, 814, 20 + u * 130, 5 + u * 26, 0, 0, TAU); pt(c, null, al('#ffffff', 1 - u), 6); }); N(12, (i) => { const u = fr(i / 12 + t * 5), a = -PI * (0.15 + 0.7 * fr(i * 0.37)); C(c, 1134 + cos(a) * u * 130, 806 + sin(a) * u * 110 + u * u * 90, 11 * (1 - u) + 2, '#e6fbff', IK, 3); }); N(6, (i) => fl(c, 926 + i * 62, 892, 26, i % 2 ? '#ffffff' : MU, i % 2 ? TQ : '#ffffff'));
  P(c, [[1280, 880], [1400, 900], [W, 1000], [W, 1054], [1380, 948], [1280, 926]], '#3fc4e0', IK, 7); c.setLineDash([44, 30]); c.lineDashOffset = -t * 74 * 8; P(c, [[1290, 902], [1400, 924], [W, 1027]], null, '#ffffff', 7, true); c.setLineDash([]);
  // burung merak ringkas & layang-layang
  N(3, (i) => { const x = 250 + i * 380 + 40 * wave(t, 1, i * 0.3), y = 150 + i * 46 + 26 * wave(t, 2, i * 0.4), a = 0.2 * wave(t, 2, i * 0.2); at(c, x, y, a, 1, () => { P(c, [[0, -56], [46, 0], [0, 56], [-46, 0]], [PK, MU, '#ff7a1e'][i], IK, 6); P(c, [[0, -56], [46, 0], [-46, 0]], ['#ffffff', TQ, PK][i], IK, 6); M(c, N(8, (k) => [9 * sin(TAU * 3 * t - k * 0.9), 56 + k * 17]), null, IK, 5, true); N(3, (k) => P(c, [[-12, 84 + k * 36], [12, 76 + k * 36], [12, 94 + k * 36], [-12, 78 + k * 36]], [MU, PK, '#ffffff'][k], IK, 3)); }); });
};
const FG = (c) => { const bd = (y) => { R(c, 0, y, W, 42, '#1a1a4a'); N(33, (i) => { const x = 30 + i * 60; i % 2 ? C(c, x, y + 21, 13, PK, '#ffffff', 3) : P(c, [[x - 20, y + 21], [x, y + 5], [x + 20, y + 21], [x, y + 37]], MU, '#ffffff', 3); }); }; bd(0); bd(1038); };
export const G0911PunjabTubewell = () => <Scene bg={BG} d={DRAW} fg={FG} />;
