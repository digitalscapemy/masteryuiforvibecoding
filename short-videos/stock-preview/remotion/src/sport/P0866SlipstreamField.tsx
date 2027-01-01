import React from 'react';
import {H, TAU, W, wave} from '../lib';
import {al, Ctx, Cv, lerp, mix, mod, rg, topBike} from './kit1720';

/** Heatmap dari atas: medan tekanan dan gelinciran udara di belakang dua basikal. */
const VI = ['#440154', '#3b528b', '#21918c', '#5ec962', '#fde725'], vir = (k: number) => { const q = Math.min(3.999, Math.max(0, k * 4)), i = Math.floor(q); return mix(VI[i], VI[i + 1], q - i); };
const draw = (c: Ctx, t: number) => {
  c.fillStyle = '#1a0a24'; c.fillRect(0, 0, W, H); const bx = [1290 + 30 * wave(t, 1), 720 + 40 * wave(t, 1, 0.3)], by = [540 + 26 * wave(t, 1, 0.1), 540 + 70 * wave(t, 1, 0.45)], S = 30;
  const f = (x: number, y: number) => { let v = 0.56; for (let i = 0; i < 2; i++) { const dx = x - bx[i], sh = i && Math.abs(by[1] - by[0]) < 60 ? 0.55 : 1, dy = y - by[i] - (dx < 0 ? 26 * Math.sin(dx / 120 + t * TAU * 4) * Math.min(1, -dx / 300) : 0), w = dx > 0 ? 46 + dx * 0.3 : 56 + -dx * 0.16; if (dx > 60) v += 0.5 * sh * Math.exp(-(((dx - 110) / 90) ** 2) - (dy / w) ** 2); else v -= 0.6 * sh * Math.exp(-((dy / w) ** 2)) * Math.exp(-Math.max(0, -dx - 60) / 620) * (0.9 + 0.1 * Math.sin(dx / 46 + t * TAU * 8)); v += 0.16 * sh * Math.exp(-(((Math.abs(dy) - w * 1.5) / 40) ** 2) - (dx / 210) ** 2); } return v; };
  for (let x = 0; x < W; x += S) for (let y = 0; y < H; y += S) { const v = f(x + S / 2, y + S / 2), k = 0.5 + 0.5 * v; c.fillStyle = mix('#12061a', vir(v), 0.9); const r = S * (0.12 + 0.36 * Math.min(1, Math.max(0, k))); c.beginPath(); c.arc(x + S / 2, y + S / 2, r, 0, TAU); c.fill(); }
  // zarah aliran
  c.lineCap = 'round'; for (let i = 0; i < 90; i++) { const q = mod(i * 0.618 + t * (4 + (i % 3))), y0 = ((i * 0.377) % 1) * H, x = W + 60 - q * (W + 160); let y = y0; for (let j = 0; j < 2; j++) { const dx = x - bx[j], dy = y0 - by[j]; y += Math.sign(dy || 1) * 60 * Math.exp(-((dx / 260) ** 2)) * Math.exp(-((dy / 90) ** 2)); } c.strokeStyle = al('#ffffff', 0.55 * Math.sin(Math.PI * q)); c.lineWidth = 2.4; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 34, y + (y0 - y) * 0.1); c.stroke(); }
  for (let j = 0; j < 2; j++) { c.fillStyle = rg(c, bx[j], by[j], 260, [[0, '#00000077'], [1, '#00000000']]); c.fillRect(bx[j] - 260, by[j] - 260, 520, 520); topBike(c, bx[j], by[j], 0.05 * wave(t, 1, j * 0.3), 0.78, {f: j ? '#ffffff' : '#ff5d5d', tire: '#f4f4f4', bar: '#f4f4f4', seat: '#ffffff'}); }
  // jalur skala
  for (let i = 0; i < 60; i++) { c.fillStyle = vir(i / 59); c.fillRect(110 + i * 7, 970, 7.5, 24); } c.strokeStyle = '#ffffffcc'; c.lineWidth = 3; c.strokeRect(110, 970, 420, 24); const m = lerp(110, 530, 0.5 + 0.36 * wave(t, 1)); c.fillStyle = '#fff'; c.beginPath(); c.moveTo(m - 12, 952); c.lineTo(m + 12, 952); c.lineTo(m, 968); c.fill();
};
export const P0866SlipstreamField: React.FC = () => <Cv draw={draw} />;
