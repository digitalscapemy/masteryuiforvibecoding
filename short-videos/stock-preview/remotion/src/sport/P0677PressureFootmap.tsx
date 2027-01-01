import React from 'react';
import {TAU, useT} from '../lib';
import {clamp, Cv, ease, fr, lerp, seq} from './P0601StartCorral';

const RAMP = [[8, 14, 40], [30, 50, 150], [20, 150, 200], [40, 200, 120], [200, 220, 50], [255, 150, 30], [235, 40, 40], [255, 240, 230]];
const col = (v: number) => { const q = clamp(v) * 6.999, i = Math.floor(q), f = q - i; return `rgb(${[0, 1, 2].map((k) => Math.round(lerp(RAMP[i][k], RAMP[i + 1][k], f))).join(',')})`; };
/** lebar tapak pada v (0 jari .. 1 tumit): [kiri, kanan] */
const wid = (v: number) => { const P = [[0, -12, 34], [0.05, -58, 70], [0.14, -92, 92], [0.28, -104, 104], [0.4, -86, 96], [0.52, -50, 84], [0.64, -40, 74], [0.78, -62, 74], [0.9, -66, 68], [0.97, -40, 42], [1, -10, 12]]; let i = 0; while (i < 9 && P[i + 1][0] < v) i++; const h = P[i + 1][0] - P[i][0], f = clamp((v - P[i][0]) / h), a = P[Math.max(0, i - 1)], b = P[i], c = P[i + 1], d = P[Math.min(10, i + 2)]; return [1, 2].map((k) => { const m0 = i ? ((c[k] - a[k]) / (c[0] - a[0])) * h : 2.2 * (c[k] - b[k]), m1 = i < 9 ? ((d[k] - b[k]) / (d[0] - b[0])) * h : 2.2 * (c[k] - b[k]); return (2 * f ** 3 - 3 * f * f + 1) * b[k] + (f ** 3 - 2 * f * f + f) * m0 + (-2 * f ** 3 + 3 * f * f) * c[k] + (f ** 3 - f * f) * m1; }); };
const GR = seq(54, (j) => seq(17, (i) => [i, j] as const)).flat().map(([i, j]) => { const v = (j + 0.5) / 54, x = (i - 8) * 13.4, [a, b] = wid(v); return {v, x, in: x > a && x < b, e: Math.min(x - a, b - x)}; }).filter((q) => q.in);
/** Peta tekanan tapak kasut: haba bergerak dari tumit ke jari. */
export const P0677PressureFootmap: React.FC = () => <Cv draw={(c, t) => {
  const g = c.createRadialGradient(960, 540, 100, 960, 540, 1100); g.addColorStop(0, '#0c1230'); g.addColorStop(1, '#04060f'); c.fillStyle = g; c.fillRect(0, 0, 1920, 1080);
  c.fillStyle = 'rgba(120,150,255,.09)'; for (let x = 20; x < 1920; x += 26) for (let y = 20; y < 1080; y += 26) c.fillRect(x, y, 4, 4);
  [0, 1].forEach((s) => {
    const u = fr(2 * t + s * 0.5), m = s ? 1 : -1, cx = 960 + m * 180, roll = clamp(u / 0.62), on = ease(u / 0.06) * (1 - ease((u - 0.58) / 0.12)), cop = lerp(0.9, 0.1, ease(roll) * 0.6 + roll * 0.4);
    const B = [[0.88, 4, 0.1, 46, 1.1], [0.6, 46, 0.13, 32, 0.35], [0.27, -42, 0.075, 40, 1], [0.26, 24, 0.07, 44, 0.9], [0.09, -24, 0.05, 30, 1.05], [0.11, 46, 0.045, 30, 0.45]];
    GR.forEach((q) => { let p = 0; for (const [v, x, sv, sx, a] of B) p += a * Math.exp(-(((q.v - v) / sv) ** 2) - (((q.x + 0) - x) / sx) ** 2) * Math.exp(-(((cop - v) / 0.24) ** 2)); p = p * on * clamp(0.45 + q.e / 26); const X = cx + m * q.x, Y = 130 + q.v * 820; c.fillStyle = col(0.05 + p * 0.95); const z = 9.6 + Math.min(2.2, p * 3); c.beginPath(); c.roundRect(X - z / 2, Y - z / 2 - 1, z, z + 2, 2.5); c.fill(); });
    // garis luar + laluan pusat tekanan
    const ol = [...seq(41, (i) => [cx + m * (wid(i / 40)[1] + 12), 130 + (i / 40) * 820]), ...seq(41, (i) => [cx + m * (wid(1 - i / 40)[0] - 12), 130 + (1 - i / 40) * 820])]; c.strokeStyle = `rgba(150,190,255,${0.35 + 0.35 * on})`; c.lineWidth = 3.5; c.lineJoin = 'round'; c.beginPath(); ol.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); c.stroke();
    const path = (v: number) => [cx + m * (4 + 30 * Math.sin((0.9 - v) * 4) - 34 * clamp((0.3 - v) / 0.25)), 130 + v * 820]; c.strokeStyle = 'rgba(255,255,255,.9)'; c.lineWidth = 4; c.setLineDash([3, 11]); c.lineCap = 'round'; c.beginPath(); for (let i = 0; i <= 30; i++) { const p = path(lerp(0.92, lerp(0.92, 0.08, roll), i / 30)); i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]); } c.globalAlpha = on; c.stroke(); c.setLineDash([]); const h = path(lerp(0.92, 0.08, roll)); c.fillStyle = '#fff'; c.beginPath(); c.arc(h[0], h[1], 11, 0, TAU); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 3; c.beginPath(); c.arc(h[0], h[1], 20 + 8 * Math.sin(TAU * 8 * t), 0, TAU); c.stroke(); c.globalAlpha = 1;
    // graf daya di tepi
    const ox = s ? 1470 : 130; c.strokeStyle = 'rgba(150,190,255,.3)'; c.lineWidth = 2; c.strokeRect(ox, 620, 320, 180); c.beginPath(); for (let i = 0; i <= 64; i++) { const q = i / 64, f = q < 0.64 ? (1 - ((q / 0.64 - 0.25) / 0.25) ** 2 > 0 && q < 0.3 ? 0.9 * Math.sin((q / 0.3) * Math.PI * 0.8) : 0.75 * Math.sin(((q / 0.64) * 0.7 + 0.3) * Math.PI)) : 0; const y = 790 - 150 * Math.max(0, f); i ? c.lineTo(ox + q * 320, y) : c.moveTo(ox, y); } c.strokeStyle = s ? '#ff9a3c' : '#38d0e0'; c.lineWidth = 5; c.lineJoin = 'round'; c.stroke(); c.fillStyle = 'rgba(255,255,255,.8)'; c.fillRect(ox + u * 320 - 2, 620, 4, 180);
    for (let i = 0; i < 4; i++) { const w = 320 * (0.25 + 0.6 * Math.abs(Math.sin(i * 1.7 + 1))) * (0.5 + 0.5 * on); c.fillStyle = 'rgba(150,190,255,.14)'; c.fillRect(ox, 850 + i * 34, 320, 14); c.fillStyle = col(0.35 + i * 0.17); c.fillRect(ox, 850 + i * 34, w, 14); }
  });
  for (let i = 0; i < 120; i++) { c.fillStyle = col(i / 119); c.fillRect(660 + i * 5, 1010, 5.4, 18); }
}} />;
