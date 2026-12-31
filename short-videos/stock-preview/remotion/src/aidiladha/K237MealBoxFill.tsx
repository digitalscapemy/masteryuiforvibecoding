import React from 'react';
import {H, mulberry32, TAU, W, wave} from '../lib';
import {Ctx, clamp, seg} from '../ramadan/M201CompassConstruct';
import {at, clip, E, lin, P, R, rad, Scene, shadow} from './K201ParcelFold';

/** Knolling: kotak bekal berpetak diisi nasi, kari, sayur, telur dan kurma, petak demi petak. */
const X0 = 800, Y0 = 170, BX = [[0, 0, 500, 400], [520, 0, 420, 250], [520, 270, 420, 200], [0, 420, 240, 320], [260, 420, 240, 320], [520, 490, 420, 250]] as const, r0 = mulberry32(50), RD = Array.from({length: 900}, () => r0());
const st = (g: Ctx) => {
  g.fillStyle = '#ffd465'; g.fillRect(0, 0, W, H); g.fillStyle = '#ffcb4a'; for (let i = -8; i < 24; i++) P(g, `M${i * 130} 1080L${i * 130 + 600} 0H${i * 130 + 665}L${i * 130 + 65} 1080Z`, 'rgba(255,190,50,0.35)');
  g.fillStyle = lin(g, 0, 0, W, H, 'rgba(255,255,255,0.35)', 'rgba(255,255,255,0)', 'rgba(200,110,20,0.25)'); g.fillRect(0, 0, W, H);
  for (let q = 40; q > 0; q -= 5) R(g, X0 - 34 + q * 0.9, Y0 - 34 + q * 1.2, 1008, 808, 60, 'rgba(150,80,10,0.045)'); R(g, X0 - 34, Y0 - 34, 1008, 808, 60, '#ffffff'); R(g, X0 - 34, Y0 - 34, 1008, 808, 60, null, '#dfe8e4', 6); BX.forEach(([x, y, w, h]) => { R(g, X0 + x, Y0 + y, w, h, 34, '#e3efe9'); R(g, X0 + x + 7, Y0 + y + 10, w - 9, h - 11, 30, '#f3faf6'); });
};
const flat = (g: Ctx, x: number, y: number, k: number, a: number, fn: () => void) => { if (k <= 0) return; const s = k < 1 ? k * (1 + 0.4 * Math.sin(k * Math.PI)) : 1, up = 1 - Math.min(1, k); at(g, x + 7 + up * 26, y + 11 + up * 40, () => { g.globalAlpha = 0.2 * Math.min(1, k * 2); g.filter = 'none'; fn(); g.globalAlpha = 1; }, a, s); void up; at(g, x, y, fn, a, s); };
const dr = (g: Ctx, t: number) => {
  const K = (i: number) => clamp((t - 0.02 - i * 0.085) / 0.11, 0, 1) - clamp((t - 0.72 - i * 0.032) / 0.1, 0, 1), pop = (i: number, u: number) => clamp(K(i) * 1.8 - u * 0.8, 0, 1), inB = (i: number, fn: () => void) => { const [x, y, w, h] = BX[i]; clip(g, () => g.roundRect(X0 + x, Y0 + y, w, h, 34), () => at(g, X0 + x, Y0 + y, fn)); };
  // 0 nasi kuning
  inB(0, () => { const k = K(0); if (k > 0) { E(g, 250, 200, 380 * k, 330 * k, '#ffe07a'); for (let i = 0; i < 300; i++) { const x = RD[i] * 500, y = RD[i + 300] * 400; if (Math.hypot((x - 250) / 380, (y - 200) / 330) > k) continue; at(g, x, y, () => E(g, 0, 0, 13, 4.8, i % 5 === 0 ? '#ffb52e' : i % 3 ? '#fff3bd' : '#fff9de', 'rgba(210,140,20,0.28)', 1.4), RD[i + 600] * 3.1); } for (let i = 0; i < 6; i++) flat(g, 90 + i * 68, 110 + ((i * 97) % 190), pop(0, i / 6), i, () => { P(g, 'M0 -22C14 -14 14 12 0 22C-14 12 -14 -14 0 -22Z', '#5da34a'); P(g, 'M0 -18V18', null, '#a7d67f', 2.4); }); } });
  // 1 kari daging
  inB(1, () => { const k = K(1); if (k > 0) { E(g, 210, 125, 270 * k, 190 * k, '#c9562a'); E(g, 180, 105, 200 * k, 120 * k, '#dd6f35'); for (let i = 0; i < 5; i++) E(g, 60 + i * 80, 46 + ((i * 67) % 160), 18 * k, 9 * k, 'rgba(255,196,110,0.8)'); } for (let i = 0; i < 7; i++) flat(g, 70 + (i % 4) * 92 + (i > 3 ? 44 : 0), i > 3 ? 172 : 76, pop(1, i / 7), i * 0.7, () => { R(g, -36, -28, 72, 56, 17, i % 3 === 2 ? '#f2c14b' : '#8a3f22'); R(g, -27, -21, 38, 15, 7, i % 3 === 2 ? '#ffdf86' : '#b0603a'); }); });
  // 2 timun + tomato
  inB(2, () => { for (let i = 0; i < 5; i++) flat(g, 58 + i * 76, 62 + (i % 2) * 14, pop(2, i / 9), 0.2, () => { E(g, 0, 0, 46, 46, '#3f8f45'); E(g, 0, 0, 39, 39, '#d6f0b5'); for (let q = 0; q < 6; q++) at(g, 0, 0, () => E(g, 0, -20, 4, 9, '#f4ffe0'), (q * TAU) / 6); }); for (let i = 0; i < 4; i++) flat(g, 90 + i * 82, 142, pop(2, (i + 5) / 9), i, () => { E(g, 0, 0, 38, 38, '#e8403a'); E(g, 0, 0, 30, 30, '#ff7b63'); for (let q = 0; q < 3; q++) at(g, 0, 0, () => E(g, 0, -16, 8, 11, '#ffd1a1'), (q * TAU) / 3); }); });
  // 3 telur rebus
  inB(3, () => { for (let i = 0; i < 3; i++) flat(g, 72 + (i % 2) * 96, 74 + i * 86, pop(3, i / 3), 0.5 + i, () => { E(g, 0, 0, 44, 58, '#ffffff'); E(g, 0, 0, 44, 58, null, '#e4ddd0', 4); E(g, 0, 8, 26, 26, '#ffb52e'); E(g, -8, 0, 8, 6, '#ffe19a'); }); });
  // 4 kurma
  inB(4, () => { for (let i = 0; i < 6; i++) flat(g, 72 + (i % 2) * 96, 66 + Math.floor(i / 2) * 92, pop(4, i / 6), 0.4 + (i % 3) * 0.5, () => { R(g, -22, -42, 44, 84, 22, '#6b3218'); P(g, 'M-6 -32C-10 -6 -8 12 -4 32M8 -28C12 0 8 12 8 26', null, '#9a5630', 4); E(g, -9, -18, 5, 13, 'rgba(255,220,180,0.55)'); }); });
  // 5 kuih
  inB(5, () => { for (let i = 0; i < 6; i++) flat(g, 76 + (i % 3) * 134, 70 + Math.floor(i / 3) * 114, pop(5, i / 6), Math.PI / 4, () => { R(g, -40, -40, 80, 80, 12, i % 2 ? '#ff8fa3' : '#7cc9a0'); R(g, -40, -40, 80, 30, 12, i % 2 ? '#ffd3da' : '#e7f8ed'); E(g, 0, 8, 9, 9, '#fff3d0'); }); });
  // barisan alat di kiri bawah, bergoyang bergilir
  const it = (x: number, y: number, a: number, i: number, fn: () => void) => flat(g, x, y, 1, a + 0.07 * wave(t, 2, i / 4), fn); it(150, 860, 0, 0, () => { R(g, -12, -40, 24, 220, 12, '#2f9c8a'); E(g, 0, -84, 38, 58, '#2f9c8a'); E(g, 0, -86, 24, 42, '#5bc4b1'); }); it(270, 860, 0, 1, () => { R(g, -12, -20, 24, 200, 12, '#2f9c8a'); for (const q of [-24, 0, 24]) R(g, q - 6, -140, 12, 100, 6, '#2f9c8a'); R(g, -30, -62, 60, 48, 22, '#2f9c8a'); }); it(470, 880, 0, 2, () => { E(g, 0, 0, 84, 84, '#fff'); E(g, 0, 0, 68, 68, '#e2573f'); P(g, 'M-30 -6C-10 -30 26 -24 34 2', null, '#ff9d7d', 9); });
};
export const K237MealBoxFill: React.FC = () => <Scene st={st} dr={dr} ph={0.66} grain={0.05} />;
