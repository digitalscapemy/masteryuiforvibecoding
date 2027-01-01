// @ts-nocheck
import React from 'react';
import {W, H, TAU, wave} from '../lib';
import {Scene, PI, sin, cos, abs, fr, cl, lp, al, LG, pt, P, M, C, E, R, L, at, grain, N, Sp, put, line, fill} from './G0801CaneRollers';

/* poster Mexico: baris agave biru ke gunung berapi ungu */
const HY = 440, AG = ['#2f8fa8', '#4fb0c4', '#1f6f8a', '#7fd0d8'], BR = '#b8402a';
const BG = (c) => { fill(c, '#ff9a5a'); N(7, (i) => C(c, 960, HY, 900 - i * 120, ['#ff8a4a', '#ff9f5f', '#ffb06a', '#ffc27a', '#ffd48f', '#ffe3a8', '#fff0c4'][i])); M(c, [[300, 470], [620, 330], [800, 200], [890, 130], [940, 142], [990, 126], [1090, 200], [1290, 330], [1640, 470]], '#7a2f6a'); M(c, [[940, 142], [990, 126], [1090, 200], [1290, 330], [1640, 470], [1100, 470], [1040, 300]], '#5a1f54'); N(7, (i) => { c.beginPath(); c.moveTo(900 + i * 14, 150); c.quadraticCurveTo(840 + i * 34, 300, 620 + i * 110, 470); pt(c, null, al('#b8508f', 0.5), 6); }); P(c, [[-20, 480], [200, 380], [420, 460], [640, 480]], '#a8407a'); P(c, [[1280, 480], [1560, 390], [1760, 440], [1960, 400], [1960, 480]], '#a8407a'); R(c, 0, HY + 24, W, H - HY, LG(c, 0, HY, 0, H, '#d9603a', BR, '#8f2a1c')); };
const AGV = N(2, (k) => Sp(420, 400, (c) => { c.translate(0, 130); E(c, 30, 30, 190, 34, al('#5a140c', 0.45)); const lv = []; N(3, (r) => N(9, (i) => { const a = PI + (i / 8) * PI + (r % 2 ? 0.17 : 0), L0 = [200, 178, 140][r]; lv.push([a, L0, r]); })); lv.sort((p, q) => p[2] - q[2] || abs(cos(q[0])) - abs(cos(p[0]))).forEach(([a, l, r]) => at(c, 0, 20 - r * 8, 0, 1, () => { const ex = cos(a) * l, ey = sin(a) * l * 1.12, nx = -sin(a) * (21 - r * 3), ny = cos(a) * (21 - r * 3); M(c, [[nx * 0.6, ny * 0.6], [ex * 0.5 + nx, ey * 0.5 + ny], [ex, ey], [ex * 0.5 - nx, ey * 0.5 - ny], [-nx * 0.6, -ny * 0.6]], AG[r === 2 ? 1 : r ? 0 : 2], '#0f3f54', 3); M(c, [[0, 0], [ex * 0.5 + nx * 0.7, ey * 0.5 + ny * 0.7], [ex * 0.96, ey * 0.96], [ex * 0.5, ey * 0.5]], al(AG[3], 0.6)); N(5, (m) => { const u = 0.25 + m * 0.14; C(c, ex * u + nx * (1 - u) * 1.3, ey * u + ny * (1 - u) * 1.3, 2.4, '#8f2a1c'); }); C(c, ex, ey, 4, '#8f2a1c'); })); }));
const DRAW = (c, t) => {
  N(3, (i) => { const x = fr(t + i / 3) * (W + 700) - 350, y = 110 + i * 64; N(3, (k) => R(c, x - 140 + k * 50, y + k * 18, 250 - k * 30, 18, '#fff0d4', 9)); }); N(7, (i) => { const a = TAU * (t + i / 7), x = 945 + cos(a) * 180, y = 150 + sin(a) * 26, q = 46 + 10 * sin(i * 3); { const w = cl(0.5 + sin(a)); R(c, x - q * 1.5 * w, y - q * 0.25, q * 3 * w, q * 0.5, '#fff0d4', q * 0.25); } });
  // baris agave bergerak ke hadapan
  const NR = 16, f = fr(t * 4), SZ2 = 150; for (let k = NR; k >= 0; k--) { const z = (k + 1 - f) * SZ2 + 150, s = 1000 / z, y = HY + 26 + 230 * s - 20, a = cl((NR * SZ2 + 120 - z) / 300); if (y > H + 260) continue; c.globalAlpha = a; for (let m = -9; m <= 9; m++) { const x = 960 + (m + 0.5) * 330 * s; if (x < -260 || x > W + 260) continue; L(c, x - 40 * s, y + 22 * s, x + 40 * s, y + 22 * s, al('#8f2a1c', 0.4), 12 * s); put(c, AGV[((m % 2) + 2) % 2], x + 2 * s * wave(t, 2, m * 0.13), y - 46 * s, 0, s * 0.62); } c.globalAlpha = 1; }
  // haba berkilau
  N(5, (i) => line(c, (x) => HY + 30 + i * 9 + 3 * sin(x / 50 + TAU * t * 4 + i), al('#ffe3a8', 0.4 - i * 0.06), 4));
  // burung helang & jalur hiasan
  N(3, (i) => { const u = fr(t + i / 3), x = lp(W + 90, -90, u), y = 250 + i * 40 + 24 * sin(TAU * (2 * u + i * 0.3)), q = 20 * wave(t, 5, i * 0.3); P(c, [[x - 60, y - q], [x - 16, y - 7], [x, y + 3], [x + 16, y - 7], [x + 60, y - q], [x + 12, y + 8], [x - 12, y + 8]], '#3a1030'); });
};
const FG = (c) => { grain(c, 0.2, 5); };
export const G0938TequilaVolcano = () => <Scene bg={BG} d={DRAW} fg={FG} />;
