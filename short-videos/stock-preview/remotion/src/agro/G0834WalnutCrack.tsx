// @ts-nocheck
import React from 'react';
import {W, H, TAU, mulberry32} from '../lib';
import {Scene, PI, sin, cos, abs, max, sqrt, fr, cl, ss, win, al, LG, RG, pt, P, M, C, R, L, at, clip, box, N, Sp, put, rn, fill, hatch} from './G0801CaneRollers';

/* lukisan silang: walnut dalam penekan skru kayu */
const IK = '#3b2314', PP = '#efe2c4', CX = 1230, CY = 640;
const BG = (c) => { fill(c, RG(c, 1100, 500, 1300, '#f8eed6', PP, '#d8c296')); const r = mulberry32(3); N(260, () => C(c, r() * W, r() * H, r() * 26, al('#b8955c', 0.05))); hatch(c, (c) => c.ellipse(CX, 985, 620, 54, 0, 0, TAU), 0.02, 9, al(IK, 0.7), 2.6); hatch(c, (c) => c.ellipse(CX + 40, 985, 480, 38, 0, 0, TAU), 0.9, 11, al(IK, 0.55), 2.2); };
const wood = (c, path, box, ang, f = '#c99a64') => { c.beginPath(); path(c); pt(c, f); hatch(c, path, ang, 10, al(IK, 0.5), 2.2, box); c.beginPath(); path(c); pt(c, null, IK, 6); };
const half = (s) => N(25, (i) => { const a = -PI / 2 + (i / 24) * PI; const r = 150 * (1 + 0.05 * sin(a * 9) + 0.02 * sin(a * 17)); return [s * cos(a) * r * 0.9 + s * 3, sin(a) * r * 1.02]; });
const HF = [-1, 1].map((s) => Sp(360, 380, (c) => { const p = half(s), path = (c) => p.forEach((q, i) => (i ? c.lineTo(...q) : c.moveTo(...q))); P(c, p, '#b98550'); hatch(c, path, s > 0 ? 0.9 : -0.3, 11, al(IK, s > 0 ? 0.75 : 0.45), 2.6, [-180, -180, 360, 360]); N(5, (i) => { M(c, N(9, (k) => { const v = (k / 8 - 0.5) * 250; return [s * (18 + i * 26 + 9 * sin(k * 1.9 + i * 2)) * sqrt(max(0.05, 1 - (v / 155) ** 2)), v]; }), null, IK, 4.5, true); M(c, N(9, (k) => { const v = (k / 8 - 0.5) * 250; return [s * (24 + i * 26 + 9 * sin(k * 1.9 + i * 2)) * sqrt(max(0.05, 1 - (v / 155) ** 2)), v]; }), null, '#e6bd86', 2.6, true); }); P(c, p, null, IK, 6); }));
const KN = Sp(300, 340, (c) => { const lobe = (s) => { M(c, N(20, (i) => { const a = (i / 20) * TAU, r = 1 + 0.12 * sin(a * 5 + s); return [s * 48 + cos(a) * 56 * r, sin(a) * 116 * r]; }), '#f0d29a', IK, 5); N(4, (i) => M(c, N(6, (k) => [s * (20 + i * 18) + 8 * sin(k * 2 + i), -80 + k * 32]), null, '#a8723a', 5, true)); }; lobe(-1); lobe(1); L(c, 0, -90, 0, 90, IK, 6); });
const DRAW = (c, t) => {
  const s = win(t, 0.04, 0.4, 0.74, 0.96), crack = ss(0.28, 0.4, t) * (1 - ss(0.78, 0.92, t)), gap = 62 * crack, pr = 46 * s;
  // rangka: cincin kayu tebal
  const ring = (c) => { c.ellipse(CX, CY, 330, 330, 0, 0, TAU); c.moveTo(CX + 236, CY); c.ellipse(CX, CY, 236, 240, 0, TAU, 0, true); }; c.beginPath(); ring(c); pt(c, LG(c, CX - 330, 0, CX + 330, 0, '#d9ab74', '#a8723c')); N(46, (i) => { const a = (i / 46) * TAU; c.beginPath(); c.arc(CX, CY, 250 + (i % 7) * 11, a, a + 0.9); pt(c, null, al(IK, 0.35), 2.4); }); C(c, CX, CY, 330, null, IK, 7); C(c, CX, CY, 238, null, IK, 7); N(40, (i) => { const a = -0.4 + i * 0.045; L(c, CX + cos(a) * 292, CY + sin(a) * 292, CX + cos(a) * 326, CY + sin(a) * 326, al(IK, 0.6), 2.6); });
  clip(c, (c) => c.arc(CX, CY, 236, 0, TAU), () => { at(c, CX, CY + 66, 0, 1, () => { if (gap > 1) put(c, KN, 0, 0, 0, 0.94 * ss(0, 0.5, crack)); at(c, -gap, 0, -0.16 * crack, 1, () => put(c, HF[0], 0, 0)); at(c, gap, 0, 0.16 * crack, 1, () => put(c, HF[1], 0, 0)); if (crack < 0.3) N(4, (i) => P(c, N(5, (k) => [(i - 1.5) * 20 * s + (k % 2 ? 9 : -9) * s, -130 + k * 60 * s]), null, al(IK, s), 4, true)); }); });
  // skru menegak
  const yb = CY - 178 + pr; clip(c, (c) => c.rect(CX - 60, 60, 120, yb - 60), () => { R(c, CX - 44, 60, 88, yb - 60, '#c99a64'); N(26, (i) => { const y = 60 + ((i + fr(s * 4)) * 26) - 26; P(c, [[CX - 48, y], [CX + 48, y + 20], [CX + 48, y + 32], [CX - 48, y + 12]], '#8f5f30'); L(c, CX - 48, y + 12, CX + 48, y + 32, IK, 4); }); R(c, CX + 14, 60, 34, yb - 60, al(IK, 0.2)); L(c, CX - 46, 60, CX - 46, yb, IK, 5); L(c, CX + 46, 60, CX + 46, yb, IK, 5); });
  wood(c, (c) => c.roundRect(CX - 74, yb - 26, 148, 42, 14), [CX - 80, yb - 30, 160, 50], 0.3); wood(c, (c) => c.roundRect(CX - 96, CY - 350, 192, 96, 22), [CX - 100, CY - 356, 200, 110], 0.15, '#b98550');
  // pemegang T berputar (unjuran lebar)
  const a = s * TAU * 1.5, w = 60 + 220 * abs(cos(a)); wood(c, (c) => c.roundRect(CX - w, 62 + pr, w * 2, 58, 29), [CX - 300, 50 + pr, 600, 80], 0.05); C(c, CX + cos(a) * w * 0.86, 91 + pr, 17, '#e6bd86', IK, 5); R(c, CX - 52, 100 + pr, 104, 34, '#b98550', 8, IK, 5);
  rn(18, 3).forEach((d) => { const u = cl((t - 0.3 - d.a * 0.08) / 0.2); if (u > 0 && u < 1) at(c, CX + (d.b - 0.5) * 420 * u, CY + 20 - sin(PI * u) * 150 * d.c + u * u * 300, d.d * 6 + u * 6, 1 - u * 0.4, () => P(c, [[-15, 7], [0, -13], [15, 9]], '#b98550', IK, 4)); });
  N(3, (i) => { const x = 250 + i * 190; at(c, x, 900 - i * 14, 0.2 * sin(TAU * (t + i * 0.3)) + i, 0.66, () => { put(c, HF[0], 0, 0); put(c, HF[1], 0, 0); }); });
};
export const G0834WalnutCrack = () => <Scene bg={BG} d={DRAW} />;
