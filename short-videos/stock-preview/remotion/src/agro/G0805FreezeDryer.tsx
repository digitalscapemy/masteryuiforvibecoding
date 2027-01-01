// @ts-nocheck
import React from 'react';
import {W, H, TAU, wave} from '../lib';
import {Scene, PI, sin, cos, abs, max, fr, lp, ss, mix, al, LG, RG, pt, C, E, R, L, at, N, rn, fill} from './G0801CaneRollers';

/* neon: ruang vakum, strawberi berlapis frost, wap ke gegelung */
const ST = N(3, (r) => N(5, (q) => ({x: 760 + q * 158, y: 388 + r * 218, r, q, i: r * 5 + q}))).flat(), V = rn(170, 6), SD = rn(14, 3);
const nl = (c, f, k, w = 5) => { c.save(); [[w * 5, 0.09], [w * 2.6, 0.2], [w, 1]].forEach(([q, a]) => { c.strokeStyle = al(k, a); c.lineWidth = q; c.beginPath(); f(c); c.stroke(); }); c.strokeStyle = al('#ffffff', 0.75); c.lineWidth = w * 0.32; c.beginPath(); f(c); c.stroke(); c.restore(); };
const BG = (c) => { fill(c, RG(c, 1080, 560, 1200, '#1a1040', '#0b0722', '#04030f')); c.strokeStyle = al('#4a3ab0', 0.14); c.lineWidth = 2; N(30, (i) => L(c, i * 66, 0, i * 66, H, al('#4a3ab0', 0.12), 2)); N(18, (i) => L(c, 0, i * 62, W, i * 62, al('#4a3ab0', 0.12), 2)); nl(c, (c) => c.roundRect(640, 130, 1130, 820, 150), '#35e0ff', 7); nl(c, (c) => c.roundRect(674, 164, 1062, 752, 120), '#2a6dff', 3); N(12, (i) => { const a = (i / 12) * TAU; }); N(3, (r) => nl(c, (c) => { c.moveTo(690, 452 + r * 218); c.lineTo(1510, 452 + r * 218); }, '#ff3fb4', 5)); nl(c, (c) => { c.moveTo(760, 950); c.lineTo(730, 1030); c.moveTo(1650, 950); c.lineTo(1680, 1030); }, '#35e0ff', 6); nl(c, (c) => { c.moveTo(0, 1032); c.lineTo(W, 1032); }, '#5a3cff', 4); };
const DRAW = (c, t) => {
  N(3, (r) => { const a = 0.35 + 0.25 * wave(t, 2, r * 0.33); R(c, 690, 452 + r * 218, 820, 46, LG(c, 0, 452 + r * 218, 0, 498 + r * 218, al('#ff3fb4', a), al('#ff3fb4', 0))); });
  ST.forEach((s) => { const p = fr(t - s.q * 0.07 - s.r * 0.11), fz = ss(0.08, 0.45, p) * (1 - ss(0.82, 0.97, p)), k = mix('#ff3b5c', '#bfeaff', fz * 0.75); at(c, s.x, s.y, 0.06 * wave(t, 1, s.i * 0.13), 1.02, () => { const d = (c) => { c.moveTo(0, 56); c.bezierCurveTo(-34, 40, -62, -2, -44, -30); c.bezierCurveTo(-28, -50, 28, -50, 44, -30); c.bezierCurveTo(62, -2, 34, 40, 0, 56); }; c.beginPath(); d(c); pt(c, al(k, 0.16 + 0.1 * fz)); nl(c, d, k, 4.5); nl(c, (c) => N(5, (i) => { const a = -PI / 2 + (i - 2) * 0.55; c.moveTo(0, -42); c.lineTo(cos(a) * 34, -42 + sin(a) * 26); }), mix('#54ff8a', '#bff7e2', fz), 3.5); SD.slice(0, 11).forEach((d) => { const X = (d.a - 0.5) * 66, Y = -22 + d.b * 56; if (abs(X) < 42 - max(0, Y) * 0.75) E(c, X, Y, 2.2, 4, mix('#ffe27a', '#ffffff', fz)); }); if (fz > 0.05) N(6, (i) => at(c, 0, 4, (i / 6) * TAU, fz, () => { L(c, 0, 0, 0, -26, al('#e6fbff', 0.85), 2.5); L(c, 0, -15, 7, -22, al('#e6fbff', 0.85), 2); L(c, 0, -15, -7, -22, al('#e6fbff', 0.85), 2); })); }); });
  // wap ke gegelung
  V.forEach((d) => { const s = ST[d.i % 15], u = fr(d.a + t * (1 + (d.i % 2))), e = u * u, x = lp(s.x + (d.b - 0.5) * 70, 1600, e), y = lp(s.y - 10, 220 + d.c * 620, e) - sin(u * PI) * 70 * d.d + 14 * sin(TAU * (u * 3 + d.e)); const a = sin(PI * u); C(c, x, y, 12, RG(c, x, y, 12, al('#8ff0ff', 0.55 * a), al('#8ff0ff', 0))); C(c, x, y, 3.2, al('#e8fdff', a)); });
  nl(c, (c) => { N(121, (i) => { const u = i / 120, x = 1610 + 52 * sin(u * TAU * 8), y = 232 + u * 610; i ? c.lineTo(x, y) : c.moveTo(x, y); }); }, '#4fb0ff', 9);
  N(34, (i) => { const u = (i + 0.5) / 34, x = 1610 + 52 * sin(u * TAU * 8), y = 232 + u * 610, g = 0.6 + 0.4 * wave(t, 2, i * 0.19); N(6, (j) => L(c, x, y, x + cos(j * 1.047 + i) * 17 * g, y + sin(j * 1.047 + i) * 17 * g, al('#dff8ff', 0.8), 2.4)); });
  // tolok vakum
  nl(c, (c) => c.arc(1690, 84, 52, 0, TAU), '#ffb02e', 4); const a = -2.3 + 1.1 * (1 + wave(t, 1, 0.75)); nl(c, (c) => { c.moveTo(1690, 84); c.lineTo(1690 + cos(a) * 36, 84 + sin(a) * 36); }, '#ff3fb4', 4);
};
export const G0805FreezeDryer = () => <Scene bg={BG} d={DRAW} />;
