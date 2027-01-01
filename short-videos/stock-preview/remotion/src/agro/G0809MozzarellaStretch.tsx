// @ts-nocheck
import React from 'react';
import {W, H, TAU, wave} from '../lib';
import {Scene, PI, sin, cos, abs, round, fr, lp, al, LG, RG, pt, M, C, E, R, at, N, fill, steam} from './G0801CaneRollers';

/* untaian mozzarella tertarik antara dua sudip kayu */
const BG = (c) => { fill(c, LG(c, 0, 0, 0, H, '#fbd7d0', '#f6b9b4', '#e99b9c')); C(c, 1480, 260, 340, al('#ffffff', 0.18)); C(c, 420, 190, 190, al('#ffffff', 0.14)); R(c, 0, 850, W, 240, LG(c, 0, 850, 0, H, '#d77f86', '#b85f6c')); E(c, 960, 930, 620, 96, al('#8f3f50', 0.45)); };
const spoon = (c, f) => { c.save(); c.scale(f, 1); c.lineCap = 'round'; c.strokeStyle = '#8a5428'; c.lineWidth = 62; c.beginPath(); c.moveTo(20, 10); c.lineTo(620, -250); c.stroke(); c.strokeStyle = LG(c, 0, -30, 30, 40, '#f0c58a', '#c58748'); c.lineWidth = 48; c.beginPath(); c.moveTo(20, 4); c.lineTo(620, -256); c.stroke(); M(c, [[-90, 10], [-60, -74], [30, -92], [110, -50], [90, 26], [10, 62]], LG(c, -60, -90, 60, 70, '#f6d3a0', '#b97a3e'), '#8a5428', 7); c.restore(); };
const DRAW = (c, t) => {
  const s = 0.5 + 0.5 * cos(TAU * 2 * t), d = lp(150, 400, s), y = lp(560, 360, s), lx = 960 - d, rx = 960 + d, sag = lp(70, 250, s);
  // mangkuk air panas
  E(c, 960, 800, 560, 104, '#f7f9fb'); E(c, 960, 800, 524, 84, LG(c, 430, 720, 1480, 880, '#cfeef4', '#8fcfdd')); N(5, (i) => { const u = fr(i / 5 + t * 2); E(c, 960, 804, 60 + u * 440, 10 + u * 68, null, al('#ffffff', 0.5 * sin(PI * u)), 6); });
  steam(c, 720, 780, t, 8, 420, 90, '#ffffff', 0.3, 1, 1); steam(c, 1200, 780, t, 8, 460, 90, '#ffffff', 0.3, 1, 2);
  at(c, lx, y, 0.12 * (1 - s), 1, () => spoon(c, -1)); at(c, rx, y, -0.12 * (1 - s), 1, () => spoon(c, 1));
  const n = 17; const strand = (i) => { const k = (i / (n - 1)) * 2 - 1, th = lp(24, 9, s) * (1 - 0.35 * abs(k)), y0 = y - 30 + k * 62, b = y + sag * (0.62 + 0.38 * k) * (k > -0.4 ? 1 : 0.35) + 10 * wave(t, 2, i * 0.17); return {k, th, p: N(25, (j) => { const u = j / 24, e = 4 * u * (1 - u); return [lp(lx - 10, rx + 10, u), lp(y0, y0 * 0.45 + b * 0.55 + k * lp(70, 26, s), e)]; })}; };
  const S0 = N(n, strand); M(c, [...S0[0].p, ...S0[n - 1].p.slice().reverse()], al('#fff3df', lp(0.97, 0.38, s)));
  S0.forEach(({th, p, k}) => { M(c, p.map(([a, b]) => [a, b + 5]), null, '#e3bfa0', th + 7, true); M(c, p, null, '#fff6e6', th + 3, true); M(c, p.map(([a, b]) => [a, b - th * 0.28]), null, '#ffffff', th * 0.32, true); });
  [[lx, -1], [rx, 1]].forEach(([x, f]) => { M(c, N(14, (i) => { const a = (i / 14) * TAU; return [x + cos(a) * (96 + 12 * sin(a * 3 + 1) + 16 * (1 - s)), y + 6 + sin(a) * (88 + 9 * cos(a * 4))]; }), RG(c, x - 30, y - 50, 180, '#ffffff', '#fff3de', '#e9c8a6')); E(c, x - 26, y - 44, 34, 12, al('#ffffff', 0.9), null, 0, -0.3); });
  // tepi depan mangkuk
  c.beginPath(); c.moveTo(400, 800); c.bezierCurveTo(440, 1090, 1480, 1090, 1520, 800); c.bezierCurveTo(1480, 930, 440, 930, 400, 800); pt(c, LG(c, 400, 0, 1520, 0, '#dfe6ee', '#ffffff', '#c3ccda')); c.beginPath(); c.moveTo(430, 872); c.bezierCurveTo(560, 1000, 1360, 1000, 1490, 872); pt(c, null, '#ff8f8a', 12);
  N(6, (i) => { const u = fr(i / 6 + t * 2), x = 960 + (i - 2.5) * 44; if (u < 0.7) E(c, x, y + sag * 0.9 + 60 + u * u * 400, 6, 10, '#ffffff'); });
};
export const G0809MozzarellaStretch = () => <Scene bg={BG} d={DRAW} />;
