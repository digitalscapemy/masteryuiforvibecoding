// @ts-nocheck
import React from 'react';
import {W, H, TAU, wave, mulberry32} from '../lib';
import {Scene, PI, sin, cos, abs, min, floor, hypot, atan2, fr, lp, al, pal, pt, M, C, R, L, at, clip, N, rn, fill} from './G0801CaneRollers';

/* abstrak organik dari udara: tasik garam merah jambu */
const LK = [[960, 560, 430, 250, 2], [360, 250, 190, 120, 5], [1610, 290, 220, 130, 8], [320, 880, 160, 90, 1], [1560, 900, 190, 100, 4]];
const edge = (l, q, i) => { const [x, y, rx, ry, s] = LK[l]; const a = (i / 90) * TAU, r = 1 + 0.16 * sin(a * 2 + s) + 0.09 * sin(a * 3 + s * 2) + 0.05 * sin(a * 5 + s * 3) + 0.025 * sin(a * 9 + s); return [x + cos(a) * rx * r * q, y + sin(a) * ry * r * q]; };
const ring = (l, q) => N(90, (i) => edge(l, q, i));
const BG = (c) => { fill(c, '#e3bd6a'); const r = mulberry32(5); // gandum mengalir mengelilingi tasik
  const fld = (x, y) => { let s = 9; LK.forEach(([a, b, rx, ry], l) => { const d = hypot((x - a) / rx, (y - b) / ry); s = min(s, d); }); return s; }; for (let i = 0; i < 9000; i++) { let x = r() * W, y = r() * H; const k = ['#f2d48a', '#c9983f', '#fbe6ac', '#d9ab52', '#b8842f'][floor(r() * 5)]; c.beginPath(); c.moveTo(x, y); for (let q = 0; q < 13; q++) { const e = 3, gx = fld(x + e, y) - fld(x - e, y), gy = fld(x, y + e) - fld(x, y - e), m = hypot(gx, gy) || 1; x += (-gy / m) * 8; y += (gx / m) * 8; c.lineTo(x, y); } pt(c, null, al(k, 0.5), 2 + r() * 3); } LK.forEach((_, l) => { M(c, ring(l, 1.24), '#8f9a5a'); M(c, ring(l, 1.17), '#a8ae6a'); M(c, ring(l, 1.1), '#f4ece0'); M(c, ring(l, 1.05), '#fffaf4'); M(c, ring(l, 1), '#ffd3da'); }); N(330, () => { const l = floor(r() * 5), p = edge(l, 1.16 + r() * 0.14, r() * 90), q = 7 + r() * 11; C(c, p[0] + 8, p[1] + 11, q, al('#3a2c10', 0.35)); C(c, p[0], p[1], q, pal(['#4f6a3a', '#7f9a5a', '#3f5630'], r())); C(c, p[0] - q * 0.3, p[1] - q * 0.3, q * 0.45, al('#c6d6a0', 0.6)); }); };
const DRAW = (c, t) => {
  LK.forEach((q, l) => { const KS2 = ['#ffb9c8', '#ff9fb8', '#f783a6', '#ee6a96', '#e05588', '#d1447c']; KS2.forEach((k, i) => M(c, N(90, (m) => { const a = (m / 90) * TAU; return edge(l, 0.97 - i * 0.145 + 0.028 * sin(a * 4 + TAU * t + i) + 0.018 * sin(a * 7 - TAU * 2 * t + i * 2), m); }), k)); clip(c, (c) => { ring(l, 0.98).forEach((p, i) => (i ? c.lineTo(...p) : c.moveTo(...p))); }, () => { N(26, (i) => { const r = rn(1, i + l * 30)[0], u = fr(r.a + t), x = q[0] + (r.b - 0.5) * q[2] * 2.1, y = q[1] + (r.c - 0.5) * q[3] * 2; L(c, x + u * 50, y, x + u * 50 + 24 + r.d * 50, y - 3, al('#ffffff', 0.55 * sin(PI * u)), 3); }); }); N(5, (i) => { c.setLineDash([30 + i * 9, 24]); c.lineDashOffset = (i % 2 ? 1 : -1) * t * (54 + i * 9); M(c, ring(l, 1.005 + i * 0.011), null, al('#ffffff', 0.6), 3); c.setLineDash([]); }); });
  // jentuai mengikut lengkung sekeliling tasik besar
  const u = fr(t), a = u * 90, p = edge(0, 1.42, a), p2 = edge(0, 1.42, a + 0.5), an = atan2(p2[1] - p[1], p2[0] - p[0]); const tr = N(36, (i) => edge(0, 1.42, a - i * 1.1)); for (let i = 1; i < tr.length; i++) L(c, ...tr[i - 1], ...tr[i], al('#fff3cc', 0.75 * (1 - i / 36)), 36); N(9, (i) => { const q = edge(0, 1.42, a - 1 - i * 0.7); C(c, q[0] - 8, q[1] - 8 - i * 3, 14 + i * 5, al('#fff3d6', 0.32 * (1 - i / 9))); }); at(c, p[0], p[1], an, 1, () => { R(c, -28, -12, 58, 32, al('#3a2c10', 0.4), 5); R(c, -32, -16, 50, 30, '#d8402c', 5); R(c, -6, -11, 16, 20, '#2c3a44', 3); R(c, 18, -24, 12, 48, '#f2b632', 3); });
  // jalan & burung
  N(3, (i) => { const v = fr(t + i / 3), x = lp(-100, W + 100, v), y = 480 + i * 90 + 60 * sin(TAU * (v + i * 0.3)); N(5, (k) => { const s = k % 2 ? 1 : -1, X = x - ceil(k / 2) * 32, Y = y + s * ceil(k / 2) * 19, f = 0.4 + 0.6 * abs(wave(t, 6, k * 0.13 + i * 0.3)); at(c, X, Y, 0.1, 1, () => { M(c, [[16, 0], [0, -3], [-13, 0], [0, 3]], '#ffffff'); M(c, [[5, 0], [-3, -21 * f], [-9, -22 * f], [-4, 0], [-9, 22 * f], [-3, 21 * f]], '#ffffff'); }); }); });
};
const ceil = Math.ceil;
export const G0942WheatbeltSalt = () => <Scene bg={BG} d={DRAW} />;
