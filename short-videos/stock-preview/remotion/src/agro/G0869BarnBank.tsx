// @ts-nocheck
import React from 'react';
import {W, H, TAU, pulse, wave} from '../lib';
import {Scene, PI, cos, abs, max, fr, cl, lp, mix, al, LG, P, C, E, R, L, at, clip, leaf, N, fill} from './G0801CaneRollers';

/* bangsal mainan sebagai tabung: syiling jatuh ke slot bumbung */
const RD = '#d8402c';
const BG = (c) => { fill(c, LG(c, 0, 0, 0, H, '#fff3dc', '#fbe0b4', '#f3c88a')); N(16, (i) => R(c, i * 130, 0, 64, 800, al('#ffffff', 0.25))); R(c, 0, 800, W, 290, LG(c, 0, 800, 0, H, '#c98a4c', '#8f5626')); R(c, 0, 800, W, 14, '#e6b070'); E(c, 720, 930, 620, 70, al('#4a2408', 0.45)); };
const coin = (c, x, y, a, s = 1) => { const k = abs(cos(a)); E(c, x + 6 * (1 - k) * s, y, 46 * max(0.1, k) * s, 46 * s, '#8a5f14'); E(c, x, y, 46 * max(0.1, k) * s, 46 * s, LG(c, x - 46, y - 46, x + 46, y + 46, '#fff0b0', '#e6b23a', '#b8801c')); if (k > 0.3) { E(c, x, y, 35 * k * s, 35 * s, null, '#a8741a', 4 * s); at(c, x, y + 20 * s, 0, [k * s, s], () => { N(3, (i) => [-1, 1].forEach((d) => leaf(c, 0, -i * 11, -PI / 2 + d * 0.6, 20, 6, '#a8741a'))); leaf(c, 0, -32, -PI / 2, 15, 5, '#a8741a'); }); } };
const DRAW = (c, t) => {
  t = fr(t + 0.1); const X = 720, b = max(...N(3, (i) => pulse(t, fr((i + 0.62) / 3), 0.02))), sq = 1 - 0.022 * b;
  const fall = []; N(3, (i) => { const u = fr(t - i / 3) * 3; if (u < 1) { const v = cl(u / 0.62); fall.push([X + 4, lp(-80, 300, v * v), u * 9]); } });
  clip(c, (c) => c.rect(0, 0, W, 272), () => fall.forEach(([x, y, a]) => coin(c, x, y, a, 1.05)));
  at(c, X, 920, 0, [1 / sq, sq], () => {
    // sisi bangsal 3/4
    P(c, [[170, 0], [470, -70], [470, -360], [170, -330]], LG(c, 170, 0, 470, 0, '#a82a1a', '#8a1f12')); N(7, (i) => L(c, 200 + i * 42, -6 - i * 10, 200 + i * 42, -340 - i * 3, al('#5f120a', 0.5), 4)); N(2, (i) => { P(c, [[230 + i * 120, -130 - i * 28], [300 + i * 120, -146 - i * 28], [300 + i * 120, -250 - i * 12], [230 + i * 120, -240 - i * 12]], '#ffffff'); const g = 0.5 + 0.5 * wave(t, 2, i * 0.3); P(c, [[240 + i * 120, -142 - i * 28], [290 + i * 120, -153 - i * 28], [290 + i * 120, -240 - i * 12], [240 + i * 120, -232 - i * 12]], mix('#5f3a1a', '#ffd76a', 0.5 + 0.5 * g)); });
    const fa = [[-330, 0], [-330, -310], [-250, -490], [-80, -600], [90, -490], [170, -310], [170, 0]]; P(c, fa, LG(c, -330, 0, 170, 0, '#f0604a', RD, '#c23522')); N(12, (i) => { const x = -300 + i * 40; clip(c, (c) => fa.forEach((p, j) => (j ? c.lineTo(...p) : c.moveTo(...p))), () => L(c, x, 0, x, -600, al('#8f2012', 0.4), 4)); });
    // bumbung gambrel
    const rf = [[-370, -290], [-274, -508], [-80, -634], [114, -508], [210, -290]], rb = rf.map(([x, y]) => [x + 300, y - 48]); [[3, 4, '#8f96a0'], [2, 3, '#c2c8d0']].forEach(([i, j, k]) => { P(c, [rf[i], rf[j], rb[j], rb[i]], k); N(6, (m) => { const u = (m + 1) / 7; L(c, lp(rf[i][0], rb[i][0], u), lp(rf[i][1], rb[i][1], u), lp(rf[j][0], rb[j][0], u), lp(rf[j][1], rb[j][1], u), al('#ffffff', 0.35), 5); }); }); P(c, rf, null, '#ffffff', 26, true); P(c, rf, null, '#eceff2', 12, true);
    // slot pada rabung
    P(c, [[10, -622], [116, -640], [126, -620], [20, -600]], '#3a4048'); P(c, [[24, -617], [110, -632], [116, -621], [30, -606]], '#0c0e10');
    // pintu bercahaya
    R(c, -190, -240, 220, 240, '#ffffff', 4); const op = 0.35 + 0.65 * b; R(c, -176, -226, 192, 226, mix('#7a3a12', '#ffd76a', 0.25 + 0.75 * b)); [-1, 1].forEach((s) => { const w = 96 * (1 - 0.55 * b), x = s < 0 ? -176 : 16 - w; R(c, x, -226, w, 226, '#e0523c'); L(c, x + 4, -222, x + w - 4, -4, '#ffffff', 9); L(c, x + w - 4, -222, x + 4, -4, '#ffffff', 9); R(c, x, -226, w, 226, null, 0, '#ffffff', 9); }); C(c, -80, -400, 48, '#ffffff'); C(c, -80, -400, 36, mix('#5f3a1a', '#ffd76a', 0.4 + 0.6 * b)); L(c, -116, -400, -44, -400, '#ffffff', 8); L(c, -80, -436, -80, -364, '#ffffff', 8); });
  // timbunan syiling di kiri kanan
  [[190, 5], [300, 8], [1290, 7], [1180, 3]].forEach(([x, n]) => N(n, (i) => { const y = 950 - i * 21 - 3 * b * i; E(c, x, y + 8, 62, 19, '#8a5f14'); E(c, x, y, 62, 19, LG(c, x - 60, 0, x + 60, 0, '#fff0b0', '#e6b23a', '#b8801c')); E(c, x, y, 46, 12, null, al('#a8741a', 0.8), 3); }));
  N(9, (i) => { const q = pulse(t, fr(i * 0.37), 0.03); at(c, 150 + ((i * 211) % 1250), 200 + ((i * 157) % 480), t * TAU, q, () => P(c, [[0, -26], [5, -5], [26, 0], [5, 5], [0, 26], [-5, 5], [-26, 0], [-5, -5]], '#ffffff')); });
};
export const G0869BarnBank = () => <Scene bg={BG} d={DRAW} />;
