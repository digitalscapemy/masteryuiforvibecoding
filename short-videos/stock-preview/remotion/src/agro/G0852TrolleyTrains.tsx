// @ts-nocheck
import React from 'react';
import {W, H, TAU, wave, mulberry32} from '../lib';
import {Scene, PI, sin, cos, fr, lp, sh, al, P, C, E, R, L, at, N, Sp, put, rn, fill} from './G0801CaneRollers';

/* pandangan atas: tarik troli bunga di lantai lelong */
const FK = ['#ff5d7a', '#ffd23f', '#ff9ec4', '#ffffff', '#b86adf', '#ff8a3c', '#e8365a'];
const LN = [{y: 110, d: 1, n: 7, s: 0}, {y: 290, d: -1, n: 6, s: 3}, {y: 790, d: 1, n: 6, s: 5}, {y: 970, d: -1, n: 7, s: 1}];
const car = N(7, (k) => Sp(170, 130, (c) => { R(c, -66, -46, 140, 104, al('#3a3f45', 0.35), 8); R(c, -72, -52, 144, 104, '#8f979e', 8); R(c, -64, -44, 128, 88, '#3f5a44', 4); const r = mulberry32(k + 3); N(6, (i) => N(4, (j) => { const x = -53 + i * 21, y = -33 + j * 22; C(c, x, y, 13, '#2f7a3f'); N(5, (q) => C(c, x + cos(q * 1.256 + r()) * 6, y + sin(q * 1.256) * 6, 5.5, sh(FK[k], (r() - 0.6) * 0.4))); C(c, x, y, 3.5, sh(FK[k], -0.35)); })); }));
const tug = Sp(190, 120, (c) => { R(c, -74, -34, 156, 82, al('#3a3f45', 0.35), 18); R(c, -80, -42, 156, 84, '#ff7a1a', 18); R(c, 20, -34, 48, 68, '#ffb066', 12); R(c, -56, -30, 62, 60, '#2c3238', 10); R(c, -46, -22, 32, 44, '#55606a', 8); C(c, 62, -28, 7, '#fff6c8'); C(c, 62, 28, 7, '#fff6c8'); });
const BG = (c) => { fill(c, '#c9cdd0'); const r = mulberry32(8); N(2500, () => { const x = r() * W, y = r() * H; C(c, x, y, 1 + r() * 2, al(r() > 0.5 ? '#ffffff' : '#9aa1a7', 0.4)); }); N(13, (i) => L(c, i * 160, 0, i * 160, H, al('#a9afb4', 0.7), 3)); [200, 380, 700, 880].forEach((y) => { c.setLineDash([44, 30]); L(c, 0, y, W, y, '#ffffff', 7); c.setLineDash([]); }); R(c, 0, 398, W, 284, '#d9dcde'); R(c, 0, 392, W, 8, '#f2b632'); R(c, 0, 680, W, 8, '#f2b632'); N(2, (i) => { const x = i ? 1500 : 60; N(8, (j) => R(c, x + j * 46, 430, 24, 220, '#ffffff')); }); };
const DRAW = (c, t) => {
  LN.forEach((l, li) => { const P2 = l.n * 178 + 210, tot = W + 900; for (let m = 0; m < 2; m++) { const u = fr(t + li * 0.21 + m * 0.5), span = (W + P2 * 1.1); const head = lp(-120, span + 100, fr(t * 1 + li * 0.23 + m * 0.5)); const X = (v) => (l.d > 0 ? v : W - v); const wb = (k) => 5 * sin(TAU * (t * 6 + k * 0.15)); if (m === 1 && P2 > 700) { } const at2 = (v, f) => at(c, X(v), l.y + (v % 7) * 0, l.d > 0 ? 0 : PI, 1, f); if (m === 0) { at2(head, () => { const g = c.createLinearGradient(80, 0, 330, 0); g.addColorStop(0, al('#fff6c8', 0.55)); g.addColorStop(1, al('#fff6c8', 0)); P(c, [[70, -28], [330, -80], [330, 80], [70, 28]], g); }); for (let k = 1; k <= l.n; k++) { const v = head - 34 - k * 158; at(c, X(v), l.y + wb(k) * 0.5, l.d > 0 ? 0 : PI, 1, () => { L(c, 66, 0, 98, 0, '#3a3f45', 8); put(c, car[(k + l.s) % 7], 0, 0, 0.01 * wb(k)); }); } at2(head, () => put(c, tug, 0, 0)); } } });
  // troli melintang di lintasan pejalan
  const q = (i) => fr(t + i / 2); N(2, (i) => { const u = q(i), x = i ? 1640 : 240; const y = lp(1300, -260, u); if (false) put(c, tug, x, y, -PI / 2); });
  // kelopak tertinggal beralun
  N(36, (i) => { const r = rn(1, i + 9)[0], g = 0.5 + 0.5 * wave(t, 2, r.c); E(c, 480 + r.a * 940, 420 + r.b * 240 + 6 * g, 9, 5, al(FK[i % 7], 0.9), null, 0, r.d * 6 + g); });
};
export const G0852TrolleyTrains = () => <Scene bg={BG} d={DRAW} />;
