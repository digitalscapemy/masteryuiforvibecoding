// @ts-nocheck
import React from 'react';
import {W, H, TAU, wave, mulberry32} from '../lib';
import {Scene, PI, sin, cos, max, atan2, sqrt, sh, pt, P, M, C, R, L, at, clip, leaf, N, fill} from './G0801CaneRollers';

/* selimut kantha: kolam ikan, teratai dan petak padi dengan jahitan berlari */
const [CR, MU, BR, BL, LF] = ['#f3e9d2', '#dca53a', '#b4472e', '#2f7f9e', '#5f8f4e'];
const st = (c, k, w, d, g, o) => { c.setLineDash([d, g]); c.lineDashOffset = o; pt(c, null, 'rgba(70,40,20,0.28)', w + 1.5); pt(c, null, k, w); c.setLineDash([]); c.lineDashOffset = 0; };
const PD = (a) => 1 + 0.05 * sin(a * 3 + 0.6) + 0.035 * sin(a * 5);
const pond = (c, q) => { c.beginPath(); for (let i = 0; i <= 90; i++) { const a = (i / 90) * TAU, r = PD(a) * q; c.lineTo(960 + 560 * r * cos(a), 540 + 330 * r * sin(a)); } c.closePath(); };
const BG = (c) => { fill(c, CR); const r = mulberry32(4); R(c, 40, 40, W - 80, H - 80, null, 0, BR, 34); R(c, 76, 76, W - 152, H - 152, null, 0, MU, 14); N(26, (i) => { const x = 100 + i * 67; P(c, [[x, 92], [x + 33, 128], [x + 67, 92]], i % 2 ? LF : BR); P(c, [[x, H - 92], [x + 33, H - 128], [x + 67, H - 92]], i % 2 ? BR : LF); });
  [[300, 330], [1620, 330], [300, 750], [1620, 750]].forEach(([x, y], i) => 0); pond(c, 1.12); pt(c, MU); pond(c, 1.06); pt(c, BR); pond(c, 1); pt(c, BL);
  [[960, 196, 300, 66], [960, 884, 300, 66]].forEach(([x, y, w, h]) => { }); N(4200, () => { const x = r() * W, y = r() * H; L(c, x, y, x + 5, y, r() > 0.5 ? 'rgba(255,255,255,0.12)' : 'rgba(60,30,10,0.08)', 1.4); }); };
const lotus = (c, x, y, s, t, p) => at(c, x, y, 0.06 * wave(t, 1, p), s, () => { const o = 1 + 0.07 * wave(t, 1, p); [[-1.25, 62], [1.25, 62], [-0.85, 74], [0.85, 74], [-0.42, 84], [0.42, 84], [0, 88]].forEach(([a, l], i) => { leaf(c, 0, 20, -PI / 2 + a * o, l, 25, i % 2 ? '#e88a9a' : '#f2b3ae'); at(c, 0, 20, -PI / 2 + a * o, 1, () => N(4, (j) => { c.beginPath(); c.moveTo(8, 0); c.quadraticCurveTo(l * 0.5, (j - 1.5) * 9, l * 0.92, 0); st(c, '#b4472e', 1.8, 5, 4, 0); })); }); C(c, 0, 14, 11, MU); });
const pad = (c, x, y, r, t, p) => at(c, x + 4 * wave(t, 1, p), y, p * 6, [1, 0.8], () => { c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, r, 0.25, TAU - 0.25); c.closePath(); pt(c, LF); N(3, (i) => { c.beginPath(); c.arc(0, 0, r * (0.3 + i * 0.26), 0.35, TAU - 0.35); st(c, '#dfe8b8', 2.4, 7, 6, -13 * t); }); });
const fish = (c, x, y, a, s, k, t, p) => at(c, x, y, a, s, () => { const w = 0.22 * wave(t, 5, p); at(c, -62, 0, w, 1, () => { P(c, [[6, 0], [-54, -36], [-38, 0], [-54, 36]], k); N(4, (i) => L(c, 0, 0, -46, -24 + i * 16, CR, 2)); }); M(c, [[72, 0], [34, -33], [-22, -26], [-66, 0], [-22, 26], [34, 33]], k, sh(k, -0.4), 3); N(9, (i) => { const X = 30 - i * 10.5, h = 29 * sqrt(1 - ((X - 12) / 82) ** 2); c.beginPath(); c.moveTo(X, -h); c.quadraticCurveTo(X - 12, 0, X, h); st(c, i % 2 ? CR : MU, 2.6, 7, 5, 0); }); C(c, 48, -7, 7, CR); C(c, 49, -7, 3.4, '#2a1a14'); leaf(c, 6, -28, -2.3, 30, 9, MU); });
const DRAW = (c, t) => {
  for (let i = 0; i < 15; i++) { pond(c, 0.06 + i * 0.066); st(c, i % 3 === 1 ? '#bfe0e6' : '#e9f1ea', 2.6 + 1.4 * max(0, sin(TAU * (t * 2 - i / 15))), 13, 11, (i % 2 ? 1 : -1) * 24 * t * 3); }
  for (let i = 0; i < 12; i++) { const q = 1.17 + i * 0.066; clip(c, () => c.rect(136, 140, W - 272, H - 280), () => { pond(c, q); st(c, [BR, '#8fa0a8', LF, '#b98a5a'][i % 4], 2.6, 13, 11, (i % 2 ? 1 : -1) * 24 * t * 2); }); }
  pond(c, 1.09); st(c, CR, 4, 15, 11, -26 * t * 3); R(c, 40, 40, W - 80, H - 80, null, 0); st(c, CR, 4, 16, 12, 28 * t * 2);
  [[-1, 320], [1, 1600]].forEach(([d, x]) => at(c, x, 540, 0, 1, () => { R(c, -92, -172, 184, 344, '#a9bf5c', 0, BR, 8); N(6, (j) => N(4, (i) => { const X = -66 + i * 44, Y = -132 + j * 56, a = 0.18 * wave(t, 1, (i + j) * 0.09); [-0.5, 0, 0.5].forEach((q) => { const e = -PI / 2 + q + a; L(c, X, Y + 18, X + 27 * cos(e), Y + 18 + 30 * sin(e), q ? '#3f6f38' : '#f0dc8a', 4); }); })); N(5, (j) => { c.beginPath(); c.moveTo(-88, -104 + j * 56); c.lineTo(88, -104 + j * 56); st(c, CR, 3, 10, 8, d * 18 * t * 2); }); }));
  pad(c, 720, 420, 62, t, 0.1); pad(c, 1240, 660, 70, t, 0.5); pad(c, 1180, 400, 46, t, 0.8); pad(c, 690, 690, 50, t, 0.3);
  [[0, BR, 0.94, 0.72], [0.2, MU, 0.8, 0.72], [0.4, '#e9dcc0', 0.9, 0.72], [0.6, BR, 0.84, 0.72], [0.8, '#e07a3a', 0.92, 0.72]].forEach(([p, k, s, q]) => { const a = TAU * (t + p), X = 960 + 560 * q * cos(a), Y = 540 + 330 * q * sin(a); fish(c, X, Y, atan2(330 * cos(a), -560 * sin(a)), s, k === MU ? '#c98a24' : k, t, p); });
  lotus(c, 960, 520, 1.3, t, 0); lotus(c, 760, 452, 0.62, t, 0.3); lotus(c, 1210, 630, 0.7, t, 0.6);
};
export const G0963KanthaPond = () => <Scene bg={BG} d={DRAW} />;
