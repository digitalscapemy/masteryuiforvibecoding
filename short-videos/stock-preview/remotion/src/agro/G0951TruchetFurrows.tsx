// @ts-nocheck
import React from 'react';
import {mulberry32} from '../lib';
import {Scene, PI, sin, cos, hypot, fr, ss, pt, C, R, at, clip, N, Sp, put, rn, fill} from './G0801CaneRollers';

/* alur ladang truchet: jubin berpusing dalam gelombang, alur sentiasa bersambung */
const TT = 120;
const TS = Sp(TT + 1, TT + 1, (c) => { R(c, -61, -61, 122, 122, '#6b4327'); const r = mulberry32(4); N(90, () => C(c, r() * 120 - 60, r() * 120 - 60, 0.8 + r() * 1.8, r() > 0.5 ? '#855634' : '#543219'));
  for (const s of [-1, 1]) { [36, 48, 60, 72, 84].forEach((q, i) => { const f = [0, PI][s < 0 ? 0 : 1]; c.beginPath(); c.arc(s * 60, s * 60, q, f, f + PI / 2); pt(c, null, '#3d2413', 10); c.beginPath(); c.arc(s * 60, s * 60, q, f, f + PI / 2); pt(c, null, ['#a9cf4a', '#f5e9c6', '#7fae35', '#f5e9c6', '#a9cf4a'][i], 6.5); if (i === 2) N(6, (k) => { const a = f + ((k + 0.5) / 6) * PI / 2; C(c, s * 60 + q * cos(a), s * 60 + q * sin(a), 6.5, '#3f7a24'); C(c, s * 60 + q * cos(a) - 1.5, s * 60 + q * sin(a) - 2, 3.4, '#c9ea74'); }); }); }
  clip(c, () => c.rect(-60.5, -60.5, 121, 121), () => { for (const x of [-60, 60]) for (const y of [-60, 60]) { C(c, x, y, 25, '#3d2413'); C(c, x, y, 22, '#d9a441'); C(c, x, y, 15, '#f2cf6e'); C(c, x, y, 7, '#a8741f'); } }); });
const BG = (c) => fill(c, '#2e1a0d');
const ROT = rn(144, 9);
const DRAW = (c, t) => { const top = []; for (let j = 0; j < 9; j++) for (let i = 0; i < 16; i++) { const x = i * 120 + 60, y = j * 120 + 60, d = ROT[j * 16 + i], u = fr(t - hypot(x - 500, y - 640) / 2300 - d.a * 0.06), a = ss(0, 0.17, u) + ss(0.5, 0.67, u), m = sin(PI * (a % 1)), q = (d.b > 0.5 ? 1 : 0) * PI / 2 + a * PI / 2; m > 0.002 ? top.push([x, y, q, m]) : put(c, TS, x, y, q); }
  top.forEach(([x, y, q, m]) => { at(c, x + 5 * m, y + 9 * m, q, 1 - 0.2 * m, () => R(c, -60, -60, 120, 120, 'rgba(10,4,0,0.55)', 4)); put(c, TS, x, y, q, 1 - 0.2 * m); }); };
export const G0951TruchetFurrows = () => <Scene bg={BG} d={DRAW} />;
