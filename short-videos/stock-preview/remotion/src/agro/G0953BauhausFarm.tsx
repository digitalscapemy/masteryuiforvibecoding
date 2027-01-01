// @ts-nocheck
import React from 'react';
import {wave} from '../lib';
import {Scene, PI, abs, max, floor, fr, ss, pt, P, C, R, at, clip, grain, N, fill} from './G0801CaneRollers';

/* poster bauhaus: kandang, matahari, lembu, bajak dalam jubin */
const [r0, b0, y0, k0, w0] = ['#d6362b', '#1f4fa3', '#f2b91d', '#1b1b1d', '#f3ead6'];
const q4 = (t, p) => { const u = fr(t + p) * 4, i = floor(u); return (i + ss(0.25, 0.8, u - i)) * PI / 2; };
const q2 = (t, p) => { const u = fr(t + p) * 2, i = floor(u); return abs(i - ss(0.3, 0.72, u - i)) ; };
const qr = (c, x, y, r, a, k) => { c.beginPath(); c.moveTo(x, y); c.arc(x, y, r, a, a + PI / 2); c.closePath(); pt(c, k); };
const hf = (c, x, y, r, a, k) => { c.beginPath(); c.arc(x, y, r, a, a + PI); c.closePath(); pt(c, k); };
const T = {
  barn: (c, t, p) => { R(c, -150, -150, 300, 300, y0); R(c, -95, -10, 190, 160, r0); P(c, [[-120, -10], [0, -110], [120, -10]], k0); const o = q2(t, p); R(c, -45, 50, 90, 100, k0); R(c, -45 - 44 * o, 50, 45, 100, w0); R(c, 44 * o, 50, 45, 100, w0); C(c, 0, -46, 18, w0); },
  sun: (c, t, p) => { R(c, -150, -150, 300, 300, b0); at(c, 0, 0, q4(t, p), 1, () => { hf(c, 0, 0, 115, 0, r0); hf(c, 0, 0, 115, PI, y0); hf(c, 0, 0, 60, PI, r0); hf(c, 0, 0, 60, 0, y0); }); },
  cow: (c, t, p) => { R(c, -150, -150, 300, 300, r0); const d = 9 * wave(t, 2, p); R(c, -105, -35, 165, 105, w0); qr(c, -105, -35, 75, 0, k0); hf(c, 15, 70, 38, PI, k0); [-100, -62, 8, 38].forEach((x) => R(c, x, 70, 20, 62, k0)); at(c, 60, -30, 0, 1, () => { c.translate(0, d); P(c, [[-15, -50], [75, -50], [45, 50], [15, 50]], w0); R(c, 13, 30, 34, 22, y0); hf(c, 30, -50, 40, PI, k0); hf(c, 30, -52, 24, PI, r0); C(c, 12, -18, 7, k0); C(c, 48, -18, 7, k0); }); at(c, -105, -30, 0.2 * wave(t, 2, p + 0.2), 1, () => { R(c, -12, 0, 10, 82, k0); C(c, -7, 88, 12, y0); }); },
  plough: (c, t, p) => { R(c, -150, -150, 300, 300, w0); const x = 46 * wave(t, 1, p); N(5, (i) => R(c, -150, 70 + i * 17, 300, 9, k0)); at(c, x, 0, 0, 1, () => { C(c, -50, 20, 52, b0); C(c, -50, 20, 22, w0); at(c, -50, 20, q4(t, p), 1, () => { R(c, -50, -5, 100, 10, w0); R(c, -5, -50, 10, 100, w0); }); P(c, [[-10, 0], [100, 0], [100, -12], [-10, -12]], k0); P(c, [[40, -5], [100, 72], [40, 72]], r0); P(c, [[95, -6], [128, -95], [140, -90], [108, 0]], k0); }); },
  wheat: (c, t, p) => { R(c, -150, -150, 300, 300, k0); R(c, -5, -100, 10, 250, y0); N(4, (i) => { const y = -70 + i * 52, a = 0.35 * wave(t, 1, p + i * 0.08); at(c, 5, y, a, 1, () => qr(c, 0, 0, 56, -PI / 2, y0)); at(c, -5, y, -a, 1, () => qr(c, 0, 0, 56, PI, i % 2 ? w0 : y0)); }); hf(c, 0, -106, 20, PI, r0); },
  arcs: (c, t, p) => { R(c, -150, -150, 300, 300, y0); at(c, 0, 0, q4(t, p), 1, () => clip(c, () => c.rect(-150, -150, 300, 300), () => { [300, 245, 190, 135, 80].forEach((r, i) => qr(c, -150, -150, r, 0, [k0, y0, b0, y0, r0][i])); })); },
  tree: (c, t, p) => { R(c, -150, -150, 300, 300, '#e9dcc0'); R(c, -12, 10, 24, 140, k0); at(c, 0, -20, q4(t, p), 1, () => { qr(c, 0, 0, 96, 0, b0); qr(c, 0, 0, 96, PI / 2, r0); qr(c, 0, 0, 96, PI, b0); qr(c, 0, 0, 96, PI * 1.5, y0); C(c, 0, 0, 26, w0); }); R(c, -150, 128, 300, 22, r0); },
  rows: (c, t, p) => { R(c, -150, -150, 300, 300, w0); clip(c, () => c.rect(-150, -150, 300, 300), () => { for (let i = -7; i < 7; i++) { const x = (i + fr(t * 2 + p)) * 60; P(c, [[x, -150], [x + 30, -150], [x + 180, 0], [x + 150, 0]], r0); P(c, [[x + 150, 0], [x + 180, 0], [x + 30, 150], [x, 150]], b0); } }); C(c, 0, 0, 44, y0); C(c, 0, 0, 20, k0); },
  hen: (c, t, p) => { R(c, -150, -150, 300, 300, b0); const a = 0.28 * max(0, wave(t, 3, p)); hf(c, -10, -6, 95, 0, w0); qr(c, -10, -6, 62, 0.1, y0); P(c, [[-105, -6], [-130, -90], [-62, -6]], r0); at(c, 50, 0, a, 1, () => { R(c, -14, -86, 58, 90, w0); hf(c, 15, -86, 29, PI, r0); P(c, [[44, -66], [84, -52], [44, -38]], y0); C(c, 26, -60, 6, k0); }); R(c, -30, 86, 10, 44, y0); R(c, 10, 86, 10, 44, y0); R(c, -150, 130, 300, 20, k0); },
};
const GR = ['sun', 'barn', 'wheat', 'rows', 'cow', 'arcs', 'tree', 'plough', null, null, 'sun', 'hen', 'cow', 'arcs', 'hen', 'wheat', 'barn', 'plough'];
const BG = (c) => { fill(c, w0); R(c, 654, 390, 612, 300, '#faf3e2'); R(c, 654, 678, 612, 12, k0); };
const DRAW = (c, t) => { GR.forEach((g, i) => { if (!g) return; const x = 30 + (i % 6) * 312 + 150, y = 78 + floor(i / 6) * 312 + 150; at(c, x, y, 0, 1, () => clip(c, () => c.rect(-150, -150, 300, 300), () => T[g](c, t, (i * 0.137) % 1))); }); };
const FG = (c) => grain(c, 0.16, 3);
export const G0953BauhausFarm = () => <Scene bg={BG} d={DRAW} fg={FG} />;
