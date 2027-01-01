// @ts-nocheck
import React from 'react';
import {W, H, TAU, pulse, wave, mulberry32} from '../lib';
import {Scene, PI, sin, cos, min, sqrt, fr, lp, mix, al, pal, LG, RG, pt, P, C, R, L, leaf, glow, grain, N, Sp, put, rn, band, fill, vig} from './G0801CaneRollers';

/* lukisan dramatik: bunga matahari di bawah awan berputar */
const CX = 1150, CY = 250, PF = rn(330, 5);
const FLO = Sp(150, 150, (c) => { N(2, (j) => N(17, (i) => leaf(c, 0, 0, (i / 17) * TAU + j * 0.18, 66 - j * 11, 11, j ? '#ffd83c' : '#e09a14', null))); C(c, 0, 0, 30, RG(c, -7, -9, 36, '#8a5a24', '#4a2a10', '#241206')); N(44, (i) => { const a = i * 2.4, q = sqrt(i / 44) * 27; C(c, cos(a) * q, sin(a) * q, 1.8, al('#d9a050', 0.7)); }); });
const SF = []; { const r = mulberry32(7); for (let j = 0; j < 17; j++) { const v = j / 16, y = 700 + v ** 1.6 * 400, s = 0.13 + v ** 1.4 * 1.1, n = Math.ceil(W / (104 * s)) + 1; for (let i = 0; i < n; i++) SF.push([(i + (j % 2) * 0.5 + (r() - 0.5) * 0.3) * 104 * s, y + (r() - 0.5) * 20 * s, s, r()]); } }
const BG = (c) => { fill(c, LG(c, 0, 0, 0, 700, '#0d1524', '#26374c', '#5f7480', '#e0c48a')); };
const DRAW = (c, t) => {
  const fl = pulse(t, 0.3, 0.008) + 0.7 * pulse(t, 0.33, 0.006) + pulse(t, 0.72, 0.008) * 0.9, fx = pulse(t, 0.72, 0.03) > 0.1 ? 700 : 1380;
  // superawan: cakera berlapis berputar
  PF.slice().sort((a, b) => a.b - b.b).forEach((d) => { const ly = d.b, a = d.a * TAU + TAU * t * 1, q = lp(300, 1000, d.c) * (1 - 0.56 * ly), x = CX + cos(a) * q, y = CY - 190 + ly * 400 + sin(a) * q * 0.14, z = lp(150, 84, ly), b = 0.5 + 0.5 * sin(a); const k = mix(pal(['#2b3b50', '#4a5c70', '#7f8f98'], 0.25 + 0.5 * d.d + 0.3 * (1 - ly) * (1 - b)), '#dfe8ff', fl * 0.6 * Math.exp(-(((x - fx) / 420) ** 2))); c.save(); c.translate(x, y); c.scale(1.5, 0.62); C(c, 0, 0, z, RG(c, 0, -z * 0.2, z, al(k, 0.62), al(k, 0.34), al(k, 0))); c.restore(); });
  N(9, (i) => { c.setLineDash([180 + i * 20, 120]); c.lineDashOffset = -t * (300 + i * 20) * 2; c.beginPath(); c.ellipse(CX, CY + 20 + i * 24, 820 - i * 68, 100 - i * 7, 0, 0.1, PI - 0.1); pt(c, null, al(i % 2 ? '#8fa0aa' : '#142030', 0.1), 22); c.setLineDash([]); });
  // tirai hujan
  P(c, [[330, 470], [690, 500], [560, 700], [230, 700]], LG(c, 230, 0, 690, 0, al('#8fa0aa', 0), al('#a8b6bc', 0.5), al('#8fa0aa', 0))); rn(90, 3).forEach((d) => { const u = fr(d.a + t * 7), x = 360 + d.b * 290 - u * 90, y = 480 + u * 220; L(c, x, y, x - 9, y + 26, al('#dfe6ea', 0.5), 1.8); });
  if (fl > 0.02) { const p = [[fx, 430]]; const r = mulberry32(fx); N(9, (i) => p.push([fx + (r() - 0.5) * 120 + i * 6, 430 + (i + 1) * 30])); [[13, 0.2], [5, 0.9]].forEach(([w, a]) => P(c, p, null, al('#eef3ff', a * min(1, fl)), w, true)); P(c, [p[4], [p[4][0] + 60, p[4][1] + 50], [p[4][0] + 76, p[4][1] + 110]], null, al('#eef3ff', 0.7 * min(1, fl)), 3.5, true); glow(c, fx, 520, 420, '#cfdcff', 0.4 * min(1, fl)); }
  band(c, (x) => 690 + 5 * sin(x / 90), '#3a4420', H); SF.forEach(([x, y, s, r]) => { const g = 0.34 + 0.2 * sin(TAU * 3 * t - x / 300 + y / 400) + 0.05 * wave(t, 7, r), tx = x + g * 78 * s, ty = y - 84 * s + g * 20 * s; if (s > 0.3) { c.beginPath(); c.moveTo(x, y + 90 * s); c.quadraticCurveTo(x, y, tx, ty); pt(c, null, '#4a6a24', 9 * s); leaf(c, x + 2, y + 24 * s, 0.1 + g * 0.5, 74 * s, 21 * s, '#5f8430', '#a8bc5a'); leaf(c, x + 1, y + 44 * s, PI - 0.5 + g, 54 * s, 17 * s, '#47691f'); } put(c, FLO, tx, ty, g * 0.8 + r, s * 0.96, s * 0.84); });
  if (fl > 0.02) R(c, 0, 0, W, H, al('#dfe8ff', 0.1 * min(1, fl)));
  rn(40, 6).forEach((d) => { const u = fr(d.a + t * 3), x = -60 + u * (W + 120), y = 560 + d.b * 460 + 30 * sin(u * 12 + d.c * 6); leaf(c, x, y, u * 18 + d.d * 6, 15 + d.e * 12, 5, '#f2b81e'); });
};
const FG = (c) => { vig(c, 0.5, '#060a14'); grain(c, 0.13, 3); };
export const G0929SteppeStorm = () => <Scene bg={BG} d={DRAW} fg={FG} />;
