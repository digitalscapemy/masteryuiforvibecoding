// @ts-nocheck
import React from 'react';
import {W, H, TAU} from '../lib';
import {Scene, sin, cos, sqrt, fr, lp, ss, mix, al, LG, RG, pt, P, C, E, R, L, at, N, shadow, rn, fill} from './G0801CaneRollers';

/* bakul emparan dari atas: hablur berputar, perang -> putih, molases terpercik ke dinding luar */
const CX = 1120, CY = 560, G = rn(5200, 2), DR = rn(150, 8);
const BG = (c) => { fill(c, LG(c, 0, 0, W, H, '#f4ead9', '#d9c3a3')); N(7, (i) => L(c, -100 + i * 340, 0, -400 + i * 340, H, al('#b79b74', 0.25), 3)); shadow(c, al('#3a2413', 0.5), 50, -24, 34, () => C(c, CX, CY, 500, '#56646b')); C(c, CX, CY, 500, RG(c, CX - 140, CY - 180, 760, '#e6eef1', '#8fa1a9', '#4a5a62')); C(c, CX, CY, 462, RG(c, CX, CY, 462, '#3a1d0c', [0.86, '#3a1d0c'], [1, '#6d3a17'])); N(24, (i) => { const a = (i / 24) * TAU; C(c, CX + cos(a) * 481, CY + sin(a) * 481, 8, '#36454c'); C(c, CX + cos(a) * 481 - 2, CY + sin(a) * 481 - 2, 4, '#dfe8eb'); }); };
const DRAW = (c, t) => {
  // molases melekat pada dinding luar
  c.beginPath(); N(181, (i) => { const a = (i / 180) * TAU, r = 428 + 9 * sin(a * 9 - TAU * t * 2) + 6 * sin(a * 14 + TAU * t * 3); i ? c.lineTo(CX + cos(a) * r, CY + sin(a) * r) : c.moveTo(CX + cos(a) * r, CY + sin(a) * r); }); c.arc(CX, CY, 462, TAU, 0, true); pt(c, '#8a4a18');
  N(30, (i) => { const a = (i / 30) * TAU + t * TAU, q = 448; C(c, CX + cos(a) * q, CY + sin(a) * q, 5, al('#f2b45a', 0.6)); });
  DR.forEach((d) => { const u = fr(d.a + t * (4 + (d.i % 3))), r = lp(366, 440, u), a = d.b * TAU + u * 0.5; E(c, CX + cos(a) * r, CY + sin(a) * r, 11, 4.5, '#b9692a', null, 0, a + 0.9); });
  C(c, CX, CY, 372, '#b8c6cc'); C(c, CX, CY, 360, '#8d5322');
  const rot = t * TAU * 2, wash = fr(t) * TAU;
  // hablur: warna ikut sektor basuhan yang berputar (putih selepas semburan, perang semula bila diisi)
  for (const g of G) { const r = 178 + 178 * sqrt(g.a), a0 = g.b * TAU, a = a0 + rot, k = fr((a0 - wash) / TAU), w = ss(0.02, 0.35, k) * (1 - ss(0.8, 0.98, k)), x = CX + cos(a) * r, y = CY + sin(a) * r, s = 4 + g.c * 6, col = mix(g.d > 0.5 ? '#9a5d2a' : '#7c4519', g.d > 0.6 ? '#ffffff' : '#efe4d2', w); at(c, x, y, g.e * 6 + rot, 1, () => { c.fillStyle = col; c.fillRect(-s / 2, -s / 2, s, s * 0.8); c.fillStyle = al('#ffffff', 0.35 + 0.4 * w); c.fillRect(-s / 2, -s / 2, s * 0.5, s * 0.3); }); }
  // slot bakul berputar
  at(c, CX, CY, rot, 1, () => { N(60, (i) => at(c, 0, 0, (i / 60) * TAU, 1, () => R(c, 358, -7, 12, 14, '#4c5c64', 3))); N(3, (i) => at(c, 0, 0, (i / 3) * TAU, 1, () => { R(c, 60, -17, 130, 34, LG(c, 0, -17, 0, 17, '#eef4f6', '#7f929b'), 8); })); C(c, 0, 0, 92, RG(c, -26, -34, 130, '#ffffff', '#a7b8bf', '#51626a')); N(6, (i) => C(c, cos((i / 6) * TAU) * 62, sin((i / 6) * TAU) * 62, 9, '#33434b')); C(c, 0, 0, 34, '#e0902f'); C(c, -8, -9, 14, '#ffdca0'); });
  c.beginPath(); c.arc(CX, CY, 178, 0, TAU); pt(c, null, al('#4a2409', 0.35), 8);
  // lengan semburan air
  at(c, CX, CY, wash + rot, 1, () => { N(9, (i) => { const u = fr(i / 9 + t * 6); L(c, 190 + i * 18, 0, 190 + i * 18 + 8, 30 + u * 40, al('#d6f1ff', 0.8 * (1 - u)), 5); }); R(c, 84, -10, 268, 18, LG(c, 0, -10, 0, 8, '#ffffff', '#6aa6c0'), 9); });
  P(c, [[CX + 300, CY - 372], [CX + 372, CY - 300], [CX + 240, CY - 250]], al('#ffffff', 0.12));
};
export const G0802SugarCentrifuge = () => <Scene bg={BG} d={DRAW} />;
