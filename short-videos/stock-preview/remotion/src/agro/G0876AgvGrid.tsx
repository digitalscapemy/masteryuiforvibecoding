// @ts-nocheck
import React from 'react';
import {pulse} from '../lib';
import {Scene, PI, sin, cos, abs, floor, atan2, fr, lp, ss, mix, sh, al, P, C, R, L, at, N, Sp, put, fill, vig} from './G0801CaneRollers';

/* robot gudang dari atas membawa rak hasil */
const GP = '#2b3036', YL = '#ffcf2e', GN = '#58d68a', G = 120;
const CC = ['#ff7a4a', '#8fd05a', '#ffd24a', '#c77dd8', '#f0503a', '#fff3d8'];
const rack = N(6, (k) => Sp(130, 130, (c) => { R(c, -50, -46, 104, 104, al('#000000', 0.4), 10); R(c, -54, -54, 108, 108, '#e9edf0', 10); N(4, (i) => { const x = -48 + (i % 2) * 50, y = -48 + floor(i / 2) * 50; R(c, x, y, 46, 46, '#aab4bc', 5); N(4, (j) => { const a = x + 13 + (j % 2) * 20, b = y + 13 + floor(j / 2) * 20, q = CC[(k + i) % 6]; C(c, a, b, 9.5, sh(q, -0.18)); C(c, a - 1.5, b - 1.5, 7, q); }); }); }));
const BG = (c) => { fill(c, GP); for (let y = 0; y < 9; y++) for (let x = 0; x < 16; x++) { R(c, x * G + 3, y * G + 3, G - 6, G - 6, (x + y) % 2 ? '#31373e' : '#343b43', 8); R(c, x * G + G / 2 - 9, y * G + G / 2 - 9, 18, 18, null, 3, '#4b545e', 4); } for (let y = 1; y < 8; y += 3) for (let x = 1; x < 15; x++) if (x % 5) { if (!(y === 1 && x < 6)) put(c, rack[(x * 2 + y) % 6], x * G + G / 2, y * G + G / 2); } N(5, (i) => R(c, 1800 + 0, 60 + i * 216, 106, 90, '#ffcf2e', 8)); N(5, (i) => R(c, 1808, 68 + i * 216, 90, 74, '#3a4149', 6)); };
// laluan tertutup sepanjang garis grid
const PT = [[[0, 2], [5, 2], [5, 5], [0, 5]], [[10, 2], [10, 5], [5, 5], [5, 3], [7, 3], [7, 2]], [[15, 0], [15, 6], [10, 6], [10, 3], [13, 3], [13, 0]], [[0, 8], [0, 6], [9, 6], [9, 8]], [[14, 8], [14, 5], [12, 5], [12, 6], [11, 6], [11, 8]], [[5, 0], [9, 0], [9, 2], [6, 2], [6, 0]]];
const path = (p) => { const s = []; let L0 = 0; p.forEach((a, i) => { const b = p[(i + 1) % p.length], l = abs(a[0] - b[0]) + abs(a[1] - b[1]); if (l) { s.push({a, b, l, o: L0, an: atan2(b[1] - a[1], b[0] - a[0])}); L0 += l; } }); return {s, L: L0}; };
const PP = PT.map(path);
const DRAW = (c, t) => {
  PP.forEach((q, i) => { c.setLineDash([16, 18]); c.lineDashOffset = -t * 34 * 12; P(c, PT[i].map(([x, y]) => [x * G + G / 2, y * G + G / 2]), null, al(i % 2 ? GN : YL, 0.3), 7); c.setLineDash([]); });
  PP.forEach((q, i) => N(i === 0 || i === 3 ? 2 : 1, (m) => { const at1 = (v) => { const d = fr(v) * q.L, g = q.s.find((g) => d >= g.o && d < g.o + g.l) || q.s[0], e = d - g.o, k = ss(0, 1, e / g.l) * 0.4 + (e / g.l) * 0.6; return {x: lp(g.a[0], g.b[0], k) * G + G / 2, y: lp(g.a[1], g.b[1], k) * G + G / 2, g, e}; }; const v = t * (i % 2 ? -1 : 1) + i * 0.17 + m / 2, p = at1(v), dir = i % 2 ? PI : 0; const j = q.s.indexOf(p.g), nx = q.s[(j + 1) % q.s.length], pv = q.s[(j + q.s.length - 1) % q.s.length]; let an = p.g.an; const df = (a, b) => atan2(sin(b - a), cos(b - a)); const r = 0.35; if (p.e > p.g.l - r) an += df(p.g.an, nx.an) * 0.5 * ((p.e - p.g.l + r) / r); else if (p.e < r) an -= df(pv.an, p.g.an) * 0.5 * (1 - p.e / r); const A = an + dir; for (let z = 1; z < 7; z++) { const w = at1(v - z * 0.012 * (i % 2 ? -1 : 1)); C(c, w.x, w.y, 30 - z * 3, al(i % 2 ? GN : YL, 0.1)); } at(c, p.x, p.y, A, 1, () => { const g = c.createLinearGradient(50, 0, 190, 0); g.addColorStop(0, al('#ffffff', 0.3)); g.addColorStop(1, al('#ffffff', 0)); P(c, [[50, -30], [190, -66], [190, 66], [50, 30]], g); R(c, -58, -46, 124, 108, al('#000000', 0.45), 22); R(c, -62, -54, 124, 108, i % 2 ? GN : YL, 24); R(c, 36, -38, 18, 76, '#20252a', 8); C(c, 46, -24, 5, '#ffffff'); C(c, 46, 24, 5, '#ffffff'); }); put(c, rack[(i * 2 + m) % 6], p.x, p.y, A, 0.86); const bl = pulse(t * 4, i * 0.17, 0.1); at(c, p.x, p.y, A, 1, () => C(c, -52, 0, 6 + 3 * bl, mix('#20252a', '#ffffff', bl))); }));
};
const FG = (c) => vig(c, 0.35);
export const G0876AgvGrid = () => <Scene bg={BG} d={DRAW} fg={FG} />;
