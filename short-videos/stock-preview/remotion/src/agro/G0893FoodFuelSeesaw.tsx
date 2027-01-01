// @ts-nocheck
import React from 'react';
import {W, H, TAU} from '../lib';
import {Scene, PI, sin, min, max, fr, lp, pt, P, M, C, E, R, at, clip, grain, N, fill} from './G0801CaneRollers';

/* konstruktivis: jagung lawan tong bahan api */
const RD = '#d5281e', BK = '#171310', CR = '#f0e3c8', YE = '#f0b41f';
const BG = (c) => { fill(c, CR); P(c, [[0, 0], [1180, 0], [0, 900]], RD); C(c, 1520, 330, 250, BK); C(c, 1520, 330, 205, CR); C(c, 1520, 330, 160, RD); N(9, (i) => at(c, 960, 860, -PI / 2 + (i - 4) * 0.14, 1, () => P(c, [[300, -7], [1300, -24 + (i % 2) * 8], [1300, 24 - (i % 2) * 8], [300, 7]], i % 2 ? BK : YE))); P(c, [[0, 930], [W, 850], [W, H], [0, H]], BK); P(c, [[0, 1010], [W, 930], [W, 956], [0, 1036]], RD); [[70, 60, 260], [70, 110, 180], [70, 160, 220]].forEach(([x, y, w]) => R(c, x, y, w, 24, CR)); };
const DRAW = (c, t) => {
  const a = 0.19 * sin(TAU * t) + 0.02 * sin(TAU * 3 * t), px = 960, py = 740;
  N(2, (i) => at(c, 1520, 330, t * TAU * (i ? -1 : 1), 1, () => N(8, (k) => at(c, 0, 0, (k / 8) * TAU, 1, () => R(c, i ? 256 : 172, -13, i ? 52 : 26, 26, i ? RD : CR)))));
  P(c, [[px, py - 10], [px + 150, 900], [px - 150, 906]], RD, BK, 12); P(c, [[px, py - 10], [px + 150, 900], [px, 903]], '#a81c14'); C(c, px, py, 30, CR, BK, 12);
  at(c, px, py, a, 1, () => { P(c, [[-720, -26], [720, -26], [720, 20], [-720, 20]], BK); R(c, -700, -16, 1400, 12, YE); N(12, (i) => R(c, -660 + i * 118, 4, 60, 8, CR));
    const hopA = max(0, sin(TAU * t + PI * 0.55)) ** 6 * 46, hopB = max(0, -sin(TAU * t + PI * 0.55)) ** 6 * 46;
    // jagung
    at(c, -470, -30 - hopB, -0.04, 1, () => { const bd = [[0, -560], [66, -500], [104, -360], [108, -180], [70, 0], [-70, 0], [-108, -180], [-104, -360], [-66, -500]]; M(c, bd, YE, BK, 12); clip(c, (c) => { c.ellipse(0, -270, 104, 286, 0, 0, TAU); }, () => { N(17, (j) => N(6, (i) => R(c, -100 + i * 35, -556 + j * 34, 28, 28, (i + j) % 7 === 0 ? CR : i > 3 ? '#d08f0e' : '#ffd25a', 7))); }); M(c, [[-14, 6], [-150, -60], [-196, -300], [-120, -210], [-60, -60]], BK); M(c, [[14, 6], [150, -60], [196, -300], [120, -210], [60, -60]], BK); M(c, [[-20, 0], [-132, -66], [-172, -240], [-110, -170], [-60, -50]], CR); M(c, [[20, 0], [132, -66], [172, -240], [110, -170], [60, -50]], RD); });
    // tong
    at(c, 480, -30 - hopA, 0.02, 1, () => { R(c, -140, -380, 280, 380, RD, 8, BK, 12); R(c, 20, -374, 114, 368, '#a81c14'); E(c, 0, -380, 140, 38, '#e8503f', BK, 11); E(c, 50, -384, 22, 9, BK); [-262, -130].forEach((y) => { R(c, -152, y - 13, 304, 26, BK, 6); R(c, -140, y - 6, 280, 9, CR); }); c.beginPath(); c.moveTo(0, -232); c.bezierCurveTo(46, -172, 54, -152, 0, -148); c.bezierCurveTo(-54, -152, -46, -172, 0, -232); pt(c, BK); E(c, -12, -166, 7, 12, CR); }); });
  // biji dan titisan melompat berselang
  N(8, (i) => { const u = fr(t * 2 + i / 8), L1 = i % 2, x = L1 ? lp(620, 1310, u) : lp(1310, 620, u), y = 520 - 380 * sin(PI * u) + (i % 4) * 14, s = min(1, u * 8, (1 - u) * 8); at(c, x, y, u * 7 * (L1 ? 1 : -1), s, () => { if (L1) M(c, [[-20, 16], [-22, -12], [0, -26], [22, -12], [20, 16], [0, 24]], YE, BK, 7); else { c.beginPath(); c.moveTo(0, -36); c.bezierCurveTo(24, -4, 28, 20, 0, 24); c.bezierCurveTo(-28, 20, -24, -4, 0, -36); pt(c, BK, CR, 5); } }); });
};
const FG = (c) => grain(c, 0.26, 7);
export const G0893FoodFuelSeesaw = () => <Scene bg={BG} d={DRAW} fg={FG} />;
