// @ts-nocheck
import React from 'react';
import {W, TAU, wave} from '../lib';
import {Scene, PI, sin, cos, min, max, fr, lp, ss, mix, al, P, M, C, E, R, L, at, clip, N, rn, fill, puff} from './G0801CaneRollers';

/* menara kon infografik rata */
const MI = rn(220, 4), PW = rn(160, 9);
const X0 = 700;
const BG = (c) => { fill(c, '#cfeaf7'); C(c, 260, 1180, 620, '#bfe0f0'); C(c, 1560, 1200, 760, '#bfe0f0'); puff(c, 1500, 200, 1.2, '#ffffff'); puff(c, 190, 170, 0.8, '#ffffff'); R(c, 0, 984, W, 100, '#3c6e8f'); R(c, 0, 984, W, 12, '#5f95b4'); [[440, 560], [938, 560]].forEach(([x]) => { R(c, x, 470, 22, 520, '#2f5a78'); }); L(c, 460, 940, 940, 720, '#2f5a78', 10); L(c, 460, 720, 940, 940, '#2f5a78', 10); P(c, [[430, 170], [970, 170], [970, 520], [760, 860], [640, 860], [430, 520]], '#ffffff'); P(c, [[456, 196], [944, 196], [944, 512], [742, 836], [658, 836], [456, 512]], '#e7f5fb'); P(c, [[700, 196], [944, 196], [944, 512], [742, 836], [700, 836]], '#d8edf7'); R(c, 410, 140, 580, 42, '#ff8a3c', 12); R(c, 410, 168, 580, 14, '#e06f22', 7); // paip udara panas
  R(c, 90, 240, 350, 64, '#ff8a3c'); R(c, 90, 290, 350, 14, '#e06f22'); R(c, 60, 210, 120, 130, '#3c6e8f', 16); N(4, (i) => R(c, 82, 232 + i * 24, 76, 12, '#ffd08a', 6)); // siklon
  R(c, 960, 430, 190, 50, '#b9d3e0'); P(c, [[1110, 400], [1270, 400], [1270, 600], [1210, 790], [1170, 790], [1110, 600]], '#ffffff'); P(c, [[1190, 400], [1270, 400], [1270, 600], [1210, 790], [1190, 790]], '#d8edf7'); R(c, 1096, 376, 188, 30, '#ff8a3c', 10); R(c, 1168, 250, 44, 130, '#b9d3e0'); };
const DRAW = (c, t) => {
  clip(c, (c) => { c.moveTo(456, 196); c.lineTo(944, 196); c.lineTo(944, 512); c.lineTo(742, 836); c.lineTo(658, 836); c.lineTo(456, 512); }, () => {
    N(5, (i) => { const y = 260 + i * 96, w = min(230, 232 - max(0, y - 500) * 0.55); c.setLineDash([46, 34]); c.lineDashOffset = -t * 80 * 7; E(c, X0, y, w, 34, null, al('#ffb37a', 0.75), 10); c.setLineDash([]); });
    MI.forEach((d) => { const u = fr(d.a + t * (1 + (d.i % 2))), sp = sin(u * PI * 0.62) * 205 * (d.b * 2 - 1), x = X0 + sp * (1 - 0.72 * ss(0.5, 1, u)) + 12 * sin(TAU * (u * 2 + d.c)), y = 262 + u * 560, wet = 1 - ss(0.15, 0.6, u); C(c, x, y, lp(3.4, 8, wet), mix('#fff3d8', '#58b7e8', wet), '#ffffff', 1.5); }); });
  // atomizer
  R(c, 682, 100, 36, 130, '#3c6e8f', 8); at(c, X0, 246, 0, 1, () => { R(c, -46, -10, 92, 22, '#ff8a3c', 11); N(7, (i) => { const q = fr(i / 7 + t * 9); R(c, -42 + q * 76, -6, 5, 14, '#c95a14'); }); });
  c.setLineDash([26, 20]); c.lineDashOffset = -t * 46 * 12; L(c, X0, 0, X0, 104, '#58b7e8', 20); c.lineDashOffset = -t * 46 * 10; L(c, 190, 272, 436, 272, '#fff0c9', 12); L(c, 972, 455, 1108, 455, '#ffffff', 12); c.lineDashOffset = t * 46 * 8; L(c, 1190, 392, 1190, 254, '#ffffff', 10); c.setLineDash([]); R(c, 672, 92, 56, 22, '#2f5a78', 8);
  clip(c, (c) => c.rect(1110, 410, 160, 380), () => N(26, (i) => { const u = fr(i / 26 + t * 2), y = 430 + u * 350, w = 62 * (1 - 0.72 * ss(0.5, 1, u)); C(c, 1190 + cos(u * 30) * w, y, 6, '#fff3d8', '#e0b878', 2); }));
  // serbuk jatuh ke timbunan
  [[X0, 860, 690, 250], [1190, 800, 1190, 120]].forEach(([x, y, X, w], j) => { PW.filter((d) => d.i % 2 === j).forEach((d) => { const u = fr(d.a + t * 3); C(c, x + (d.b - 0.5) * 42, y + u * u * (j ? 130 : 100), 5, '#fff3d8', '#e9c894', 1.5); }); const hh = 88 + 7 * wave(t, 2, j * 0.4); M(c, [[X - w, 986], [X - w * 0.5, 986 - hh * 0.45], [X, 986 - hh], [X + w * 0.5, 986 - hh * 0.45], [X + w, 986]], '#fff3d8', null, 0, true); M(c, [[X, 986 - hh], [X + w * 0.5, 986 - hh * 0.45], [X + w, 986], [X + w * 0.2, 986]], '#eed3a2'); });
  at(c, 1190, 226, t * TAU * 6, 1, () => { N(4, (i) => at(c, 0, 0, (i * PI) / 2, 1, () => E(c, 22, 0, 24, 11, '#ff8a3c'))); C(c, 0, 0, 9, '#2f5a78'); }); C(c, 1190, 226, 54, null, '#2f5a78', 9);
};
export const G0806SprayDryer = () => <Scene bg={BG} d={DRAW} />;
