// @ts-nocheck
import React from 'react';
import {W, H, TAU, pulse} from '../lib';
import {Scene, PI, sin, cos, abs, fr, cl, win, al, LG, P, M, C, E, R, at, glow, N, Sp, put, rn, fill} from './G0801CaneRollers';

/* minimal 3D: batang asparagus membentuk anak panah menaik */
const SP = N(3, (k) => Sp(120, 640, (c) => { const K = [['#a8d96a', '#5f9f35', '#2f5f1c'], ['#b9e27c', '#6bab3c', '#356a20'], ['#9ccf60', '#57942f', '#2a5719']][k]; const g = LG(c, -30, 0, 30, 0, [0, K[2]], [0.28, K[0]], [0.55, K[1]], [1, K[2]]); M(c, [[-22, 300], [-23, 0], [-24, -180], [-20, -250], [0, -306], [20, -250], [24, -180], [23, 0], [22, 300], [0, 306]], g); N(7, (i) => { const y = 200 - i * 62, s = i % 2 ? 1 : -1; M(c, [[s * -6, y + 26], [s * 20, y + 14], [s * 20, y - 14], [s * 6, y - 34], [s * -8, y - 4]], LG(c, 0, y - 30, 0, y + 24, '#8a6fae', K[1]), al(K[2], 0.5), 2); }); for (let j = 5; j >= 0; j--) { const y = -190 - j * 20, w = 25 - j * 3; [-1, 1, 0].forEach((s) => M(c, [[s * w * 0.55 - w * 0.5, y + 18], [s * w * 0.6 - w * 0.5, y - 12], [s * w * 0.5, y - 34], [s * w * 0.6 + w * 0.5, y - 12], [s * w * 0.55 + w * 0.5, y + 18]], LG(c, 0, y - 34, 0, y + 18, '#7f6aa8', K[0]), al(K[2], 0.45), 2)); } M(c, [[-10, -292], [0, -316], [10, -292], [0, -270]], '#8f7ab8'); R(c, -13, -160, 6, 420, al('#ffffff', 0.35), 3); R(c, -22, 292, 44, 14, '#f4f6dc', 5); }));
const BG = (c) => { fill(c, LG(c, 0, 0, W, H, '#fff4f1', '#fde0da', '#f8c9c4')); glow(c, 1260, 380, 760, '#ffffff', 0.85); E(c, 1180, 980, 760, 80, al('#c98a86', 0.28)); };
const DRAW = (c, t) => {
  // batang anak panah: 5 batang selari condong; kepala: 2 x 3 batang
  const A = -0.62, dx = cos(A), dy = sin(A), ox = 760, oy = 850; const spear = (x, y, a, s, p, k, L0 = 1) => { const u = win(fr(t + 0.34 - p), 0.0, 0.16, 0.74, 0.9), e = u < 1 ? u * (1 + 0.18 * sin(u * PI)) : 1, off = (1 - e) * 900; if (u < 0.01) return; const X = x - cos(a) * off, Y = y - sin(a) * off; c.globalAlpha = cl(u * 3); at(c, X + 26, Y + 54, a + PI / 2, [s, s * L0], () => { c.globalAlpha = 0.2 * cl(u * 3); R(c, -22, -290, 44, 590, '#8a4a48', 22); }); c.globalAlpha = cl(u * 3); put(c, SP[k], X, Y, a + PI / 2, s, s * L0); c.globalAlpha = 1; };
  N(5, (i) => { const o = (i - 2) * 43; spear(ox + dx * 300 - dy * o * 1 + 0, oy + dy * 300 + dx * o, A, 0.96, 0.05 * abs(i - 2) + 0.02 * i, i % 3, 1.12); });
  const tx = ox + dx * 850, ty = oy + dy * 850; [1, -1].forEach((s) => N(3, (i) => { const a = A + s * 2.44 + PI, hx = tx - dx * i * 54, hy = ty - dy * i * 54; spear(hx - cos(a) * 205, hy - sin(a) * 205, a, 0.9, 0.22 + 0.035 * i + (s > 0 ? 0 : 0.03), (i + (s > 0 ? 1 : 0)) % 3, 0.84); }));
  const g = pulse(t, 0.24, 0.05) + 0.5 * pulse(t, 0.4, 0.07); if (g > 0.02) { glow(c, tx, ty, 260 * (0.6 + g), '#fff6c8', 0.75 * g); N(8, (i) => at(c, tx, ty, (i / 8) * TAU + t * 2, 1, () => P(c, [[120 + 60 * g, -5], [160 + 90 * g, 0], [120 + 60 * g, 5]], al('#ffffff', g)))); }
  N(18, (i) => { const r = rn(1, i + 2)[0], u = fr(r.a + t), x = 300 + r.b * 1500, y = 1040 - u * 900, s = 5 + r.c * 9; C(c, x + 20 * sin(TAU * (u + r.d)), y, s, al(i % 2 ? '#b9e27c' : '#ffffff', 0.7 * sin(PI * u))); });
};
export const G0894AsparagusArrow = () => <Scene bg={BG} d={DRAW} />;
