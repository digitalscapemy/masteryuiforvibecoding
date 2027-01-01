import React from 'react';
import {mulberry32, TAU, useT} from '../lib';
import {clamp, Cv, fr, lerp, seq} from './P0601StartCorral';

const r = mulberry32(641), COL = [[255, 62, 130], [255, 170, 20], [40, 200, 120], [40, 150, 255], [150, 70, 240]], PF = seq(5, () => seq(44, () => [r(), r(), r(), r()])), SPK = seq(5, () => seq(60, () => [r(), r(), r(), r()])), FL = seq(260, () => [r(), r(), r() * 5]);
const HZ = 500, VX = 960;
/** Terowong gelung penyembur serbuk warna di laluan fun run. */
export const P0710ColourZoneTunnel: React.FC = () => <Cv draw={(c, t) => {
  let g = c.createLinearGradient(0, 0, 0, 1080); g.addColorStop(0, '#7fc8f5'); g.addColorStop(0.46, '#e9f6ff'); c.fillStyle = g; c.fillRect(0, 0, 1920, 1080);
  c.fillStyle = '#fff'; [[300, 150, 1], [1560, 120, 1.2], [1000, 90, 0.7]].forEach(([x, y, s], i) => { const X = x + 30 * Math.sin(TAU * (t + i / 3)); c.globalAlpha = 0.9; [[-60, 0, 34], [-16, -18, 48], [36, -10, 40], [78, 4, 26]].forEach(([a, b, q]) => { c.beginPath(); c.arc(X + a * s, y + b * s, q * s, 0, TAU); c.fill(); }); }); c.globalAlpha = 1;
  c.fillStyle = '#8fd08a'; c.beginPath(); c.moveTo(0, 470); for (let x = 0; x <= 1920; x += 40) c.lineTo(x, 480 - 34 * Math.abs(Math.sin(x / 190))); c.lineTo(1920, 1080); c.lineTo(0, 1080); c.fill(); g = c.createLinearGradient(0, HZ, 0, 1080); g.addColorStop(0, '#9ad88c'); g.addColorStop(1, '#5fb060'); c.fillStyle = g; c.fillRect(0, HZ, 1920, 580);
  // jalan
  c.fillStyle = '#dfe3ea'; c.beginPath(); c.moveTo(VX - 34, HZ); c.lineTo(VX + 34, HZ); c.lineTo(1960, 1100); c.lineTo(-40, 1100); c.fill();
  FL.forEach(([x, z, k]) => { const q = z * z, y = HZ + 12 + q * 560, hw = lerp(34, 980, (y - HZ) / 580), X = VX + (x - 0.5) * 2 * hw, s = 6 + q * 110, C = COL[Math.floor(k)]; c.save(); c.translate(X, y); c.scale(1, 0.34); g = c.createRadialGradient(0, 0, 0, 0, 0, s); g.addColorStop(0, `rgba(${C},.42)`); g.addColorStop(1, `rgba(${C},0)`); c.fillStyle = g; c.fillRect(-s, -s, s * 2, s * 2); c.restore(); });
  // gelung dari jauh ke dekat
  const Zs = [9, 5.6, 3.5, 2.2, 1.38];
  Zs.forEach((z, i) => {
    const s = 1 / z, by = HZ + 760 * s, R = 800 * s, ry = 850 * s, C = COL[i], u = fr(t * 2 - i * 0.2 + 1.1), on = clamp(u * 12) * clamp((0.5 - u) * 8);
    const puff = (front: boolean) => PF[i].forEach(([a, b, d, e], k) => { if ((k % 2 === 0) !== front) return; const side = k % 4 < 2 ? -1 : 1, v = clamp((u - e * 0.34) / 0.62); if (v <= 0 || v >= 1) return; const x0 = VX + side * R * 0.9, y0 = by - ry * (0.25 + 0.55 * a), x = lerp(x0, VX + side * R * (0.9 - 1.2 * b), 1 - (1 - v) ** 2), y = y0 - ry * 0.25 * v + 46 * s * Math.sin(k), q = (70 + 200 * d) * s * (0.4 + v * 1.7), o = (1 - v) ** 1.1 * 0.85 * clamp(v * 10), w = k % 5 ? C : COL[(i + 1) % 5]; const G = c.createRadialGradient(x, y, 0, x, y, q); G.addColorStop(0, `rgba(${w},${o})`); G.addColorStop(0.55, `rgba(${w},${o * 0.55})`); G.addColorStop(1, `rgba(${w},0)`); c.fillStyle = G; c.fillRect(x - q, y - q, q * 2, q * 2); });
    puff(false);
    // gelung: lengkung tiub
    c.lineCap = 'butt'; [[30, '#ffffff'], [24, `rgb(${C.map((v) => Math.round(v * 0.72))})`], [17, `rgb(${C})`], [5, 'rgba(255,255,255,.7)']].forEach(([w, q], k) => { c.strokeStyle = q as string; c.lineWidth = (w as number) * s * 2.1; c.beginPath(); c.moveTo(VX - R - (k === 3 ? 8 * s : 0), by); c.lineTo(VX - R - (k === 3 ? 8 * s : 0), by - ry * 0.55); c.ellipse(VX, by - ry * 0.55, R + (k === 3 ? 8 * s : 0), ry * 0.5, 0, Math.PI, TAU); c.lineTo(VX + R + (k === 3 ? 8 * s : 0), by); c.stroke(); });
    for (let k = 0; k < 7; k++) { const a = Math.PI + (k / 6) * Math.PI, x = VX + Math.cos(a) * R * 0.98, y = by - ry * 0.55 + Math.sin(a) * ry * 0.48; c.fillStyle = '#3b4454'; c.beginPath(); c.arc(x, y, 24 * s, 0, TAU); c.fill(); c.fillStyle = on > 0.1 ? '#fff' : '#9aa6b8'; c.beginPath(); c.arc(x, y, 12 * s, 0, TAU); c.fill(); }
    [-1, 1].forEach((d) => { c.fillStyle = '#3b4454'; c.fillRect(VX + d * R - 56 * s, by - 20 * s, 112 * s, 40 * s); });
    puff(true);
    SPK[i].forEach(([a, b, d, e], k) => { const v = clamp((u - e * 0.3) / 0.6); if (v <= 0 || v >= 1) return; const side = k % 2 ? -1 : 1, x = VX + side * R * (0.92 - 1.5 * b * v), y = by - ry * (0.2 + 0.7 * a) - 160 * s * v + 420 * s * v * v; c.fillStyle = `rgba(${COL[(i + (k % 3)) % 5]},${1 - v})`; c.beginPath(); c.arc(x, y, (4 + d * 11) * s, 0, TAU); c.fill(); });
  });
}} />;
