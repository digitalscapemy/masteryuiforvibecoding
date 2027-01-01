// @ts-nocheck
import React from 'react';
import {H, TAU, wave} from '../lib';
import {Scene, mk, PI, sin, cos, floor, fr, al, LG, RG, pt, M, C, E, R, at, clip, leaf, N, once, Sp, put, rn, fill} from './G0801CaneRollers';

/* tomato terapung dalam saluran air, kaustik bergerak */
const TM = rn(34, 6), TOM = N(3, (k) => Sp(260, 260, (c) => { const r = 100, q = N(40, (i) => { const a = (i / 40) * TAU; return [cos(a) * r * (1 + 0.035 * cos(a * 5 + k)), sin(a) * r * 0.95 * (1 + 0.035 * cos(a * 5 + k))]; }); M(c, q, RG(c, -34, -38, 170, '#ff9a6a', ['#f0402a', '#e63222', '#f2552c'][k], '#b01a14', '#6b0c10')); N(5, (i) => at(c, 0, -4, (i / 5) * TAU + k, 1, () => { c.beginPath(); c.moveTo(8, 0); c.quadraticCurveTo(50, 8, 92, 0); pt(c, null, al('#8f120e', 0.22), 9); })); N(6, (i) => leaf(c, 0, -4, (i / 6) * TAU + k * 0.4, 52, 12, '#3f8f3a', '#a8e07a', 6)); C(c, 0, -4, 8, '#6b8f3a'); M(c, [[-58, -30], [-44, -62], [-12, -74], [-26, -52]], al('#ffffff', 0.75)); C(c, -62, -14, 7, al('#ffffff', 0.6)); }));
const AN = -0.42;
const caus = once(() => { const c = mk(960, 540, 1), d = c.createImageData(960, 540); return {c, d}; });
const BG = (c) => { fill(c, '#3a4f5c'); };
const DRAW = (c, t) => {
  at(c, 960, 540, AN, 1, () => {
    R(c, -1400, -900, 2800, 540, '#cfd9de'); R(c, -1400, 360, 2800, 600, '#b9c6cd'); R(c, -1400, -380, 2800, 26, LG(c, 0, -380, 0, -354, '#f5fafc', '#8fa3ad')); R(c, -1400, 354, 2800, 30, LG(c, 0, 354, 0, 384, '#f5fafc', '#7f949f')); N(30, (i) => { C(c, -1380 + i * 96, -398, 8, '#8fa3ad'); C(c, -1380 + i * 96, 404, 8, '#7f949f'); });
    R(c, -1400, -354, 2800, 708, LG(c, 0, -354, 0, 354, '#0f7f96', '#2fb8c4', '#27a9bd', '#0c6f88'));
    clip(c, (c) => c.rect(-1400, -354, 2800, 708), () => {
      // kaustik: poligon garis bergelombang
      for (let j = 0; j < 13; j++) { c.beginPath(); for (let x = -1400; x <= 1400; x += 28) { const y = -340 + j * 57 + 22 * sin(TAU * (x / 350 - t * 4) + j * 1.7) + 16 * sin(TAU * (x / 200 - t * 7) + j * 2.9); x === -1400 ? c.moveTo(x, y) : c.lineTo(x, y); } pt(c, null, al('#c8fff6', 0.3), 5 + (j % 3) * 2); } for (let j = 0; j < 42; j++) { c.beginPath(); for (let y = -354; y <= 354; y += 24) { const x = -1400 + fr(j / 42 + t / 1) * 2800 + 30 * sin(y / 44 + j * 2.1) + 14 * sin(TAU * (t * 2) + y / 60 + j); y === -354 ? c.moveTo(x, y) : c.lineTo(x, y); } pt(c, null, al('#c8fff6', 0.16), 5); }
      TM.slice().sort((a, b) => a.b - b.b).forEach((d) => { const lane = (d.i % 6), u = fr((floor(d.i / 6) + d.a * 0.5) / 6 + lane * 0.17 + t), x = -1380 + u * 2760, y = -280 + lane * 112 + (d.c - 0.5) * 30 + 12 * wave(t, 3, d.d), s = 0.62 + d.e * 0.2; E(c, x + 22, y + 40, 82 * s * 1.1, 70 * s, al('#05455a', 0.35)); N(2, (k) => { c.beginPath(); c.ellipse(x + 12, y, (116 + k * 26 + 7 * wave(t, 4, d.a)) * s, (104 + k * 24) * s, 0, PI * 0.62, PI * 1.38); pt(c, null, al('#e8fffb', 0.5 - k * 0.2), 5); }); put(c, TOM[d.i % 3], x, y, d.d * TAU + TAU * u * (d.i % 2 ? 1 : -1), s); E(c, x - 4, y + 8, 100 * s, 90 * s, al('#2fb8c4', 0.1)); });
      rn(26, 3).forEach((d) => { const u = fr(d.a + t * 2), x = -1400 + u * 2800, y = -320 + d.b * 640; leaf(c, x, y, d.c * 6 + u * 3, 42, 12, '#5fa83a', '#c6f08a'); }); N(60, (i) => { const d = rn(1, i + 60)[0], u = fr(d.a + t * 2); C(c, -1400 + u * 2800, -345 + d.b * 690, 3 + d.c * 7, null, al('#ffffff', 0.6), 2.5); }); });
  });
};
const FG = (c) => { fill(c, LG(c, 300, 0, 1500, H, al('#ffffff', 0.18), al('#ffffff', 0), al('#03202c', 0.35))); };
export const G0835TomatoFlume = () => <Scene bg={BG} d={DRAW} fg={FG} />;
