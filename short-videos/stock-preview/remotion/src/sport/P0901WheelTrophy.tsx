import React from 'react';
import {H, TAU, W, wave} from '../lib';
import {al, arr, Ctx, Cv, lg, mix, mod, P2, poly, rg} from './kit1720';

/** Trofi emas generik berbentuk roda berputar 3D di atas tiang marmar hitam. */
const GD = (k: number) => (k < 0.5 ? mix('#4a2c06', '#d79a2b', k * 2) : mix('#d79a2b', '#fff3c4', (k - 0.5) * 2));
const draw = (c: Ctx, t: number) => {
  c.fillStyle = '#060508'; c.fillRect(0, 0, W, H); const CX = 1180, CY = 380, R = 250;
  for (const [x, p] of [[420, 0], [1180, 0.3], [1820, 0.6]] as const) { const d = 120 * wave(t, 1, p); c.fillStyle = lg(c, 0, 0, 0, 1000, [[0, al('#ffdf9a', 0.22)], [1, '#ffdf9a00']]); c.beginPath(); c.moveTo(x - 20, -20); c.lineTo(x + 20, -20); c.lineTo(CX + d + 330, 1000); c.lineTo(CX + d - 330, 1000); c.fill(); }
  c.fillStyle = rg(c, CX, CY, 720, [[0, '#6b430f99'], [1, '#06050800']]); c.fillRect(0, 0, W, H); c.fillStyle = lg(c, 0, 900, 0, H, [[0, '#1a1420'], [1, '#060508']]); c.fillRect(0, 900, W, 180); c.fillStyle = rg(c, CX, 930, 620, [[0, '#d79a2b55'], [1, '#d79a2b00']]); c.save(); c.translate(0, 700); c.scale(1, 0.25); c.fillRect(0, 0, W, H * 2); c.restore();
  const th = t * TAU, co = Math.cos(th), si = Math.sin(th), P = (a: number, r: number, z = 0): [number, number, number] => { const x = r * Math.cos(a), y = r * Math.sin(a), X = x * co + z * si, Z = -x * si + z * co, k = 1400 / (1400 + Z); return [CX + X * k, CY + y * k, Z]; };
  const tor = (r: number, w: number, n: number) => arr(n, (i) => { const a = (i / n) * TAU, b = ((i + 1) / n) * TAU, p = P(a, r), q = P(b, r), nx = Math.cos(a) * co, lit = 0.5 + 0.34 * (-Math.sin(a) * 0.7 - nx * 0.5) + 0.4 * Math.exp(-((mod((a + th * 2) / TAU) - 0.5) ** 2) / 0.0035); return {z: p[2], f: () => { c.lineCap = 'round'; c.strokeStyle = GD(Math.min(1, Math.max(0, lit)) * 0.55); c.lineWidth = w * (0.86 + 0.14 * Math.abs(co)); c.beginPath(); c.moveTo(p[0], p[1]); c.lineTo(q[0], q[1]); c.stroke(); c.strokeStyle = GD(Math.min(1, Math.max(0, lit))); c.lineWidth = w * 0.52; c.beginPath(); c.moveTo(p[0] - w * 0.1, p[1] - w * 0.13); c.lineTo(q[0] - w * 0.1, q[1] - w * 0.13); c.stroke(); }}; });
  const sp = arr(20, (i) => { const a = (i / 20) * TAU, p = P(a + (i % 2 ? 0.25 : -0.25), 30, i % 2 ? 22 : -22), q = P(a, R - 12); return {z: (p[2] + q[2]) / 2, f: () => { c.strokeStyle = GD(0.42 + 0.4 * Math.abs(Math.sin(a * 2 + th * 2))); c.lineWidth = 5; c.beginPath(); c.moveTo(p[0], p[1]); c.lineTo(q[0], q[1]); c.stroke(); }}; });
  // tangkai
  const stem = (y0: number, y1: number, w0: number, w1: number) => poly(c, [[CX - w0, y0], [CX + w0, y0], [CX + w1, y1], [CX - w1, y1]], lg(c, CX - Math.max(w0, w1), 0, CX + Math.max(w0, w1), 0, [[0, GD(0.1)], [0.25, GD(0.55)], [0.4, GD(1)], [0.6, GD(0.5)], [1, GD(0.08)]]));
  stem(CY + R + 4, 716, 15, 26); stem(716, 734, 58, 58); stem(734, 752, 84, 84);
  [...tor(R, 46, 84), ...tor(R - 42, 12, 84), ...sp].sort((a, b) => b.z - a.z).forEach((e) => e.f()); const hub = P(0, 0); c.fillStyle = rg(c, hub[0] - 10, hub[1] - 12, 46, [[0, '#fff3c4'], [0.5, '#d79a2b'], [1, '#5a360a']]); c.beginPath(); c.ellipse(hub[0], hub[1], 20 + 20 * Math.abs(co), 40, 0, 0, TAU); c.fill();
  // sayap daun di sisi roda
  for (const s of [-1, 1]) for (let i = 0; i < 9; i++) { const a = Math.PI / 2 + s * (0.34 + i * 0.25), r = R + 74, x = CX + r * Math.cos(a), y = CY + r * Math.sin(a), g = 0.35 + 0.5 * Math.exp(-((mod(t * 2 - i * 0.05 + (s > 0 ? 0.5 : 0)) - 0.5) ** 2) / 0.006); c.save(); c.translate(x, y); c.rotate(a + (s * Math.PI) / 2 + s * 0.45); for (const k of [-1, 1]) { c.fillStyle = GD(k > 0 ? g : g * 0.6); c.beginPath(); c.moveTo(-34, 0); c.quadraticCurveTo(0, k * 20, 44, 0); c.fill(); } c.restore(); }
  // tapak marmar
  const mb = (y: number, h: number, w: number) => { c.fillStyle = lg(c, CX - w, 0, CX + w, 0, [[0, '#0d0b12'], [0.3, '#3b3546'], [0.42, '#5d5570'], [0.6, '#262230'], [1, '#08070b']]); c.fillRect(CX - w, y, 2 * w, h); c.strokeStyle = '#ffffff22'; c.lineWidth = 2; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(CX - w + i * w * 0.55, y + h); c.quadraticCurveTo(CX - w + i * w * 0.6 + 30, y + h * 0.4, CX - w + i * w * 0.5 + 70, y); c.stroke(); } c.fillStyle = GD(0.7); c.fillRect(CX - w, y, 2 * w, 5); }; mb(752, 92, 120); mb(844, 70, 166);
  c.fillStyle = GD(0.5); c.fillRect(CX - 78, 776, 156, 46); c.fillStyle = GD(0.9); c.fillRect(CX - 78, 776, 156, 4); const gx = CX - 78 + mod(t * 2) * 300 - 70; c.save(); c.beginPath(); c.rect(CX - 78, 776, 156, 46); c.clip(); poly(c, [[gx, 776], [gx + 26, 776], [gx + 6, 822], [gx - 20, 822]] as P2[], '#fff8dc99'); c.restore();
  for (let i = 0; i < 70; i++) { const q = mod(i * 0.618 + t * (1 + (i % 2))), x = mod(i * 0.377) * W, y = H - q * H; c.fillStyle = al(i % 3 ? '#ffd985' : '#fff6da', 0.8 * Math.sin(Math.PI * q) * (0.5 + 0.5 * wave(t, 5, i * 0.17))); c.beginPath(); c.arc(x + 26 * wave(t, 1, i * 0.1), y, 1.5 + (i % 4), 0, TAU); c.fill(); }
};
export const P0901WheelTrophy: React.FC = () => <Cv draw={draw} />;
