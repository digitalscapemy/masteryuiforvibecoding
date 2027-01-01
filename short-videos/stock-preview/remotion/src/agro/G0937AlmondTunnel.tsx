// @ts-nocheck
import React from 'react';
import {W, H, TAU, wave, mulberry32} from '../lib';
import {Scene, sin, cos, abs, min, floor, sqrt, fr, cl, lp, al, LG, RG, P, M, C, E, R, at, glow, N, Sp, rn, fill} from './G0801CaneRollers';

/* lorong badam berbunga: kamera meluncur, kelopak jatuh, bokeh */
const HY = 520, SPZ = 210, NT = 15;
const CR = N(3, (k) => Sp(760, 620, (c) => { const r = mulberry32(k + 5); M(c, [[-30, 300], [-20, 120], [-130, -10], [-112, -22], [0, 70], [96, -40], [116, -28], [22, 120], [34, 300]], '#4f3a3a'); N(40, () => { const a = r() * TAU, q = sqrt(r()) * 230, x = cos(a) * q * 1.3, y = -90 + sin(a) * q * 0.8, z = 60 + r() * 50; C(c, x, y, z, RG(c, x, y, z, al(r() > 0.5 ? '#fff6f9' : '#f9cfdc', 0.85), al('#fbdce6', 0.5), al('#f4bccd', 0))); }); N(620, () => { const a = r() * TAU, q = sqrt(r()) * 292, x = cos(a) * q * 1.2, y = -90 + sin(a) * q * 0.78, z = 5 + r() * 6, kk = ['#ffffff', '#ffe3ec', '#fbc4d4'][floor(r() * 3)]; N(5, (i) => C(c, x + cos(i * 1.257 + a) * z, y + sin(i * 1.257 + a) * z, z * 0.72, kk)); C(c, x, y, z * 0.36, '#d9486a'); }); }));
const BG = (c) => { fill(c, LG(c, 0, 0, 0, HY, '#9fd0f0', '#e6f2f7', '#fff3ee')); C(c, 960, HY - 60, 560, RG(c, 960, HY - 60, 560, '#ffffff', al('#fff3ea', 0.6), al('#fff3ea', 0))); R(c, 0, HY, W, H - HY, LG(c, 0, HY, 0, H, '#dfeab0', '#9fc85a', '#5f9a34')); P(c, [[950, HY], [970, HY], [1360, H], [560, H]], al('#f2e3d6', 0.75)); };
const DRAW = (c, t) => {
  const f = fr(t * 6), items = []; for (let k = NT; k >= 0; k--) { const z = (k + 1 - f) * SPZ + 20; items.push([z, k]); }
  // jalur rumput bergerak
  items.forEach(([z]) => { const s = 900 / z, y = HY + 300 * s; if (y < H + 200) R(c, 0, y, W, 24 * s, al('#ffffff', 0.09)); const y2 = HY + 300 * 900 / (z + SPZ / 2); R(c, 0, y2, W, 20 * 900 / (z + SPZ / 2), al('#3f7a24', 0.1)); });
  items.forEach(([z, k]) => { const s = 900 / z, a = cl((NT * SPZ - z) / 600) * cl((z - 30) / 150); if (a <= 0) return; [-1, 1].forEach((d, j) => { const x = 960 + d * 430 * s, y = HY + 300 * s; if (x < -900 * s * 0.5 - 300 || x > W + 900 * s * 0.5 + 300) return; c.globalAlpha = a * 0.9; E(c, x, y, 230 * s, 34 * s, al('#3f6a2c', 0.3)); N(8, (q) => E(c, x + (q - 4) * 52 * s, y + ((q * 5) % 3 - 1) * 18 * s, 14 * s, 5 * s, al('#ffe6ee', 0.85))); c.globalAlpha = a; c.save(); c.translate(x, y - 300 * s); c.scale(d * s, s); const o = CR[(j + 1) % 3](); c.drawImage(o.e, -380, -310, 760, 620); c.restore(); const m = 0.7 * cl((z - 900) / 2200); }); c.globalAlpha = 1; if (k % 3 === 0) { } });
  glow(c, 960, HY - 30, 420, '#fffaf2', 0.7);
  // kelopak menuju kamera
  rn(110, 5).forEach((d) => { const u = fr(d.a + t * 2), z = lp(1700, 90, u), s = 900 / z, x = 960 + (d.b - 0.5) * 1500 * s, y = HY + (-420 + d.c * 560 + u * 200) * s, q = 7 * s * min(1, 6 * u, 8 * (1 - u)); if (x < -60 || x > W + 60 || y > H + 60) return; if (s > 3.4) { const qq = q * 1.6; C(c, x, y, qq, RG(c, x, y, qq, al('#fff0f4', 0.55), al('#ffd6e2', 0.4), al('#ffd6e2', 0))); } else at(c, x, y, d.d * 6 + u * 12, [1, 0.3 + 0.7 * abs(sin(u * 18 + d.e * 6))], () => { M(c, [[-q, 0], [-q * 0.2, -q * 0.7], [q, -q * 0.2], [q * 0.8, q * 0.3], [-q * 0.2, q * 0.6]], d.e > 0.5 ? '#ffffff' : '#ffd6e2'); }); });
  // lebah
  N(5, (i) => { const x = 960 + 420 * sin(TAU * (t + i * 0.2)) * (0.5 + i * 0.16), y = 420 + 130 * sin(TAU * (2 * t + i * 0.31)) + i * 24, s = 0.7 + i * 0.14; at(c, x, y, 0.2, s, () => { E(c, -4, -13, 9, 14, al('#ffffff', 0.7), null, 0, -0.4 + 0.3 * wave(t, 40)); E(c, 6, -13, 9, 14, al('#ffffff', 0.7), null, 0, 0.4 - 0.3 * wave(t, 40)); E(c, 0, 0, 17, 11, '#f2b01e'); N(3, (k) => R(c, -8 + k * 7, -10, 3.6, 20, '#3a2414', 2)); C(c, 16, -1, 7, '#3a2414'); }); });
};
const FG = (c) => { N(26, (i) => { const r = rn(1, i + 4)[0], e = r.a > 0.5 ? r.b * 360 : W - r.b * 360, y = r.c * 1000, q = 30 + r.d * 60; C(c, e, y, q, RG(c, e, y, q, al('#ffe9f0', 0.3), al('#ffdbe6', 0.24), al('#ffdbe6', 0))); }); };
export const G0937AlmondTunnel = () => <Scene bg={BG} d={DRAW} fg={FG} />;
