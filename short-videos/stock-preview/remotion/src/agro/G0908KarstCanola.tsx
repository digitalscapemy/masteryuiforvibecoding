// @ts-nocheck
import React from 'react';
import {W, H, TAU, wave, mulberry32} from '../lib';
import {Scene, sin, cos, floor, fr, lp, mix, al, LG, RG, P, M, C, L, clip, grain, N, rn, hill, band, fill} from './G0801CaneRollers';

/* dakwat berkabus: kon karst atas laut bunga kuning */
const KN = (() => { const r = mulberry32(14), o = []; N(3, (l) => N([11, 9, 7][l], (i, n = [11, 9, 7][l]) => o.push({l, x: (i + 0.2 + r() * 0.6) * (W / n), w: [90, 130, 180][l] * (0.7 + r() * 0.6), h: [190, 270, 360][l] * (0.6 + r() * 0.6), s: r() * 9}))); return o; })();
const cone = (c, k, y, kk) => { const p = [[-1.05, 0], [-0.8, -0.24], [-0.58, -0.58], [-0.34, -0.9], [-0.06, -1], [0.22, -0.95], [0.5, -0.66], [0.74, -0.3], [1.05, 0]].map(([a, b], i) => [k.x + a * k.w + 9 * sin(k.s + i * 2), y + b * k.h + 8 * cos(k.s * 2 + i)]); M(c, [...p, [k.x + k.w, y + 60], [k.x - k.w, y + 60]], LG(c, 0, y - k.h, 0, y + 30, kk, mix(kk, '#eef1e6', 0.9))); clip(c, (c) => { p.forEach((q, i) => (i ? c.lineTo(...q) : c.moveTo(...q))); }, () => { const r = mulberry32(floor(k.s * 100)); N(60, () => { const a = (r() - 0.5) * 2, b = r(), x = k.x + a * k.w * b, yy = y - k.h * (1 - b); L(c, x, yy, x + a * 22, yy + 30 + r() * 60, al('#1f2f38', 0.05 + 0.12 * (1 - b)), 2 + r() * 9); }); N(26, () => { const a = (r() - 0.5) * 2, b = r() * 0.7, x = k.x + a * k.w * (b + 0.1), yy = y - k.h * (1 - b); C(c, x, yy, 5 + r() * 12, al('#2f4a3a', 0.13)); }); }); };
const BG = (c) => { fill(c, LG(c, 0, 0, 0, 760, '#dfe6e2', '#f1efe0', '#f7efc8')); C(c, 1530, 190, 70, al('#f2a65a', 0.75)); KN.filter((k) => k.l === 0).forEach((k) => cone(c, k, 560, '#b4c2c4')); };
const FLW = (() => { const r = mulberry32(8), o = []; N(1500, () => { const v = r() ** 0.7; o.push([r() * W, 660 + v * 440, v, r(), r()]); }); return o.sort((a, b) => a[1] - b[1]); })();
const fog = (c, t, y, n, sd, a, d) => rn(n, sd).forEach((q) => { const x = fr(q.a + t * d) * (W + 1300) - 650, rx = 420 + q.c * 260; c.save(); c.translate(x, y + (q.b - 0.5) * 70); c.scale(1, 0.16 + q.d * 0.06); C(c, 0, 0, rx, RG(c, 0, 0, rx, al('#fbfaf0', a), al('#fbfaf0', a * 0.55), al('#fbfaf0', 0))); c.restore(); });
const DRAW = (c, t) => {
  fog(c, t, 540, 6, 3, 0.85, 1); KN.filter((k) => k.l === 1).forEach((k) => cone(c, k, 640, '#83999c')); fog(c, t, 620, 7, 5, 0.9, -1); KN.filter((k) => k.l === 2).forEach((k) => cone(c, k, 720, '#54707a')); fog(c, t, 700, 6, 9, 0.8, 1);
  band(c, (x) => 690 + 16 * hill(x, 2), LG(c, 0, 680, 0, H, '#f2e67a', '#f5d51e', '#c9a40c'), H, 12);
  // laluan kecil
  P(c, [[1160, 700], [1180, 700], [1290, 800], [1180, 920], [1420, H], [1180, H], [1040, 920], [1180, 800]], al('#c9a860', 0.8));
  for (const [x, y, v, a, b] of FLW) { const s = 1.5 + v * 10, w = (4 + v * 14) * sin(TAU * (2 * t) - x / 240 + y / 300), X = x + w * 0.5; if (v > 0.25) L(c, x, y + s * 2.6, X, y, al('#6b8f2a', 0.8), 1 + v * 2.6); N(v > 0.5 ? 5 : 3, (k) => C(c, X + cos(k * 1.3 + a * 6) * s * 0.95, y + sin(k * 1.3 + a * 6) * s * 0.7, s * 0.62, [`#ffe62a`, '#f7cf12', '#fff37a'][(k + floor(b * 3)) % 3])); }
  N(5, (i) => { const u = fr(t + i / 5), x = lp(-60, W + 60, u), y = 240 + i * 44 + 30 * sin(TAU * (u * 2 + i * 0.2)), f = 11 * wave(t, 9, i * 0.3); P(c, [[x - 26, y - f], [x - 7, y - 3], [x, y], [x + 7, y - 3], [x + 26, y - f]], null, al('#2c3c44', 0.75), 4.5, true); });
};
const FG = (c) => grain(c, 0.1, 6);
export const G0908KarstCanola = () => <Scene bg={BG} d={DRAW} fg={FG} />;
