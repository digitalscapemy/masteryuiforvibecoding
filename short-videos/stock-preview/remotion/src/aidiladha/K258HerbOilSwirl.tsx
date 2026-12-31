import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, W, wave} from '../lib';
import {Ctx, Cv, Grain, Px} from '../ramadan/M201CompassConstruct';
import {at, Cs, E, lin, P, R, rad, shadow} from './K201ParcelFold';

/** Sos herba hijau berpusar dalam mangkuk putih atas marmar: cecair dikira per piksel. */
const CX = 1230, CY = 545, RB = 392;
const n2 = (x: number, y: number) => Math.sin(x * 1.7 + Math.sin(y * 1.3)) * Math.cos(y * 1.9 - Math.sin(x * 0.8));
const f = (x: number, y: number, t: number, o: Float32Array) => {
  const dx = x - CX, dy = y - CY, d = Math.hypot(dx, dy); if (d > RB) { o[0] = 243; o[1] = 240; o[2] = 232; return; } const a = Math.atan2(dy, dx), q = d / RB, A = a + (1 - q) * 3.6 - t * TAU, X = Math.cos(A) * q * 3.4, Y = Math.sin(A) * q * 3.4, c = Math.cos(t * TAU), s = Math.sin(t * TAU), w = n2(X + 0.5 * c, Y + 0.5 * s), v = n2(X * 2.3 + w + s * 0.4, Y * 2.3 - w + c * 0.4), k = 0.5 + 0.5 * Math.sin(3 * A + 5 * w + 2.4 * v), oil = Math.max(0, Math.min(1, (k - 0.72) * 5)), h = (n2(X * 2.3 + w + 0.12, Y * 2.3 - w - 0.12) - v) * 0.6;
  let r = 62 + 74 * k + 22 * v, g = 112 + 74 * k + 20 * v, b = 30 + 26 * k; r += (212 - r) * oil * 0.62; g += (204 - g) * oil * 0.62; b += (54 - b) * oil * 0.62; const e = 1 - 0.42 * q ** 7 + h * 0.5; o[0] = Math.min(255, r * e); o[1] = Math.min(255, g * e); o[2] = Math.min(255, b * e);
};
const st = (g: Ctx) => {
  g.fillStyle = lin(g, 0, 0, W, H, '#faf8f4', '#ebe8e2', '#d8d4cd'); g.fillRect(0, 0, W, H); const r = mulberry32(14); for (let i = 0; i < 26; i++) { let x = r() * W, y = -20, d = `M${x} ${y}`; for (let k = 0; k < 14; k++) { x += (r() - 0.35) * 150; y += 60 + r() * 50; d += `L${x} ${y}`; } P(g, d, null, `rgba(120,124,134,${0.04 + r() * 0.12})`, 1 + r() * 7); } g.fillStyle = 'rgba(250,248,244,0.35)'; g.fillRect(0, 0, W, H); for (let k = 0; k < 8; k++) E(g, CX + 26 + k * 5, CY + 40 + k * 7, RB + 60, RB + 56, 'rgba(60,54,48,0.05)');
  E(g, CX, CY, RB + 62, RB + 62, rad(g, CX - 160, CY - 180, 900, '#ffffff', '#f1eee8', '#b9b3a8')); E(g, CX, CY, RB + 60, RB + 60, null, '#ffffff', 6); E(g, CX, CY, RB + 14, RB + 14, '#cfc9bd');
};
const top = (g: Ctx, t: number) => {
  E(g, CX, CY, RB + 5, RB + 5, null, '#e7e2d8', 14); E(g, CX, CY, RB - 4, RB - 4, null, 'rgba(20,40,10,0.3)', 8); const leaf = (x: number, y: number, a: number, s: number, i: number) => at(g, x, y, () => { E(g, 7, 12, 34, 17, 'rgba(15,40,5,0.35)'); P(g, 'M-44 0C-24 -26 20 -28 46 0C20 28 -24 26 -44 0Z', lin(g, 0, -20, 0, 20, i % 2 ? '#6fb347' : '#4f9438', i % 2 ? '#3d7f2d' : '#2d6a28')); P(g, 'M-42 0H40M-18 0L-6 -14M-18 0L-6 14M6 0L18 -12M6 0L18 12', null, 'rgba(214,242,160,0.65)', 2.6); }, a, s); const A = t * TAU;
  for (let i = 0; i < 7; i++) { const d = 90 + ((i * 97) % 250), a = i * 2.4 + A; leaf(CX + Math.cos(a) * d, CY + Math.sin(a) * d, a * 2 + i, 0.85 + (i % 3) * 0.18, i); } for (let i = 0; i < 46; i++) { const d = 40 + ((i * 61) % 320), a = i * 1.7 + A, x = CX + Math.cos(a) * d, y = CY + Math.sin(a) * d; i % 4 === 0 ? at(g, x, y, () => R(g, -8, -5, 16, 10, 4, '#cf3a28'), i) : E(g, x, y, 4 + (i % 3) * 2, 3 + (i % 2) * 2, i % 2 ? '#2b5d20' : '#f3edc6', null, 0, i); } for (let i = 0; i < 12; i++) { const d = 60 + ((i * 83) % 280), a = i * 2.1 + A, x = CX + Math.cos(a) * d, y = CY + Math.sin(a) * d, q = 11 + (i % 4) * 5; E(g, x, y, q, q, 'rgba(236,214,70,0.55)', 'rgba(255,248,180,0.8)', 2.4); E(g, x - q * 0.3, y - q * 0.35, q * 0.24, q * 0.2, 'rgba(255,255,255,0.95)'); }
  P(g, `M${CX - 300} ${CY - 170}A345 345 0 0 1 ${CX - 100} ${CY - 330}`, null, 'rgba(255,255,255,0.42)', 20);
  // cili, bawang putih, daun di kiri bawah
  at(g, 300, 900, () => { shadow(g, 20, 26, 200, 60, 0.3); P(g, 'M-170 10C-110 -50 40 -60 150 20C60 0 -60 40 -140 46C-172 48 -186 24 -170 10Z', lin(g, 0, -50, 0, 50, '#ef5a3c', '#b3201c')); P(g, 'M-164 20C-200 8 -206 -20 -226 -30', null, '#4f8a38', 11); P(g, 'M-120 0C-40 -34 40 -30 100 0', null, 'rgba(255,255,255,0.45)', 7); }, 0.02 * wave(t, 1)); at(g, 560, 960, () => { shadow(g, 10, 20, 74, 28, 0.3); P(g, 'M0 -72C-10 -40 -62 -30 -60 14C-58 46 -26 52 0 50C26 52 58 46 60 14C62 -30 10 -40 0 -72Z', lin(g, -60, 0, 60, 0, '#ffffff', '#e5ddd0')); P(g, 'M0 -66C-6 -20 -30 0 -26 48M0 -66C6 -20 30 0 26 48', null, 'rgba(160,140,130,0.5)', 3); });
};
export const K258HerbOilSwirl: React.FC = () => <AbsoluteFill><Cs draw={st} /><div style={{position: 'absolute', inset: 0, clipPath: `circle(${RB}px at ${CX}px ${CY}px)`}}><Px f={f} res={0.5} /></div><Cv draw={top} /><Grain o={0.05} /></AbsoluteFill>;
