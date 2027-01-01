// @ts-nocheck
import React from 'react';
import {W, H, TAU} from '../lib';
import {Scene, sin, cos, max, floor, fr, cl, LG, P, M, R, L, glow, grain, N, fill} from './G0801CaneRollers';

/* kertas berkelar naik menjadi teres sawah kemudian rata semula */
const sh_ = (a, s) => 1 + 0.12 * sin(a * 2 + s) + 0.09 * sin(a * 3 + s * 2.1) + 0.035 * sin(a * 5 + s);
const ringP = (x, y, rx, ry, s, n = 96) => N(n, (i) => { const a = (i / n) * TAU, q = sh_(a, s); return [x + rx * q * cos(a), y + ry * q * sin(a)]; });
const BG = (c) => { fill(c, LG(c, 0, 0, 0, H, '#f4f5f2', '#e9ebe6', '#dcdfd9')); R(c, 90, 430, W - 180, 620, '#f9faf7', 6, '#cfd4cc', 2); glow(c, 500, 200, 900, '#ffffff', 0.9); N(18, (i) => { const x = 130 + i * 98; L(c, x, 1030, x + 44, 1030, '#c9d2c2', 2); }); };
const hillK = (c, x, y, rx, ry, n, z, s, t, p) => { for (let k = 0; k < n; k++) { const o = 0.5 - 0.5 * cos(TAU * cl(fr(t + p - k * 0.012))), q = 1 - k / (n + 0.6), h = z * k * o, hp = z * (k - 1) * (0.5 - 0.5 * cos(TAU * fr(t + p - (k - 1) * 0.012))), P0 = ringP(x - k * 4, y - h, rx * q, ry * q, s + k * 0.1), d = max(0, h - hp);
    if (k) { M(c, P0.map(([a, b]) => [a + 10 + d * 0.9, b + d * 1.08 + 5]), `rgba(70,84,70,${0.1 + 0.16 * o})`); M(c, P0.map(([a, b]) => [a + 4 + d * 0.5, b + d + 2]), `rgba(60,74,60,${0.14 + 0.1 * o})`); for (let i = 0; i < 12; i++) { const m = P0[floor((i + 0.5) * 8)], g = d; if (g > 1.5) P(c, [[m[0] - 9, m[1]], [m[0] + 9, m[1]], [m[0] + 9 + 2, m[1] + g + 2], [m[0] - 9 + 2, m[1] + g + 2]], i < 6 ? '#e3e7df' : '#f2f4ef', '#9fb78d', 1.4); } M(c, P0.map(([a, b]) => [a, b + 5]), '#6fa047'); }
    M(c, P0, LG(c, x - rx * q, y - h - ry * q, x + rx * q, y - h + ry * q, '#ffffff', '#f7f9f4', '#dfe5da'), k ? '#8fbf5a' : '#c5cec0', k ? 3.4 : 2);
    if (k && k < n - 1) { const P1 = ringP(x - k * 4, y - h, rx * (q - 0.35 / n), ry * (q - 0.35 / n), s + k * 0.1, 60); P1.forEach((m, i) => { if (i % 2) return; const a = 0.35 * sin(TAU * (t * 2 + i / 30)) * o; for (const e of [-0.5, 0, 0.5]) L(c, m[0], m[1], m[0] + 15 * o * sin(e + a), m[1] - 3 - 17 * o * cos(e + a), e ? '#7fb24a' : '#a9d06a', 2.6); }); } } };
const DRAW = (c, t) => { hillK(c, 1420, 700, 330, 150, 7, 31, 2.4, t, 0.86); hillK(c, 720, 790, 520, 215, 10, 36, 0.4, t, 0); hillK(c, 1560, 900, 210, 86, 5, 24, 4.1, t, 0.7); };
const FG = (c) => grain(c, 0.1, 8);
export const G0967KirigamiTerraces = () => <Scene bg={BG} d={DRAW} fg={FG} />;
