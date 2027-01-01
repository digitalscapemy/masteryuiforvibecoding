// @ts-nocheck
import React from 'react';
import {W, H, mulberry32} from '../lib';
import {Scene, PI, cos, max, floor, fr, cl, lp, ss, al, LG, pt, P, M, C, E, R, L, at, leaf, N, Sp, fill, vig} from './G0801CaneRollers';

/* papan kepak: ikon tanaman dan anak panah */
const AM = '#ffb52e', CO = 9, RO = 5, CW = 204, CH = 196, OX = (W - CO * CW) / 2, OY = 52;
const ic = [
  (c) => { N(5, (i) => [-1, 1].forEach((s) => leaf(c, 0, 36 - i * 17, -PI / 2 + s * 0.6, 36, 11, AM))); leaf(c, 0, -42, -PI / 2, 30, 10, AM); L(c, 0, 62, 0, -30, AM, 5); },
  (c) => { M(c, [[0, -62], [24, -40], [28, 10], [14, 52], [-14, 52], [-28, 10], [-24, -40]], '#fff3d0'); N(4, (i) => N(7, (j) => C(c, -16 + i * 11, -38 + j * 13, 4.4, AM))); leaf(c, -6, 56, -2.2, 76, 19, '#8fc95a'); leaf(c, 6, 56, -0.95, 76, 19, '#8fc95a'); },
  (c) => { C(c, 0, 8, 46, '#ff7a4a'); leaf(c, 0, -34, -0.6, 42, 13, '#8fc95a'); L(c, 0, -36, 3, -56, '#fff3d0', 6); },
  (c) => { E(c, 0, 0, 34, 52, '#fff3d0', null, 0, 0.5); c.beginPath(); c.moveTo(-22, 40); c.bezierCurveTo(-6, 12, 10, -6, 22, -42); pt(c, null, '#15171a', 7); },
  (c) => { P(c, [[0, -58], [54, 4], [22, 4], [22, 56], [-22, 56], [-22, 4], [-54, 4]], '#7fe08a'); },
  (c) => { P(c, [[0, 58], [54, -4], [22, -4], [22, -56], [-22, -56], [-22, -4], [-54, -4]], '#ff6a5a'); },
  (c) => { N(3, (i) => C(c, [-22, 22, 0][i], [18, 18, -22][i], 27, '#fff3d0')); M(c, [[-8, 26], [-50, 62], [-16, 58], [0, 74], [16, 58], [50, 62], [8, 26]], '#a8763a'); },
  (c) => { M(c, [[0, 60], [-26, -6], [-16, -26], [16, -26], [26, -6]], '#ff9a3c'); N(3, (i) => leaf(c, 0, -26, -PI / 2 + (i - 1) * 0.55, 44, 12, '#8fc95a')); }];
const face = ic.map((f) => Sp(200, 200, (c) => { R(c, -94, -90, 188, 180, LG(c, 0, -90, 0, 90, '#33373c', '#1f2226', '#2a2e33', '#191c1f'), 12); f(c); }));
const SQ = N(CO * RO, (i) => { const c = i % CO, r = floor(i / CO), q = mulberry32(i + 7); return N(4, (k) => (c % 3 === 2 ? 4 + floor(q() * 2) : [0, 1, 2, 3, 6, 7][floor(q() * 6)])); });
const BG = (c) => { fill(c, LG(c, 0, 0, 0, H, '#0c0d0f', '#17191c', '#08090a')); R(c, OX - 26, OY - 22, CO * CW + 52, RO * CH + 44, '#050606', 18, '#3a3f45', 6); };
const half = (c, s, top) => { const o = face[s](); c.drawImage(o.e, 0, top ? 0 : o.e.height / 2, o.e.width, o.e.height / 2, -100, top ? -100 : 0, 200, 100); };
const DRAW = (c, t) => {
  for (let i = 0; i < CO * RO; i++) { const q = i % CO, r = floor(i / CO), x = OX + (q + 0.5) * CW, y = OY + (r + 0.5) * CH, g = floor(q / 3), s = fr(t - g * 0.03 - q * 0.012 - r * 0.045) * 4, n = floor(s), u = s - n, A = SQ[i][n], B = SQ[i][(n + 1) % 4], f = ss(0, 1, cl((u - 0.72) / 0.14)) ; at(c, x, y, 0, 1, () => { half(c, B, true); half(c, A, false); if (f < 0.5) at(c, 0, 0, 0, [1, max(0.01, cos(f * PI))], () => { half(c, A, true); R(c, -94, -90, 188, 90, al('#000000', f * 0.9), 12); }); else at(c, 0, 0, 0, [1, max(0.01, -cos(f * PI))], () => { half(c, B, false); R(c, -94, 0, 188, 90, al('#000000', (1 - f) * 0.9), 12); }); R(c, -94, -2.5, 188, 5, '#050606'); [-94, 86].forEach((a) => R(c, a, -14, 8, 28, '#50565c', 3)); }); }
  const sx = lp(-500, W + 500, t); P(c, [[sx, 0], [sx + 170, 0], [sx - 130, H], [sx - 300, H]], al('#ffffff', 0.05));
};
const FG = (c) => vig(c, 0.4);
export const G0867FlapBoardCrops = () => <Scene bg={BG} d={DRAW} fg={FG} />;
