import React from 'react';
import {H, mulberry32, TAU, W, wave} from '../lib';
import {Ctx, mod1} from '../ramadan/M201CompassConstruct';
import {at, clip, E, Fill, glow, lin, P, Pg, R, rad, Scene, shadow, steam} from './K201ParcelFold';

/** Dapur jalanan plastisin: kawah besar di bawah khemah belang, sudip mengacau. */
const clay = (g: Ctx, d: string, x: number, y: number, r: number, a: string, b: string, c: string) => { P(g, d, rad(g, x, y, r, a, b, c)); g.save(); g.clip(new Path2D(d)); const q = mulberry32(d.length * 7 + Math.round(x)); for (let i = 0; i < 7; i++) { const u = x + (q() - 0.4) * r, v = y + (q() - 0.3) * r; for (let k = 0; k < 4; k++) E(g, u, v, 10 + k * 7, 7 + k * 5, null, 'rgba(255,255,255,0.055)', 2.4, q()); } g.restore(); };
const ball = (g: Ctx, x: number, y: number, r: number, a: string, b: string) => { E(g, x, y, r, r * 0.95, rad(g, x - r * 0.35, y - r * 0.4, r * 1.6, a, b, '#2a1626')); E(g, x - r * 0.35, y - r * 0.45, r * 0.22, r * 0.15, 'rgba(255,255,255,0.5)', null, 0, -0.5); };
const st = (g: Ctx) => {
  g.fillStyle = lin(g, 0, 0, 0, H, '#1d2450', '#3a3270', '#5a3f74'); g.fillRect(0, 0, W, H); const r = mulberry32(2);
  for (let i = 0; i < 46; i++) ball(g, r() * W, r() * 420, 4 + r() * 5, '#fff3c8', '#e6c36a');
  for (let i = 0; i < 12; i++) { const x = i * 175 - 40, h = 210 + r() * 250, c = ['#3b3a78', '#43387a', '#34356c'][i % 3]; R(g, x, 830 - h, 165, h + 30, 24, lin(g, x, 0, x + 165, 0, '#514b92', c, '#2a2a5c')); for (let v = 0; v < 4; v++) for (let u = 0; u < 3; u++) if (r() > 0.45 && 870 - h + v * 74 < 780) R(g, x + 24 + u * 44, 862 - h + v * 74, 28, 36, 10, '#f0b758'); }
  R(g, -40, 812, W + 80, 330, 40, lin(g, 0, 812, 0, 1080, '#8b5a78', '#5b3a5c')); for (let i = 0; i < 70; i++) E(g, r() * W, 840 + r() * 230, 24 + r() * 40, 7 + r() * 9, 'rgba(255,200,220,0.06)');
  // tiang + kanopi
  for (const x of [770, 1690]) R(g, x, 230, 34, 640, 16, lin(g, x, 0, x + 34, 0, '#f6e2c0', '#b98f66'));
};
const canopy = (g: Ctx, t: number) => { for (let i = 0; i < 9; i++) { const x = 690 + i * 120, s = 10 * wave(t, 1, i / 9); clay(g, `M${x + 40 - i * 9} 116H${x + 170 - i * 9}L${x + 122} 280C${x + 122} ${350 + s} ${x - 2} ${350 + s} ${x} 280Z`, x + 50, 180, 230, i % 2 ? '#fff6e2' : '#ff7a62', i % 2 ? '#f0dcbc' : '#e2463c', i % 2 ? '#b99b84' : '#8f2434'); } R(g, 716, 96, 1000, 40, 20, lin(g, 0, 96, 0, 136, '#ffd27a', '#c9823c')); };
const flame = (g: Ctx, x: number, y: number, s: number, t: number, i: number) => at(g, x, y, () => { const k = 1 + 0.22 * wave(t, 5 + (i % 3), i / 5), w = 6 * wave(t, 4, i / 3); for (const [q, a, b] of [[1, '#ffb347', '#e2532a'], [0.6, '#fff0a0', '#ffb930']] as const) P(g, `M${-34 * q} 0C${-46 * q} ${-40 * q} ${-14 * q} ${-60 * q * k} ${w} ${-118 * q * k}C${18 * q} ${-60 * q * k} ${46 * q} ${-40 * q} ${34 * q} 0Z`, lin(g, 0, -118 * q, 0, 0, a, b), null, 0, false); }, 0, s);
const dr = (g: Ctx, t: number) => {
  const X = 1230, Y = 640; glow(g, X, 700, 760, '255,160,80', 0.42 + 0.05 * wave(t, 5)); shadow(g, X, 924, 470, 44, 0.55);
  for (const q of [-250, 250]) clay(g, `M${X + q - 34} 760C${X + q - 44} 830 ${X + q - 60} 900 ${X + q - 62} 922H${X + q + 62}C${X + q + 60} 900 ${X + q + 44} 830 ${X + q + 34} 760Z`, X + q - 10, 800, 170, '#8f97b8', '#5a6188', '#2b2d50'); R(g, X - 330, 890, 660, 38, 19, '#4a2b3c');
  for (let i = 0; i < 9; i++) ball(g, X - 210 + i * 52, 896, 26, i % 2 ? '#ff9a50' : '#e4572e', '#8a2a24'); for (let i = 0; i < 8; i++) flame(g, X - 196 + i * 56, 888, 1 + (i % 3) * 0.16, t, i);
  clay(g, `M${X - 380} ${Y - 60}H${X + 380}C${X + 372} ${Y + 110} ${X + 210} ${Y + 196} ${X} ${Y + 196}C${X - 210} ${Y + 196} ${X - 372} ${Y + 110} ${X - 380} ${Y - 60}Z`, X - 150, Y, 560, '#7f8ec0', '#4b5690', '#1e2148');
  for (const s of [-1, 1]) E(g, X + s * 392, Y - 10, 34, 40, null, '#4b5690', 22);
  E(g, X, Y - 62, 394, 82, lin(g, X - 390, 0, X + 390, 0, '#a3afd8', '#525d98')); E(g, X, Y - 60, 356, 66, '#7a2b1c'); E(g, X, Y - 54, 344, 58, rad(g, X - 80, Y - 80, 400, '#ffb35a', '#e2703a', '#a8412a'));
  const a = t * TAU * 2, sx = X + Math.cos(a) * 170, sy = Y - 58 + Math.sin(a) * 26, items = Array.from({length: 16}, (_, i) => { const q = a * 0.5 + (i * TAU) / 8 + (i > 7 ? 0.35 : 0), rr = i > 7 ? 0.5 : 0.84; return {x: X + Math.cos(q) * 330 * rr, y: Y - 58 + Math.sin(q) * 50 * rr, i}; }).sort((p, q) => p.y - q.y);
  for (const p of items) { const bob = 5 * wave(t, 3, p.i / 5), T = [['#fff0c8', '#e8c57a'], ['#ff8d4a', '#c9531f'], ['#8a4a34', '#5a2a22'], ['#9ad06a', '#4c8a3a']][p.i % 4]; ball(g, p.x, p.y - 6 + bob, 25 + (p.i % 3) * 4, T[0], T[1]); }
  for (let i = 0; i < 9; i++) { const u = mod1(t * 3 + i / 9), q = i * 2.4; E(g, X + Math.cos(q) * 290, Y - 56 + Math.sin(q) * 38, 17 * Math.sin(u * Math.PI), 11 * Math.sin(u * Math.PI), 'rgba(255,226,150,0.75)'); }
  at(g, sx, sy, () => { P(g, 'M-20 12L-10 -360C-10 -384 16 -384 16 -360L24 12C24 34 -20 34 -20 12Z', lin(g, -20, 0, 24, 0, '#f3c78a', '#c98d4e', '#7e4c2c')); E(g, 2, 12, 60, 20, '#e2703a'); }, 0.16 * Math.cos(a) + 0.05);
  steam(g, X, Y - 90, 460, 330, t, 18, '255,238,225', 0.17, 4); canopy(g, t);
  // mangkuk di meja depan
  R(g, 250, 868, 420, 40, 18, lin(g, 0, 868, 0, 908, '#f2b877', '#a5673e')); for (const x of [290, 610]) R(g, x, 900, 30, 130, 14, '#8a5236');
  [320, 430, 540].forEach((x, i) => at(g, x + 34, 866, () => { for (let k = 0; k < 3 - (i % 2); k++) at(g, 0, -k * 26, () => { clay(g, 'M-50 -40H50C46 -10 28 0 0 0C-28 0 -46 -10 -50 -40Z', -16, -34, 80, '#fff8ea', ['#6fd0c0', '#ffcf62', '#ff9b87'][i], '#4a3f60'); E(g, 0, -40, 50, 10, 'rgba(60,40,70,0.35)'); }); }, 0.012 * wave(t, 2, i / 3)));
  for (let i = 0; i < 7; i++) { const x = 60 + i * 110, y = 210 + 40 * Math.sin((i / 6) * Math.PI) + 5 * wave(t, 1, i / 7); if (i < 6) P(g, `M${x} ${y}L${x + 110} ${210 + 40 * Math.sin(((i + 1) / 6) * Math.PI) + 5 * wave(t, 1, (i + 1) / 7)}`, null, '#e8d3b0', 6, false); glow(g, x, y + 26, 100, '255,200,110', 0.45 + 0.15 * wave(t, 2, i / 4)); ball(g, x, y + 26, 22, '#fff4c0', '#ffbf52'); }
};
export const K210StreetKitchen: React.FC = () => <Scene st={st} dr={dr} />;
