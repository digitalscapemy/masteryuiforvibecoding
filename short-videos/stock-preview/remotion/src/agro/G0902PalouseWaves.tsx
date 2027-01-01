// @ts-nocheck
import React from 'react';
import {W, H, TAU, mulberry32} from '../lib';
import {Scene, mk, sin, cos, floor, hypot, atan2, fr, cl, lp, al, LG, RG, P, C, E, R, at, N, once, rn, fill} from './G0801CaneRollers';

/* bukit gandum sutera: lorek relief dikira sekali, bayang awan dan jalur cahaya bergerak */
const HW = 960, HH = 540;
const relief = once(() => { const h = new Float32Array((HW + 2) * (HH + 2)), id = (x, y) => y * (HW + 2) + x; for (let y = 0; y < HH + 2; y++) for (let x = 0; x < HW + 2; x++) { const u = x / 210, v = y / 92, w = 0.9 * sin(u * 0.9 + v * 0.35) + 0.5 * sin(v * 0.7 - u * 0.5 + 1); h[id(x, y)] = sin(u * 1.3 + w + v * 0.5) * 0.7 + sin(v * 1.5 - u * 0.7 + w * 0.8) * 0.62 + 0.25 * sin(u * 3.1 + v * 2 + w); } return {h, id}; });
const BASE = once(() => { const {h, id} = relief(), c = mk(HW, HH, 1), d = c.createImageData(HW, HH); for (let y = 0; y < HH; y++) for (let x = 0; x < HW; x++) { const gx = h[id(x + 1, y)] - h[id(x, y)], gy = h[id(x, y + 1)] - h[id(x, y)], l = cl(0.52 - gx * 34 - gy * 11), z = h[id(x, y)], f = fr(z * 1.15 + 0.1 * sin(x / 60)), st = 0.5 + 0.5 * sin(z * 74); const kind = floor(fr(z * 0.47 + 0.31) * 3); const A = [[196, 214, 74], [233, 191, 84], [122, 160, 58]][kind], B2 = [[64, 92, 34], [150, 96, 36], [38, 70, 34]][kind]; const s = l * (0.9 + 0.1 * st), i = (y * HW + x) * 4, hz = (1 - y / HH) ** 2 * 0.34; [0, 1, 2].forEach((q) => { d.data[i + q] = lp(lp(B2[q], A[q], s), [226, 232, 206][q], hz); }); d.data[i + 3] = 255; } c.putImageData(d, 0, 0); return c.canvas; });
const BG = (c) => { c.imageSmoothingQuality = 'high'; c.drawImage(BASE(), 0, 0, W, H); const {h, id} = relief(); // alur tanaman halus
  const ht = (x, y) => h[id(cl(floor(x / 2), 0, HW), cl(floor(y / 2), 0, HH))]; const r = mulberry32(3); c.lineWidth = 1.2; for (let i = 0; i < 5200; i++) { let x = r() * W, y = r() * H; c.beginPath(); c.moveTo(x, y); const k = r() > 0.5; for (let q = 0; q < 16; q++) { const gx = ht(x + 4, y) - ht(x - 4, y), gy = ht(x, y + 4) - ht(x, y - 4), m = hypot(gx, gy) || 1; x += (-gy / m) * 7; y += (gx / m) * 7; c.lineTo(x, y); } c.strokeStyle = al(k ? '#fff6c0' : '#2f4416', 0.1); c.stroke(); } };
const CL = rn(7, 5);
const DRAW = (c, t) => {
  CL.forEach((d) => { const u = fr(d.a + t), x = -700 + u * (W + 1400), y = 120 + d.b * 900, rx = 300 + d.c * 260, ry = 70 + d.d * 70; N(3, (k) => { c.save(); c.translate(x + (k - 1) * rx * 0.5, y + (k % 2) * ry * 0.5); c.rotate(-0.16); c.scale(1, ry / rx); C(c, 0, 0, rx, RG(c, 0, 0, rx, al('#12240f', 0.44), al('#12240f', 0.26), al('#12240f', 0))); c.restore(); }); });
  N(4, (i) => { const x = fr(t + i / 4) * (W + 1200) - 600; P(c, [[x, 0], [x + 220, 0], [x - 80, H], [x - 380, H]], al('#fff3b8', 0.075)); });
  // jentuai kecil merayap di lereng
  const u = fr(t), x = lp(-80, W + 80, u), y = 700 + 46 * sin((x / W) * TAU) + 20 * sin((x / W) * TAU * 2 + 1), a = atan2(46 * cos((x / W) * TAU) * TAU / W + 40 * cos((x / W) * TAU * 2 + 1) * TAU / W, 1); N(26, (i) => { const q = i / 26, X = x - 30 - q * 150, Y = y - 14 - q * 50 - 20 * sin(q * 5 + TAU * t * 2), z = 8 + q * 46; C(c, X, Y, z, al('#f2dca0', 0.16 * (1 - q))); }); at(c, x, y, a, 1, () => { E(c, 4, 15, 46, 8, al('#1c2a10', 0.45)); R(c, -26, -18, 48, 26, '#d8402c', 5); R(c, 4, -32, 19, 17, '#dff0f6', 3); R(c, -26, -18, 48, 8, '#f2705a', 4); R(c, 28, 2, 11, 13, '#f2c14a', 2); C(c, -14, 9, 8, '#23262a'); C(c, 13, 9, 9, '#23262a'); });
};
const FG = (c) => { fill(c, LG(c, 0, 0, 0, 330, al('#f4f3dc', 0.55), al('#f4f3dc', 0))); };
export const G0902PalouseWaves = () => <Scene bg={BG} d={DRAW} fg={FG} />;
