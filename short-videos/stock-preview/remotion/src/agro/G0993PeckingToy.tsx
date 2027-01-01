// @ts-nocheck
import React from 'react';
import {W, H, TAU, mulberry32} from '../lib';
import {Scene, PI, sin, cos, abs, floor, sqrt, pow, lp, sh, LG, RG, P, M, C, E, R, L, at, leaf, grain, N, rn, line, fill} from './G0801CaneRollers';

/* mainan kayu: bola pemberat berayun, tali menarik ayam mematuk bergilir */
const X = 960, Y = 430, N5 = 6;
const BG = (c) => { fill(c, LG(c, 0, 0, W, H, '#bfe6d6', '#a4d6c6', '#86c0b0')); N(60, (i) => C(c, (i % 12) * 174 + (floor(i / 12) % 2) * 87, floor(i / 12) * 150 + 30, 15, 'rgba(255,255,255,0.22)')); P(c, [[0, 800], [W, 800], [W, H], [0, H]], LG(c, 0, 800, 0, H, '#f2d9ae', '#dcb47c')); R(c, 0, 794, W, 10, '#fbeccb'); const r = mulberry32(6); N(40, () => { const y = 815 + r() * 250, x = r() * W; line(c, (q) => y + 4 * sin(q / 120 + x), 'rgba(160,110,60,0.2)', 2.4, x, x + 420); }); };
const DRAW = (c, t) => { const A = TAU * 2 * t, bx = X + 150 * cos(A), by = 900 + 34 * sin(A); E(c, X + 40, 1010, 420, 40, 'rgba(110,70,30,0.16)'); E(c, bx + 24, 1000 + 20 * sin(A), 74, 17, 'rgba(110,70,30,0.35)');
  const pos = N(N5, (i) => { const a = (i / N5) * TAU + PI / 6; return [X + 330 * cos(a), Y + 118 * sin(a), a]; }), pull = pos.map(([, , a]) => pow(0.5 + 0.5 * cos(A - a), 3));
  // tali bawah papan
  pos.forEach(([x, y]) => { M(c, [[x, y + 30], [lp(x, bx, 0.45), lp(y, by, 0.55)], [bx, by - 46]], null, '#a87a4a', 4, true); });
  // papan
  const top = (q, dy) => [X, Y + dy, 480 * q, 190 * q]; E(c, X, Y + 44, 480, 190, '#a8753c'); E(c, X, Y + 32, 480, 190, LG(c, X - 480, 0, X + 480, 0, '#e2b272', '#c98f4c', '#a8743a')); R(c, X + 430, Y - 20, 440, 62, LG(c, 0, Y - 20, 0, Y + 42, '#f4d4a0', '#d9a868', '#a8743a'), 30); N(3, (i) => E(c, X + 800, Y + 10, 12, 20, null, '#d9503c', 6)); R(c, X + 700, Y - 20, 34, 62, '#d9503c'); R(c, X + 650, Y - 20, 18, 62, '#4fae8c'); E(c, X, Y, 480, 190, LG(c, X - 480, Y - 190, X + 480, Y + 190, '#fbe6c0', '#f0cf98', '#deb274')); N(8, (i) => E(c, X - 50, Y - 10, 430 - i * 52, 168 - i * 20, null, 'rgba(180,120,60,0.2)', 2.4)); E(c, X, Y, 452, 176, null, '#d9503c', 8); E(c, X, Y, 432, 167, null, '#f2c23a', 4);
  // biji
  E(c, X, Y + 4, 150, 54, '#4fae8c'); E(c, X, Y, 142, 49, '#7fd0ae'); rn(40, 4).forEach((d) => { const a = d.a * TAU, q = sqrt(d.b); E(c, X + 126 * q * cos(a), Y + 40 * q * sin(a), 7, 4.6, d.c > 0.5 ? '#f6cf4a' : '#e9a92e', null, 0, d.d * 3); });
  // ayam
  pos.map((p, i) => ({p, i})).sort((a, b) => a.p[1] - b.p[1]).forEach(({p: [x, y, a], i}) => { const f = cos(a) > 0 ? -1 : 1, k = pull[i], s = 0.94 + 0.22 * sin(a), body = ['#fff7e6', '#e9a04a', '#fff7e6', '#c9573a', '#fff7e6', '#e9a04a'][i]; E(c, x, y + 8, 70 * s, 20 * s, 'rgba(120,70,30,0.3)'); at(c, x, y, 0, [s * f, s], () => { R(c, -11, -48, 22, 56, LG(c, -11, 0, 11, 0, '#f0cf98', '#c08a4c')); L(c, -44, 6, 44, 6, '#c08a4c', 12); at(c, 0, -52, 0.16 - 0.06 * k, 1, () => { M(c, [[-74, -58], [-96, -96], [-62, -92], [-34, -50], [20, -48], [60, -62], [74, -30], [48, 12], [0, 26], [-48, 12], [-76, -20]], LG(c, 0, -90, 0, 26, sh(body, 0.3), body, sh(body, -0.24))); N(3, (j) => leaf(c, -60, -56, PI + 0.5 + j * 0.34, 58, 13, ['#4fae8c', '#f2c23a', '#d9503c'][j])); M(c, [[-34, -26], [10, -30], [30, -12], [0, 6], [-30, -2]], '#d9503c'); N(3, (j) => C(c, -16 + j * 14, -14, 4.4, '#f2c23a')); at(c, 46, -40, 1.02 * k, 1, () => { M(c, [[-22, 14], [-14, -50], [6, -84], [34, -84], [46, -60], [36, -36], [20, 12]], LG(c, 0, -90, 0, 14, sh(body, 0.34), body)); P(c, [[42, -72], [80, -58], [42, -48]], '#f2a92e'); N(3, (j) => C(c, 4 + j * 12, -90 + abs(j - 1) * 4, 10, '#d9503c')); C(c, 26, -66, 6, '#2a1c18'); C(c, 28, -68, 2, '#fff'); E(c, 42, -38, 7, 12, '#d9503c'); }); C(c, 46, -32, 7, '#a87a4a'); C(c, 46, -32, 3.4, '#6a4424'); }); }); });
  C(c, bx, by, 52, RG(c, bx - 18, by - 20, 76, '#ffb09a', '#e0503c', '#8a2418')); E(c, bx, by + 2, 52, 15, null, '#f2c23a', 8, 0); C(c, bx - 18, by - 22, 9, 'rgba(255,255,255,0.75)'); R(c, bx - 7, by - 62, 14, 14, '#a87a4a', 4); };
const FG = (c) => grain(c, 0.12, 9);
export const G0993PeckingToy = () => <Scene bg={BG} d={DRAW} fg={FG} />;
