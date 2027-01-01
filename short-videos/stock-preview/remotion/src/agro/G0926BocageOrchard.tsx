// @ts-nocheck
import React from 'react';
import {W, H, TAU, mulberry32} from '../lib';
import {Scene, Q, mk, PI, sin, cos, floor, fr, lp, rgb, al, LG, P, C, E, R, at, N, once, rn, hill, band, fill} from './G0801CaneRollers';

/* pointillis: kebun epal berpagar dan ladang cider */
const HW = 480, HH = 270;
const PICT = once(() => { const c = mk(W, H, 0.25); fill(c, LG(c, 0, 0, 0, 380, '#8fb4dc', '#dfe6ee', '#fbe9c9')); band(c, (x) => 300 + 24 * hill(x, 2), '#8fa8c0', H); band(c, (x) => 350 + 22 * hill(x, 5), '#7f9f8a', H); const r = mulberry32(5); const q = (u, v) => [960 + (u - 0.5) * lp(1500, 4200, v ** 1.5), lp(380, 1120, v ** 1.35)]; for (let j = 0; j < 7; j++) for (let i = -2; i < 9; i++) { const a = i / 7 + (j % 2) * 0.07, b = (i + 1) / 7 + (j % 2) * 0.07, v = j / 7, w = (j + 1) / 7, p = [q(a, v), q(b, v), q(b, w), q(a, w)]; P(c, p, ['#a8cf5a', '#7fb84a', '#c6d96a', '#8fc45a', '#d9c26a'][(i * 3 + j * 2 + 20) % 5]); if ((i + j) % 2 === 0) N(4, (m) => N(5, (n) => { const Q = q(lp(a, b, (n + 0.5) / 5), lp(v, w, (m + 0.6) / 4)), s = lp(9, 42, (v + w) / 2); E(c, Q[0] + s * 0.4, Q[1] + s * 0.3, s, s * 0.35, '#4f7f3a'); C(c, Q[0], Q[1] - s * 0.3, s * 0.86, '#5fa048'); C(c, Q[0] - s * 0.2, Q[1] - s * 0.5, s * 0.6, '#f7f0f4'); })); P(c, p, null, '#2f6340', lp(5, 24, v)); } at(c, 1180, 640, 0, 1.2, () => { R(c, -120, -76, 240, 80, '#f4ead2'); N(9, (i) => R(c, -118 + i * 28, -76, 7, 80, '#6b4630')); R(c, -120, -42, 240, 6, '#6b4630'); P(c, [[-140, -72], [-90, -150], [90, -150], [140, -72]], '#5f5a78'); R(c, 50, -184, 20, 44, '#b8583c'); R(c, -14, -56, 30, 60, '#b8583c'); }); return c.getImageData(0, 0, HW, HH).data; });
const DT = once(() => { const r = mulberry32(8), d = PICT(), o = []; for (let i = 0; i < 27000; i++) { const x = r() * W, y = r() * H, k = (floor(y / 4) * HW + floor(x / 4)) * 4, n = () => (r() - 0.5) * 90; o.push([x, y, `rgb(${d[k] + n()},${d[k + 1] + n()},${d[k + 2] + n()})`, 3.2 + (y / H) * 3.6 + r() * 2, r()]); } return o; });
const BG = (c) => { fill(c, '#c9c6b0'); const d = PICT(), r = mulberry32(3); for (let i = 0; i < 52000; i++) { const x = r() * W, y = r() * H, k = (floor(y / 4) * HW + floor(x / 4)) * 4; c.fillStyle = `rgb(${d[k]},${d[k + 1]},${d[k + 2]})`; c.beginPath(); c.arc(x, y, 5 + r() * 4, 0, TAU); c.fill(); } };
const DRAW = (c, t) => {
  for (const [x, y, k, s, p] of DT()) { const a = TAU * (t + p), w = y < 330 ? 5 : 2.4; c.fillStyle = k; c.beginPath(); c.arc(x + w * cos(a), y + w * sin(a), s * (0.85 + 0.25 * sin(TAU * 2 * t - x / 240 + p * 2)), 0, TAU); c.fill(); }
  rn(900, 4).forEach((d) => { const u = fr(d.a + t), e = sin(PI * u), x = -200 + u * (W + 400) + 20 * (d.c - 0.5), y = 460 + floor(d.b * 4) * 100 + 30 * sin(u * 9 + d.b * 5) + (d.c - 0.5) * 60; C(c, x, y, (2 + d.d * 5) * e, al(d.e > 0.5 ? '#ffffff' : '#dfe3f4', 0.7)); });
  rn(90, 6).forEach((d) => { const u = fr(d.a + t * 2), x = d.b * W + u * 190, y = 420 + d.c * 600 + u * 80 + 16 * sin(TAU * (u * 2 + d.d)); C(c, x, y, 5.5 * sin(PI * u), d.e > 0.5 ? '#ffffff' : '#ffc9d9'); });
};
export const G0926BocageOrchard = () => <Scene bg={BG} d={DRAW} />;
