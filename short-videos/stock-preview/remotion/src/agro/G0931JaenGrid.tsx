// @ts-nocheck
import React from 'react';
import {W, H, TAU, wave} from '../lib';
import {Scene, sin, cos, abs, cl, mix, sh, al, pal, LG, P, M, C, E, R, grain, N, hill, band, fill} from './G0801CaneRollers';

/* grid titik zaitun mengalir atas bukit dalam perspektif */
const HY = 330, CK = '#ecdfc4', hgt = (x, z) => 46 * sin(x / 410 + 0.6) * cos(z / 520) + 30 * sin(z / 300 + x / 700) + 18 * sin(x / 190 - z / 410);
const pr = (x, z, y) => [960 + (x * 900) / z, HY + ((330 - y) * 900) / z * 0.62, 900 / z];
const PER = 1633.6; // kala z untuk ketinggian (520*2pi) dikuantum
const hz = (x, z) => 50 * sin(x / 410 + 0.6) * cos((z / PER) * TAU) + 30 * sin((z / PER) * TAU * 2 + x / 600) + 16 * sin(x / 190 - (z / PER) * TAU);
const GZ = PER / 18, GX = 96;
const BG = (c) => { fill(c, LG(c, 0, 0, 0, HY + 60, '#f2a86a', '#fbd9a8', '#fff0d4')); C(c, 1430, 200, 74, '#fff6e0'); [[HY - 6, 50, 3, '#c9a48a'], [HY + 20, 34, 6, '#b88a68']].forEach(([y, a, s, k]) => band(c, (x) => y - a * abs(hill(x, s)), k, H)); R(c, 0, HY + 20, W, H, '#dcc094'); };
const DRAW = (c, t) => {
  const off = t * PER, O = off, zs = []; const z0 = Math.floor(O / GZ), fz = O / GZ - z0; for (let k = 40; k >= 0; k--) zs.push([(k - fz) * GZ + 190, (k + z0) * GZ]); const HZ = (x, w) => hz(x, w); // tanah: jalur mengikut relief
  zs.forEach(([z, w], i) => { const nx = zs[i + 1]; if (!nx) return; for (let m = -24; m < 24; m++) { const xa = m * 150 * (z > 1500 ? 2 : 1), xb = (m + 1) * 150 * (z > 1500 ? 2 : 1), a = pr(xa, z, HZ(xa, w)), b = pr(xb, z, HZ(xb, w)), d = pr(xb, nx[0], HZ(xb, nx[1])), e = pr(xa, nx[0], HZ(xa, nx[1])); if (b[0] < 0 || a[0] > W) continue; const sl = HZ(xb, w) - HZ(xa, w), s2 = HZ(xa, nx[1]) - HZ(xa, w), l = cl(0.5 - sl / 70 + s2 / 44); const k = mix(pal(['#b8895a', '#dcbf90', '#f7ecd2'], l), '#f7dcb4', cl((z - 1200) / 2400)); P(c, [a, b, d, e], k, k, 1.5); } });
  zs.forEach(([z, w], i) => { const fade = cl((3500 - z) / 500) * cl((z - 190) / 120 + 0.1); const odd = Math.round(w / GZ) % 2; const R0 = Math.ceil(1000 / (GX * 900 / z)) + 1; for (let m = -R0; m <= R0; m++) { const x = (m + odd * 0.5) * GX, p = pr(x, z, HZ(x, w)), s = p[2] * 27; if (p[0] < -60 || p[0] > W + 60 || p[1] > H + 120) continue; const kk = mix('#5f7a3c', '#a8a070', cl((z - 1000) / 2600)); if (s < 7) { E(c, p[0], p[1] - s * 0.3, s, s * 0.72, kk); continue; } E(c, p[0] + s * 0.95, p[1] + s * 0.1, s * 1.1, s * 0.36, al('#7a4f2c', 0.45)); R(c, p[0] - s * 0.1, p[1] - s * 0.6, s * 0.2, s * 0.7, '#6b4a30'); const sw = s * 0.05 * wave(t, 3, x / 900 + (Math.round(w / GZ) % 9) / 9); M(c, N(9, (q) => { const a = q * 0.698; return [p[0] + sw + cos(a) * s * (1 + 0.1 * sin(q * 4 + m)), p[1] - s * 0.95 + sin(a) * s * 0.74 * (1 + 0.1 * cos(q * 3 + m))]; }), sh(kk, -0.16)); M(c, N(8, (q) => { const a = q * 0.785; return [p[0] + sw - s * 0.2 + cos(a) * s * 0.66, p[1] - s * 1.16 + sin(a) * s * 0.44]; }), sh(kk, 0.2)); if (s > 20) N(9, (q) => C(c, p[0] + sw + cos(q * 2.4) * s * 0.6, p[1] - s + sin(q * 2.4) * s * 0.44, s * 0.06, q % 2 ? '#dfe8b8' : '#3a4f24')); } });
};
const FG = (c) => { fill(c, LG(c, 0, HY - 20, 0, HY + 240, al('#fbe3bd', 0), al('#fbe3bd', 0.5), al('#fbe3bd', 0))); grain(c, 0.12, 5); };
export const G0931JaenGrid = () => <Scene bg={BG} d={DRAW} fg={FG} />;
