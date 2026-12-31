import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, wave} from '../lib';
import {Ctx, Cv, Grain, Px} from '../ramadan/M201CompassConstruct';
import {at, E, lin, P, R, rad} from './K201ParcelFold';

/** Makro: santan putih berpusar dalam gulai kunyit, medan marmar per piksel; daun dan cili terapung. */
const f = (x: number, y: number, t: number, o: Float32Array) => {
  const c = Math.cos(t * TAU), s = Math.sin(t * TAU); let X = x / 330, Y = y / 330; const vx = [3.1, 1.2, 4.9], vy = [1.75, 2.6, 0.7], k = [1, -1, 1]; for (let i = 0; i < 3; i++) { const dx = X - vx[i], dy = Y - vy[i], d2 = dx * dx + dy * dy, a = k[i] * (4.4 + 0.5 * (i % 2 ? s : c)) * Math.exp(-d2 * (i ? 0.95 : 0.55)), ca = Math.cos(a), sa = Math.sin(a); X = vx[i] + dx * ca - dy * sa; Y = vy[i] + dx * sa + dy * ca; }
  const w = Math.sin(X * 1.4 + 0.5 * c) + 0.6 * Math.sin(Y * 1.9 - X * 0.7 + 0.5 * s) + 0.25 * Math.sin(X * 4.1 + Y * 3.2 + c), v = Math.sin(3.4 * w + Y * 1.1), m = Math.max(0, Math.min(1, (v - 0.12) * 2.2)), e = Math.max(0, 1 - Math.abs(v - 0.12) * 5), sh = 0.5 + 0.5 * Math.sin(3.4 * w + Y * 1.1 + 0.5);
  let r = 246 - 22 * (1 - sh), g = 184 - 44 * (1 - sh), b = 26 + 8 * sh; r += (255 - r) * m; g += (247 - g) * m; b += (226 - b) * m; r += e * 14; g += e * 6; b -= e * 14; const l = 0.9 + 0.14 * sh; o[0] = Math.min(255, r * l); o[1] = Math.min(255, g * l); o[2] = Math.max(0, Math.min(255, b * l));
};
const top = (g: Ctx, t: number) => {
  for (let i = 0; i < 26; i++) { const x = 90 + ((i * 277) % 1760) + 26 * wave(t, 1, i / 9), y = 70 + ((i * 181) % 950) + 20 * wave(t, 1, i / 9 + 0.25), q = 9 + (i % 5) * 7; E(g, x + 2, y + 4, q, q, 'rgba(120,50,0,0.2)'); E(g, x, y, q, q, rad(g, x - q * 0.3, y - q * 0.3, q * 1.5, 'rgba(255,190,50,0.65)', 'rgba(226,90,16,0.72)'), 'rgba(255,220,130,0.7)', 2.4); E(g, x - q * 0.34, y - q * 0.38, q * 0.24, q * 0.18, 'rgba(255,255,255,0.95)'); }
  const leaf = (x: number, y: number, a: number, s: number, p: number) => at(g, x + 22 * wave(t, 1, p), y + 16 * wave(t, 1, p + 0.25), () => { P(g, 'M-138 12C-80 -52 60 -60 146 16C60 72 -80 66 -138 12Z', 'rgba(110,44,0,0.32)'); P(g, 'M-140 0C-80 -64 60 -72 144 2C60 60 -80 54 -140 0Z', lin(g, 0, -60, 0, 56, '#5fa53e', '#2f6f2c')); P(g, 'M-128 0C-40 -10 60 -8 126 2', null, '#cbe79a', 5); for (let i = 0; i < 5; i++) P(g, `M${-84 + i * 36} -3q14 -16 28 -24M${-84 + i * 36} -2q14 13 28 19`, null, 'rgba(203,231,154,0.5)', 3); P(g, 'M-90 -20C-40 -46 20 -48 70 -30', null, 'rgba(255,255,255,0.3)', 9); }, a + 0.07 * wave(t, 1, p + 0.1), s);
  leaf(250, 210, 0.5, 1.15, 0.1); leaf(1690, 860, -2.5, 1.2, 0.5); leaf(1560, 160, 2.7, 0.8, 0.8); leaf(200, 930, -0.4, 0.75, 0.3);
  const cil = (x: number, y: number, a: number, s: number, p: number) => at(g, x + 18 * wave(t, 1, p), y + 18 * wave(t, 1, p + 0.25), () => { E(g, 5, 9, 44, 36, 'rgba(110,40,0,0.34)'); E(g, 0, 0, 42, 34, '#d42a1c'); E(g, 0, 0, 30, 23, '#f7d9a8'); for (let i = 0; i < 6; i++) at(g, 0, 0, () => E(g, 14, 0, 6, 4, '#ffeFC4', '#d99a4a', 1.6), i * 1.05); E(g, -18, -20, 11, 6, 'rgba(255,255,255,0.65)', null, 0, -0.5); }, a + 0.1 * wave(t, 1, p), s); cil(420, 420, 0.3, 1, 0.2); cil(560, 930, 1, 0.86, 0.6); cil(1380, 960, 2, 1.05, 0.4); cil(1770, 520, 0.7, 0.92, 0.9); cil(1240, 130, 1.6, 0.8, 0.7);
  g.fillStyle = lin(g, 0, 0, W, H, 'rgba(255,255,255,0.13)', 'rgba(255,255,255,0)', 'rgba(110,30,0,0.24)'); g.fillRect(0, 0, W, H); void R;
};
export const K275CoconutMarble: React.FC = () => <AbsoluteFill style={{background: '#e89e16'}}><Px f={f} res={0.5} /><Cv draw={top} /><Grain o={0.04} /></AbsoluteFill>;
