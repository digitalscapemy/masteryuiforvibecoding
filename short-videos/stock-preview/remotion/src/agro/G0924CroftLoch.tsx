// @ts-nocheck
import React from 'react';
import {W, H, TAU, pulse, wave, mulberry32} from '../lib';
import {Scene, mk, PI, sin, cos, abs, max, floor, fr, lp, ss, al, LG, RG, pt, P, C, E, R, L, at, clip, grain, N, rn, hill, band, fill, steam} from './G0801CaneRollers';

/* basuhan lembut: pondok putih, loch dan tirai hujan */
const wsh = (c, f, k, a, n, sd, y1 = H) => { const r = mulberry32(sd); N(n, () => { const o = (r() - 0.5) * 26, p = r() * 6; band(c, (x) => f(x) + o + 7 * sin(x / 90 + p), al(k, a), y1, 20); }); };
const BG = (c) => { fill(c, '#eef1ef'); const r = mulberry32(3); N(40, () => { const x = r() * W, y = r() * 420, q = 120 + r() * 300; C(c, x, y, q, RG(c, x, y, q, al(r() > 0.5 ? '#9fb0bc' : '#c9d3d6', 0.24), al('#c9d3d6', 0))); }); wsh(c, (x) => 400 - 130 * max(0, hill(x + 200, 2)) - 60 * abs(sin(x / 240)), '#8f9fb4', 0.2, 5, 4, 660); wsh(c, (x) => 470 - 150 * max(0, hill(x + 900, 5)) - 40 * abs(sin(x / 150)), '#75809a', 0.24, 5, 8, 660); wsh(c, (x) => 540 - 70 * hill(x, 1), '#8a7496', 0.22, 5, 9, 660); // loch
  R(c, 0, 626, W, 190, LG(c, 0, 626, 0, 816, '#b9c9d0', '#8fa9b6', '#a8bcc2')); wsh(c, (x) => 790 + 24 * hill(x, 3) - (x > 900 ? 46 * ss(900, 1500, x) : 0), '#7f9a5a', 0.3, 6, 11); wsh(c, (x) => 900 + 30 * hill(x, 6), '#8f6a8f', 0.26, 5, 13); N(900, () => { const x = r() * W, y = 880 + r() * 200; L(c, x, y, x + (r() - 0.5) * 10, y - 10 - r() * 22, al(['#a86a9f', '#6b7a3f', '#c98fc0', '#4f5f34'][floor(r() * 4)], 0.45), 2.4); }); };
const DRAW = (c, t) => {
  clip(c, (c) => c.rect(0, 626, W, 150), () => { N(70, (i) => { const d = rn(1, i + 5)[0], y = 634 + d.b * 140, u = fr(d.a + t * (i % 2 ? 1 : 2)), x = -120 + u * (W + 240), l = 30 + d.c * 90; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + l / 2, y - 4, x + l, y); pt(c, null, al(d.d > 0.5 ? '#ffffff' : '#5f7f92', 0.5 * sin(PI * u)), 2.4); }); });
  // pelangi pudar
  const rb = 0.1 + 0.34 * (0.5 - 0.5 * cos(TAU * t)); ['#e0705a', '#e8a85a', '#e6d96a', '#7fc08a', '#6fa8d0', '#8f7fc0'].forEach((k, i) => { c.beginPath(); c.arc(560, 800, 620 - i * 15, PI * 1.06, PI * 1.84); pt(c, null, al(k, rb), 16); }); wsh(c, (x) => 800 + 24 * hill(x, 3) - (x > 900 ? 46 * ss(900, 1500, x) : 0), '#8aa463', 0.34, 2, 12, 900);
  // petak oat
  [[300, 830, 300, 60], [640, 848, 260, 50]].forEach(([x, y, w, h], j) => { for (let q = 0; q < 6; q++) for (let i = 0; i < 46; i++) { const X = x + i * (w / 46) + q * 9, Y = y + q * (h / 6), s = 5 * wave(t, 2, i * 0.03 + q * 0.06 + j * 0.3); c.beginPath(); c.moveTo(X, Y); c.quadraticCurveTo(X + s * 0.3, Y - 16, X + s, Y - 30); pt(c, null, al(['#d9b85a', '#e6cc7a', '#b89a44'][(i + q) % 3], 0.8), 2.8); } });
  // pondok
  at(c, 1330, 812, 0, 1, () => { N(3, () => E(c, 20, 6, 250, 22, al('#3f4f34', 0.14))); P(c, [[-180, 0], [-182, -96], [178, -98], [180, 2]], '#fbfbf7', al('#5f6a70', 0.5), 3); P(c, [[-200, -92], [-158, -176], [160, -178], [200, -94]], '#7f8a92', al('#3f4a50', 0.5), 3); N(40, (i) => { const r = rn(1, i)[0]; L(c, -180 + r.a * 350, -100 - r.b * 66, -160 + r.a * 350, -100 - r.b * 66, al('#4f5a62', 0.35), 3); }); [-146, 130].forEach((x) => { R(c, x, -214, 30, 46, '#eeeee8'); L(c, x, -214, x + 30, -214, '#5f6a70', 5); }); [-110, 90].forEach((x) => { R(c, x - 20, -72, 40, 36, '#4f6a7a'); R(c, x - 20, -72, 40, 36, null, 0, '#ffffff', 5); L(c, x, -72, x, -36, '#ffffff', 4); C(c, x, -54, 50, RG(c, x, -54, 50, al('#ffd98a', 0.45), al('#ffd98a', 0))); }); R(c, -22, -78, 42, 78, '#b8483a'); R(c, -22, -78, 42, 78, null, 0, '#ffffff', 5); steam(c, -131, -220, t, 8, 190, 30, '#dfe3e3', 0.6, 1, 2); });
  N(4, (i) => { const x = 1120 + i * 130 + 16 * sin(TAU * t + i), y = 880 + (i % 2) * 36; N(6, (k) => C(c, x + cos(k) * 22, y - 22 + sin(k) * 12, 13, al('#fbfaf4', 0.9))); E(c, x + 33, y - 24 + 9 * pulse(t * 2, i * 0.3, 0.1), 10, 8, '#3a3a3c'); [-14, -4, 12, 22].forEach((q) => L(c, x + q, y - 12, x + q, y + 4, '#3a3a3c', 3.5)); });
  // tirai hujan berlalu
  const X = lp(-900, W + 300, fr(t + 0.25)); P(c, [[X + 160, 0], [X + 760, 0], [X + 560, 840], [X - 60, 840]], LG(c, X, 0, X + 700, 0, al('#7f8f9c', 0), al('#7f8f9c', 0.34), al('#7f8f9c', 0))); rn(150, 9).forEach((d) => { const u = fr(d.b + t * (5 + (d.i % 3))), x = X + 120 + d.a * 560 - u * 190, y = -60 + u * 900; L(c, x, y, x - 11, y + 46, al('#ffffff', 0.5 * sin(PI * d.a)), 2); });
};
const FG = (c) => { const n = mk(W, H, 1), r = mulberry32(5); grain(c, 0.16, 5); };
export const G0924CroftLoch = () => <Scene bg={BG} d={DRAW} fg={FG} />;
