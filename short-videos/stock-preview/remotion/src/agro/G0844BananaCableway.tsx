// @ts-nocheck
import React from 'react';
import {W, H, TAU, wave} from '../lib';
import {Scene, PI, sin, min, fr, al, pt, P, M, C, R, L, at, grain, N, Sp, put, hill, band, fill} from './G0801CaneRollers';

/* poster skrin: tandan pisang pada kabel ladang */
const PK = '#ff9ca8', DG = '#0f4a3c', YL = '#ffd03c';
const fr1 = (c, x, y, a, L0, k, k2) => at(c, x, y, a, 1, () => { M(c, [[0, 0], [L0 * 0.3, -L0 * 0.13], [L0 * 0.75, -L0 * 0.11], [L0, 0], [L0 * 0.75, L0 * 0.11], [L0 * 0.3, L0 * 0.12]], k); N(13, (i) => { const u = (i + 1) / 14; [-1, 1].forEach((s) => L(c, L0 * u, 0, L0 * (u + 0.06), s * L0 * 0.12 * sin(PI * min(1, u + 0.06)) ** 0.6, k2, 4)); }); L(c, 0, 0, L0 * 0.97, 0, k2, 9); });
const BG = (c) => { fill(c, PK); C(c, 1380, 330, 250, '#ffe7b8'); N(7, (i) => R(c, 1120, 400 + i * 26, 520, 4 + i * 2.6, PK)); band(c, (x) => 640 + 90 * hill(x, 2), '#3fa087', H, 12); band(c, (x) => 760 + 60 * hill(x, 5), '#1f7a64', H, 12); };
const bunch = (c, s) => { R(c, -9, -150, 18, 190, '#6b8a2c', 6); for (let j = 0; j < 6; j++) { const y = -70 + j * 54, w = [74, 98, 108, 102, 84, 56][j], nn = 7; N(nn, (i) => { const q = (i / (nn - 1)) * 2 - 1, x = q * w, a = q * 0.75; at(c, x, y, a, 1, () => { M(c, [[-16, 20], [-21, -8], [-10, -40], [4, -54], [12, -40], [20, -8], [16, 20], [0, 28]], i % 2 ? '#a9cf3c' : '#c6e052', DG, 4.5); L(c, -3, -38, -6, 14, al('#ffffff', 0.45), 5); R(c, -3, -62, 11, 13, '#5d4a1c', 3); }); }); } P(c, [[0, 250], [0, 300]], null, '#6b8a2c', 13, true); M(c, [[-30, 320], [-16, 288], [16, 288], [30, 320], [0, 388]], '#8f2c5a', DG, 5); };
const SPB = Sp(330, 620, (c) => { c.translate(0, -60); bunch(c, 1); });
const DRAW = (c, t) => {
  const cab = (x) => 250 + 34 * sin(((fr(x / 640)) * PI)) ;
  // tiang dan kabel
  N(5, (i) => { const x = i * 640 - 320 + 0; R(c, x - 15, 226, 30, 800, '#7a3f4a'); R(c, x - 90, 210, 180, 26, '#7a3f4a', 6); P(c, [[x - 15, 330], [x - 80, 236]], null, '#7a3f4a', 12, true); P(c, [[x + 15, 330], [x + 80, 236]], null, '#7a3f4a', 12, true); });
  c.beginPath(); for (let x = -20; x <= W + 20; x += 10) { const y = 250 + 34 * sin(fr((x + 320) / 640) * PI); x === -20 ? c.moveTo(x, y) : c.lineTo(x, y); } pt(c, null, DG, 9);
  N(6, (i) => { const u = fr(i / 6 + t), x = -220 + u * (W + 440), y = 250 + 34 * sin(fr((x + 320) / 640) * PI), sw = 0.09 * sin(TAU * (t * 4 + i * 0.3)); at(c, x, y, 0, 1, () => { at(c, 0, -14, u * 90, 1, () => { C(c, 0, 0, 24, '#ffe7b8', DG, 7); L(c, -14, 0, 14, 0, DG, 5); L(c, 0, -14, 0, 14, DG, 5); }); at(c, 0, 0, sw, 1, () => { L(c, 0, 8, 0, 74, DG, 9); put(c, SPB, 0, 290, 0, 1); }); }); if (i < 6) { const x2 = -220 + fr((i + 1) / 6 + t) * (W + 440); } });
  // daun hadapan
  N(13, (i) => { const x = -60 + i * 170, s = i % 2 ? 1 : 0; fr1(c, x, 1130, -PI / 2 + (i % 3 - 1) * 0.5 + 0.05 * wave(t, 2, i * 0.17), 330 + (i % 4) * 60, s ? '#145a48' : DG, s ? '#3fa087' : '#1f7a64'); }); band(c, (x) => 1050 + 14 * hill(x, 9), '#0a352b', H, 16);
  N(3, (i) => { const x = fr(i / 3 + t) * 2300 - 200, y = 110 + i * 34 + 12 * wave(t, 2, i * 0.3), f = 18 * wave(t, 8, i * 0.2); P(c, [[x - 42, y - f], [x - 12, y - 6], [x, y], [x + 12, y - 6], [x + 42, y - f]], null, DG, 8, true); });
};
const FG = (c) => grain(c, 0.2, 4);
export const G0844BananaCableway = () => <Scene bg={BG} d={DRAW} fg={FG} />;
