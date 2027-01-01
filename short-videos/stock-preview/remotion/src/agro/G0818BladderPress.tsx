// @ts-nocheck
import React from 'react';
import {W, TAU} from '../lib';
import {Scene, PI, sin, cos, max, sqrt, fr, lp, win, sh, al, LG, RG, pt, P, C, E, R, L, at, clip, N, rn, band, line, fill} from './G0801CaneRollers';

/* keratan rentas: membran mengembang menekan anggur */
const CX = 1180, CY = 520, RR = 380, GP = rn(420, 7), DR = rn(60, 9);
const BG = (c) => { fill(c, '#f7f5fb'); C(c, CX, CY, 560, '#ece5f7'); N(3, (i) => C(c, CX, CY, 600 + i * 90, null, '#e4dbf3', 4)); R(c, 0, 1010, W, 70, '#3d2a5c'); [[-1], [1]].forEach(([s]) => P(c, [[CX + s * 250, 760], [CX + s * 330, 720], [CX + s * 420, 1012], [CX + s * 350, 1012]], '#5d4684')); C(c, CX, CY, RR + 34, '#3d2a5c'); C(c, CX, CY, RR + 14, '#ffffff'); C(c, CX, CY, RR, '#efe6fb'); N(40, (i) => { const a = (i / 40) * TAU; if (sin(a) > -0.25) C(c, CX + cos(a) * (RR + 7), CY + sin(a) * (RR + 7), 6, '#3d2a5c'); }); };
const DRAW = (c, t) => {
  const s = win(t, 0.06, 0.48, 0.66, 0.92), tw = (x, y) => [x, y]; const mem = (a) => { const b = RR - 6 - (40 + 330 * s) * max(0, -sin(a)) ** lp(1.4, 0.55, s) * (1 + 0.035 * sin(a * 6 + TAU * t * 2) * s); return b; };
  clip(c, (c) => c.arc(CX, CY, RR, 0, TAU), () => {
    const top = (x) => { const u = (x - CX) / RR; return CY - RR + 6 + (50 + 430 * s) * sqrt(max(0, 1 - u * u)) * 0.98 + 7 * sin(u * 9 + TAU * t * 2) * s; };
    band(c, (x) => top(x), LG(c, 0, CY - 100, 0, CY + RR, '#cfe86a', '#8fc43a'), CY + RR, 10, CX - RR, CX + RR);
    GP.forEach((d) => { const a = d.a * 2 - 1, x = CX + a * (RR - 24), y0 = top(x) + 26, y1 = CY + sqrt(max(0, 1 - a * a)) * RR - 20; if (y1 < y0 - 8) return; const y = lp(y0, max(y0, y1), d.b ** 0.9), sq = lp(1, 0.62, s), q = 27 + d.c * 7; E(c, x, y, q * (1 + 0.16 * s), q * sq, sh('#6d3aa8', -0.3)); E(c, x, y, q * (1 + 0.16 * s) - 3, q * sq - 3, RG(c, x - 8, y - 9, q * 1.3, '#c08af0', '#7d45bd', '#4a2482')); E(c, x - 9, y - 10 * sq, 7, 4, al('#ffffff', 0.75), null, 0, -0.5); });
    // membran berisi udara
    c.beginPath(); c.moveTo(CX - RR, CY - RR - 10); for (let x = CX - RR; x <= CX + RR; x += 10) c.lineTo(x, top(x)); c.lineTo(CX + RR, CY - RR - 10); c.closePath(); pt(c, LG(c, 0, CY - RR, 0, CY + 130, '#ffffff', '#d5f2ff')); line(c, top, '#2aa7df', 14, CX - RR, CX + RR, 10); N(18, (i) => { const r = rn(1, i + 5)[0], u = fr(r.a + t * 2), x = CX + (r.b - 0.5) * 460 * (0.3 + u), y = CY - RR + 20 + u * 400 * s; if (y < top(x) - 24) P(c, [[x - 9, y - 9], [x, y], [x + 9, y - 9]], null, al('#2aa7df', 0.8 * sin(PI * u)), 5, true); });
  });
  C(c, CX, CY, RR + 1, null, '#b79de0', 5);
  // jus menitis ke palung
  const fl = 0.25 + 0.75 * s; DR.forEach((d) => { const a = 0.35 + d.a * (PI - 0.7), x = CX + cos(a) * (RR + 32), y0 = CY + sin(a) * (RR + 32), u = fr(d.b + t * (2 + (d.i % 2))), y = y0 + u * u * (968 - y0); if (d.c < fl) E(c, x, y, 7 * fl, 11 * fl, '#a04fd0'); });
  P(c, [[CX - 440, 930], [CX - 400, 930], [CX - 380, 1004], [CX + 380, 1004], [CX + 400, 930], [CX + 440, 930], [CX + 410, 1030], [CX - 410, 1030]], '#8f79b8'); band(c, (x) => 974 - 18 * s + 4 * sin(TAU * (x / 110 - t * 4)), '#a04fd0', 1006, 10, CX - 384, CX + 384);
  // paip udara & tolok
  R(c, CX - 26, 0, 52, CY - RR - 22, '#5d4684'); c.setLineDash([24, 26]); c.lineDashOffset = (-t) * 50 * 8; L(c, CX, 0, CX, CY - RR - 20, '#9fe0ff', 12); c.setLineDash([]); C(c, CX + 150, 78, 56, '#ffffff', '#3d2a5c', 10); c.beginPath(); c.arc(CX + 150, 78, 38, PI * 0.8, PI * (0.8 + 1.4 * (0.08 + 0.85 * s))); pt(c, null, '#8fc43a', 12); at(c, CX + 150, 78, PI * (0.8 + 1.4 * (0.08 + 0.85 * s)), 1, () => L(c, 0, 0, 34, 0, '#3d2a5c', 7)); L(c, CX + 26, 78, CX + 92, 78, '#5d4684', 14);
};
export const G0818BladderPress = () => <Scene bg={BG} d={DRAW} />;
