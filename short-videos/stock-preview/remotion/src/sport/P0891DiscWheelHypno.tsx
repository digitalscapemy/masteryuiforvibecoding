import React from 'react';
import {H, TAU, W, wave} from '../lib';
import {arr, Ctx, Cv, mod, P2, poly} from './kit1720';

/** Op art: roda cakera berputar dengan corak dam pusaran yang kelihatan mengembang. */
const draw = (c: Ctx, t: number) => {
  c.fillStyle = '#f7f5f0'; c.fillRect(0, 0, W, H); const CX = 1060, CY = 540, R = 470;
  // latar jalur bergelombang
  for (let i = 0; i < 40; i++) { const x = (i - 2) * 54 + mod(t * 2) * 108, p = arr(28, (k) => [x + 26 * Math.sin(k * 0.45 + t * TAU * 2) * Math.exp(-(((x - CX) / 700) ** 2)), k * 42 - 20] as P2); if (i % 2) continue; poly(c, [...p, ...p.slice().reverse().map(([a, b]) => [a + 54, b] as P2)], '#e9e5db'); }
  c.fillStyle = '#00000022'; c.beginPath(); c.ellipse(CX + 26, CY + 34, R + 34, R + 34, 0, 0, TAU); c.fill(); c.fillStyle = '#111'; c.beginPath(); c.arc(CX, CY, R + 34, 0, TAU); c.fill(); c.fillStyle = '#d6202a'; c.beginPath(); c.arc(CX, CY, R + 8, 0, TAU); c.fill(); c.fillStyle = '#f7f5f0'; c.beginPath(); c.arc(CX, CY, R, 0, TAU); c.fill();
  c.save(); c.translate(CX, CY); const NR = 15, NS = 24, rot = (t * TAU) / 12 * 4, tw = 0.9 + 0.5 * wave(t, 1), rad = (k: number) => R * Math.max(0, k) ** 1.45, flow = mod(t * 4) * 2;
  for (let i = -2; i < NR + 2; i++) { const k0 = (i + flow) / NR, k1 = (i + 1 + flow) / NR, r0 = rad(k0), r1 = Math.min(R, rad(k1)); if (r1 <= r0 || r0 > R) continue; for (let j = 0; j < NS; j++) { if (mod(i + j, 2)) continue; const a = (j / NS) * TAU + rot, da = TAU / NS, s0 = tw * Math.sin(Math.min(1, k0) * Math.PI) * 0.5, s1 = tw * Math.sin(Math.min(1, k1) * Math.PI) * 0.5, p: P2[] = []; for (let q = 0; q <= 4; q++) { const b = a + s0 + (da * q) / 4; p.push([r0 * Math.cos(b), r0 * Math.sin(b)]); } for (let q = 4; q >= 0; q--) { const b = a + s1 + (da * q) / 4; p.push([r1 * Math.cos(b), r1 * Math.sin(b)]); } poly(c, p, '#111'); } }
  c.fillStyle = '#d6202a'; c.beginPath(); c.arc(0, 0, 66, 0, TAU); c.fill(); c.fillStyle = '#f7f5f0'; c.beginPath(); c.arc(0, 0, 42, 0, TAU); c.fill(); c.fillStyle = '#111'; c.beginPath(); c.arc(0, 0, 24, 0, TAU); c.fill();
  c.rotate(t * TAU * 3); c.fillStyle = '#d6202a'; c.beginPath(); c.roundRect(R - 52, -17, 56, 34, 8); c.fill(); c.restore();
  // garis kilat tetap dan rantai bulatan kiri
  c.strokeStyle = '#ffffff88'; c.lineWidth = 16; c.lineCap = 'round'; c.beginPath(); c.arc(CX, CY, R - 30, -2.5, -1.9); c.stroke();
  for (let i = 0; i < 5; i++) { const s = 62 - i * 9, y = 190 + i * 175; c.save(); c.translate(230, y); c.rotate(t * TAU * (i % 2 ? -2 : 2)); for (let k = 0; k < 8; k++) { c.fillStyle = k % 2 ? '#111' : i === 2 ? '#d6202a' : '#f7f5f0'; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, s, (k / 8) * TAU, ((k + 1) / 8) * TAU); c.fill(); } c.strokeStyle = '#111'; c.lineWidth = 7; c.beginPath(); c.arc(0, 0, s, 0, TAU); c.stroke(); c.restore(); }
};
export const P0891DiscWheelHypno: React.FC = () => <Cv draw={draw} />;
