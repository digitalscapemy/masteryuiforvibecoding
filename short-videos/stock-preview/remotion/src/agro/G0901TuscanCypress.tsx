// @ts-nocheck
import React from 'react';
import {W, H, TAU, wave, mulberry32} from '../lib';
import {Scene, PI, sin, cos, floor, fr, lp, sh, al, LG, pt, P, M, C, E, R, at, clip, glow, grain, N, hill, band, fill} from './G0801CaneRollers';

/* gouache: jalan bersiram cypress ke vila */
const HL = [[520, 50, 1.2, '#d9b25a', '#c99a44'], [610, 60, 4.1, '#c8b04e', '#a88f38'], [720, 70, 2.4, '#e6bd62', '#cf9d42'], [850, 70, 5.4, '#a9a444', '#868432'], [980, 50, 0.7, '#8a8a36', '#63682a']];
const brush = (c, n, sd, y0, y1, ks, a, l, w) => { const r = mulberry32(sd); N(n, () => { const x = r() * W, y = y0 + r() * (y1 - y0), an = (r() - 0.5) * 0.3, q = l * (0.5 + r()); c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + q * 0.5, y + (r() - 0.5) * 14, x + cos(an) * q, y + sin(an) * q); pt(c, null, al(ks[floor(r() * ks.length)], a), w * (0.5 + r())); }); };
const road = (v) => { const k = v; return [1180 + 300 * sin(k * 6.2 + 0.4) * (0.16 + 0.84 * k), lp(470, 1100, k ** 1.5), lp(7, 150, k ** 1.7)]; };
const cyp = (c, x, y, h, a = 0) => at(c, x, y, a, 1, () => { M(c, [[h * 0.5, 6], [h * 0.3, -2], [0, 4]], al('#5a5a1e', 0.3)); M(c, [[-h * 0.02, 0], [-h * 0.1, -h * 0.2], [-h * 0.09, -h * 0.6], [0, -h], [h * 0.09, -h * 0.6], [h * 0.1, -h * 0.2], [h * 0.02, 0]], '#2f4a30'); M(c, [[h * 0.005, -h * 0.02], [-h * 0.085, -h * 0.25], [-h * 0.06, -h * 0.62], [-h * 0.005, -h * 0.94], [-h * 0.01, -h * 0.5]], '#57743f'); });
const BG = (c) => { fill(c, LG(c, 0, 0, 0, 620, '#8fb9c9', '#dfd6bd', '#fbd9a4')); brush(c, 240, 2, 0, 480, ['#ffffff', '#f9e6c6', '#7fb0c6', '#fbcf9a'], 0.16, 190, 24); C(c, 420, 400, 62, '#fff3cc'); glow(c, 420, 400, 380, '#ffe3a0', 0.7); band(c, (x) => 490 + 34 * hill(x, 6), '#a9b59a', H, 12); band(c, (x) => 520 + 26 * hill(x, 2.2), '#b9b67c', H, 12); };
const DRAW = (c, t) => {
  HL.forEach(([y, a, s, k, k2], i) => { const f = (x) => y + a * hill(x + 300, s); band(c, f, LG(c, 0, y - a, 0, y + 200, k, k2), H, 12); clip(c, (c) => { c.moveTo(0, H); for (let x = 0; x <= W; x += 24) c.lineTo(x, f(x)); c.lineTo(W, H); }, () => { N(11, (j) => { const sw = 10 * wave(t, 2, j * 0.1 + i * 0.2); c.beginPath(); for (let x = 0; x <= W; x += 30) { const yy = f(x) + 12 + j * (11 + i * 4) + sw * 0.15 * sin(x / 60 + TAU * t * 2); x ? c.lineTo(x, yy) : c.moveTo(x, yy); } pt(c, null, al(j % 2 ? sh(k, 0.3) : sh(k2, -0.12), 0.42), 3 + i * 1.4); }); // bayang awan
      N(2, (m) => { const x = fr(t + m / 2 + i * 0.13) * (W + 1400) - 700; E(c, x, y + 70, 430, 90, al('#5f6a3a', 0.2)); }); }); });
  // jalan putih
  const L1 = N(60, (i) => { const q = road(i / 59); return [q[0] - q[2] / 2, q[1]]; }), R1 = N(60, (i) => { const q = road(i / 59); return [q[0] + q[2] / 2, q[1]]; }); M(c, [...L1, ...R1.slice().reverse()], '#f2e2bd', al('#b89a5e', 0.6), 3); M(c, N(50, (i) => { const q = road(i / 49); return [q[0] + q[2] * 0.14, q[1]]; }), null, al('#d9c08e', 0.8), 6, true); N(3, (i) => { const v = fr(t + i / 3), q = road(v), s = lp(0.1, 1.5, v ** 1.6); E(c, q[0], q[1], q[2] * 0.42, 9 * s, al('#fffbe6', 0.75 * sin(PI * v))); });
  const trees = []; N(17, (i) => [-1, 1].forEach((s) => { const v = ((i + 0.3) / 17) ** 0.9, q = road(v); trees.push([q[0] + s * (q[2] * 0.5 + 10 + 46 * v), q[1], lp(34, 330, v ** 1.5), i * 0.13 + s * 0.05]); })); trees.sort((a, b) => a[1] - b[1]);
  // vila
  const vq = road(0); at(c, vq[0] - 20, vq[1] + 4, 0, 1, () => { R(c, -110, -74, 150, 78, '#e0a873'); R(c, -40, -74, 80, 78, '#c98a58'); P(c, [[-122, -72], [-80, -104], [10, -104], [52, -72]], '#b8603c'); R(c, 20, -124, 54, 128, '#e8b680'); R(c, 50, -124, 24, 128, '#c98a58'); P(c, [[12, -122], [47, -150], [82, -122]], '#a8522f'); N(4, (i) => R(c, -96 + i * 30, -52, 12, 20, '#6b4a3a')); R(c, 38, -102, 12, 20, '#6b4a3a'); [-150, -134, 96, 112].forEach((x, i) => cyp(c, x, 6, 86 + (i % 2) * 20)); });
  trees.forEach(([x, y, h, p]) => cyp(c, x, y, h, 0.022 * wave(t, 2, p)));
  N(3, (i) => { const u = fr(t + i / 3), x = lp(-60, W + 60, u), y = 210 + i * 46 + 20 * sin(TAU * 2 * u), f = 13 * wave(t, 8, i * 0.3); P(c, [[x - 28, y - f], [x, y], [x + 28, y - f]], null, '#4a4a3a', 5, true); });
};
const FG = (c) => { brush(c, 500, 9, 900, 1080, ['#c9c25a', '#5f6a2a', '#e6d070'], 0.35, 46, 6); grain(c, 0.14, 4); };
export const G0901TuscanCypress = () => <Scene bg={BG} d={DRAW} fg={FG} />;
