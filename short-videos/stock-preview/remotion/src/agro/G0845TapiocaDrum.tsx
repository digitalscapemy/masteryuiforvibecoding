// @ts-nocheck
import React from 'react';
import {W, H, TAU, wave} from '../lib';
import {Scene, PI, sin, cos, abs, max, fr, lp, ss, al, LG, pt, P, M, C, E, R, at, clip, ball, N, rn, fill, steam} from './G0801CaneRollers';

/* dram condong, mutiara ubi kayu berguling dan membesar */
const PE = rn(230, 5), CX = 1060, CY = 440, TL = -0.3;
const BG = (c) => { fill(c, LG(c, 0, 0, 0, H, '#d6fff0', '#a5f0da', '#6fd6c0')); N(24, (i) => { const r = rn(1, i)[0]; C(c, r.a * W, r.b * H * 0.8, 14 + r.c * 50, al('#ffffff', 0.25)); }); R(c, 0, 900, W, 180, '#4fbfa8'); E(c, 960, 960, 860, 70, al('#1f7f6c', 0.35)); };
const DRAW = (c, t) => {
  // kaki dan roda
  [[820, 790], [1320, 720]].forEach(([x, y], i) => { P(c, [[x - 70, 940], [x + 70, 940], [x + 34, y], [x - 34, y]], LG(c, x - 70, 0, x + 70, 0, '#ff9ab0', '#e05a7a')); at(c, x, y, -t * TAU * 6, 1, () => { C(c, 0, 0, 46, '#8a3a52'); C(c, 0, 0, 32, '#ffd0dc'); N(4, (k) => at(c, 0, 0, k * PI / 2, 1, () => R(c, 6, -5, 22, 10, '#8a3a52', 4))); }); });
  at(c, CX, CY, TL, 1, () => {
    // badan dram
    const Rr = 300, rx = 105, L0 = 640; c.beginPath(); c.moveTo(-L0 / 2, -Rr); c.lineTo(L0 / 2, -Rr); c.ellipse(L0 / 2, 0, rx, Rr, 0, -PI / 2, PI / 2); c.lineTo(-L0 / 2, Rr); c.ellipse(-L0 / 2, 0, rx, Rr, 0, PI / 2, PI * 1.5); pt(c, LG(c, 0, -Rr, 0, Rr, '#f9a8c0', '#ffe3ec', '#f6a0b8', '#c9486c')); clip(c, (c) => { c.moveTo(-L0 / 2, -Rr); c.lineTo(L0 / 2, -Rr); c.ellipse(L0 / 2, 0, rx, Rr, 0, -PI / 2, PI / 2); c.lineTo(-L0 / 2, Rr); c.ellipse(-L0 / 2, 0, rx, Rr, 0, PI / 2, PI * 1.5); }, () => { N(16, (i) => { const a = fr(i / 16 + t * 2) * PI - PI / 2, y = sin(a) * Rr, x = cos(a) * rx; c.beginPath(); c.moveTo(-L0 / 2 + x, y); c.lineTo(L0 / 2 + x, y); pt(c, null, al('#ffffff', 0.34 * cos(a) + 0.05), 12); }); }); [-150, 190].forEach((x) => { c.beginPath(); c.ellipse(x, 0, rx, Rr + 14, 0, -PI / 2, PI / 2); c.ellipse(x + 46, 0, rx, Rr + 14, 0, PI / 2, -PI / 2, true); c.closePath(); pt(c, LG(c, 0, -Rr, 0, Rr, '#8a6af0', '#c9b8ff', '#6a4ad0', '#3f2a9a')); N(12, (i) => { const a = fr(i / 12 + t * 2) * PI - PI / 2; R(c, x + cos(a) * rx + 12, sin(a) * (Rr + 14) - 5, 24, 10 * max(0.2, cos(a)), al('#2a1a70', 0.6), 3); }); });
    // mulut dram
    E(c, -L0 / 2, 0, rx + 10, Rr + 12, '#e0557c'); E(c, -L0 / 2, 0, rx - 6, Rr - 14, LG(c, 0, -Rr, 0, Rr, '#6a2038', '#a83a5c'));
    clip(c, (c) => c.ellipse(-L0 / 2, 0, rx - 6, Rr - 14, 0, 0, TAU), () => { PE.slice(0, 150).forEach((d) => { const u = fr(d.a + t * 2), th = PI * 0.5 - 1.25 + u * 2.0, r = (Rr - 40) * (0.55 + 0.42 * d.b); const up = ss(0.55, 1, u), y = lp(sin(PI - th) * r, 180 + 40 * d.c, up * 0.6), x = -L0 / 2 + cos(th) * rx * 0.7; ball(c, x + (d.c - 0.5) * 60, abs(y) * 0.9 + 20, 11 + d.d * 13, '#f4f2ea', 0.9); }); });
  });
  // mutiara melimpah ke dulang
  const mx = CX - 320 * cos(TL) * 1 - 30, my = CY + 320 * 0.3 + 230; PE.forEach((d) => { const u = fr(d.a + t * 3), x = mx - 40 - u * (120 + d.b * 200), y = my - 10 + u * u * 250 - 50 * sin(PI * u) * d.c; if (d.i % 3 === 0) { ball(c, x, y, 13 + d.d * 9, '#fbf9f1', 0.9); } });
  N(120, (i) => { const d = rn(1, i + 90)[0], k = d.a * 2 - 1, x = 500 + k * 330, h = 130 * (1 - k * k), y = 950 - d.b * h; ball(c, x + 2 * wave(t, 4, d.c), y, 15 + d.d * 8, ['#fbf9f1', '#fff', '#f1eadb'][i % 3], 0.9); });
  M(c, [[130, 930], [500, 966], [870, 930], [840, 1010], [500, 1040], [160, 1010]], LG(c, 130, 0, 870, 0, '#c98a4c', '#f2c48a', '#b0703a')); steam(c, 640, 700, t, 8, 220, 60, '#ffffff', 0.4, 3, 2);
};
export const G0845TapiocaDrum = () => <Scene bg={BG} d={DRAW} />;
