// @ts-nocheck
import React from 'react';
import {W, TAU, wave} from '../lib';
import {Scene, PI, sin, fr, lp, al, LG, pt, P, M, C, R, L, at, N, Sp, put, rn, fill, steam} from './G0801CaneRollers';

/* art deco: cerek kuprum simetri, hop jatuh */
const HOP = rn(26, 5), GD = '#e0a64a', DK = '#0e1a17', EM = '#1f5a48';
const hop = Sp(120, 150, (c) => { for (let j = 5; j >= 0; j--) { const y = -44 + j * 17, w = 34 * sin(((j + 1.4) / 7.4) * PI) + 8; [-1, 1, 0].forEach((s) => { const x = s * w * 0.6; c.beginPath(); c.moveTo(x - 18, y); c.quadraticCurveTo(x - 17, y + 22, x + s * 4, y + 34); c.quadraticCurveTo(x + 17, y + 22, x + 18, y); c.quadraticCurveTo(x, y - 13, x - 18, y); pt(c, s ? '#8fbf3c' : '#b7de5e', '#2f5a1c', 2.5); }); } P(c, [[0, -52], [3, -70]], null, '#5d8a2c', 6, true); });
const BG = (c) => { fill(c, DK); N(40, (i) => at(c, 960, 940, -PI + (i / 39) * PI, 1, () => P(c, [[0, 0], [1500, -26], [1500, 26]], i % 2 ? '#14332a' : '#0f241e'))); N(6, (i) => { c.beginPath(); c.arc(960, 940, 330 + i * 150, PI, 0); pt(c, null, al(GD, 0.55 - i * 0.06), i % 2 ? 3 : 9); }); [0, 1].forEach((s) => at(c, s ? W : 0, 0, 0, [s ? -1 : 1, 1], () => { N(5, (i) => R(c, 20 + i * 24, 60 + i * 50, 12, 1020, i % 2 ? GD : EM)); N(4, (i) => P(c, [[0, i * 30], [260 - i * 50, i * 30], [0, 290 - i * 40]], i % 2 ? DK : EM, GD, 3)); })); R(c, 0, 920, W, 160, EM); R(c, 0, 920, W, 10, GD); N(33, (i) => P(c, [[i * 60, 950], [i * 60 + 30, 1050], [i * 60 + 60, 950]], null, GD, 4, true)); R(c, 0, 1060, W, 8, GD); };
const ket = (c, x, s, t, ph) => at(c, x, 930, 0, s, () => { const g = LG(c, -230, 0, 230, 0, [0, '#5b2410'], [0.16, '#c5683a'], [0.3, '#ffd0a0'], [0.42, '#e08a54'], [0.7, '#a84a22'], [1, '#4a1a0a']); R(c, -44, -900, 88, 420, g); R(c, -56, -640, 112, 18, GD); M(c, [[-50, -480], [-90, -440], [-216, -350], [-236, -290], [236, -290], [216, -350], [90, -440], [50, -480]], g); R(c, -240, -300, 480, 26, GD, 6); P(c, [[-226, -274], [226, -274], [226, -60], [160, -10], [-160, -10], [-226, -60]], g); R(c, -232, -170, 464, 12, GD); N(15, (i) => C(c, -210 + i * 30, -287, 5, '#7a4a12')); R(c, -180, -14, 50, 20, GD); R(c, 130, -14, 50, 20, GD); const sh2 = fr(t + ph); R(c, -226, -274, 452, 260, LG(c, -300 + sh2 * 700, 0, -140 + sh2 * 700, 0, al('#fff3d8', 0), al('#fff3d8', 0.35), al('#fff3d8', 0))); C(c, 0, -226, 0, GD);
  // pintu + tolok
  C(c, -96, -372, 42, GD); C(c, -96, -372, 31, '#2a1008'); C(c, -96, -372, 31, al('#ffb24a', 0.35 + 0.3 * wave(t, 3, ph))); C(c, 90, -110, 40, '#fff3d8', GD, 9); at(c, 90, -110, -2.2 + 1.5 * (0.5 + 0.5 * wave(t, 2, ph)), 1, () => L(c, -6, 0, 27, 0, '#a8301a', 6)); N(7, (i) => at(c, 90, -110, 2.5 + i * 0.7, 1, () => L(c, 25, 0, 31, 0, DK, 3))); });
const DRAW = (c, t) => {
  [480, 960, 1440].forEach((x, i) => steam(c, x, i === 1 ? 120 : 250, t, 7, 260, 90, '#f4e6c8', 0.4, 2, i + 1));
  ket(c, 480, 0.82, t, 0.3); ket(c, 1440, 0.82, t, 0.6); ket(c, 960, 1.04, t, 0);
  HOP.forEach((d) => { const s = d.i % 2 ? 1 : -1, u = fr(d.a + t * (1 + (d.i % 2))), x = 960 + s * (lp(150, 330, d.b) + 30 * sin(TAU * (u + d.c))), y = -90 + u * 1260; put(c, hop, x, y, sin(TAU * (u * 2 + d.d)) * 0.6, 0.62 + d.e * 0.35); });
};
export const G0820BrewKettles = () => <Scene bg={BG} d={DRAW} />;
