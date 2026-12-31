import React from 'react';
import {H, mulberry32, TAU, W, wave} from '../lib';
import {Ctx, P2, pol, seg} from '../ramadan/M201CompassConstruct';
import {at, clip, E, P, Pg, Scene, rad, lin} from './K201ParcelFold';

/** Dacing batang gaya ukiran tembaga: batu ladung menggelongsor hingga batang seimbang dengan bungkusan. */
const INK = '#2b1c12';
const hatch = (g: Ctx, x: number, y: number, w: number, h: number, gap: number, a: number, f: (u: number, v: number) => number, c = INK) => clip(g, () => g.rect(x - w / 2, y - h / 2, w, h), () => at(g, x, y, () => { const R = Math.hypot(w, h) / 2; for (let q = -R; q < R; q += gap) for (let s = -R; s < R; s += 16) { const v = f(s / R, q / R); if (v > 0.15) { g.fillStyle = c; g.fillRect(s, q, 16.6, v); } } }, a));
const st = (g: Ctx) => {
  g.fillStyle = rad(g, 900, 480, 1300, '#f7ecd2', '#ecdab2', '#cdb27f'); g.fillRect(0, 0, W, H);
  // dinding batu dengan arsiran
  const r = mulberry32(9); for (let i = 0; i < 160; i++) { const x = r() * W, y = r() * 860, w = 60 + r() * 130; if (x > 1150 && y < 520) continue; g.globalAlpha = 0.35; for (let q = 0; q < 4; q++) Pg(g, [[x + q * 6, y + q * 7], [x + w - q * 9, y + q * 7 + 2]], null, INK, 1.3, false); g.globalAlpha = 1; }
  hatch(g, W / 2, 980, W, 240, 9, 0, (u, v) => 1.4 + 2.6 * Math.abs(Math.sin(u * 9 + v * 3)) * (0.4 + Math.abs(v))); Pg(g, [[0, 866], [W, 866]], null, INK, 7, false);
  P(g, 'M560 0V96', null, INK, 16); P(g, 'M400 0H720', null, INK, 26); hatch(g, 560, 8, 320, 22, 5, 0, () => 1.5, '#d9c08c');
  P(g, 'M560 96C600 96 606 150 566 156C540 158 534 138 548 130', null, INK, 13);
};
const ringH = (g: Ctx, y0: number, y1: number, x: number) => { const n = Math.round((y1 - y0) / 26); for (let i = 0; i < n; i++) E(g, x, y0 + (i + 0.5) * ((y1 - y0) / n), i % 2 ? 4 : 9, 15, null, INK, 5); };
const parcel = (g: Ctx, t: number) => {
  P(g, 'M0 0V26C26 28 24 62 0 58', null, INK, 9); P(g, 'M0 58L-120 150M0 58L120 150M0 58L-20 150', null, INK, 5);
  const d = 'M-150 156C-60 134 70 136 150 158C166 230 162 320 146 372C60 392 -70 390 -146 370C-164 310 -166 226 -150 156Z'; P(g, d, '#f3e4c1', INK, 7);
  clip(g, () => { g.rect(-170, 130, 340, 270); }, () => { g.save(); g.clip(new Path2D(d)); hatch(g, 40, 264, 330, 300, 9, 0.5, (u, v) => Math.max(0, 3.4 * (u + 0.35) + 1.6 * v)); hatch(g, 60, 290, 300, 260, 11, -0.6, (u) => Math.max(0, 4 * u)); g.restore(); });
  P(g, 'M-154 258C-60 240 70 242 158 262M-6 138C-20 220 -14 310 0 388', null, INK, 13); P(g, 'M-154 258C-60 240 70 242 158 262M-6 138C-20 220 -14 310 0 388', null, '#f3e4c1', 5);
  for (const s of [-1, 1]) at(g, -8, 248, () => P(g, 'M0 0C30 -64 104 -58 84 -10C70 20 26 16 0 0ZM0 0C20 30 40 50 70 62', '#f3e4c1', INK, 6), 0.05 * wave(t, 2), s, 1);
};
const bob = (g: Ctx) => {
  P(g, 'M-14 -20H14V20H-14Z', '#f3e4c1', INK, 6); P(g, 'M0 20V60', null, INK, 8); const d = 'M-22 60H22C28 84 70 110 70 170C70 226 34 252 0 252C-34 252 -70 226 -70 170C-70 110 -28 84 -22 60Z'; P(g, d, '#f3e4c1', INK, 7);
  g.save(); g.clip(new Path2D(d)); for (let i = 0; i < 26; i++) { const y = 64 + i * 7.6; for (let s = 0; s < 10; s++) { const x = -70 + s * 14, v = Math.max(0, 5.4 * ((x + 50) / 120) ** 1.3 || 0) + (x < -50 ? 2 : 0); if (v > 0.2) { g.fillStyle = INK; g.fillRect(x, y + Math.abs(x) * 0.12, 14.5, v); } } } g.restore(); P(g, 'M-64 140C-30 156 30 156 64 140', null, INK, 5);
};
const dr = (g: Ctx, t: number) => {
  const m = seg(t, 0.08, 0.42) - seg(t, 0.58, 0.92), damp = Math.exp(-((t - 0.5) ** 2) / 0.006), tilt = -0.2 + 0.2 * m + 0.018 * Math.sin(TAU * 6 * t) * (1 - damp) * m, X = 560, Y = 268;
  ringH(g, 160, 236, X);
  const pt = (u: number, v = 0): P2 => { const [a, b] = pol(u, tilt), [c, d] = pol(v, tilt + Math.PI / 2); return [X + a + c, Y + b + d]; };
  at(g, X, Y, () => {
    P(g, 'M-190 -12C-120 -20 -40 -26 0 -26C20 -26 40 -16 60 -13L1060 -8V8L60 13C40 16 20 26 0 26C-40 26 -120 20 -190 12Z', '#f3e4c1', INK, 7);
    for (let i = 0; i < 160; i++) Pg(g, [[-180 + i * 7.6, 2], [-176 + i * 7.6, i < 32 ? 17 : 8]], null, INK, 1.9, false);
    for (let i = 0; i < 24; i++) Pg(g, [[120 + i * 38, -8], [120 + i * 38, i % 4 ? 0 : 8]], null, INK, i % 4 ? 3 : 5, false);
    E(g, 1076, 0, 18, 18, '#f3e4c1', INK, 7); E(g, 0, 0, 15, 15, INK); E(g, 0, 0, 6, 6, '#f3e4c1');
    P(g, 'M0 -26L-10 -92L0 -112L10 -92Z', '#f3e4c1', INK, 5);
  }, tilt);
  P(g, 'M544 236H576M548 236V300M572 236V300', null, INK, 7);
  const [px, py] = pt(-180); at(g, px, py, () => parcel(g, t), 0.03 * wave(t, 2) - tilt * 0.08);
  const [bx, by] = pt(230 + 560 * m); at(g, bx, by, () => bob(g), 0.05 * wave(t, 3) * (1 - damp));
  // debu cahaya bergaris
  for (let i = 0; i < 9; i++) { const x = 1330 + i * 62; Pg(g, [[x, 60 + i * 13], [x - 170, 380 + i * 30]], null, `rgba(43,28,18,${0.09 + 0.05 * wave(t, 1, i / 9)})`, 3, false); }
};
export const K205Steelyard: React.FC = () => <Scene st={st} dr={dr} grain={0.12} />;
