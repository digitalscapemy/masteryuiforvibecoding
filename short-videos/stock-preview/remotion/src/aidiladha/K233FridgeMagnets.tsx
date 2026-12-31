import React from 'react';
import {H, mulberry32, TAU, W, wave} from '../lib';
import {Ctx, mix, seg} from '../ramadan/M201CompassConstruct';
import {at, E, glow, lin, P, R, rad, Scene, shadow} from './K201ParcelFold';

/** Pintu peti sejuk pudina: magnet plastik biri-biri, bulan, hati dan rumah menyusun diri menjadi bulatan. */
const SHP: Record<string, string> = {
  sheep: 'M-58 18C-80 14 -84 -14 -64 -24C-68 -46 -38 -58 -26 -46C-14 -62 16 -60 24 -46C40 -58 62 -42 58 -24C76 -14 70 14 50 18V50C50 58 32 58 32 50V26H-32V50C-32 58 -50 58 -50 50ZM58 -30C62 -52 92 -54 96 -34C100 -14 90 4 76 4C62 4 54 -14 58 -30Z',
  moon: 'M14 -64C-30 -62 -62 -30 -60 10C-56 50 -10 72 30 54C-6 50 -26 26 -26 -6C-26 -32 -8 -54 14 -64Z', heart: 'M0 56C-86 -2 -58 -62 -16 -54C-6 -52 0 -44 0 -36C0 -44 6 -52 16 -54C58 -62 86 -2 0 56Z', house: 'M-60 -4C-64 -10 -58 -16 -54 -20L-8 -60C-2 -64 4 -64 10 -60L56 -20C60 -16 64 -10 60 -4H50V44C50 52 44 56 38 56H-38C-46 56 -50 52 -50 44V-4Z', gift: 'M-50 -18C-50 -26 -46 -30 -38 -30H-24C-44 -56 -14 -74 0 -40C14 -74 44 -56 24 -30H38C46 -30 50 -26 50 -18V-4H44V44C44 52 40 56 32 56H-32C-40 56 -44 52 -44 44V-4H-50Z', star: 'M0 -66C6 -66 8 -58 14 -40C18 -28 22 -24 38 -24C60 -24 68 -22 68 -16C68 -10 58 -4 44 6C32 14 32 20 36 34C42 54 42 60 36 62C30 64 24 58 10 48C0 40 -4 40 -14 48C-28 58 -34 64 -40 60C-44 56 -42 50 -36 32C-32 20 -34 14 -46 6C-60 -4 -68 -10 -66 -16C-64 -22 -56 -24 -38 -24C-22 -24 -18 -28 -14 -40C-8 -58 -6 -66 0 -66Z'};
