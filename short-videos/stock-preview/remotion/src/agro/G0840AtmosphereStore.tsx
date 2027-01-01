// @ts-nocheck
import React from 'react';
import {H, TAU} from '../lib';
import {Scene, PI, sin, cos, abs, max, fr, lp, mix, sh, al, LG, RG, P, C, E, R, L, ball, glow, N, rn, fill, vig, floorP} from './G0801CaneRollers';

/* bilik sejuk perspektif: peti epal, kabus, molekul */
const F = floorP(470, 330, 900), HY = 470;
const fruit = ['#d8455a', '#b8d85a', '#e8745a'];
const BG = (c) => { fill(c, LG(c, 0, 0, 0, H, '#0b2a4a', '#1a5a86', '#0e3a5e')); P(c, [F(-700, 620, 1100), F(700, 620, 1100), F(700, 6000, 1100), F(-700, 6000, 1100)], '#123f66');
  P(c, [F(-900, 420), F(900, 420), F(900, 6000), F(-900, 6000)], LG(c, 0, HY, 0, H, '#3a86ae', '#123a5c')); N(20, (i) => { const z = 440 + i * i * 14; L(c, ...F(-900, z), ...F(900, z), al('#9fe0ff', 0.1), 3); });
  for (let k = 9; k >= 0; k--) { const z = 560 + k * 330; [-1, 1].forEach((s) => { const d = 1 - k / 11; for (let j = 0; j < 4; j++) { const x0 = s * 330, x1 = s * 760, y0 = j * 190, y1 = y0 + 172, zb = z + 300; const q = (x, y, zz) => F(x, zz, y); const wd = mix('#1f5a80', '#c9a06a', d * d), wl = mix('#184a6c', '#8a6238', d * d); P(c, [q(x0, y0, z), q(x0, y0, zb), q(x0, y1, zb), q(x0, y1, z)], wl); N(4, (m) => { const a = y0 + 14 + m * 40; P(c, [q(x0, a, z + 8), q(x0, a, zb - 8), q(x0, a + 28, zb - 8), q(x0, a + 28, z + 8)], sh(wl, 0.16)); }); P(c, [q(x0, y0, z), q(x1, y0, z), q(x1, y1, z), q(x0, y1, z)], sh(wd, -0.34)); N(4, (m) => { const a = y0 + 10 + m * 41; P(c, [q(x0, a, z), q(x1, a, z), q(x1, a + 30, z), q(x0, a + 30, z)], sh(wd, -0.05 * m)); }); const e = q(x0 + s * 20, 0, z); N(9, (m) => { const p = q(x0 + s * (30 + m * 48), y1 + 8, z + 20); C(c, p[0], p[1], 27 * p[2], mix('#2a6a8c', fruit[(m + j + k) % 3], d)); C(c, p[0] - 7 * p[2], p[1] - 8 * p[2], 7 * p[2], al('#ffffff', 0.5 * d)); }); N(2, (m) => { const xx = x0 + s * (16 + m * 396); P(c, [q(xx, y0, z), q(xx + 26, y0, z), q(xx + 26, y1, z), q(xx, y1, z)], sh(wd, -0.45)); }); } }); }
  // pintu jauh bercahaya
  glow(c, 960, 430, 380, '#c8f4ff', 0.8); };
const MOL = rn(46, 6);
const DRAW = (c, t) => {
  const op = 46 * (0.5 - 0.5 * cos(TAU * t)); R(c, 896, 372, 128, 150, '#e6fbff'); R(c, 890 - op, 366, 70, 160, '#5aa8cc', 3); R(c, 960 + op, 366, 70, 160, '#5aa8cc', 3); P(c, [[960 - op, 520], [960 + op, 520], [960 + op * 5, H], [960 - op * 5, H]], al('#dff8ff', 0.17));
  // kipas siling
  N(3, (i) => { const p = F(0, 800 + i * 700, 820); E(c, p[0], p[1], 150 * p[2], 34 * p[2], '#0b2a4a', '#8fd8f8', 5 * p[2]); N(4, (k) => { const a = t * TAU * 4 + (k / 4) * TAU; E(c, p[0] + cos(a) * 66 * p[2], p[1] + sin(a) * 15 * p[2], 62 * p[2] * max(0.25, abs(cos(a))), 9 * p[2], '#8fd8f8'); }); });
  // kabus beralun di lantai
  N(26, (i) => { const d = rn(1, i + 3)[0], u = fr(d.a + t), z = lp(3200, 430, u), p = F((d.b - 0.5) * 700 + 70 * sin(TAU * (t + d.c)), z, 20 + 40 * d.d), q = 330 * p[2]; C(c, p[0], p[1], q, RG(c, p[0], p[1], q, al('#e6fbff', 0.22 * sin(PI * u)), al('#e6fbff', 0))); });
  // molekul: N2 banyak, O2 berkurang
  MOL.forEach((d) => { const ox = d.i % 5 === 0, u = fr(d.a + t), z = 1400 - 850 * d.b, p = F((d.c - 0.5) * 560, z, 120 + 560 * d.d + 60 * sin(TAU * (t + d.e))), q = 30 * p[2], a = TAU * t * (d.i % 2 ? 1 : -1) + d.a * 6, al2 = ox ? sin(PI * u) * 0.95 : 0.9; c.globalAlpha = al2; const k = ox ? '#ff7a5a' : '#6fe8c8', dx = cos(a) * q * 0.72, dy = sin(a) * q * 0.72; ball(c, p[0] - dx, p[1] - dy, q, k, 0.7); ball(c, p[0] + dx, p[1] + dy, q, k, 0.7); c.globalAlpha = 1; });
};
const FG = (c) => vig(c, 0.45, '#041424');
export const G0840AtmosphereStore = () => <Scene bg={BG} d={DRAW} fg={FG} />;
