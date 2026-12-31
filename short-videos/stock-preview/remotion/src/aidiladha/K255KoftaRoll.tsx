import React from 'react';
import {H, mulberry32, TAU, W, wave} from '../lib';
import {Ctx, mod1} from '../ramadan/M201CompassConstruct';
import {at, E, glow, lin, P, R, rad, Scene, shadow} from './K201ParcelFold';

/** Plastisin: bebola kofta bergolek menuruni landai, melalui hamparan bijan dan naik ke pinggan. */
const Rr = 88, S = 2 * Math.PI * Rr, N = 4, PER = N * S;
const f = (x: number) => (x < 520 ? 470 + 250 * (0.5 - 0.5 * Math.cos((Math.max(0, x + 100) / 620) * Math.PI)) : 720 + 16 * Math.sin((x - 520) / 170));
const st = (g: Ctx) => {
  g.fillStyle = lin(g, 0, 0, 0, H, '#79cfc6', '#a5e0d2', '#e6f3dc'); g.fillRect(0, 0, W, H); const r = mulberry32(7); for (let i = 0; i < 8; i++) { const x = 140 + i * 250, y = 120 + (i % 2) * 90; for (let k = 0; k < 4; k++) E(g, x + k * 34, y + (k % 2) * 14, 44 - k * 3, 34, rad(g, x + k * 34 - 12, y - 14, 70, '#ffffff', '#e2f6ee', '#a7d9cf')); }
  let d = 'M-20 1100V' + f(-20); for (let x = -20; x <= W + 20; x += 20) d += `L${x} ${f(x)}`; P(g, d + 'V1100Z', lin(g, 0, 470, 0, H, '#f6b45c', '#e58a3e', '#b9602b')); g.save(); g.clip(new Path2D(d + 'V1100Z')); for (let i = 0; i < 60; i++) { const x = r() * W, y = 520 + r() * 560; for (let k = 0; k < 4; k++) E(g, x, y, 22 + k * 13, 14 + k * 9, null, 'rgba(255,255,255,0.07)', 4, r()); } g.restore(); for (let x = -20; x <= W; x += 26) E(g, x, f(x) + 2, 20, 9, 'rgba(255,220,150,0.55)');
  for (let i = 0; i < 300; i++) { const x = 760 + r() * 460, y = f(x) - 4 - r() * 13 + r() * 10; at(g, x, y, () => E(g, 0, 0, 12, 6.5, ['#fff3d2', '#f3dcaa', '#ffffff'][i % 3], 'rgba(160,110,50,0.35)', 1.6), r() * 3); }
};
const ball = (g: Ctx, x: number, y: number, a: number, k: number, i: number) => {
  shadow(g, x + 16, y + Rr + 2, 92, 15, 0.45, '80,30,5'); E(g, x, y, Rr, Rr, rad(g, x - 34, y - 38, 158, '#c9824e', '#93502b', '#4e2412')); at(g, x, y, () => { const r = mulberry32(i + 11); for (let q = 0; q < 26; q++) { const b = r() * TAU, d = Math.sqrt(r()) * 76; E(g, Math.cos(b) * d, Math.sin(b) * d, 5 + r() * 9, 4 + r() * 6, ['rgba(80,34,12,0.5)', 'rgba(90,150,60,0.9)', 'rgba(230,80,50,0.85)', 'rgba(255,214,160,0.4)'][q % 4], null, 0, r() * 3); } for (let q = 0; q < 46 * k; q++) { const b = q * 2.4, d = 82 * Math.sqrt((q + 0.5) / 46); at(g, Math.cos(b) * d, Math.sin(b) * d, () => { E(g, 1.5, 3, 11, 6, 'rgba(50,20,5,0.4)'); E(g, 0, 0, 11, 6, q % 3 ? '#fff3d2' : '#f1d9a4'); }, q); } }, a); E(g, x - 34, y - 42, 26, 15, 'rgba(255,255,255,0.35)', null, 0, -0.6);
};
const dr = (g: Ctx, t: number) => {
  // mata riang bukan orang: tiada muka. Mangkuk bijan terapung menabur
  at(g, 990, 300 + 12 * wave(t, 2), () => { P(g, 'M-110 -40H110C104 30 50 66 0 66C-50 66 -104 30 -110 -40Z', rad(g, -40, -20, 200, '#ffffff', '#f3e7d3', '#b9a58a')); E(g, 0, -40, 110, 20, '#e5d5b8'); E(g, 0, -42, 94, 14, '#fff3d2'); for (let i = 0; i < 5; i++) E(g, -70 + i * 35, 6, 11, 11, ['#ff8a70', '#ffc34f', '#6fc7b8'][i % 3]); }, 0.55 + 0.1 * wave(t, 4)); for (let i = 0; i < 34; i++) { const u = mod1(t * 4 + i / 34), x = 1070 - u * 40 + ((i * 53) % 130) - 40, y = 330 + u * u * 385; at(g, x, y, () => E(g, 0, 0, 12, 6.5, i % 2 ? '#fff3d2' : '#f1d9a4'), i + u * 9); }
  for (let i = -1; i < N + 1; i++) { const s = i * S + mod1(t) * S * 1 - 60, x = s; if (x < -140 || x > W + 140) continue; const h = f(x + 1) - f(x - 1), y = f(x) - Rr + 4, k = Math.min(1, Math.max(0, (x - 800) / 380)); ball(g, x - h * 14, y, (s / S) * TAU, k, 3); }
  for (const [x, y, s] of [[1700, 910, 1], [250, 890, 1.15]]) at(g, x, y, () => { for (let k = 0; k < 5; k++) at(g, 0, 0, () => P(g, 'M0 0C-30 -30 -26 -92 0 -116C26 -92 30 -30 0 0Z', rad(g, -8, -70, 90, '#a8df86', '#5ba355', '#2f6b42')), (k - 2) * 0.5 + 0.04 * wave(t, 2, k / 5)); }, 0, s); void PER; void glow; void R;
};
export const K255KoftaRoll: React.FC = () => <Scene st={st} dr={dr} grain={0.08} />;
