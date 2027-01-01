// @ts-nocheck
import React from 'react';
import {W, H, TAU} from '../lib';
import {Scene, PI, sin, min, max, floor, fr, cl, mix, sh, al, pal, LG, RG, pt, C, E, R, at, clip, glow, N, Sp, put, rn, fill} from './G0801CaneRollers';

/* makro: bijirin perang jadi putih sepanjang skrin */
const GN = rn(330, 3), DU = rn(150, 6);
const g1 = (k1, k2) => Sp(150, 70, (c) => { const g = c.createRadialGradient(-18, -12, 3, 0, 0, 66); g.addColorStop(0, sh(k1, 0.55)); g.addColorStop(0.4, k1); g.addColorStop(1, k2); c.beginPath(); c.moveTo(-62, 4); c.bezierCurveTo(-48, -25, 30, -29, 60, -8); c.bezierCurveTo(70, 4, 52, 22, 18, 24); c.bezierCurveTo(-22, 28, -56, 20, -62, 4); pt(c, g); c.beginPath(); c.moveTo(-46, -3); c.quadraticCurveTo(0, -19, 48, -6); pt(c, null, al('#ffffff', 0.4), 4); c.beginPath(); c.moveTo(-50, 8); c.quadraticCurveTo(0, 14, 46, 8); pt(c, null, al(sh(k2, -0.3), 0.35), 3); });
const SPR = N(7, (i) => g1(mix('#b98446', '#fbf8f0', i / 6), mix('#6b3f17', '#b8b3a8', i / 6)));
const BG = (c) => { fill(c, LG(c, 0, 0, 0, H, '#2a2d33', '#15171b')); glow(c, 1300, 120, 900, '#8fa3b8', 0.28); R(c, 0, 742, W, 90, LG(c, 0, 742, 0, 832, '#c9d2da', '#7a8894', '#3b454f')); N(48, (i) => { at(c, 20 + i * 42, 787, 0.5, 1, () => R(c, -6, -34, 12, 68, '#14171b', 6)); }); R(c, 0, 300, W, 26, LG(c, 0, 300, 0, 326, '#eef2f5', '#6b7885')); };
const DRAW = (c, t) => {
  // aci skru berputar di belakang
  clip(c, (c) => c.rect(0, 326, W, 420), () => { R(c, 0, 430, W, 130, LG(c, 0, 430, 0, 560, '#55616d', '#dfe6ec', '#5b6874', '#232a31')); N(9, (i) => { const x = (fr(i / 9 + t * 2 / 9 * 1) ) * (W + 260) - 130; c.beginPath(); c.moveTo(x - 50, 330); c.bezierCurveTo(x + 60, 420, x - 30, 620, x + 70, 744); c.lineTo(x + 104, 744); c.bezierCurveTo(x + 10, 620, x + 100, 420, x - 10, 330); pt(c, LG(c, x - 50, 0, x + 110, 0, '#8d9aa6', '#f4f8fa', '#4e5a65')); });
    GN.forEach((d) => { const u = fr(d.a + t * (1 + (d.i % 2))), x = -90 + u * (W + 180), y = 372 + d.b * 348 + 20 * sin(TAU * (u * 4 + d.c)), k = cl((u - 0.12 - d.d * 0.12) / 0.62), q = min(6, max(0, floor(k * 7))), z = 0.75 + d.e * 0.4; put(c, SPR[q], x + 5, y + 9, 0, 0.01); put(c, SPR[q], x, y, d.c * TAU + TAU * u * (d.i % 2 ? 3 : -2), z); }); });
  // dedak jatuh melalui slot
  DU.forEach((d) => { const u = fr(d.a + t * (1 + (d.i % 3))), x = d.b ** 1.25 * 1700 + 20 * sin(TAU * (u + d.c)), y = 800 + u * 300; E(c, x, y, 7 + d.d * 9, 3 + d.e * 3, al(pal(['#a8702f', '#d9a765', '#7c4f1e'], d.e), sin(PI * min(1, u * 1.05 + 0.02))), null, 0, d.c * 6 + u * 5); });
  rn(24, 2).forEach((d) => { const u = fr(d.a + t), x = d.b * 1500, y = 850 + u * 200, r = 60 + d.c * 90; C(c, x, y, r, RG(c, x, y, r, al('#c9975a', 0.16 * sin(PI * u)), al('#c9975a', 0))); });
};
const FG = (c) => { fill(c, LG(c, 0, 0, 0, 340, al('#15171b', 0.65), al('#15171b', 0))); };
export const G0824RicePolisher = () => <Scene bg={BG} d={DRAW} fg={FG} />;
