// @ts-nocheck
import React from 'react';
import {W, TAU, pulse} from '../lib';
import {Scene, PI, sin, max, floor, fr, cl, lp, ss, win, mix, sh, al, P, M, C, R, L, at, clip, leaf, N, rn, fill} from './G0801CaneRollers';

/* tiub filem lutsinar diisi salad, dimeterai, jatuh */
const CX = 1180, LF = rn(60, 4), GC = ['#7fd04a', '#4fa83c', '#b6e86a', '#8a3a6a'];
const BG = (c) => { fill(c, '#fff3ea'); C(c, CX, 520, 480, '#ffe0cf'); C(c, 260, 980, 300, '#ffe0cf'); R(c, 0, 960, W, 120, '#ff7f66'); R(c, 0, 960, W, 14, '#ffb19e'); R(c, CX - 380, -20, 90, 980, '#3d4f66'); R(c, CX + 290, -20, 90, 980, '#3d4f66'); R(c, CX - 380, -20, 26, 980, '#56708e'); R(c, CX + 290, -20, 26, 980, '#56708e'); };
const lf = (c, x, y, a, s, i) => at(c, x, y, a, s, () => { const k = GC[i % 4]; if (i % 3) { M(c, [[-50, 0], [-30, -34], [0, -30], [20, -44], [54, -14], [60, 12], [26, 38], [-4, 28], [-30, 34]], k, sh(k, -0.28), 4); L(c, -46, 0, 44, 2, '#f3ffd8', 6); L(c, -10, 0, 12, -24, '#f3ffd8', 3.5); L(c, 6, 1, 28, 22, '#f3ffd8', 3.5); } else { leaf(c, -60, 0, 0, 124, 42, k, '#f3ffd8'); } });
const bagP = (w, h, pf) => [[-w, -h], [-w * (1.02 + 0.1 * pf), -h * 0.4], [-w * (1.02 + 0.1 * pf), h * 0.4], [-w, h], [w, h], [w * (1.02 + 0.1 * pf), h * 0.4], [w * (1.02 + 0.1 * pf), -h * 0.4], [w, -h]];
const bag = (c, x, y, a, sq, seed, pf) => at(c, x, y, a, [1 / sq, sq], () => { M(c, bagP(170, 190, pf), al('#ffffff', 0.5)); N(22, (i) => { const r = rn(1, seed * 40 + i)[0]; lf(c, (r.a - 0.5) * 230, -90 + r.b * 240, r.c * TAU, 0.95, i); }); M(c, bagP(170, 190, pf), al('#eafcff', 0.2), '#ffffff', 7); M(c, [[-140, -150], [-112, -156], [-122, 60], [-146, 90]], al('#ffffff', 0.7)); [-190, 176].forEach((yy) => { R(c, -172, yy, 344, 30, '#ffffff', 4); N(22, (i) => L(c, -164 + i * 15.6, yy + 4, -164 + i * 15.6, yy + 26, '#ff9a84', 4)); }); R(c, -76, -40, 152, 96, '#ffffff', 16); leaf(c, -46, 24, -0.5, 104, 30, '#4fa83c', '#f3ffd8'); });
const DRAW = (c, t) => {
  const s = t * 4, n = floor(s), u = s - n, j = win(u, 0.02, 0.12, 0.3, 0.42), fall = (q) => q * q;
  // kereta beg keluar di tali sawat
  for (let i = 3; i >= 0; i--) { const v = i + u, drop = cl((v - 0.32) / 0.4), x = CX - ss(0.74, 1, v) * 380 - max(0, v - 1.25) * 560, y = lp(568, 770, drop * drop), sq = 1 - 0.12 * pulse(v, 0.78, 0.05); if (x > -300) bag(c, x, y, 0, sq, ((n - i) % 4 + 4) % 4, 1); }
  // tiub filem ditarik turun
  const yc = lp(188, 568, ss(0.44, 0.97, u)); clip(c, (c) => c.rect(CX - 300, 120, 600, yc + 70), () => { bag(c, CX, yc - 380, 0, 1, (n + 2) % 4, 1); bag(c, CX, yc, 0, 1, (n + 1) % 4, 1); });
  N(10, (i) => { const v = fr(i / 10 + t * 8), x = CX + ((i * 37) % 260) - 130; C(c, x, 150 + v * 200, 9 * sin(PI * v), null, '#58c6e8', 4); });
  // corong atas
  P(c, [[CX - 250, -10], [CX + 250, -10], [CX + 150, 110], [CX - 150, 110]], '#8fa6c0'); P(c, [[CX - 250, -10], [CX - 150, -10], [CX - 80, 110], [CX - 150, 110]], '#bccde0'); R(c, CX - 184, 100, 368, 44, '#ff7f66', 10); R(c, CX - 184, 100, 368, 14, '#ffb19e', 7);
  // rahang pemeterai
  [-1, 1].forEach((d) => { const x = CX + d * lp(300, 92, j); R(c, d < 0 ? CX - 330 : x, 352, d < 0 ? x - CX + 330 : CX + 330 - x, 30, '#56708e'); R(c, d < 0 ? x - 30 : x - 62, 330, 92, 74, '#3d4f66', 10); R(c, d < 0 ? x + 44 : x - 62, 336, 18, 62, mix('#ff7f66', '#ffd94a', j), 4); });
  const gp = j; if (gp > 0.9) N(6, (i) => { const a = (i / 6) * TAU; });
  N(28, (i) => { const x = fr(i / 28 - t * 32 / 28) * 1960 - 20; R(c, x, 984, 34, 10, '#c9523c', 5); });
};
export const G0841SaladBagSeal = () => <Scene bg={BG} d={DRAW} />;
