// @ts-nocheck
import React from 'react';
import {W, TAU, wave} from '../lib';
import {Scene, mk, PI, fr, sh, al, LG, pt, P, M, C, E, R, L, at, glow, grain, N, once, Sp, rn, hill, fill} from './G0801CaneRollers';

/* ilustrasi pertengahan abad: van susu elektrik waktu subuh */
const PB = '#a8cfe0', CRE = '#fff6df', NV = '#3a4f6b';
const hs2 = Sp(430, 700, (c) => { });
const BG = (c) => { fill(c, LG(c, 0, 0, 0, 820, '#7fa8c9', '#c9dde4', '#ffe9c4')); C(c, 1500, 600, 150, al('#fff6d8', 0.9)); C(c, 1500, 600, 240, al('#fff6d8', 0.25)); N(26, (i) => { const r = rn(1, i)[0]; C(c, r.a * W, r.b * 240, 2.4, al('#ffffff', 0.7)); }); R(c, 0, 860, W, 230, '#8fa3b0'); R(c, 0, 850, W, 26, '#dfe6e8'); };
const houses = once(() => { const c = mk(W, 900, 2); const KK = ['#d98a6a', '#e9c9a0', '#8fb0a8', '#e0a878', '#c9788a', '#f0dcb4', '#7f9ab8', '#d9a88a']; N(8, (i) => { const x = i * 240, h = 430 + ((i * 53) % 90), y = 850 - h; R(c, x, y, 240, h, KK[i]); P(c, [[x - 8, y + 6], [x + 120, y - 96], [x + 248, y + 6]], ['#5b6b7a', '#7a5a52', '#4f6470'][i % 3]); R(c, x + 166, y - 110, 34, 76, sh(KK[i], -0.25)); R(c, x + 160, y - 116, 46, 12, '#f0e6d4'); N(2, (j) => N(2, (q) => { const wx = x + 34 + q * 102, wy = y + 44 + j * 130; R(c, wx, wy, 70, 88, CRE, 4); R(c, wx + 7, wy + 7, 56, 74, (i * 3 + j * 2 + q) % 5 === 0 ? '#ffd97a' : '#54708c'); L(c, wx + 35, wy + 7, wx + 35, wy + 81, CRE, 5); L(c, wx + 7, wy + 44, wx + 63, wy + 44, CRE, 5); })); const dx = x + (i % 2 ? 30 : 136); R(c, dx, 850 - 150, 74, 150, CRE, 6); R(c, dx + 8, 850 - 142, 58, 142, ['#3f6f8f', '#c9452f', '#3f7a5c', '#e0a02a'][i % 4], 4); C(c, dx + 54, 850 - 70, 5, '#ffe8a8'); R(c, dx - 10, 838, 94, 14, '#c9ced2'); N(2, (k) => { R(c, dx + 88 + k * 20, 816, 14, 26, '#ffffff', 5); R(c, dx + 91 + k * 20, 808, 8, 10, '#d8e6ee', 2); }); }); return c.canvas; });
const DRAW = (c, t) => {
  const far = fr(t) * W; [0, 1].forEach((m) => { c.beginPath(); c.moveTo(m * W - far, 860); for (let x = 0; x <= W; x += 20) c.lineTo(m * W - far + x, 560 + 50 * hill(x, 2)); c.lineTo(m * W - far + W, 860); pt(c, al('#8fb4b8', 0.7)); });
  const o = fr(t * 2) * W; [0, 1].forEach((m) => c.drawImage(houses(), m * W - o, 0, W, 900)); const q = fr(t * 2) * 640; N(5, (i) => { const x = i * 640 - q + 40; R(c, x - 6, 430, 12, 440, NV); P(c, [[x - 24, 430], [x + 24, 430], [x + 17, 380], [x - 17, 380]], '#ffe7a0'); R(c, x - 20, 368, 40, 14, NV, 4); glow(c, x, 405, 120, '#ffe7a0', 0.5); });
  N(13, (i) => R(c, i * 160 - fr(t * 36) * 160, 980, 84, 13, CRE, 6));
  // van
  const b = 4 * wave(t, 14), X = 900; E(c, X, 966, 430, 20, al('#2c3a48', 0.4)); at(c, X, b, 0.004 * wave(t, 9), 1, () => { // bahagian belakang rak botol
    R(c, -400, 600, 530, 330, CRE, 14); R(c, -380, 660, 490, 210, '#5b7a92', 6); for (let r = 0; r < 2; r++) { N(11, (i) => { const jig = 2.5 * wave(t, 22, i * 0.17 + r * 0.3), x = -358 + i * 44, y = 752 + r * 104; M(c, [[x - 14, y], [x - 15, y - 44], [x - 8, y - 60], [x - 8, y - 74], [x + 8, y - 74], [x + 8, y - 60], [x + 15, y - 44], [x + 14, y]].map(([a, d]) => [a, d + jig]), '#ffffff'); R(c, x - 9, y - 80 + jig, 18, 9, i % 3 ? '#4aa0d8' : '#e0452f', 3); L(c, x - 8, y - 42 + jig, x - 8, y - 10 + jig, '#cfe3ee', 4); }); R(c, -380, 740 + r * 104 - 4, 490, 26, '#e0b45a', 3); N(12, (i) => L(c, -374 + i * 43, 742 + r * 104, -374 + i * 43, 758 + r * 104, '#b8862c', 3)); } R(c, -424, 570, 580, 46, '#7fb8d2', 20); R(c, -424, 570, 580, 16, al('#ffffff', 0.4), 8);
    M(c, [[130, 930], [130, 570], [240, 566], [330, 600], [376, 720], [404, 800], [400, 930]], '#7fb8d2'); M(c, [[176, 720], [176, 624], [250, 620], [300, 640], [330, 722]], '#dff3fa'); P(c, [[200, 716], [236, 624], [262, 622], [228, 716]], al('#ffffff', 0.6)); R(c, -400, 900, 806, 42, '#5f9ab8', 14); L(c, 150, 760, 376, 760, CRE, 9); R(c, 180, 790, 40, 10, CRE, 5); C(c, 384, 826, 24, CRE); C(c, 388, 826, 16, '#ffe7a0'); M(c, [[-60, 590], [-40, 540], [0, 520], [44, 540], [62, 590]], null); });
  glow(c, X + 440, 830, 170, '#ffe7a0', 0.5); [[X - 250], [X + 236]].forEach(([x]) => { C(c, x, 926, 62, '#2c3a48'); C(c, x, 926, 36, CRE); at(c, x, 926, t * TAU * 15, 1, () => N(4, (i) => at(c, 0, 0, i * PI / 2, 1, () => R(c, 8, -4, 22, 8, '#7fb8d2', 3)))); C(c, x, 926, 10, '#e0452f'); });
};
const FG = (c) => grain(c, 0.16, 3);
export const G0873MilkFloat = () => <Scene bg={BG} d={DRAW} fg={FG} />;
