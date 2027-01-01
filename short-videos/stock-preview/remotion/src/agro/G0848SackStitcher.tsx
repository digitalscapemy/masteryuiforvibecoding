// @ts-nocheck
import React from 'react';
import {W, H, TAU, wave} from '../lib';
import {Scene, mk, PI, sin, cos, abs, min, max, floor, fr, sh, al, pt, P, C, R, L, at, N, shadow, once, Sp, put, fill, hatch} from './G0801CaneRollers';

/* sulaman: guni jut dijahit di atas tali sawat */
const TL2 = '#1f7f86', JU = '#c9a268';
const cloth = once(() => { const c = mk(); fill(c, TL2); for (let y = 0; y < H; y += 6) for (let x = 0; x < W; x += 12) { c.fillStyle = al((x / 12 + y / 6) % 2 ? '#2f949a' : '#17686f', 0.5); c.fillRect(x + ((y / 6) % 2) * 6, y, 9, 4); } return c.canvas; });
const sat = (c, pts, k, ang = 0, g = 6) => { const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]), x = min(...xs), y = min(...ys), w = max(...xs) - x, h = max(...ys) - y, path = (c) => { pts.forEach((p, i) => (i ? c.lineTo(...p) : c.moveTo(...p))); c.closePath(); }; c.beginPath(); path(c); pt(c, sh(k, -0.22)); hatch(c, path, ang, g, k, g * 0.72, [x, y, w, h]); hatch(c, path, ang, g * 2, al(sh(k, 0.35), 0.6), g * 0.3, [x, y, w, h]); };
const SACK = Sp(360, 520, (c) => { P(c, [[-130, -210], [130, -210], [150, 190], [110, 224], [-110, 224], [-150, 190]].map(([x, y]) => [x + 8, y + 10]), al('#0c3a3e', 0.5)); sat(c, [[-130, -210], [130, -210], [142, 0], [150, 190], [110, 224], [-110, 224], [-150, 190], [-142, 0]], JU, 0.02, 7); for (let x = -140; x < 150; x += 14) L(c, x, -200, x * 1.08, 214, al('#8a6430', 0.4), 3); sat(c, N(20, (i) => [cos((i / 20) * TAU) * 78, 30 + sin((i / 20) * TAU) * 78]), '#f6ead0', 0.8, 6); N(6, (i) => [-1, 1].forEach((s) => { sat(c, N(10, (k) => { const a = (k / 10) * TAU, x = cos(a) * 20, y = sin(a) * 8, r = s * 0.7 - PI / 2; return [x * cos(r) - y * sin(r) + s * 13, x * sin(r) + y * cos(r) + 62 - i * 17]; }), '#e0a02c', r90(s), 4); })); L(c, 0, 96, 0, -40, '#8a6a1c', 6); });
const r90 = (s) => s * 0.7;
const BG = (c) => { c.drawImage(cloth(), 0, 0, W, H); [[20, '#f2c14a'], [44, '#e0453a']].forEach(([y, k]) => N(80, (i) => at(c, 12 + i * 24, y, 0, 1, () => { P(c, [[0, 8], [10, -8], [20, 8]], null, k, 5, true); }))); sat(c, [[0, 930], [W, 930], [W, 990], [0, 990]], '#3a2f4a', 0, 8); sat(c, [[0, 990], [W, 990], [W, H], [0, H]], '#5a4a72', PI / 2, 8); };
const DRAW = (c, t) => {
  const sp = 480, off = fr(t * 2) * sp, n = floor(t * 2); const NX = 1000;
  N(12, (i) => at(c, i * 172 + 10, 960, t * TAU * 4, 1, () => { sat(c, N(14, (k) => [cos(k * 0.449) * 24, sin(k * 0.449) * 24]), '#c9c2dc', 0, 6); L(c, -16, 0, 16, 0, '#3a2f4a', 6); }));
  for (let i = -1; i < 5; i++) { const x = i * sp + off - 60; put(c, SACK, x, 706); // jahitan merah pada mulut
    const a = x - 120, b = min(x + 120, NX + 0); const from = max(a, -400); for (let q = x + 120; q >= x - 120; q -= 22) { if (q >= NX) { L(c, q - 6, 520, q + 6, 536, '#e0352c', 7); L(c, q + 6, 520, q - 6, 536, '#e0352c', 7); } } if (x + 120 > NX) { const l = max(x - 120, NX); L(c, l, 512, x + 120, 512, '#ff7a6a', 4); } }
  // kepala mesin jahit
  const nd = abs(sin(TAU * t * 22 / 2)); shadow(c, al('#0c3a3e', 0.5), 0, 10, 12, () => { sat(c, [[NX - 70, 190], [NX + 520, 190], [NX + 560, 230], [NX + 560, 420], [NX + 470, 420], [NX + 450, 300], [NX + 80, 300], [NX + 76, 400], [NX - 76, 400], [NX - 90, 230]], '#e0453a', 0.1, 7); }); sat(c, [[NX - 50, 220], [NX + 430, 220], [NX + 430, 246], [NX - 50, 246]], '#f2c14a', 0, 6); at(c, NX + 560, 310, -t * TAU * 4, 1, () => { sat(c, N(20, (k) => [cos(k * 0.314) * 74, sin(k * 0.314) * 74]), '#f2c14a', 0, 7); N(4, (k) => at(c, 0, 0, k * PI / 2, 1, () => L(c, 14, 0, 58, 0, '#8a5a12', 8))); C(c, 0, 0, 15, '#e0453a'); }); R(c, NX - 13, 400, 26, 40, '#f6f2ea', 4); L(c, NX, 430, NX, 486 + nd * 46, '#f6f2ea', 9); P(c, [[NX - 7, 480 + nd * 46], [NX + 7, 480 + nd * 46], [NX, 512 + nd * 46]], '#f6f2ea'); R(c, NX - 46, 502, 30, 9, '#c9c2dc', 3); R(c, NX + 16, 502, 30, 9, '#c9c2dc', 3);
  // kelos benang
  at(c, NX + 200, 150, 0, 1, () => { sat(c, [[-44, -76], [44, -76], [56, 34], [-56, 34]], '#e0352c', 0, 8); N(12, (i) => { const y = -70 + fr(i / 12 + t * 2) * 100; L(c, -48, y, 48, y - 6, '#ff8a7a', 3.5); }); sat(c, [[-62, 34], [62, 34], [62, 46], [-62, 46]], '#8a5a2c', 0, 5); }); c.beginPath(); c.moveTo(NX + 200, 76); c.bezierCurveTo(NX + 120 + 10 * wave(t, 8), 60, NX + 40, 120, NX + 10, 200); c.lineTo(NX, 440); pt(c, null, '#ff7a6a', 5);
};
export const G0848SackStitcher = () => <Scene bg={BG} d={DRAW} />;
