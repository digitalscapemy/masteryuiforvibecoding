// @ts-nocheck
import React from 'react';
import {W, H, TAU, pulse, mulberry32} from '../lib';
import {Scene, PI, sin, cos, min, atan2, fr, ss, al, RG, pt, M, C, E, R, L, at, clip, N, Sp, put, rn, fill} from './G0801CaneRollers';

/* dakwat sumi: palu kayu menumbuk doh beras */
const IK = '#1c1a1c', PP = '#f4efe4', RD = '#c9302c';
const wash = (c, x, y, rx, ry, a, seed) => { const r = mulberry32(seed); N(26, () => E(c, x + (r() - 0.5) * rx * 0.5, y + (r() - 0.5) * ry * 0.5, rx * (0.4 + r() * 0.6), ry * (0.4 + r() * 0.6), al(IK, a))); };
const brushL = (c, p, w, k = IK, seed = 1) => { const r = mulberry32(seed); N(9, (q) => { const o = (q / 8 - 0.5) * w; c.beginPath(); p.forEach(([x, y], i) => { const j = min(p.length - 2, i), a = atan2(p[j + 1][1] - p[j][1], p[j + 1][0] - p[j][0]) + PI / 2, e = o * (1 - 0.45 * (i / p.length)) + (r() - 0.5) * 2; i ? c.lineTo(x + cos(a) * e, y + sin(a) * e) : c.moveTo(x + cos(a) * e, y + sin(a) * e); }); pt(c, null, al(k, 0.5 + r() * 0.5), (w / 8) * (0.9 + r() * 0.9)); }); };
const BG = (c) => { fill(c, PP); const r = mulberry32(6); N(1400, () => { const x = r() * W, y = r() * H; L(c, x, y, x + 10 + r() * 20, y + (r() - 0.5) * 12, al('#c9bda2', 0.25), 1.2); }); C(c, 1510, 300, 170, al(RD, 0.9)); C(c, 1516, 306, 150, al('#e0564a', 0.3)); M(c, [[-50, 700], [200, 470], [330, 560], [560, 330], [760, 540], [940, 450], [1200, 700]], al(IK, 0.07)); M(c, [[-50, 760], [120, 600], [420, 700], [700, 560], [1100, 760]], al(IK, 0.06)); wash(c, 760, 985, 900, 46, 0.03, 3);
  // dahan plum
  brushL(c, [[1960, 620], [1800, 560], [1690, 600], [1560, 540], [1430, 560]], 30, IK, 5); brushL(c, [[1740, 585], [1690, 480], [1610, 430]], 15, IK, 6); N(11, (i) => { const q = [[1560, 535], [1470, 560], [1610, 430], [1680, 490], [1790, 556], [1430, 556], [1640, 575], [1850, 590], [1700, 430], [1540, 585], [1760, 620]][i]; N(5, (k) => { const a = (k / 5) * TAU + i; C(c, q[0] + cos(a) * 15, q[1] + sin(a) * 15, 13, al(RD, 0.72)); }); C(c, q[0], q[1], 6, '#fbe7c4'); }); };
const USU = Sp(700, 560, (c) => { M(c, [[-280, -190], [280, -190], [262, -60], [170, 40], [180, 130], [240, 210], [-240, 210], [-180, 130], [-170, 40], [-262, -60]], '#8f867c'); const r = mulberry32(4); clip(c, (c) => { c.moveTo(-280, -190); c.lineTo(280, -190); c.bezierCurveTo(270, -40, 160, 0, 172, 90); c.bezierCurveTo(180, 150, 220, 180, 240, 210); c.lineTo(-240, 210); c.bezierCurveTo(-220, 180, -180, 150, -172, 90); c.bezierCurveTo(-160, 0, -270, -40, -280, -190); }, () => { N(70, (i) => { const x = -290 + i * 8.5; c.beginPath(); c.moveTo(x, -200); c.bezierCurveTo(x * 0.9, -40, x * 0.62, 20, x * 0.66, 90); c.lineTo(x * 0.9, 220); pt(c, null, al(IK, 0.12 + r() * 0.5 * (x > 60 ? 1 : 0.5)), 2 + r() * 8); }); R(c, 90, -200, 220, 420, al(IK, 0.28)); }); E(c, 0, -190, 284, 64, '#cfc6b8', IK, 7); E(c, 0, -186, 232, 46, '#4a4440'); });
const DRAW = (c, t) => {
  const k = 4, s = fr(t * k), hitp = 0.42, up = s < hitp ? 1 - (s / hitp) ** 2.6 : ss(hitp + 0.06, 1, s), sq = pulse(s, hitp + 0.03, 0.09), X = 760;
  put(c, USU, X, 790);
  // doh
  const w = 190 + 46 * sq, h = 92 * (1 - 0.5 * sq) + 10 * sin(TAU * s * 2) * (s > hitp ? 1 - s : 0); const fold = cos(TAU * t * 2); M(c, [[X - w, 606], [X - w * 0.8, 606 - h * 0.75], [X - w * 0.25 * fold, 606 - h], [X + w * 0.4, 606 - h * 0.9], [X + w * 0.86, 606 - h * 0.5], [X + w, 608], [X + w * 0.5, 632], [X - w * 0.5, 632]], '#fffefa', IK, 5); c.beginPath(); c.moveTo(X - w * 0.5, 606 - h * 0.5); c.quadraticCurveTo(X, 606 - h * 0.15, X + w * 0.5 * fold, 606 - h * 0.6); pt(c, null, al(IK, 0.35), 5); c.beginPath(); c.ellipse(X, 604, 284, 64, 0, 0.12, PI - 0.12); pt(c, null, IK, 9);
  // palu: berpusing dari kiri bawah
  const piv = [70, 690], a = -0.16 - 0.62 * up; at(c, piv[0], piv[1], a, 1, () => { brushL(c, [[0, 0], [250, -4], [500, 2], [690, 0]], 30, '#3a302a', 2); const hx = 690; M(c, [[hx - 76, -150], [hx + 76, -154], [hx + 84, 0], [hx + 74, 96], [hx - 74, 96], [hx - 84, 0]], '#a89a8a', IK, 7); N(18, (i) => L(c, hx - 70 + i * 8.4, -146, hx - 72 + i * 8.6, 92, al(IK, 0.15 + 0.5 * (i / 18) ** 2), 2 + (i % 4) * 2)); });
  if (sq > 0.02) N(13, (i) => { const b = PI + 0.25 + (i / 12) * (PI - 0.5), q = 210 + 170 * (s - hitp) * 3; L(c, X + cos(b) * q, 590 + sin(b) * q * 0.5, X + cos(b) * (q + 40), 590 + sin(b) * (q + 40) * 0.5, al(IK, sq), 7); });
  rn(20, 3).forEach((d) => { const u = fr(d.a + t * 2), x = X + (d.b - 0.5) * 380, y = 560 - u * 430, q = 30 + u * 80; C(c, x + 30 * sin(u * 6 + d.c * 6), y, q, RG(c, x, y, q, al('#8a8480', 0.17 * sin(PI * u)), al('#8a8480', 0))); });
  // salji jatuh
  rn(40, 9).forEach((d) => { const u = fr(d.a + t), x = fr(d.b + 0.03 * sin(TAU * (t + d.c))) * W, y = -20 + u * (H + 40); C(c, x, y, 3 + d.d * 5, '#ffffff', al(IK, 0.18), 1.5); });
};
export const G0849MochiMallet = () => <Scene bg={BG} d={DRAW} />;
