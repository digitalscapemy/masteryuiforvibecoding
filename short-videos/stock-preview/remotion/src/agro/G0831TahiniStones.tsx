// @ts-nocheck
import React from 'react';
import {W, H, TAU, wave, mulberry32} from '../lib';
import {Scene, mk, PI, sin, cos, abs, max, hypot, atan2, sqrt, fr, lp, ss, al, pt, P, C, E, R, L, N, once, rn, fill} from './G0801CaneRollers';

/* titik stipel: batu granit, pes bijan mengalir */
const CX = 1000, CY = 470, SEP = '#3a2413', CR = '#f6edd8';
const lum = (x, y, t) => 0;
const BG0 = once(() => { const c = mk(), r = mulberry32(3); fill(c, CR); const el = (x, y, cx, cy, rx, ry) => ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2; for (let i = 0; i < 150000; i++) { const x = r() * W, y = r() * H; let d = 0; if (el(x, y, CX, 640, 470, 150) < 1 || (x > CX - 470 && x < CX + 470 && y > 640 && y < 800) || el(x, y, CX, 800, 470, 150) < 1) { const u = (x - CX) / 470; d = 0.25 + 0.65 * ss(-0.4, 1, u) + 0.35 * ss(-0.6, -1, u); if (el(x, y, CX, 640, 470, 150) < 1) d = 0.14 + 0.2 * abs(sin(atan2((y - 640) / 150, (x - CX) / 470) * 9)); } else if (y > 860) d = 0.16 + 0.5 * max(0, 1 - el(x, y, CX + 120, 930, 760, 110)); else d = 0.02 + 0.05 * max(0, 1 - hypot(x - CX, y - 400) / 900); if (r() < d) { c.fillStyle = SEP; c.beginPath(); c.arc(x, y, 1 + r() * 1.7, 0, TAU); c.fill(); } } E(c, CX, 640, 470, 150, null, SEP, 5); c.beginPath(); c.moveTo(CX - 470, 640); c.lineTo(CX - 470, 800); c.ellipse(CX, 800, 470, 150, 0, PI, 0, true); c.lineTo(CX + 470, 640); pt(c, null, SEP, 5); return c.canvas; });
const BG = (c) => c.drawImage(BG0(), 0, 0, W, H);
const top = rn(5200, 6), side = rn(5200, 8);
const DRAW = (c, t) => {
  const a = t * TAU, R0 = 380, ry = 122, yt = 380, yb = 560;
  // pes keluar antara batu dan mengalir
  N(30, (i) => { const b = (i / 30) * PI, x = CX + cos(b) * 430, y = 590 + sin(b) * 128, ln = 110 + 70 * sin(i * 2.3) + 26 * wave(t, 1, i * 0.21); if (i % 1 === 0) { c.beginPath(); c.moveTo(x - 30, y - 10); c.lineTo(x - 22, y + ln - 20); c.arc(x, y + ln - 20, 22, PI, 0, true); c.lineTo(x + 30, y - 10); c.closePath(); pt(c, '#ead6a8'); } }); E(c, CX, 592, 444, 138, '#f0dfb6', SEP, 4);
  N(30, (i) => { const b = (i / 30) * PI, x = CX + cos(b) * 430, y = 590 + sin(b) * 128, ln = 110 + 70 * sin(i * 2.3) + 26 * wave(t, 1, i * 0.21); c.beginPath(); c.arc(x, y + ln - 20, 22, PI * 0.1, PI * 0.9); pt(c, null, SEP, 3.5); N(4, (k) => { const u = fr(t * 2 + k / 4 + i * 0.37); C(c, x + 13, y + u * (ln - 30), 2, al(SEP, 0.8)); C(c, x + 18, y + 12 + u * (ln - 40), 1.6, al(SEP, 0.8)); }); });
  // batu atas
  c.beginPath(); c.moveTo(CX - R0, yt); c.lineTo(CX - R0, yb); c.ellipse(CX, yb, R0, ry, 0, PI, 0, true); c.lineTo(CX + R0, yt); c.closePath(); pt(c, CR, SEP, 5); c.fillStyle = SEP; side.forEach((d) => { const b = d.a * TAU + a; if (sin(b) < 0) return; const x = cos(b), sd = 0.16 + 0.75 * ss(-0.2, 1, x) + 0.3 * ss(-0.5, -1, x) + 0.3 * (abs(sin(d.a * TAU * 6)) < 0.12 ? 1 : 0); if (d.c < sd) { c.beginPath(); c.arc(CX + x * R0, lp(yt, yb, d.b) + sin(b) * ry, 1.1 + d.d * 1.6, 0, TAU); c.fill(); } });
  E(c, CX, yt, R0, ry, CR, SEP, 5); c.fillStyle = SEP; top.forEach((d) => { const b = d.a * TAU + a, q = sqrt(d.b), gr = abs(sin(d.a * TAU * 6)) < 0.16 ? 0.55 : 0.1; if (d.c < gr + 0.1 * cos(b)) { c.beginPath(); c.arc(CX + cos(b) * q * R0, yt + sin(b) * q * ry, 1 + d.d * 1.5, 0, TAU); c.fill(); } }); E(c, CX, yt, 96, 31, '#e8cf98', SEP, 5); E(c, CX, yt + 8, 74, 20, SEP);
  const hx = CX + cos(a) * 290, hy = yt + sin(a) * 93, peg = () => { R(c, hx - 15, hy - 190, 30, 196, CR, 12, SEP, 5); N(18, (i) => L(c, hx + 2, hy - 180 + i * 10, hx + 12, hy - 176 + i * 10, SEP, 2.5)); E(c, hx, hy - 190, 24, 12, CR, SEP, 5); }; peg();
  rn(40, 2).forEach((d) => { const u = fr(d.a + t * 4), x = CX + (d.b - 0.5) * 60, y = 40 + u * u * (yt - 40); E(c, x, y, 5, 9, '#f0dfb6', SEP, 2.5, d.c * 3 + u * 3); });
  P(c, [[CX - 110, -10], [CX + 110, -10], [CX + 40, 60], [CX - 40, 60]], CR, SEP, 5); N(14, (i) => L(c, CX + 8 + i * 7, -6, CX + 3 + i * 3, 52, SEP, 2));
};
export const G0831TahiniStones = () => <Scene bg={BG} d={DRAW} />;
