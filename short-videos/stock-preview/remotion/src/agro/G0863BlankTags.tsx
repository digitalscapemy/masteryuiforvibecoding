// @ts-nocheck
import React from 'react';
import {W, H, TAU, wave, mulberry32} from '../lib';
import {Scene, sin, cos, abs, sh, al, LG, P, M, C, R, L, at, N, shadow, Sp, put, fill} from './G0801CaneRollers';

/* kolaj kertas: tag kraf kosong pada lada benggala */
const KP = '#c99a66';
const PEP = [[1130, 560, '#f2b81e', 1.25], [1560, 610, '#d8342a', 1.3], [770, 690, '#5f9f3a', 1.0]];
const pp = [[-20, -170], [-110, -190], [-176, -120], [-172, 10], [-130, 140], [-70, 196], [-26, 176], [20, 198], [80, 184], [140, 120], [176, 0], [170, -120], [110, -186], [30, -168]];
const pepS = PEP.map(([, , k], n) => Sp(520, 620, (c) => { c.translate(0, 30); shadow(c, al('#4a2f1a', 0.4), 20, 12, 18, () => M(c, pp, k)); M(c, pp, k); [[-118, 74, -0.1], [0, 86, 0], [116, 74, 0.1]].forEach(([x, w, a], i) => shadow(c, al('#2c1a0c', 0.3), 10, 4, 4, () => at(c, x, 10, a, 1, () => M(c, [[-w * 0.5, -150], [0, -190], [w * 0.5, -150], [w * 0.62, 0], [w * 0.4, 140], [0, 180], [-w * 0.4, 140], [-w * 0.62, 0]], sh(k, [0.1, 0.02, -0.12][i]))))); M(c, [[-130, -110], [-104, -140], [-96, -40], [-118, 40]], al('#ffffff', 0.55)); shadow(c, al('#2c1a0c', 0.35), 10, 4, 6, () => { M(c, [[-84, -176], [-40, -214], [-16, -208], [-24, -290], [18, -300], [16, -210], [50, -210], [90, -170], [40, -150], [0, -172], [-44, -148]], '#3f7a2c'); }); M(c, [[-16, -208], [-24, -290], [18, -300], [8, -212]], '#5f9f3a'); const r = mulberry32(n); N(120, () => { const x = (r() - 0.5) * 330, y = (r() - 0.5) * 350; L(c, x, y, x + 5, y + 2, al('#ffffff', 0.12), 2); }); }));
const BG = (c) => { fill(c, '#f7dc9a'); const r = mulberry32(5); [['#f3cf7c', 0, 700, W, 400], ['#fbe8bd', 0, 0, W, 180]].forEach(([k, x, y, w, h]) => shadow(c, al('#8a5a1a', 0.25), 16, 0, -4, () => P(c, [[x, y], ...N(25, (i) => [x + i * 80, y + 14 * sin(i * 2.1)]), [x + w, y + h], [x, y + h]], k))); shadow(c, al('#8a5a1a', 0.3), 12, 4, 8, () => R(c, 90, 210, 420, 560, '#fdf3dd')); N(900, () => { const x = r() * W, y = r() * H; L(c, x, y, x + 6 + r() * 12, y + (r() - 0.5) * 5, al(r() > 0.5 ? '#ffffff' : '#b8862c', 0.16), 1.6); }); R(c, 0, 26, W, 22, '#8a5f3a'); };
const DRAW = (c, t) => {
  PEP.slice().reverse().forEach(([x, y, k, s], j) => { const n = 2 - j, sw = 0.045 * wave(t, 2, n * 0.23); const top = y - 300 * s * 1 - 10; at(c, x, 40, sw, 1, () => { L(c, 0, 0, 0, y - 40 - 262 * s, '#8a5f3a', 5); put(c, pepS[n], 0, y - 40, 0.03 * wave(t, 2, n * 0.23 + 0.1), s);
    // tag: pusing (lebar cos) dan berayun
    const a = 0.16 * wave(t, 2, n * 0.3 + 0.2), fl = cos(TAU * (t + n * 0.2)), ax = -6 * s, ay = y - 40 - 196 * s; at(c, ax, ay, -sw + a, 1, () => { P(c, [[0, 0], [14, 52], [0, 108]], null, '#fff6e0', 5, true); at(c, 0, 108, 0, [(0.3 + 0.7 * abs(fl)) * s, s], () => { const tg = [[0, -14], [56, 30], [56, 220], [-56, 220], [-56, 30]]; shadow(c, al('#4a2f1a', 0.45), 14, 8, 12, () => P(c, tg, fl > 0 ? KP : '#b98552')); P(c, tg, fl > 0 ? LG(c, -56, 0, 56, 220, '#dcb07a', KP, '#b98552') : '#b98552'); const r = mulberry32(3); N(70, () => { const q = (r() - 0.5) * 100, v = 40 + r() * 170; L(c, q, v, q + 7, v + 2, al(r() > 0.5 ? '#8a5f34' : '#f0d2a0', 0.4), 1.8); }); R(c, -44, 42, 88, 166, null, 4, al('#ffffff', 0.55), 3); C(c, 0, 22, 12, '#fff6e0', '#8a5f34', 4); C(c, 0, 22, 5, '#6b4423'); }); }); }); });
};
export const G0863BlankTags = () => <Scene bg={BG} d={DRAW} />;
