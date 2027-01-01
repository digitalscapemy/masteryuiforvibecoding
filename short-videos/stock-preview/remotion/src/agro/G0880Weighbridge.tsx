// @ts-nocheck
import React from 'react';
import {W, H, TAU, wave} from '../lib';
import {Scene, PI, sin, cos, fr, lp, ss, al, LG, pt, P, M, C, R, L, at, N, rn, fill} from './G0801CaneRollers';

/* pelan biru: lori kentang atas jambatan timbang */
const BL = '#1450a8', WT = '#eaf4ff';
const sl = (c, p, w = 4, open = true, f) => P(c, p, f, WT, w, open);
const BG = (c) => { fill(c, LG(c, 0, 0, W, H, '#1d62c0', BL, '#0d3c86')); N(97, (i) => L(c, i * 20, 0, i * 20, H, al(WT, i % 5 ? 0.06 : 0.16), 1.5)); N(55, (i) => L(c, 0, i * 20, W, i * 20, al(WT, i % 5 ? 0.06 : 0.16), 1.5)); R(c, 40, 40, W - 80, H - 80, null, 0, al(WT, 0.7), 4); L(c, 40, 800, 430, 800, WT, 6); L(c, 1410, 800, W - 40, 800, WT, 6); sl(c, [[430, 800], [470, 940], [1370, 940], [1410, 800]], 5); N(46, (i) => { L(c, 60 + i * 8, 804, 50 + i * 8, 822, al(WT, 0.5), 2); }); N(56, (i) => L(c, 1420 + i * 8, 804, 1410 + i * 8, 822, al(WT, 0.5), 2)); N(4, (i) => { const x = 540 + i * 250; sl(c, [[x - 24, 940], [x - 24, 890], [x + 24, 890], [x + 24, 940]], 4); }); // garis dimensi
  L(c, 430, 1000, 1410, 1000, WT, 3); [[430, 1], [1410, -1]].forEach(([x, d]) => { L(c, x, 960, x, 1016, WT, 3); P(c, [[x, 1000], [x + d * 26, 990], [x + d * 26, 1010]], WT); }); };
const DRAW = (c, t) => {
  const u = fr(t + 0.42), x = u < 0.4 ? lp(-700, 920, 1 - (1 - u / 0.4) ** 2.2) : u < 0.62 ? 920 : lp(920, 2700, ((u - 0.62) / 0.38) ** 2), ld = ss(500, 860, x) * (1 - ss(1000, 1400, x)), dy = 20 * ld + 2 * ld * wave(t, 12) * (1 - ss(0.4, 0.5, u));
  // plat
  R(c, 440, 800 + dy, 960, 30, al(WT, 0.2), 0, WT, 5); N(4, (i) => { const X = 540 + i * 250, h = 60 - dy; P(c, N(9, (k) => [X + (k % 2 ? 15 : -15), 830 + dy + (k / 8) * h]), null, WT, 4, true); L(c, X - 22, 832 + dy, X + 22, 832 + dy, WT, 6); });
  // lori
  const ang = (x - 920); at(c, x, 800 + dy * ss(440, 560, x) * (1 - ss(1300, 1420, x)), 0, 1, () => { sl(c, [[-360, -80], [-380, -300], [170, -300], [150, -80]], 5, false, al(WT, 0.12)); N(6, (i) => L(c, -290 + i * 80, -296, -285 + i * 77, -84, al(WT, 0.7), 3)); rn(40, 3).forEach((d) => { const q = d.a * 2 - 1, X = -105 + q * 250, Y = -306 - d.b * 76 * (1 - q * q); M(c, N(8, (k) => [X + cos(k * 0.785) * (32 + 5 * sin(k * 3 + d.i)), Y + sin(k * 0.785) * 22]), '#2a66bd', WT, 3); C(c, X + 8, Y - 4, 2, WT); }); sl(c, [[200, -80], [200, -260], [300, -260], [360, -170], [384, -160], [384, -80]], 5, false, al(WT, 0.12)); sl(c, [[222, -170], [222, -238], [290, -238], [334, -170]], 4, false); R(c, -370, -80, 756, 22, al(WT, 0.2), 0, WT, 4); [-280, -170, 290].forEach((w) => { C(c, w, -48, 48, '#1450a8', WT, 6); C(c, w, -48, 28, null, WT, 3.5); at(c, w, -48, x / 48, 1, () => N(6, (i) => L(c, 0, 0, cos(i * TAU / 6) * 28, sin(i * TAU / 6) * 28, WT, 3))); }); });
  // tolok besar
  const gx = 1640, gy = 340; C(c, gx, gy, 190, al('#0d3c86', 0.85), WT, 6); C(c, gx, gy, 170, null, al(WT, 0.5), 2.5); N(25, (i) => { const a = PI * 0.75 + (i / 24) * PI * 1.5; L(c, gx + cos(a) * (i % 4 ? 148 : 132), gy + sin(a) * (i % 4 ? 148 : 132), gx + cos(a) * 166, gy + sin(a) * 166, WT, i % 4 ? 3 : 6); }); c.beginPath(); c.arc(gx, gy, 112, PI * 0.75, PI * (0.75 + 1.12 * ld)); pt(c, null, '#ffd24a', 15); const a = PI * (0.75 + 1.12 * ld) + 0.05 * ld * sin(t * TAU * 12) * (1 - ss(0.42, 0.55, u)); P(c, [[gx - sin(a) * -10, gy - cos(a) * 10], [gx + cos(a) * 138, gy + sin(a) * 138], [gx + sin(a) * -10, gy + cos(a) * 10]], '#ffd24a'); C(c, gx, gy, 17, WT); P(c, [[gx - 130, gy + 138], [1380, 620], [1380, 880]], null, al(WT, 0.6), 4, true); c.setLineDash([12, 12]); c.lineDashOffset = -t * 24 * 8; P(c, [[1380, 880], [1380, 620], [gx - 130, gy + 138]], null, '#ffd24a', 4, true); c.setLineDash([]);
  // palang
  const op = ss(0.5, 0.6, u) * (1 - ss(0.86, 0.96, u)); sl(c, [[1480, 800], [1480, 640], [1530, 640], [1530, 800]], 5, false, al(WT, 0.15)); at(c, 1505, 664, -1.2 * op, 1, () => { R(c, 0, -10, 340, 20, '#1450a8', 4, WT, 4); N(8, (i) => i % 2 && R(c, 10 + i * 40, -10, 40, 20, al('#ffd24a', 0.9))); C(c, 0, 0, 16, WT); });
};
export const G0880Weighbridge = () => <Scene bg={BG} d={DRAW} />;
