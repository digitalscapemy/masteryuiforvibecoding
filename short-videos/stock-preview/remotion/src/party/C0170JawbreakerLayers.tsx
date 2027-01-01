import React from 'react';
import {H, mulberry32, TAU, W, wave} from '../lib';
import {cl, Cv, el, fillAll, grain, mix, mod, put, sh} from './C0001TissueSquares';

/** Poster retro: gula keras dibelah; lapisan sepusat lahir dari teras dan membesar tanpa henti. */
const PL = ['#fff0d2', '#f7a928', '#e2452f', '#f48fa0', '#6fbf9b', '#2f7f8f', '#fff0d2', '#6a3d8a', '#f48fa0', '#f7a928', '#2f7f8f', '#e2452f'], N = PL.length, CX = 1240, CY = 540, R = 400;
export const C0170JawbreakerLayers: React.FC = () => <Cv d={(c, t) => {
  put(c, 'b', (k) => { fillAll(k, '#c8261f'); k.save(); k.translate(CX, CY); for (let i = 0; i < 40; i++) { k.beginPath(); k.moveTo(0, 0); k.arc(0, 0, 1700, (i / 40) * TAU, ((i + 0.5) / 40) * TAU); k.fillStyle = '#b81d1a'; k.fill(); } k.restore(); });
  for (let m = 0; m < 3; m++) { c.lineWidth = 9 - m * 2; c.strokeStyle = ['#fff0d2', '#f7a928', '#f48fa0'][m]; c.beginPath(); for (let i = 0; i <= 120; i++) { const a = (i / 120) * TAU, r = R + 52 + m * 24 + 7 * Math.sin(a * 24 + (m % 2 ? -1 : 1) * TAU * 2 * t); c.lineTo(CX + r * Math.cos(a), CY + r * Math.sin(a)); } c.stroke(); }
  c.save(); c.translate(24, 30); el(c, CX, CY, R + 10, R + 10, 'rgba(60,6,10,.45)'); c.restore();
  // cengkerang luar berbintik
  el(c, CX, CY, R + 10, R + 10, '#fff0d2'); put(c, 'sp', (k) => { const q = mulberry32(6); for (let i = 0; i < 260; i++) { const a = q() * TAU, r = R - 24 + q() * 32, s = 3 + q() * 7; el(k, CX + r * Math.cos(a), CY + r * Math.sin(a), s, s, PL[1 + Math.floor(q() * 5)]); } });
  const Rm = R - 26, K = 15; for (let i = K; i >= 0; i--) { const u = (i + mod(t * 4)) / K, idx = mod(i - Math.floor(t * 4), 4), r = Rm * Math.min(1, u) ** 1.06, f = PL[idx % 4 === 0 ? 0 : idx === 1 ? 2 : idx === 2 ? 1 : 5]; if (r < 1) continue; c.beginPath(); for (let n = 0; n <= 90; n++) { const a = (n / 90) * TAU, q = r * (1 + 0.012 * Math.sin(a * 5 + u * 9) * (1 - u) + 0.008 * Math.sin(a * 11)); c.lineTo(CX + Math.min(q, Rm) * Math.cos(a), CY + Math.min(q, Rm) * Math.sin(a)); } c.closePath(); c.fillStyle = mix(f, '#8a1420', 0.0 + 0.1 * (1 - u)); c.fill(); c.lineWidth = 2 + 3 * u; c.strokeStyle = sh(f, -0.16, 0.8); c.stroke(); }
  const cr = 15 + 3 * wave(t, 4); el(c, CX, CY, cr, cr, '#fff0d2'); // bayang separuh belahan + kilat cap skrin
  c.save(); c.beginPath(); c.arc(CX, CY, R + 10, 0, TAU); c.clip(); for (let i = 0; i < 44; i++) for (let j = 0; j < 44; j++) { const x = CX - R + i * 19 + (j % 2) * 9.5, y = CY - R + j * 19, d = ((x - CX) * 0.7 + (y - CY) * 0.72) / R, s = 7 * cl(d * 1.5 - 0.62); if (s > 0.7) el(c, x, y, s, s, 'rgba(90,10,30,.5)'); } c.lineWidth = 26; c.strokeStyle = 'rgba(255,255,255,.6)'; c.beginPath(); c.arc(CX, CY, R - 46, 3.5, 4.25); c.stroke(); c.beginPath(); c.arc(CX, CY, R - 46, 4.38, 4.48); c.stroke(); c.restore();
  // gula kecil mengorbit di kiri
  for (let i = 0; i < 9; i++) { const a = -2.3 - i * 0.24 + 0.1 * wave(t, 1, i * 0.1), q = 760 + 130 * Math.sin(i * 2.1), x = CX + q * Math.cos(a) * 1.05, y = CY - 20 + q * Math.sin(a) * -0.72 + 16 * wave(t, 2, i * 0.17), s = 26 + (i % 3) * 15, f = PL[1 + (i % 5)]; el(c, x + 7, y + 9, s, s, 'rgba(60,6,10,.4)'); el(c, x, y, s, s, f); el(c, x, y, s * 0.64, s * 0.64, '#fff0d2'); el(c, x, y, s * 0.34, s * 0.34, f); el(c, x - s * 0.44, y - s * 0.5, s * 0.16, s * 0.1, '#fff', -0.7); } void N; void grain; void H; void W;
}} />;
