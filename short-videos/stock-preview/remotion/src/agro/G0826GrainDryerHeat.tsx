// @ts-nocheck
import React from 'react';
import {W, H, wave} from '../lib';
import {Scene, PI, sin, floor, fr, cl, lp, al, pal, LG, pt, P, C, R, L, N, rn, fill} from './G0801CaneRollers';

/* peta haba: bijirin mengalir melalui sesekat zigzag */
const HT = ['#1a0b3a', '#5a1a8a', '#c02a7a', '#ff6a2a', '#ffc23a', '#fff6c2'], GN = rn(900, 2);
const X0 = 640, WW = 420, N0 = 8, DY = 118;
const pos = (u, off) => { const s = u * N0, i = floor(s), v = s - i, d = i % 2 ? 1 : -1, y0 = -20 + i * DY; const x = X0 + d * lp(-1, 1, v) * (WW / 2 - 52); return [x, y0 + 30 + v * (DY - 10) + off]; };
const BG = (c) => { fill(c, LG(c, 0, 0, W, 0, '#14082e', '#2a0f52', '#12072a')); N(36, (i) => R(c, i * 54, 0, 2, H, al('#8a4ad0', 0.1))); N(20, (i) => R(c, 0, i * 54, W, 2, al('#8a4ad0', 0.1))); R(c, X0 - WW / 2 - 40, -20, WW + 80, 1120, '#3a1670'); R(c, X0 - WW / 2, -20, WW, 1120, LG(c, 0, 0, 0, H, '#3f1470', '#a8266f', '#e0603a', '#7a1f8a', '#1a2a7a')); R(c, X0 - WW / 2 - 46, -20, 12, 1120, '#b06aff'); R(c, X0 + WW / 2 + 34, -20, 12, 1120, '#b06aff'); N(N0 + 1, (i) => { const d = i % 2 ? 1 : -1, y = 10 + i * DY; const a = d > 0 ? X0 - WW / 2 : X0 + WW / 2; P(c, [[a, y], [a, y + 24], [a + d * (WW - 84), y + DY * 0.82], [a + d * (WW - 84), y + DY * 0.82 - 16]], '#f7e6ff'); }); };
const DRAW = (c, t) => {
  // udara panas dari kiri, sejuk bawah
  N(5, (i) => { const y = 190 + i * 130, k = i < 4 ? HT[4] : '#4ab8ff'; N(3, (j) => { const u = fr(t * 3 + j / 3 + i * 0.1), x = 40 + u * 330; P(c, [[x - 26, y - 26], [x + 6, y], [x - 26, y + 26]], null, al(i === 0 ? HT[3] : k, sin(PI * u)), 13, true); }); R(c, 372, y - 34, 52, 68, '#b06aff', 8); });
  N(5, (i) => { const y = 250 + i * 130; N(3, (j) => { const u = fr(t * 2 + j / 3 + i * 0.13), x = X0 + WW / 2 + 60 + u * 300; c.beginPath(); for (let q = 0; q < 70; q += 7) { const Y = y + 13 * sin((q + x) * 0.09); q ? c.lineTo(x + q, Y) : c.moveTo(x + q, Y); } pt(c, null, al(i < 4 ? '#ff9a5a' : '#8fd0ff', 0.75 * sin(PI * u)), 8); }); });
  GN.forEach((d) => { const u = fr(d.a + t), [x, y] = pos(u, (d.b - 0.5) * 34), heat = cl(u < 0.68 ? 0.12 + u * 1.28 : 1 - (u - 0.68) * 3.1, 0.05, 1), k = pal(HT.slice(1), heat); C(c, x + (d.c - 0.5) * 26, y, 8.5 + d.d * 3, k); C(c, x + (d.c - 0.5) * 26 - 3, y - 3, 2.6, al('#ffffff', 0.5)); });
  // skala warna
  R(c, 1660, 180, 56, 720, LG(c, 0, 900, 0, 180, ...HT), 28, '#f7e6ff', 5); const m = 900 - 720 * (0.5 + 0.3 * wave(t, 2)); P(c, [[1730, m], [1776, m - 26], [1776, m + 26]], '#f7e6ff'); N(9, (i) => L(c, 1624, 200 + i * 85, 1648, 200 + i * 85, '#f7e6ff', i % 2 ? 4 : 7));
};
const FG = (c) => { N(3, () => 0); };
export const G0826GrainDryerHeat = () => <Scene bg={BG} d={DRAW} fg={FG} />;
