// @ts-nocheck
import React from 'react';
import {W, H, TAU, wave} from '../lib';
import {Scene, PI, sin, cos, abs, min, fr, lp, mix, al, LG, pt, P, M, C, R, L, at, leaf, grain, N, rn, hill, band, fill} from './G0801CaneRollers';

/* grafik Afrika tegas: kebun pisang dan kopi bawah gunung bersalji */
const DK = '#2a1030', GN2 = ['#0f7a4a', '#2fae5a', '#8fd94a', '#0a5a3c'];
const BG = (c) => { fill(c, LG(c, 0, 0, 0, 760, '#3a1a6a', '#a82a7a', '#ff5a5a', '#ffb04a')); N(9, (i) => R(c, 0, 420 + i * 30, W, 5 + i, al('#ffd98a', 0.25))); M(c, [[120, 760], [460, 560], [700, 380], [830, 300], [960, 284], [1100, 292], [1220, 318], [1370, 420], [1580, 580], [1850, 760]], '#4a2060'); M(c, [[960, 284], [1100, 292], [1220, 318], [1370, 420], [1580, 580], [1850, 760], [1100, 760], [1180, 520], [1060, 400]], '#35154a'); P(c, [[752, 346], [830, 300], [960, 284], [1100, 292], [1220, 318], [1300, 372], [1262, 396], [1222, 366], [1196, 424], [1150, 372], [1110, 452], [1062, 384], [1020, 470], [968, 386], [930, 440], [888, 372], [840, 404], [812, 352]], '#ffffff'); P(c, [[1060, 290], [1220, 318], [1300, 372], [1262, 396], [1222, 366], [1196, 424], [1150, 372], [1110, 452], [1062, 384]], '#d9c9f0'); };
const ban = (c, x, y, s, t, p) => at(c, x, y, 0, s, () => { M(c, [[-26, 0], [-19, -150], [-13, -300], [13, -300], [20, -150], [28, 0]], '#5f8f3a'); M(c, [[4, 0], [6, -150], [4, -300], [13, -300], [20, -150], [28, 0]], DK); N(8, (k) => { const a = -PI - 0.1 + (k / 7) * (PI + 0.2) + 0.045 * wave(t, 2, p + k * 0.11), l = 270 - abs(k - 3.5) * 9, ex = cos(a) * l, ey = -300 + sin(a) * l * 0.95 + 60; const mx = cos(a) * l * 0.52, my = -300 + sin(a) * l * 0.66 - 34, nx = -sin(a) * 50, ny = cos(a) * 50; M(c, [[0, -298], [mx + nx, my + ny], [ex, ey], [mx - nx, my - ny]], k % 2 ? GN2[0] : GN2[1]); M(c, [[0, -298], [mx + nx, my + ny], [ex, ey], [mx, my]], al(GN2[2], k % 2 ? 0.35 : 0.85)); M(c, [[0, -298], [mx, my], [ex, ey]], null, '#f7f2c4', 5, true); N(5, (m) => { const u = 0.25 + m * 0.14; L(c, lp(0, ex, u), lerp3(-298, my, ey, u), lp(0, ex, u) + nx * 0.7, lerp3(-298, my, ey, u) + ny * 0.7, DK, 3); }); }); c.beginPath(); c.moveTo(6, -296); c.quadraticCurveTo(70, -300, 66, -210); pt(c, null, '#5f8f3a', 14); N(4, (j) => N(5, (i) => { const X = 42 + i * 12, Y = -206 + j * 27; M(c, [[X - 7, Y], [X - 9, Y + 18], [X, Y + 28], [X + 8, Y + 15], [X + 6, Y]], i % 2 ? '#ffd23a' : '#c6e04a', DK, 2.5); })); M(c, [[66, -96], [50, -66], [66, -34], [82, -66]], '#d8246a', DK, 3); });
const lerp3 = (a, b, d, u) => (1 - u) ** 2 * a + 2 * u * (1 - u) * b + u * u * d;
const DRAW = (c, t) => {
  // kolar awan mengelilingi gunung
  rn(18, 4).forEach((d) => { const u = fr(d.a + t), x = 300 + u * 1360, s = sin(PI * u), y = 560 - 70 * sin(PI * u) + d.b * 60; c.globalAlpha = 0.9 * min(1, s * 3); R(c, x - 90 - d.c * 60, y, 180 + d.c * 120, 20 + d.d * 16, mix('#ffd0b0', '#ffffff', d.e), 18); c.globalAlpha = 1; });
  band(c, (x) => 738 + 26 * hill(x, 3), '#2c1040', H, 12); N(24, (i) => { const x = i * 84, y = 742; N(6, (k) => leaf(c, x, y, -PI + 0.2 + k * 0.55 + 0.04 * wave(t, 2, i * 0.1), 78, 17, k % 2 ? '#3a1a54' : '#4a2468')); });
  // barisan kopi
  N(3, (j) => { const y = 850 + j * 90, s = 0.8 + j * 0.3; band(c, (x) => y + 12 * sin(x / 240 + j * 2), ['#0a4a3a', '#0c5c40', '#083c30'][j], H, 14); N(ceil(W / (120 * s)) + 1, (i) => { const x = i * 120 * s - (j % 2) * 50; N(11, (k) => { const a = k * 0.571, w = 0.06 * wave(t, 2, i * 0.13 + k * 0.1); leaf(c, x, y + 20 * s, -PI + a * 0.52 + w, 74 * s, 17 * s, GN2[(k + j) % 3], '#f7f2c4'); }); N(8, (k) => C(c, x - 44 * s + k * 12.5 * s, y - 2 * s + ((k * 5) % 3) * 13 * s, 7.5 * s, k % 3 ? '#e8203c' : '#ffb02a', DK, 2.5)); }); });
  ban(c, 190, 900, 1.15, t, 0); ban(c, 1700, 910, 1.25, t, 0.4); ban(c, 1420, 830, 0.72, t, 0.7); ban(c, 520, 830, 0.66, t, 0.2);
  // pondok
  at(c, 960, 824, 0, 1, () => { R(c, -74, -74, 148, 80, '#ff8a3c', 4); N(5, (i) => P(c, [[-70 + i * 30, -40], [-55 + i * 30, -56], [-40 + i * 30, -40], [-55 + i * 30, -24]], i % 2 ? '#ffffff' : DK)); R(c, -18, -60, 36, 66, DK, 16); P(c, [[-112, -66], [0, -172], [112, -66]], '#ffd23a'); N(8, (i) => L(c, -98 + i * 28, -68, -9 + i * 2.6, -164, DK, 4)); });
  N(4, (i) => { const u = fr(t + i / 4), x = lp(W + 80, -80, u), y = 170 + i * 50 + 20 * sin(TAU * 2 * u), f = 22 * wave(t, 6, i * 0.3); P(c, [[x - 52, y - f], [x - 14, y - 6], [x, y + 3], [x + 14, y - 6], [x + 52, y - f], [x + 10, y + 7], [x - 10, y + 7]], DK); });
};
const ceil = Math.ceil;
const FG = (c) => grain(c, 0.14, 3);
export const G0920KiliShamba = () => <Scene bg={BG} d={DRAW} fg={FG} />;
