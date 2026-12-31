import React from 'react';
import {H, TAU, W, wave} from '../lib';
import {Ctx} from '../ramadan/M201CompassConstruct';
import {at, E, glow, lin, P, R, rad, Scene} from './K201ParcelFold';

/** Kaleidoskop: lidi kebab, tomato, lada dan bawang membentuk mandala berlapis yang berputar berlawanan arah. */
const CX = 960, CY = 540;
const tom = (g: Ctx, s = 1) => at(g, 0, 0, () => { E(g, 0, 0, 34, 34, '#c5281e'); E(g, 0, 0, 27, 27, '#ee5a3c'); for (let k = 0; k < 4; k++) at(g, 0, 0, () => E(g, 0, -14, 6, 9, '#ffd08a'), (k * TAU) / 4); }, 0, s);
const oni = (g: Ctx, s = 1) => at(g, 0, 0, () => { for (const [q, c] of [[34, '#8c2a6a'], [28, '#f3dcec'], [20, '#b8589a'], [13, '#f3dcec'], [6, '#b8589a']] as const) E(g, 0, 0, q, q, c); }, 0, s);
const pep = (g: Ctx, c: string, d: string, s = 1) => at(g, 0, 0, () => { R(g, -31, -29, 62, 58, 13, d); R(g, -29, -29, 58, 48, 13, c); P(g, 'M-18 -18H12', null, 'rgba(255,255,255,0.5)', 7); }, 0, s);
const meat = (g: Ctx, s = 1) => at(g, 0, 0, () => { R(g, -35, -31, 70, 62, 14, '#4a1f10'); R(g, -33, -31, 66, 54, 14, lin(g, -30, -30, 30, 30, '#b8683a', '#7a3a1c')); for (const y of [-14, 4]) P(g, `M-26 ${y + 6}L26 ${y - 6}`, null, 'rgba(40,12,4,0.65)', 7); }, 0, s);
const st = (g: Ctx) => { g.fillStyle = rad(g, CX, CY, 1200, '#3c1226', '#210a1c', '#0d0510'); g.fillRect(0, 0, W, H); };
const ringOf = (g: Ctx, n: number, r: number, a: number, f: (i: number) => void) => { for (let i = 0; i < n; i++) at(g, 0, 0, () => at(g, 0, -r, () => f(i)), a + (i * TAU) / n); };
const dr = (g: Ctx, t: number) => at(g, CX, CY, () => {
  const s = (n: number, k = 1) => (t * TAU * k) / n; glow(g, 0, 0, 900, '255,140,70', 0.2 + 0.04 * wave(t, 2));
  ringOf(g, 24, 860 + 14 * wave(t, 2), -s(12, 1), (i) => (i % 2 ? pep(g, '#f3b62c', '#b57a10', 1.5) : tom(g, 1.5))); ringOf(g, 36, 1010, s(18, 1), (i) => (i % 2 ? oni(g, 1.4) : pep(g, '#58a83e', '#2f6a24', 1.4)));
  ringOf(g, 24, 720, s(12, 1), (i) => at(g, 0, 0, () => { P(g, 'M0 60C-40 20 -40 -40 0 -84C40 -40 40 20 0 60Z', i % 2 ? '#3f8a3c' : '#6fb04a', '#1e4a22', 4); P(g, 'M0 50V-70', null, '#cdeb9a', 5); }, 0, 1 + 0.1 * wave(t, 2, i % 2 ? 0.5 : 0)));
  // 12 lidi
  ringOf(g, 12, 0, -s(12, 2) , (i) => { R(g, -4.5, -690, 9, 560, 4, lin(g, -5, 0, 5, 0, '#ffe3ae', '#c08a4a')); P(g, 'M-6 -688L0 -716L6 -688Z', '#ffe3ae'); const o = 6 * wave(t, 3, i % 2 ? 0.5 : 0); [[-610, 0], [-542, 1], [-474, 2], [-402, 0], [-334, 3], [-266, 4]].forEach(([y, k]) => at(g, 0, y + o, () => (k === 0 ? meat(g) : k === 1 ? pep(g, i % 2 ? '#58a83e' : '#f3b62c', i % 2 ? '#2f6a24' : '#b57a10') : k === 2 ? tom(g, 1.02) : k === 3 ? oni(g, 0.96) : meat(g, 0.86)))); E(g, 0, -150, 10, 10, '#c9973f'); });
  ringOf(g, 12, 420 + 10 * wave(t, 2, 0.3), -s(12, 2) + TAU / 24, (i) => { void i; at(g, 0, 0, () => { P(g, 'M-62 0C-44 -40 44 -40 62 0C40 34 -40 34 -62 0Z', '#fff0c4', '#c9973f', 5); E(g, 0, -4, 38, 17, '#7fae3e'); P(g, 'M-20 -8Q0 -20 20 -8', null, '#d8f0a0', 5); }); }); ringOf(g, 24, 318, s(12, 2), (i) => at(g, 0, 0, () => P(g, 'M-26 10C-10 -14 16 -14 34 -4C18 4 -6 8 -22 18Z', i % 2 ? '#e8402c' : '#f3b62c', '#5b120c', 3), i % 2 ? 0.7 : -0.7)); ringOf(g, 12, 222, -s(12, 2), (i) => (i % 2 ? tom(g, 0.94) : oni(g, 0.94))); E(g, 0, 0, 176, 176, '#fff4d6', '#c9973f', 9); E(g, 0, 0, 142, 142, '#e8d2a0'); ringOf(g, 12, 104, s(12, 1), () => P(g, 'M0 26C-15 8 -15 -14 0 -30C15 -14 15 8 0 26Z', '#4f9a3f', '#235a26', 3)); at(g, 0, 0, () => { E(g, 0, 0, 66, 66, '#f3cf2e'); E(g, 0, 0, 56, 56, '#fdf1a8'); for (let k = 0; k < 8; k++) at(g, 0, 0, () => P(g, 'M0 -9C-15 -26 -12 -46 0 -49C12 -46 15 -26 0 -9Z', '#f6dc52'), (k * TAU) / 8); }, s(8, 1), 1 + 0.06 * wave(t, 3)); ringOf(g, 48, 552, s(24, 2), (i) => E(g, 0, 0, i % 2 ? 6 : 10, i % 2 ? 6 : 10, i % 2 ? '#fff0c4' : '#c9973f'));
});
export const K267SkewerMandala: React.FC = () => <Scene st={st} dr={dr} grain={0.06} />;
