// @ts-nocheck
import React from 'react';
import {W, H, TAU, wave} from '../lib';
import {Scene, PI, sin, cos, max, fr, lp, mix, sh, al, LG, RG, P, M, C, R, L, at, grain, N, rn, fill} from './G0801CaneRollers';

/* dakwat dan basuhan: dewan pasar besi kaca */
const IK = '#33261c', VX = 960, VY = 470;
const pj = (x, y, z) => [VX + (x * 900) / z, VY + (y * 900) / z];
const BG = (c) => { fill(c, '#f5ecd8'); fill(c, RG(c, VX, VY - 30, 1150, '#fffdf2', '#f3e2bd', '#cdae80')); // lantai
  P(c, [pj(-560, 420, 700), pj(560, 420, 700), pj(560, 420, 9000), pj(-560, 420, 9000)], '#e0cba3'); N(13, (i) => { const x = -560 + i * 93; L(c, ...pj(x, 420, 700), ...pj(x, 420, 9000), al(IK, 0.25), 2.5); }); N(18, (i) => { const z = 720 + i * i * 22; L(c, ...pj(-560, 420, z), ...pj(560, 420, z), al(IK, 0.25), 2.5); });
  for (let k = 8; k >= 0; k--) { const z = 820 + k * 620, w = max(1.5, 5200 / z), ink = mix(IK, '#a8906a', k / 9), vg = mix('#3f7a6c', '#b8c4a8', k / 9); // kaca
    const arc = (rr, y0, s0, s1, n = 30) => N(n, (i) => { const a = PI + lp(s0, s1, i / (n - 1)) * PI; return pj(cos(a) * rr, y0 + sin(a) * rr * 0.95, z); }); const zb = z + 620; N(15, (i) => { const a = PI + (i / 15) * PI, b = PI + ((i + 1) / 15) * PI, q = (g, zz) => pj(cos(g) * 560, -120 + sin(g) * 532, zz); P(c, [q(a, z), q(b, z), q(b, zb), q(a, zb)], al(mix('#bfe0d4', '#fffdf0', 0.3 + 0.5 * sin(a * 3) ** 2), 0.4), al(vg, 0.7), max(1, w * 0.35)); });
    P(c, arc(560, -120, 0, 1), null, ink, w * 2, true); P(c, arc(560, -120, 0, 1), null, vg, w, true); P(c, arc(486, -120, 0.06, 0.94), null, vg, w * 0.7, true); N(24, (i) => { const a = PI + ((i + 0.5) / 24) * PI, b = PI + ((i + (i % 2 ? 0 : 1)) / 24) * PI; L(c, ...pj(cos(a) * 486, -120 + sin(a) * 462, z), ...pj(cos(b) * 560, -120 + sin(b) * 532, z), vg, w * 0.5); });
    [-1, 1].forEach((s) => { const x = s * 560; L(c, ...pj(x, -130, z), ...pj(x, 420, z), ink, w * 3.4); L(c, ...pj(x, -130, z), ...pj(x, 420, z), vg, w * 2.2); const q = pj(x, -120, z); R(c, q[0] - w * 3, q[1] - w, w * 6, w * 2, ink); // gerai
      const g = (a, b, zz = z) => pj(s * a, b, zz); P(c, [g(300, 210), g(300, 210, zb - 120), g(300, 420, zb - 120), g(300, 420)], mix('#a8764a', '#d9c49a', k / 9), ink, w * 0.5); P(c, [g(300, 210), g(540, 210), g(540, 420), g(300, 420)], mix('#8a5c38', '#cdb58a', k / 9), ink, w * 0.5); rn(26, k * 3 + (s > 0 ? 1 : 2)).forEach((d) => { const p = pj(s * (305 + d.a * 220), 196 - d.b * 52, z + 20 + d.c * 380), r = 24 * 900 / (z + 200); C(c, p[0], p[1], r, mix(['#c9482c', '#d99a2a', '#7a9a3a', '#8a4a6a'][d.i % 4], '#e0cba3', k / 9), al(ink, 0.6), max(1, w * 0.25)); }); }); } };
const DRAW = (c, t) => {
  // tirai gerai hadapan bergulung & jalur cahaya
  for (let k = 6; k >= 0; k--) { const z = 820 + k * 620, zb = z + 480; [-1, 1].forEach((s) => { const dr = 46 + 30 * (0.5 + 0.5 * wave(t, 1, k * 0.14 + (s > 0 ? 0.4 : 0))), g = (a, b, zz) => pj(s * a, b, zz); N(6, (i) => { const z0 = lp(z, zb, i / 6), z1 = lp(z, zb, (i + 1) / 6), kk = mix(i % 2 ? '#f5ecd8' : '#b8503a', '#e8d6b0', k / 8); P(c, [g(540, -60, z0), g(540, -60, z1), g(270, -60 + dr, z1), g(270, -60 + dr, z0)], kk, al(IK, 0.5 * (1 - k / 8)), 2); P(c, [g(270, -60 + dr, z0), g(270, -60 + dr, z1), g(270, -30 + dr + 7 * wave(t, 3, i * 0.2), z1), g(270, -30 + dr + 7 * wave(t, 3, i * 0.2 - 0.2), z0)], sh(kk, -0.12)); }); }); }
  N(5, (i) => { const u = fr(t + i / 5), x = lp(-500, W + 500, u), a = 0.3 * sin(PI * u); P(c, [[x, 0], [x + 120, 0], [x - 160 + 220, H], [x - 420, H]], LG(c, 0, 0, 0, H, al('#fff6cf', a), al('#fff6cf', 0))); });
  // merpati
  N(5, (i) => { const u = fr(t + i * 0.2), x = lp(-100, W + 100, i % 2 ? u : 1 - u), y = 200 + i * 44 + 50 * sin(TAU * (u + i * 0.2)), s = 0.5 + i * 0.1, f = wave(t, 9, i * 0.3); at(c, x, y, 0, [i % 2 ? s : -s, s], () => { M(c, [[46, -2], [18, -14], [-26, -8], [-54, 4], [-20, 10], [18, 10]], IK); M(c, [[8, -6], [-4, -56 * f], [-36, -66 * f], [-26, 0]], al(IK, 0.85)); }); });
  rn(50, 3).forEach((d) => { const u = fr(d.a + t); C(c, d.b * W + 30 * sin(TAU * (u + d.c)), d.d * 900 - u * 120, 1.5 + d.e * 3, al('#fffbe0', 0.9 * sin(PI * u))); });
};
const FG = (c) => grain(c, 0.14, 4);
export const G0856IronMarketHall = () => <Scene bg={BG} d={DRAW} fg={FG} />;
