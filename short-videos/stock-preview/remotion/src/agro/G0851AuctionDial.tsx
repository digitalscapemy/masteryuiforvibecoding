// @ts-nocheck
import React from 'react';
import {W, H, TAU, wave} from '../lib';
import {Scene, PI, sin, cos, abs, min, max, floor, cl, lp, ss, mix, sh, al, LG, pt, P, M, C, R, at, leaf, glow, N, shadow, fill} from './G0801CaneRollers';

/* dail lelong bunga: cahaya berlari, berhenti, tandan menyala */
const CX = 1240, CY = 480, K = 60, CO = ['#ff6f61', '#ffd166', '#f49ac2', '#fff4e6', '#c77dff', '#ff9e7a'];
const BG = (c) => { fill(c, LG(c, 0, 0, 0, H, '#4a1d4f', '#6b2a5e', '#8f3b66')); N(22, (i) => at(c, CX, CY, (i / 22) * TAU, 1, () => P(c, [[420, -30], [1500, -110], [1500, 110], [420, 30]], al('#ff9e7a', i % 2 ? 0.05 : 0.1)))); shadow(c, al('#1d0820', 0.6), 40, 0, 26, () => C(c, CX, CY, 410, '#2c1030')); C(c, CX, CY, 410, LG(c, CX - 400, CY - 400, CX + 400, CY + 400, '#ffb199', '#c94b62', '#7a2548')); C(c, CX, CY, 372, '#2c1030'); C(c, CX, CY, 262, LG(c, CX - 260, CY - 260, CX + 260, CY + 260, '#8ff0d4', '#3fb8a0')); C(c, CX, CY, 262, null, '#fff4e6', 9); N(4, (i) => C(c, CX, CY, 220 - i * 46, null, al('#ffffff', 0.25), 3)); R(c, 0, 900, W, 180, '#2c1030'); R(c, 0, 900, W, 12, '#ff9e7a'); };
const tulip = (c, x, y, s, k, a) => at(c, x, y, a, s, () => { P(c, [[0, 0], [2, 190]], null, '#3f9a6c', 9, true); leaf(c, 0, 170, -1.2, 120, 22, '#56b884', '#2f7a54'); M(c, [[-34, 0], [-38, -44], [-26, -78], [-12, -52], [0, -86], [12, -52], [26, -78], [38, -44], [34, 0], [0, 16]], k); M(c, [[-16, 8], [-18, -40], [0, -82], [18, -40], [16, 8]], sh(k, 0.22)); });
const rose = (c, x, y, s, k, a) => at(c, x, y, a, s, () => { P(c, [[0, 20], [-2, 190]], null, '#3f9a6c', 9, true); leaf(c, 0, 120, -0.5, 66, 20, '#56b884', '#2f7a54'); C(c, 0, 0, 44, k); N(4, (i) => { c.beginPath(); c.arc(0, 0, 38 - i * 9, i * 1.7, i * 1.7 + 4.4); pt(c, null, sh(k, i % 2 ? 0.3 : -0.22), 6); }); });
const DRAW = (c, t) => {
  const s = t * 3, n = floor(s), u = s - n, stop = [44, 31, 52][n], p = lp(lp(60, stop, 1 - (1 - min(1, u / 0.48)) ** 2), 60, ss(0.76, 1, u)), won = ss(0.5, 0.56, u) * (1 - ss(0.72, 0.8, u));
  for (let i = 0; i < K; i++) { const a = -PI / 2 + (i / K) * TAU, q = ((p - i) % K + K) % K, d = min(abs(i - p), K - abs(i - p)), on = d < 1 ? 1 : i > p ? max(0, 0.75 - (i - p) * 0.05) * (1 - won) : 0, hit = won * (i === stop ? 1 : 0), x = CX + cos(a) * 318, y = CY + sin(a) * 318; if (on + hit > 0.05) glow(c, x, y, 50, '#ffe28a', 0.7 * max(on, hit)); C(c, x, y, i % 5 ? 11 : 16, mix('#6b2a5e', '#fff2b8', max(on, hit, 0.12)), i % 5 ? null : '#ff9e7a', 3); }
  at(c, CX, CY, -PI / 2 + (p / K) * TAU, 1, () => { P(c, [[-46, -12], [232, -5], [252, 0], [232, 5], [-46, 12]], '#4a1d4f'); }); C(c, CX, CY, 34, '#4a1d4f'); C(c, CX, CY, 15, '#ffd166');
  N(3, (i) => C(c, CX, CY, 410 + (u - 0.5) * 500 + i * 40, null, al('#ffe28a', 0.5 * won * (1 - cl((u - 0.5) * 3))), 8));
  // troli dengan tiga bekas bunga bergerak setapak
  const mv = ss(0.74, 1, u); for (let b = -2; b < 4; b++) { const id = ((b - n) % 3 + 3) % 3, x = 960 + (b - 0.5 + mv) * 640 - 320, lift = b === 1 ? won : 0; R(c, x - 250, 1000, 500, 34, '#ff9e7a', 10); [-180, 180].forEach((w) => { C(c, x + w, 1044, 24, '#8f3b66'); C(c, x + w, 1044, 9, '#ffd166'); }); N(3, (j) => { const bx = x - 150 + j * 150, hp = lift * 26 * (0.6 + 0.4 * wave(t, 12, j * 0.3)); N(5, (q) => { const k = CO[(id * 2 + j + (q === 2 ? 0 : 0)) % 6]; ((id + j) % 2 ? rose : tulip)(c, bx + (q - 2) * 27, 818 - (q % 2) * 34 - abs(q - 2) * -12 - hp, 0.84, k, (q - 2) * 0.13 + 0.02 * wave(t, 3, q * 0.2 + j)); }); P(c, [[bx - 60, 900], [bx + 60, 900], [bx + 46, 1002], [bx - 46, 1002]], '#3fb8a0'); P(c, [[bx - 60, 900], [bx - 20, 900], [bx - 16, 1002], [bx - 46, 1002]], '#8ff0d4'); }); }
};
export const G0851AuctionDial = () => <Scene bg={BG} d={DRAW} />;