const M = [['sheep', '#fff8ec', '#d8cbb4'], ['moon', '#ffd23f', '#e09a12'], ['heart', '#ff5a5f', '#c52a3a'], ['house', '#ff9f45', '#d66a1a'], ['gift', '#4f8dfd', '#2559c7'], ['star', '#ffd23f', '#e09a12'], ['sheep', '#ffc2d1', '#e08aa2'], ['heart', '#9b6bff', '#6a3fd0'], ['gift', '#ff5a5f', '#c52a3a'], ['house', '#35c2a0', '#148a70']];
const r0 = mulberry32(23), SC = [[230, 210], [520, 640], [980, 250], [300, 880], [760, 860], [620, 330], [1040, 620], [150, 540], [1010, 900], [800, 110]], PR = SC.map(() => [r0() * 0.8 - 0.4, r0()]);
const st = (g: Ctx) => {
  g.fillStyle = lin(g, 0, 0, W, H, '#c4f0de', '#97dcc2', '#66b79e'); g.fillRect(0, 0, W, H); glow(g, 480, 160, 900, '255,255,255', 0.6); P(g, 'M1240 0H1330L820 1080H730Z', 'rgba(255,255,255,0.17)'); P(g, 'M1370 0H1400L890 1080H860Z', 'rgba(255,255,255,0.17)');
  g.fillStyle = 'rgba(20,80,66,0.55)'; g.fillRect(1880, 0, 8, H); g.fillStyle = '#7ec9b0'; g.fillRect(1888, 0, 40, H); shadow(g, 1790, 560, 60, 400, 0.4, '10,60,50'); R(g, 1730, 210, 62, 660, 31, lin(g, 1730, 0, 1792, 0, '#f7fffc', '#dfe9e6', '#8ba39c')); R(g, 1742, 230, 12, 620, 6, 'rgba(255,255,255,0.9)');
  // kad nota kosong di kanan
  at(g, 1450, 500, () => { shadow(g, 14, 22, 220, 270, 0.35, '10,60,50'); R(g, -190, -240, 380, 480, 10, '#fffdf4'); for (let i = 0; i < 7; i++) R(g, -140, -150 + i * 52, 280 - (i % 3) * 60, 9, 4, '#e3dccb'); }, 0.04);
};
const mag = (g: Ctx, i: number, x: number, y: number, a: number, s: number, lift: number) => { const [n, c, d] = M[i], p = SHP[n]; at(g, x, y, () => {
  g.save(); g.translate(8 + lift * 14, 14 + lift * 24); for (const [k, o] of [[1.08, 0.1], [1.03, 0.14], [0.98, 0.2]]) { g.save(); g.scale(k, k); P(g, p, `rgba(8,60,48,${o})`); g.restore(); } g.restore(); g.save(); g.translate(2, 8); P(g, p, d); g.restore(); P(g, p, lin(g, -60, -60, 60, 60, c, c, d)); g.save(); g.clip(new Path2D(p)); g.translate(0, 9); P(g, p, null, 'rgba(255,255,255,0.5)', 9); g.translate(0, -18); P(g, p, null, 'rgba(0,0,0,0.13)', 9); g.restore(); E(g, -24, -30, 20, 9, 'rgba(255,255,255,0.75)', null, 0, -0.55);
  if (n === 'sheep') { E(g, 82, -28, 4.5, 4.5, '#4a3b36'); for (const [u, v] of [[-34, -16], [-6, -24], [20, -14], [-14, 4], [12, 8]]) E(g, u, v, 11, 10, null, 'rgba(150,120,90,0.35)', 4, 0, 0.4, 3.4); } if (n === 'house') { R(g, -13, 12, 26, 38, 8, 'rgba(255,255,255,0.75)'); } if (n === 'gift') { P(g, 'M0 -26V54M-44 0H44', null, 'rgba(255,255,255,0.8)', 11); }
}, a, s * (1 + 0.1 * lift)); };
const dr = (g: Ctx, t: number) => {
  const N = M.length; M.forEach((_, i) => { const d = PR[i][1] * 0.1, k = seg(t, 0.04 + d, 0.3 + d) - seg(t, 0.66 + d, 0.9 + d), a = (i * TAU) / N - TAU / 4 + (t * TAU) / N * 2, cx = 620 + Math.cos(a) * 330, cy = 545 + Math.sin(a) * 330, up = Math.sin(k * Math.PI), sw = 110 * up * (i % 2 ? 1 : -1); mag(g, i, mix(SC[i][0], cx, k) + sw * Math.sin(a), mix(SC[i][1], cy, k) - sw * Math.cos(a), mix(PR[i][0], 0.12 * wave(t, 2, i / N), k) + 0.03 * wave(t, 2, i / N), 1.12, up); });
  at(g, 1450, 268, () => { E(g, 6, 12, 34, 32, 'rgba(8,60,48,0.35)'); E(g, 0, 0, 32, 32, rad(g, -10, -12, 52, '#ff9d9f', '#ff5a5f', '#a81f31')); }, 0, 1 + 0.05 * wave(t, 2)); const kc = seg(t, 0.32, 0.42) - seg(t, 0.62, 0.7); if (kc > 0) at(g, 620, 545, () => { E(g, 8, 16, 120, 118, 'rgba(8,60,48,0.25)'); E(g, 0, 0, 116, 116, rad(g, -36, -40, 190, '#ffffff', '#fff1d8', '#e7c795')); at(g, 0, 4, () => P(g, SHP.heart, lin(g, 0, -60, 0, 60, '#ff7a7e', '#d92f42')), 0, 1.15 + 0.07 * wave(t, 6)); }, 0, kc);
};
export const K233FridgeMagnets: React.FC = () => <Scene st={st} dr={dr} ph={0.4} grain={0.04} />;
