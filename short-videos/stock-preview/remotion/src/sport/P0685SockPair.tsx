import React from 'react';
import {TAU, useT} from '../lib';
import {clamp, Cv, fr, lerp, mix, seq} from './P0601StartCorral';

const S = 15, CO = {r: '#d8413a', c: '#fbf0dc', g: '#2f8a63', d: '#7d211f'};
/** koordinat stokin: batang atas + tumit + kaki. u sepanjang tiub, v merentas */
const pt = (u: number, bend: number, kick: number) => { const leg = 0.52; if (u < leg) { const k = u / leg; return {x: 26 * Math.sin(k * 3 + bend) * (1 - k), y: -470 + k * 400, a: Math.PI / 2 + 0.16 * Math.cos(k * 3 + bend) * (1 - k)}; } const k = (u - leg) / (1 - leg), th = k * 1.55 * Math.min(1, k * 2.2 + 0.25), a0 = Math.PI / 2 - Math.min(1.5, th * 1.3) + kick * k * 0.5; const R = 92; const q = Math.min(1, k / 0.34), b = q * 1.5; let x = R - R * Math.cos(b), y = -70 + R * Math.sin(b); if (k > 0.34) { const e = (k - 0.34) * 430, dir = Math.PI / 2 - 1.5 - kick * 0.45 * (k - 0.34) * 1.5; x += Math.cos(dir) * e; y += Math.sin(dir) * e; return {x, y, a: dir}; } return {x, y, a: Math.PI / 2 - b + 0 * a0}; };
/** Sepasang stokin kait menari di lantai kayu. */
export const P0685SockPair: React.FC = () => <Cv draw={(c, t) => {
  const g = c.createLinearGradient(0, 0, 0, 1080); g.addColorStop(0, '#f6e3c6'); g.addColorStop(1, '#eccfa4'); c.fillStyle = g; c.fillRect(0, 0, 1920, 1080);
  // dinding berjalur kait halus
  c.strokeStyle = 'rgba(190,140,90,.16)'; c.lineWidth = 3; for (let y = 14; y < 830; y += 24) for (let x = (y / 24) % 2 ? 0 : 14; x < 1920; x += 28) { c.beginPath(); c.moveTo(x - 7, y - 6); c.lineTo(x, y + 6); c.lineTo(x + 7, y - 6); c.stroke(); }
  c.fillStyle = '#b57a4a'; c.fillRect(0, 830, 1920, 250); for (let i = 0; i < 5; i++) { c.fillStyle = i % 2 ? '#ab7043' : '#bd8351'; c.fillRect(0, 830 + i * 50, 1920, 48); c.fillStyle = 'rgba(80,40,20,.35)'; for (let x = (i * 170) % 420; x < 1920; x += 420) c.fillRect(x, 830 + i * 50, 4, 48); } c.fillStyle = 'rgba(255,240,210,.5)'; c.fillRect(0, 826, 1920, 8);
  const spot = c.createRadialGradient(1180, 890, 20, 1180, 890, 620); spot.addColorStop(0, 'rgba(255,240,200,.45)'); spot.addColorStop(1, 'rgba(255,240,200,0)'); c.fillStyle = spot; c.fillRect(400, 300, 1520, 780);
  [0, 1].forEach((s) => {
    const ph = TAU * (4 * t + s * 0.5), hop = Math.abs(Math.sin(ph)) * 74, rot = 0.13 * Math.sin(ph / 1) + (s ? 0.05 : -0.05), kick = clamp(Math.sin(ph)) * 1, ox = 980 + s * 420 + 40 * Math.sin(TAU * 2 * t + s * 2), oy = 872 - hop, sq = 1 - 0.07 * Math.max(0, Math.cos(2 * ph));
    c.save(); c.translate(ox + 90, 884); c.scale(1, 0.13); c.fillStyle = `rgba(60,25,10,${0.4 - hop / 400})`; c.beginPath(); c.arc(60, 0, 210 - hop * 0.7, 0, TAU); c.fill(); c.restore();
    c.save(); c.translate(ox, oy); c.rotate(rot); c.scale(s ? 1 : 1, sq);
    const N = 76; for (let i = 0; i < N; i++) {
      const u = i / (N - 1), p = pt(u, 1.5 * Math.sin(ph + 1), kick), nx = -Math.sin(p.a), ny = Math.cos(p.a), rib = u < 0.13, heel = u > 0.5 && u < 0.72, toe = u > 0.9;
      const hw = (rib ? 78 : u < 0.5 ? lerp(84, 76, u * 2) : heel ? 84 + 18 * Math.sin(((u - 0.5) / 0.22) * Math.PI) : 76) * (u > 0.94 ? Math.sqrt(clamp(1 - ((u - 0.94) / 0.066) ** 2)) * 0.96 + 0.04 : 1), n = Math.max(2, Math.round((hw * 2) / S));
      for (let j = 0; j < n; j++) {
        const v = (j + 0.5) / n * 2 - 1, x = p.x + nx * v * hw, y = p.y + ny * v * hw, zig = Math.abs(((j + (s ? 2 : 0)) % 8) - 4), row = (i + zig + (rib ? 0 : 0)) % 14, side = Math.sqrt(Math.max(0, 1 - v * v));
        let col = rib ? (j % 2 ? CO.r : CO.d) : heel && v > 0.1 ? CO.g : toe ? CO.g : row < 4 ? CO.c : row < 6 ? CO.g : row < 11 ? CO.r : CO.c; if (!rib && row === 2 && j % 4 === 0) col = CO.g;
        const sh = mix(col, '#2b0f10', 0.5 - 0.5 * side * (v < 0 ? 1 : 0.82)), a = p.a; c.strokeStyle = sh; c.lineWidth = S * 0.52; c.lineCap = 'round'; const L = S * 0.42, q = 0.55;
        c.beginPath(); c.moveTo(x + Math.cos(a + Math.PI - q) * -L - nx * -S * 0.0 - nx * S * 0.3, y - ny * S * 0.3 + Math.sin(a + Math.PI - q) * -L * 0 - Math.sin(a) * L); c.lineTo(x + Math.cos(a) * L, y + Math.sin(a) * L); c.lineTo(x - Math.cos(a) * L + nx * S * 0.34, y - Math.sin(a) * L + ny * S * 0.34); c.stroke();
        c.strokeStyle = 'rgba(255,255,255,.18)'; c.lineWidth = 2; c.beginPath(); c.moveTo(x - nx * S * 0.28 - Math.cos(a) * L * 0.7, y - ny * S * 0.28 - Math.sin(a) * L * 0.7); c.lineTo(x - nx * 2, y - ny * 2); c.stroke();
      }
    }
    c.restore();
  });
  // not muzik ringkas: bebola benang melantun
  seq(5, (i) => { const u = fr(t * 2 + i / 5), x = 700 + i * 250 + 40 * Math.sin(TAU * (u + i * 0.2)), y = 420 - 300 * u, R = 22 * Math.sin(Math.PI * u); c.fillStyle = [CO.r, CO.g, CO.c][i % 3]; c.beginPath(); c.arc(x, y, Math.max(0, R), 0, TAU); c.fill(); c.strokeStyle = 'rgba(60,20,20,.35)'; c.lineWidth = 2.5; for (let k = -1; k < 2; k++) { c.beginPath(); c.ellipse(x, y, Math.max(0, R * 0.95), Math.max(0, R * 0.35), 0.6 + k * 0.5, 0, TAU); c.stroke(); } });
}} />;
