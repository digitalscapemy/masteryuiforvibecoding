// @ts-nocheck
import React from 'react';
import {W, H, mulberry32} from '../lib';
import {Scene, mk, PI, sin, abs, floor, atan2, fr, cl, lp, al, pal, RG, P, M, C, E, R, at, N, once, rn, fbm} from './G0801CaneRollers';

/* rupa satelit: jalur hijau memeluk sungai */
const HW = 960, HH = 540, cx = (x) => 270 + 90 * sin(x / 150) + 40 * sin(x / 67 + 1);
const TEX = once(() => { const c = mk(HW, HH, 1), d = c.createImageData(HW, HH); for (let y = 0; y < HH; y++) for (let x = 0; x < HW; x++) { const i = (y * HW + x) * 4, r = y - cx(x), n = fbm(x / 60, y / 60, 2), n2 = fbm(x / 14, y / 14, 5), rw = 13 + 5 * sin(x / 70), gw = 74 + 24 * sin(x / 93 + 2) + 60 * (n - 0.5); let k; const e = abs(r); if (e < rw) { const s = 1 - e / rw; k = [30 + 20 * s, 96 + 30 * s, 128 + 40 * s]; } else if (e < gw) { const a = floor((x + y * 0.35) / 15), b = floor((y - x * 0.35) / 11), q = hs(a, b), lv = 0.7 + 0.6 * n2; k = q < 0.12 ? [150, 138, 84] : [44 + q * 62, 104 + q * 62, 44 + q * 26]; k = k.map((v) => v * lv); if (((x + y * 0.35) % 15) < 1.1 || ((y - x * 0.35) % 11 + 11) % 11 < 1) k = k.map((v) => v * 0.72); } else { const w = sin((x * 0.5 + y) / 7 + n * 16) * 0.5 + 0.5, rk = n2 > 0.56 && n > 0.52 ? 0.72 : 1; const g = cl((e - gw) / 14); k = [226, 178, 112].map((v, q) => lp([150, 140, 84][q], v * (0.78 + 0.3 * n + 0.08 * w) * rk, g)); } [0, 1, 2].forEach((q) => (d.data[i + q] = k[q])); d.data[i + 3] = 255; } c.putImageData(d, 0, 0); return c.canvas; });
const hs = (x, y) => { const q = sin(x * 127.1 + y * 311.7) * 43758.5; return q - floor(q); };
const BG = (c) => { c.imageSmoothingQuality = 'high'; c.drawImage(TEX(), 0, 0, W, H); const r = mulberry32(4); N(9000, () => { const x = r() * W, y = r() * H, e = abs(y / 2 - cx(x / 2)); if (e > 130) { E(c, x, y, 1 + r() * 9, 0.8 + r() * 1.6, al(r() > 0.5 ? '#fff0cc' : '#8a5a2a', 0.16), null, 0, 0.45); } else if (e > 20) C(c, x, y, 1 + r() * 2.4, al(r() > 0.5 ? '#1c4a20' : '#a8cf6a', 0.4)); }); N(26, () => { const x = r() * W, s = r() > 0.5 ? 1 : -1, y = (cx(x / 2) + s * (62 + r() * 30)) * 2; N(14, () => R(c, x + (r() - 0.5) * 60, y + (r() - 0.5) * 40, 6 + r() * 7, 5 + r() * 6, pal(['#f2e0c0', '#c9a67c', '#e6c9a0'], r()), 1)); }); };
const DRAW = (c, t) => {
  const rv = (x, o) => [x, (cx(x / 2)) * 2 + o]; N(7, (j) => { c.setLineDash([26 + j * 7, 70]); c.lineDashOffset = -t * (96 + j * 7) * 6; P(c, N(66, (i) => rv(i * 30 - 20, (j - 3) * 7)), null, al('#e6fbff', 0.5), 2.6, true); c.setLineDash([]); });
  const sx = lp(-300, W + 300, t); C(c, sx, cx(sx / 2) * 2, 230, RG(c, sx, cx(sx / 2) * 2, 230, al('#fff6d0', 0.55), al('#fff6d0', 0)));
  // feluka
  N(6, (i) => { const d = i % 2 ? -1 : 1, u = fr(i * 0.29 + t), x = d > 0 ? u * (W + 200) - 100 : W + 100 - u * (W + 200), p = rv(x, d * 9), q = rv(x + 8, d * 9), a = atan2(q[1] - p[1], q[0] - p[0]) + (d > 0 ? 0 : PI); at(c, p[0], p[1], a, 1.25, () => { P(c, [[-14, 0], [-84, -16], [-84, 16]], al('#dff6ff', 0.3)); M(c, [[22, 0], [2, -6], [-16, -4], [-16, 4], [2, 6]], '#6b4423'); M(c, [[12, -2], [-10, -24], [-13, -3]], '#ffffff'); M(c, [[14, 4], [-8, -18], [-11, 3]], al('#2c3c30', 0.25)); }); });
  // debu pasir & bayang awan
  rn(12, 5).forEach((d) => { const u = fr(d.a + t), x = -400 + u * (W + 800), y = (d.b > 0.5 ? 60 + d.c * 210 : 800 + d.c * 250), rx = 200 + d.d * 170; c.save(); c.translate(x, y); c.rotate(0.12); c.scale(1, 0.13); C(c, 0, 0, rx, RG(c, 0, 0, rx, al('#fff3d6', 0.5), al('#fff3d6', 0))); c.restore(); });
  rn(4, 8).forEach((d) => { const u = fr(d.a + t), x = -500 + u * (W + 1000), y = 100 + d.b * 880; N(5, (k) => { const X = x + (k - 2) * 74, Y = y + (k % 2) * 34, q = 90 + (k % 3) * 24; C(c, X + 46, Y + 74, q, RG(c, X + 46, Y + 74, q, al('#2c1c0c', 0.3), al('#2c1c0c', 0))); }); N(7, (k) => { const X = x + (k - 3) * 58, Y = y + sin(k * 2.3) * 28, q = 70 + (k % 3) * 24; C(c, X, Y, q, RG(c, X, Y, q, al('#ffffff', 0.85), al('#ffffff', 0.4), al('#ffffff', 0))); }); });
};
export const G0917NileRibbon = () => <Scene bg={BG} d={DRAW} />;
