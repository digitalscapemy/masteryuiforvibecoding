// @ts-nocheck
import React from 'react';
import {TAU, wave} from '../lib';
import {Scene, PI, sin, cos, fr, lp, ss, mix, al, RG, pt, P, C, E, R, at, clip, N, rn, fill} from './G0801CaneRollers';

/* infografik bulat: petak soya dibasuh, minyak menitis */
const CX = 960, CY = 540, n = 12;
const BG = (c) => { fill(c, '#fbf7e6'); N(4, (k) => { const s = k < 2 ? -1 : 1, v = k % 2 ? -1 : 1; }); C(c, CX, CY, 520, '#f1e7b8'); C(c, CX, CY, 486, '#ffffff'); N(72, (i) => at(c, CX, CY, (i / 72) * TAU, 1, () => R(c, 496, -3, i % 6 ? 12 : 22, 6, '#8a9a2c', 3))); };
const DRAW = (c, t) => {
  const rot = t * TAU; for (let i = 0; i < n; i++) { const a0 = (i / n) * TAU + rot, a1 = a0 + TAU / n, m = (a0 + a1) / 2, p = fr(m / TAU + 0.25), oil = ss(0.04, 0.1, p) * (1 - p * 0.95), empty = ss(0.86, 0.9, p) * (1 - ss(0.97, 1, p)); c.beginPath(); c.arc(CX, CY, 452, a0 + 0.02, a1 - 0.02); c.arc(CX, CY, 212, a1 - 0.04, a0 + 0.04, true); c.closePath(); pt(c, mix(mix('#f3e6a0', '#f0b81e', oil), '#fdfaf0', empty), '#7c8a22', 8);
    clip(c, (c) => { c.arc(CX, CY, 446, a0 + 0.03, a1 - 0.03); c.arc(CX, CY, 218, a1 - 0.05, a0 + 0.05, true); }, () => { if (empty < 0.98) rn(46, i + 1).forEach((d) => { const r = 226 + d.a * 214, b = lp(a0 + 0.04, a1 - 0.04, d.b); at(c, CX + cos(b) * r, CY + sin(b) * r, d.c * 6, 1 - empty, () => { E(c, 0, 0, 14, 9, mix('#d9c05a', '#c98a10', oil)); E(c, -2, -2, 10, 5, mix('#fbeeb0', '#ffd75a', oil)); }); }); }); }
  // muncung pelarut (pegun)
  N(5, (k) => { const a = -PI / 2 + 0.28 + k * 0.42; at(c, CX, CY, a, 1, () => { R(c, 470, -30, 56, 60, '#3fa0c8', 12); R(c, 440, -16, 40, 32, '#2b7a9c', 8); N(5, (j) => { const u = fr(t * 8 + j / 5 + k * 0.2); C(c, 436 - u * 60, (j - 2) * 15 * (0.6 + u), 6 * (1 - u * 0.6), al('#58bfe6', 1 - u * 0.7)); }); }); });
  // dulang tengah: minyak menitis & bertakung
  C(c, CX, CY, 186, '#7c8a22'); C(c, CX, CY, 172, RG(c, CX - 50, CY - 60, 230, '#fff0a0', '#f6c42c', '#d99410')); N(4, (i) => { const u = fr(i / 4 + t * 2); C(c, CX, CY, 20 + u * 148, null, al('#ffffff', 0.6 * sin(PI * u)), 7); }); N(12, (i) => { const a = (i / 12) * TAU, u = fr(t * 4 + i * 0.29), r = lp(208, 130, u); at(c, CX + cos(a) * r, CY + sin(a) * r, a + PI / 2, 1, () => { c.beginPath(); c.moveTo(0, -20); c.quadraticCurveTo(17, 6, 0, 14); c.quadraticCurveTo(-17, 6, 0, -20); pt(c, al('#e0a010', 1 - u * 0.5)); }); });
  at(c, CX, CY, 0, 1 + 0.03 * wave(t, 2), () => { c.beginPath(); c.moveTo(0, -84); c.bezierCurveTo(56, -14, 66, 20, 0, 58); c.bezierCurveTo(-66, 20, -56, -14, 0, -84); pt(c, '#ffffff'); c.beginPath(); c.moveTo(0, -60); c.bezierCurveTo(40, -8, 46, 14, 0, 42); c.bezierCurveTo(-46, 14, -40, -8, 0, -60); pt(c, '#f0b81e'); E(c, -14, 4, 7, 15, '#fff3b8', null, 0, 0.3); });
  // anak panah arah & hampas keluar
  at(c, CX, CY, rot, 1, () => N(3, (i) => at(c, 0, 0, (i / 3) * TAU, 1, () => { P(c, [[520, -30], [556, 0], [520, 30], [508, 0]].map(([r, y]) => [r - 540, y]).map(([x, y]) => [0 - y * 0 + 0, 0]), null); })));
  const ea = -PI / 2 + TAU * 0.9; rn(26, 6).forEach((d) => { const u = fr(d.a + t * 3), r = 470 + u * 380; E(c, CX + cos(ea + (d.b - 0.5) * 0.2) * r, CY + sin(ea + (d.b - 0.5) * 0.2) * r + u * u * 150, 13, 8, al('#cbb45a', 1 - u * u), null, 0, d.c * 6 + u * 6); });
};
export const G0829SoyExtractor = () => <Scene bg={BG} d={DRAW} />;
