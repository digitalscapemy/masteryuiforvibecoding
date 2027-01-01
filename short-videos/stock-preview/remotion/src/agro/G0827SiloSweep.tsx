// @ts-nocheck
import React from 'react';
import {TAU, mulberry32} from '../lib';
import {Scene, mk, PI, sin, cos, sqrt, fr, lp, al, pal, LG, RG, pt, P, C, E, R, at, clip, N, shadow, once, rn, fill, vig} from './G0801CaneRollers';

/* dalam silo dari atas: lengan auger mengelilingi, telaga tengah */
const CX = 960, CY = 540;
const surf = once(() => { const c = mk(1600, 1600, 2), r = mulberry32(7); c.translate(800, 800); C(c, 0, 0, 640, '#e0a63a'); for (let i = 0; i < 60000; i++) { const a = r() * TAU, q = 640 * sqrt(r()), sp = sin(q / 17 + a * 2); c.fillStyle = pal(['#a86a18', '#d9962a', '#f2bd4a', '#ffe08a'], 0.5 + 0.38 * sp + (r() - 0.5) * 0.4); c.beginPath(); c.ellipse(cos(a) * q, sin(a) * q, 5, 3.3, a + 1.2, 0, TAU); c.fill(); } return c.canvas; });
const BG = (c) => { fill(c, '#0e2f35'); N(26, (i) => at(c, CX, CY, (i / 26) * TAU, 1, () => P(c, [[600, -60], [1300, -150], [1300, 150], [600, 60]], i % 2 ? '#16444c' : '#11383f'))); N(5, (i) => C(c, CX, CY, 560 + i * 120, null, al('#5fd0d4', 0.3), 5)); C(c, CX, CY, 545, '#071c20'); N(52, (i) => { const a = (i / 52) * TAU; C(c, CX + cos(a) * 578, CY + sin(a) * 578, 7, '#5fd0d4'); }); };
const DRAW = (c, t) => {
  const a = t * TAU; clip(c, (c) => c.arc(CX, CY, 528, 0, TAU), () => { at(c, CX, CY, -t * TAU * 0, 1, () => { c.drawImage(surf(), -560, -560, 1120, 1120); });
    // jejak disapu: sektor lebih rendah (gelap) di belakang lengan
    N(40, (i) => { const b = a - (i / 40) * 2.6; c.beginPath(); c.moveTo(CX, CY); c.arc(CX, CY, 530, b - 0.068, b); c.closePath(); pt(c, al('#5a3206', 0.5 * (1 - i / 40))); });
    N(9, (i) => { const q = 90 + fr(i / 9 - t * 2) * 440; C(c, CX, CY, q, null, al('#fff0b8', 0.25 * sin(PI * (q - 90) / 440)), 7); });
    C(c, CX, CY, 120, RG(c, CX, CY, 120, '#160a02', '#4f2b06', al('#a86a18', 0)));
    rn(260, 4).forEach((d) => { const u = fr(d.a + t * (2 + (d.i % 2))), q = lp(360 * d.c + 80, 26, u), b = d.b * TAU + u * 3 + (1 - u) * 0; E(c, CX + cos(b) * q, CY + sin(b) * q, 7, 4.4, ['#ffe08a', '#f2bd4a', '#d9962a'][d.i % 3], null, 0, b); });
    at(c, CX, CY, a, 1, () => { shadow(c, al('#2a1502', 0.6), 18, -10, 20, () => R(c, 0, -30, 520, 60, '#3a4a50', 30)); R(c, 0, -30, 520, 60, '#2c3a40', 30); N(20, (i) => { const x = fr(i / 20 - t * 8 / 1) * 500 + 8; c.beginPath(); c.ellipse(x, 0, 9, 29, 0.25, 0, TAU); pt(c, null, '#e9f4f5', 6); }); R(c, 0, -7, 520, 14, LG(c, 0, -7, 0, 7, '#ffffff', '#6f8a92'), 7); R(c, 470, -46, 60, 92, '#ff7a3a', 12); at(c, 500, 54, 0, 1, () => { R(c, -28, -12, 56, 26, '#1a2428', 6); N(5, (i) => R(c, -26 + fr(i / 5 + t * 12) * 48, -10, 4, 22, '#50626a')); }); });
    C(c, CX, CY, 58, RG(c, CX - 16, CY - 18, 70, '#ffffff', '#8fa8b0', '#33454c')); C(c, CX, CY, 20, '#ff7a3a'); });
  C(c, CX, CY, 530, null, '#5fd0d4', 8);
};
const FG = (c) => { vig(c, 0.35); };
export const G0827SiloSweep = () => <Scene bg={BG} d={DRAW} fg={FG} />;
