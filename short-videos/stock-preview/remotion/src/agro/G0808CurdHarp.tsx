// @ts-nocheck
import React from 'react';
import {W, H, TAU, wave} from '../lib';
import {Scene, PI, sin, cos, atan2, fr, lp, ss, al, LG, RG, pt, P, C, E, R, clip, N, rn, fill} from './G0801CaneRollers';

/* gaya tanah liat: tong kuprum, harpa dawai memotong dadih */
const CX = 1130, CY = 560, RX = 560, RY = 300;
const CU = []; for (let j = -7; j <= 7; j++) for (let i = -9; i <= 9; i++) { const x = i * 62, y = j * 44; if ((x / (RX - 30)) ** 2 + (y / (RY - 22)) ** 2 < 0.93) CU.push({x, y, ...rn(1, i * 31 + j * 7 + 300)[0]}); }
CU.sort((a, b) => a.y - b.y);
const BG = (c) => { fill(c, LG(c, 0, 0, W, H, '#8fd0cb', '#4fa3a2')); N(40, (i) => { const r = rn(1, i)[0]; C(c, r.a * W, r.b * H, 60 + r.c * 120, al(r.d > 0.5 ? '#a4ddd6' : '#3f9291', 0.12)); }); E(c, CX + 20, 980, 700, 110, al('#1b5552', 0.5)); P(c, N(30, (i) => { const a = PI - (i / 29) * PI; return [CX + cos(a) * (600 - 60 * sin(a)), CY + 20 + sin(a) * 400]; }), LG(c, 530, 0, 1730, 0, '#8c3f1a', '#f0a063', '#d9743a', '#7a3212')); N(4, (i) => E(c, CX, CY + 90 + i * 78, 590 - i * i * 12, 300, null, al('#7a3212', 0.13), 10)); E(c, CX, CY, 612, 344, LG(c, 520, 220, 1740, 900, '#ffc592', '#c9642c', '#f2a468')); E(c, CX, CY, 576, 314, '#8c3f1a'); };
const DRAW = (c, t) => {
  clip(c, (c) => c.ellipse(CX, CY, 574, 312, 0, 0, TAU), () => { fill(c, RG(c, CX - 160, CY - 120, 640, '#f6f3c4', '#dfe3a0', '#b9c27a')); N(7, (i) => { const u = fr(i / 7 + t); E(c, CX, CY, 90 + u * 480, 50 + u * 262, null, al('#ffffff', 0.35 * sin(PI * u)), 7); });
    const a = t * TAU;
    CU.forEach((o) => { const ph = atan2(o.y / RY, o.x / RX), d = fr((a - ph) / TAU), cut = (1 - ss(0.72, 0.97, d)) * ss(0, 0.05, d), jig = 1 - 0.2 * cut, w = 31 * (1.03 - 0.17 * cut), h = 23 * (1.03 - 0.17 * cut), x = CX + o.x + cut * 7 * wave(t, 2, o.a), y = CY + o.y * 1 + cut * 5 * wave(t, 2, o.b), up = 10 + 9 * cut * (0.5 + o.c), r = lp(3, 13, cut); R(c, x - w, y - h + 9, w * 2, h * 2, al('#9aa158', 0.5 * cut), r + 2); R(c, x - w, y - h - up + 14, w * 2, h * 2 + up - 8, '#dccf9c', r); R(c, x - w, y - h - up, w * 2, h * 2, RG(c, x - w * 0.5, y - h - up, 60, '#fffdf2', '#f9efcf'), r); E(c, x - w * 0.4, y - h * 0.4 - up, 8, 4, al('#ffffff', 0.9)); });
    N(16, (i) => { const r = rn(1, 60 + i)[0], q = 0.94 + 0.03 * wave(t, 1, r.a), b = r.b * TAU; C(c, CX + cos(b) * 556 * q, CY + sin(b) * 300 * q, 5 + r.c * 7, al('#ffffff', 0.6)); }); });
  // harpa: bingkai kayu berputar pada paksi tengah
  const A2 = t * TAU, hx = cos(A2), hy = sin(A2) * 0.54; const q = (r, z) => [CX + hx * r, CY + hy * r - z]; const back = sin(A2) < 0;
  const wires = () => { N(15, (i) => { const r = 90 + i * 30; P(c, [q(r, 250), q(r, 8)], null, '#f4f7f8', 3.5, true); }); P(c, [q(60, 250), q(540, 250)], null, '#7a4320', 34, true); P(c, [q(60, 254), q(540, 254)], null, '#c98548', 20, true); P(c, [q(540, 250), q(540, 14)], null, '#7a4320', 24, true); P(c, [q(536, 250), q(536, 14)], null, '#c98548', 13, true); };
  if (back) wires(); P(c, [[CX, CY + 6], [CX, 40]], null, '#6d3a1a', 46, true); P(c, [[CX - 6, CY], [CX - 6, 40]], null, '#c98548', 26, true); C(c, CX, 290, 42, RG(c, CX - 14, 276, 60, '#ffd9b0', '#c96a34', '#7a3212')); if (!back) wires();
  c.beginPath(); c.ellipse(CX, CY, 594, 329, 0, 0.1, PI - 0.1); pt(c, null, al('#ffe0bd', 0.8), 10);
};
export const G0808CurdHarp = () => <Scene bg={BG} d={DRAW} />;
