// @ts-nocheck
import React from 'react';
import {W, H, TAU, wave} from '../lib';
import {Scene, PI, sin, cos, floor, fr, lp, ss, sh, al, LG, RG, pt, P, M, C, E, R, at, clip, leaf, ball, glow, N, rn, fill} from './G0801CaneRollers';

/* kepingan buah lutsinar bergulung di depan cahaya */
const KK = [['#ffb02a', '#ff7a12'], ['#ff4a6a', '#c01a4a'], ['#a84ad0', '#5a1f8a']];
const BG = (c) => { fill(c, LG(c, 0, 0, 0, H, '#fff6df', '#ffe3ad', '#ffcb82')); glow(c, 1300, 200, 900, '#ffffff', 0.95); R(c, 0, 960, W, 120, LG(c, 0, 960, 0, H, '#c98a4c', '#8a5426')); R(c, 0, 960, W, 8, '#f2c48a'); };
const speck = rn(120, 3);
const DRAW = (c, t) => {
  KK.forEach(([k, d], i) => { const y0 = 330 + i * 236, ph = fr(t + i * 0.33), ro = 0.5 - 0.5 * cos(TAU * ph), X = lp(1560, 620, ro), rr = lp(46, 92, ro), y = y0 - 26; // gulung bergerak: kiri terbuka -> tergulung ke kiri
    // kepingan rata tergantung dari kiri hingga gulungan
    const wv = (x) => y0 + 10 * sin(x / 150 + TAU * t + i) ; c.beginPath(); c.moveTo(-20, wv(-20)); for (let x = -20; x <= X; x += 20) c.lineTo(x, lp(wv(x), y0 + rr - 30, ss(X - 260, X, x))); const e = y0 + rr - 30; c.lineTo(X, e + 44); for (let x = X; x >= -20; x -= 20) c.lineTo(x, lp(wv(x) + 120, e + 44, ss(X - 420, X, x))); c.closePath(); pt(c, LG(c, 0, y0 - 20, 0, y0 + 130, al(k, 0.92), al(d, 0.72))); 
    clip(c, (c) => c.rect(-20, y0 - 40, X + 10, 220), () => { speck.forEach((s) => { const x = s.a * 1900, yy = y0 + 18 + s.b * 92; if (x < X - 60) E(c, x, yy + 10 * sin(x / 150 + TAU * t + i) * (1 - s.b * 0.5), 3 + s.c * 9, 2 + s.d * 4, al(s.e > 0.5 ? '#fff6d8' : d, 0.45), null, 0, s.e * 6); }); const q = fr(t * 2 + i * 0.3) * 2400 - 300; P(c, [[q, y0 - 40], [q + 120, y0 - 40], [q + 20, y0 + 180], [q - 100, y0 + 180]], al('#ffffff', 0.2)); });
    c.beginPath(); for (let x = -20; x <= X; x += 20) { const yy = lp(wv(x), e, ss(X - 260, X, x)); x === -20 ? c.moveTo(x, yy) : c.lineTo(x, yy); } pt(c, null, al('#ffffff', 0.75), 5);
    // gulungan: silinder dilihat dari sisi + pilin
    const yc = y0 + 20 + rr - 30 - rr * 0.1; E(c, X + 20, y0 + 130 + 10, rr * 1.3, 12, al('#a85a1a', 0.22)); C(c, X, yc, rr, RG(c, X - rr * 0.3, yc - rr * 0.4, rr * 1.7, sh(k, 0.45), k, d)); c.beginPath(); const tn = 2.2 + 3 * ro; for (let q = 0; q <= 90; q++) { const a = (q / 90) * tn * TAU, r = 8 + (rr - 10) * (q / 90), x = X + cos(a - X / 60 + PI / 2) * r, yy = yc + sin(a - X / 60 + PI / 2) * r; q ? c.lineTo(x, yy) : c.moveTo(x, yy); } pt(c, null, sh(d, -0.25), 6); c.beginPath(); c.arc(X, yc, rr * 0.86, PI * 1.05, PI * 1.55); pt(c, null, al('#ffffff', 0.7), 9);
  });
  // buah di kanan bawah
  at(c, 1740, 900, 0.04 * wave(t, 2), 1, () => { M(c, [[-86, 10], [-60, -72], [20, -96], [92, -40], [84, 40], [10, 76], [-64, 62]], RG(c, -20, -40, 170, '#ffe27a', '#ffa82a', '#e0562a')); E(c, -24, -46, 26, 12, al('#ffffff', 0.5), null, 0, -0.5); leaf(c, 10, -90, -0.5, 120, 26, '#4f9a3c', '#c8f08a'); N(19, (i) => { const r = floor(i / 5), q = i % 5; ball(c, -170 + q * 20 + (r % 2) * 10, 6 + r * 17, 13, '#e0305a', 0.6); }); });
};
export const G0847FruitLeather = () => <Scene bg={BG} d={DRAW} />;
