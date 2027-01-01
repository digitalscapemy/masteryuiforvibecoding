// @ts-nocheck
import React from 'react';
import {W, H, TAU, wave, mulberry32} from '../lib';
import {Scene, PI, sin, cos, sqrt, fr, al, RG, pt, M, C, E, at, N, Sp, put, rn, fill, vig} from './G0801CaneRollers';

/* kerepek kentang dalam minyak mendidih, dari atas */
const CH = rn(26, 12), BB = rn(420, 3);
const chip = N(5, (k) => Sp(330, 300, (c) => { const p = N(36, (i) => { const a = (i / 36) * TAU; return [cos(a) * 128 * (1 + 0.05 * sin(a * 3 + k) + 0.02 * sin(a * 11 + k * 2)), sin(a) * 108 * (1 + 0.06 * cos(a * 2 + k))]; }); M(c, p, RG(c, 20, 16, 190, ['#ffe9a0', '#ffdf8a', '#fff0b4', '#f8d070', '#ffe08c'][k], '#f9cc5a', '#dc9a30')); c.beginPath(); c.moveTo(-96, 34); c.bezierCurveTo(-40, -50, 40, -56, 104, 6); pt(c, null, al('#fff8d8', 0.75), 18); c.beginPath(); c.moveTo(-84, 58); c.bezierCurveTo(-30, -14, 44, -20, 92, 34); pt(c, null, al('#a8600f', 0.28), 16); const r = mulberry32(k + 3); N(38, () => { const a = r() * TAU, q = sqrt(r()) * 96; C(c, cos(a) * q, sin(a) * q * 0.84, 2 + r() * 6, al(r() > 0.5 ? '#c97a1e' : '#fff3c0', 0.5)); }); M(c, p, null, al('#a85a12', 0.7), 6); }));
const BG = (c) => { fill(c, RG(c, 960, 540, 1150, '#f7b52c', '#e0901a', '#9c4f0c')); };
const DRAW = (c, t) => {
  N(11, (i) => { const r = rn(1, i + 20)[0], x = r.a * W + 60 * wave(t, 1, r.c), y = r.b * H + 50 * wave(t, 1, r.d), q = 200 + r.e * 200; C(c, x, y, q, RG(c, x, y, q, al('#ffe27a', 0.28), al('#ffe27a', 0))); });
  CH.slice().sort((a, b) => a.e - b.e).forEach((d, j) => { const ring = d.i < 8 ? 0.45 : 1, a = d.a * TAU * 1 + (d.i / 26) * TAU + 0.22 * wave(t, 1, d.b), rx = (d.i < 8 ? 470 : 860) + 60 * d.c, ry = (d.i < 8 ? 290 : 520) + 40 * d.d; if (d.i < 8 && d.i % 2) return; const x = 960 + cos(a) * rx + 20 * wave(t, 2, d.c), y = 540 + sin(a) * ry + 18 * wave(t, 2, d.d), s = 0.86 + d.e * 0.3; put(c, chip[d.i % 5], x + 14, y + 20, d.b * 6, 0.01); E(c, x + 14, y + 22, 128 * s, 108 * s, al('#7a3a06', 0.35), null, 0, d.b * 6); at(c, x, y, d.b * 6 + 0.5 * wave(t, 1, d.a), [s, s * (1 - 0.16 * (0.5 + 0.5 * wave(t, 2, d.a)))], () => put(c, chip[d.i % 5], 0, 0));
    N(20, (k) => { const u = fr(k / 20 * 7 + t * 4 + d.a), b = (k / 20) * TAU + d.b * 6, q = (1.02 + 0.16 * u) * s, X = x + cos(b) * 128 * q, Y = y + sin(b) * 110 * q, z = (5 + (k % 4) * 3.5) * sin(PI * u); C(c, X, Y, z, al('#fff1b0', 0.5), al('#fffbe0', 0.95), 2.4); }); });
  BB.forEach((d) => { const u = fr(d.a + t * (3 + (d.i % 3))), x = d.b * W, y = d.c * H, z = (3 + d.d * 13) * sin(PI * u); if (z > 0.5) { C(c, x, y, z, al('#ffe48a', 0.35), al('#fffbe0', 0.85), 2.2); C(c, x - z * 0.3, y - z * 0.35, z * 0.24, '#ffffff'); } });
};
const FG = (c) => vig(c, 0.35, '#5a2604');
export const G0837ChipBubbles = () => <Scene bg={BG} d={DRAW} fg={FG} />;
