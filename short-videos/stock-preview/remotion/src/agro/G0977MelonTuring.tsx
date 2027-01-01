// @ts-nocheck
import React from 'react';
import {W, H, TAU, mulberry32} from '../lib';
import {Scene, mk, PI, sin, cos, abs, pow, cl, lp, LG, RG, C, E, N, once, ns, fbm, vig} from './G0801CaneRollers';

/* kulit tembikai: jalur corak turing merayap */
const w = 960, h = 540;
const F0 = once(() => { const a = new Float32Array(w * h), b = new Float32Array(w * h), d = new Float32Array(w * h); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = y * w + x; a[i] = fbm(x / 90, y / 60, 2); b[i] = fbm(x / 17, y / 21, 5); d[i] = ns(x / 5, y / 7, 8); } return [a, b, d]; });
const BUF = once(() => { const c = mk(w, h, 1); return [c, c.createImageData(w, h)]; });
const DRAW = (c, t) => { const [A, B, D] = F0(), [s, im] = BUF(), o = im.data, T = TAU * t; for (let y = 0; y < h; y++) { const k1 = sin(y / 46 + T), k2 = sin(y / 23 - T * 2), k3 = cos(y / 15 + T); for (let x = 0; x < w; x++) { const i = y * w + x, u = x / 29 + 5.4 * A[i] + 0.55 * k1 + 0.28 * k2 + 0.3 * sin(x / 70 + T), v = sin(u) + (B[i] - 0.5) * (3.6 + 0.9 * sin(x / 31 + T + 6 * A[i])) + 0.14 * k3, m = cl(v * 2.6 + 0.35), q = D[i] * 0.16 + B[i] * 0.3, n = abs(sin(u * 2.5 + B[i] * 9 + 0.4 * k1)), L0 = cl((0.1 - n) * 8) * (1 - m) * 0.5, l = 0.78 + 0.3 * sin((y / h) * PI) * (1 - 0.3 * abs(x / w - 0.42)); const r = lp(176 - 60 * L0 + 40 * q, 18 + 34 * q, m) * l, g = lp(214 - 50 * L0 + 30 * q, 74 + 50 * q, m) * l, b = lp(92 - 40 * L0 + 40 * q, 38 + 26 * q, m) * l, j = i * 4; o[j] = r; o[j + 1] = g; o[j + 2] = b; o[j + 3] = 255; } } s.putImageData(im, 0, 0); c.imageSmoothingQuality = 'high'; c.drawImage(s.canvas, 0, 0, W, H); const X = lp(-700, W + 700, t); c.fillStyle = LG(c, X - 500, 0, X + 500, 300, 'rgba(255,255,230,0)', 'rgba(255,255,230,0.17)', 'rgba(255,255,230,0)'); c.fillRect(0, 0, W, H); };
const FG = (c) => { const r = mulberry32(12); N(150, () => { const x = r() * W, y = r() * H, q = 4 + pow(r(), 3) * 30; E(c, x + q * 0.25, y + q * 0.35, q, q * 0.95, 'rgba(0,26,8,0.35)'); C(c, x, y, q, RG(c, x + q * 0.3, y + q * 0.4, q * 1.3, 'rgba(240,255,210,0.55)', 'rgba(200,240,160,0.16)', 'rgba(10,50,20,0.35)')); E(c, x - q * 0.35, y - q * 0.42, q * 0.26, q * 0.18, 'rgba(255,255,255,0.92)', null, 0, -0.6); C(c, x + q * 0.42, y + q * 0.45, q * 0.1, 'rgba(255,255,255,0.6)'); }); vig(c, 0.34, '#032010'); };
export const G0977MelonTuring = () => <Scene d={DRAW} fg={FG} />;
