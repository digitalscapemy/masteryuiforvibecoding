import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, wave} from '../lib';
import {Ctx, Cv, Grain, mod1, P2, pol, poly, starPts} from './M201CompassConstruct';

/** Poster retro: gerbang tujuh cuping bersarang mengembang keluar dari pintu krim di tengah. */
const COL = ['#c4491f', '#e8952b', '#f4d9a0', '#5b2a1c', '#d86a2a', '#f1b84a'], K = COL.length, Q = 1.27, S0 = 205;
const CX = W / 2, BASE = 1240, CY = 640;
/** Garis gerbang: tiang tegak + 7 cuping. s = separuh lebar. */
const arch = (g: Ctx, s: number, cy: number) => {
  const n = 7, r = s * 0.93, lob = r * Math.sin(Math.PI / (2 * n)) * 1.16; g.beginPath(); g.moveTo(CX - s, BASE + 400); g.lineTo(CX - s, cy);
  for (let i = 0; i < n; i++) { const a = Math.PI + ((i + 0.5) * Math.PI) / n, c = pol(r, a, CX, cy), h = 1.262; g.arc(c[0], c[1], lob, a - h, a + h); }
  g.lineTo(CX + s, cy); g.lineTo(CX + s, BASE + 400); g.closePath();
};
const draw = (g: Ctx, t: number) => {
  g.fillStyle = COL[0]; g.fillRect(0, 0, W, H); const sh = t * K, fr = mod1(sh), n0 = Math.floor(sh), N = 11;
  for (let i = N; i >= 0; i--) {
    const s = S0 * Q ** (i + fr - 0.999), id = (((i - n0) % K) + K) % K, cy = CY - (s - S0) * 0.12;
    arch(g, s, cy); g.fillStyle = COL[id]; g.fill();
    g.strokeStyle = 'rgba(60,22,12,0.35)'; g.lineWidth = 0.012 * s; g.stroke();
    // garis dalam + titik/bintang pada jalur
    const m = s * 0.955; arch(g, m, cy); g.strokeStyle = id === 2 ? '#c4491f' : '#fbe9c4'; g.lineWidth = Math.max(1.5, s * 0.009); g.stroke();
    if (id % 2 === 0) for (let k = 0; k <= 14; k++) { const p = pol(s * 0.885, Math.PI + (k * Math.PI) / 14, CX, cy); poly(g, starPts(8, s * 0.026, s * 0.017, 0, ...p), id === 2 ? '#5b2a1c' : '#fbe9c4'); }
    else for (let k = 0; k <= 28; k++) { const p = pol(s * 0.885, Math.PI + (k * Math.PI) / 28, CX, cy); g.beginPath(); g.arc(...p, s * 0.0095, 0, TAU); g.fillStyle = '#fbe9c4'; g.fill(); }
    for (const sd of [-1, 1]) for (let y = cy + s * 0.12, k = 0; y < H + 40; y += s * 0.2, k++) { const p: P2 = [CX + sd * s * 0.885, y]; if (id % 2 === 0) poly(g, starPts(8, s * 0.026, s * 0.017, 0, ...p), id === 2 ? '#5b2a1c' : '#fbe9c4'); else { g.beginPath(); g.arc(...p, s * 0.0095, 0, TAU); g.fillStyle = '#fbe9c4'; g.fill(); } }
  }
  // pintu tengah tetap
  arch(g, S0 * 1.06, CY); g.fillStyle = '#5b2a1c'; g.fill(); arch(g, S0, CY); const gr = g.createLinearGradient(0, CY - S0, 0, H); gr.addColorStop(0, '#fff4d8'); gr.addColorStop(1, '#f9dfa8'); g.fillStyle = gr; g.fill();
  g.save(); arch(g, S0, CY); g.clip(); const r = 46 + 3 * wave(t, 2), y = CY - 92; for (let i = 0; i < 16; i++) { const a = (i * TAU) / 16 + (t * TAU) / 8; poly(g, [pol(r + 14, a - 0.05, CX, y), pol(r + 34, a, CX, y), pol(r + 14, a + 0.05, CX, y)], '#e8952b'); } poly(g, starPts(8, r, r * 0.72, (t * TAU) / 8, CX, y), '#c4491f'); g.beginPath(); g.arc(CX, y, 14, 0, TAU); g.fillStyle = '#fff4d8'; g.fill(); g.restore();
};
export const M217MultifoilRipple: React.FC = () => (
  <AbsoluteFill><Cv draw={draw} /><Grain o={0.26} size={1.5} seed={4} /><Grain o={0.12} size={3} seed={9} blend="screen" /></AbsoluteFill>
);
