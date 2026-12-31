import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Imej haba dron: barisan tanaman dari atas, isoterma panas dan sejuk mengalir perlahan, garis kontur nipis berkilat. */
const NX = 960, NY = 540;
const STOPS = [[14, 6, 38], [58, 12, 96], [132, 26, 118], [204, 50, 84], [244, 112, 44], [253, 190, 62], [255, 250, 196]];
const PAL = Array.from({length: 512}, (_, i) => { const u = (i / 511) * 5.999, k = Math.floor(u), f = u - k; return STOPS[k].map((a, q) => a + (STOPS[k + 1][q] - a) * f); });
const r0 = mulberry32(388);
const SRC = Array.from({length: 9}, () => ({x: r0() * 1.1 - 0.05, y: r0(), r: 0.13 + r0() * 0.16, h: (r0() > 0.42 ? 1 : -0.8) * (0.4 + r0() * 0.42), p: r0(), q: r0(), a: 0.04 + r0() * 0.08}));
const HOT = SRC.reduce((m, s, i) => (s.h > 0 && s.x > 0.2 && s.x < 0.8 && s.y > 0.22 && s.y < 0.78 && (m < 0 || s.h > SRC[m].h) ? i : m), -1) < 0 ? 0 : SRC.reduce((m, s, i) => (s.h > 0 && s.x > 0.2 && s.x < 0.8 && s.y > 0.22 && s.y < 0.78 && (m < 0 || s.h > SRC[m].h) ? i : m), -1);
const BASE = (() => { // barisan tanaman melengkung + tekstur kanopi
  const r = mulberry32(9), n = Array.from({length: NX * NY}, () => r()), o = new Float32Array(NX * NY);
  for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) { const x = i / NX, y = j / NY, v = (x * 1.78 * 15 + y * 5.2 + 0.75 * Math.sin(y * 4.4 + x * 2)), rr = 0.5 + 0.5 * Math.cos(v * TAU), pl = Math.max(0, Math.cos((y * 40 + Math.floor(v) * 0.37 + x * 3) * TAU / 1.6)); const rd = Math.max(0, Math.min(1, (0.0195 - Math.abs(x - 0.68 + 0.05 * Math.sin(y * 5))) / 0.002)), sm = Math.max(0, Math.min(1, (rr - 0.34) / 0.16)); o[j * NX + i] = rd * 0.3 + (1 - rd) * (0.1 * (1 - sm) - sm * 0.15 * (0.45 + 0.3 * rr + 0.32 * pl) + (n[j * NX + i] - 0.5) * 0.06); }
  return o;
})();

export const F388ThermalField: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const el = ref.current!, c = el.getContext('2d')!; c.setTransform(1, 0, 0, 1, 0, 0);
    const off = document.createElement('canvas'); off.width = NX; off.height = NY; const oc = off.getContext('2d')!, im = oc.createImageData(NX, NY), F = new Float32Array(NX * NY);
    const S = SRC.map((s) => ({...s, x: s.x + s.a * Math.cos(TAU * (t + s.p)), y: s.y + s.a * 1.3 * Math.sin(TAU * (t + s.q)), h: s.h * (0.8 + 0.2 * Math.sin(TAU * (2 * t + s.p)))}));
    for (let j = 0; j < NY; j++) { const y = j / NY; for (let i = 0; i < NX; i++) { const x = i / NX, k = j * NX + i; let v = 0.42 + 0.07 * Math.sin(TAU * (x * 1.1 + t) + y * 3) + 0.05 * Math.sin(TAU * (y * 1.6 - t * 2) + x * 5); for (const s of S) { const dx = (x - s.x) * 1.4, dy = y - s.y; v += s.h * 0.5 * Math.exp(-(dx * dx + dy * dy) / (2 * s.r * s.r)); } F[k] = v; const q = Math.max(0, Math.min(1, v + BASE[k])), p = PAL[Math.floor(q * 511)]; const iso = Math.abs(((v * 11) % 1) - 0.5); void iso; im.data[k * 4] = p[0]; im.data[k * 4 + 1] = p[1]; im.data[k * 4 + 2] = p[2]; im.data[k * 4 + 3] = 255; } }
    oc.putImageData(im, 0, 0); c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high'; c.drawImage(off, 0, 0, NX, NY, 0, 0, W * 2, H * 2);
    // kontur (marching squares pada grid kasar)
    c.setTransform(2, 0, 0, 2, 0, 0); const st = 12, gx = W / NX, gy = H / NY;
    for (let l = 0; l < 9; l++) { const lv = 0.12 + l * 0.11, hot = Math.max(0, Math.sin(TAU * (t * 3 - l / 9))) ** 4; c.strokeStyle = `rgba(255,255,255,${0.2 + hot * 0.6})`; c.lineWidth = 1.8 + hot * 2.4; c.beginPath(); for (let j = 0; j < NY - st; j += st) for (let i = 0; i < NX - st; i += st) { const q = [[i, j], [i + st, j], [i + st, j + st], [i, j + st]], e: number[][] = []; for (let k = 0; k < 4; k++) { const a = q[k], b = q[(k + 1) % 4], va = F[a[1] * NX + a[0]] - lv, vb = F[b[1] * NX + b[0]] - lv; if (va > 0 !== vb > 0) { const u = va / (va - vb); e.push([(a[0] + (b[0] - a[0]) * u) * gx, (a[1] + (b[1] - a[1]) * u) * gy]); } } for (let k = 0; k + 1 < e.length; k += 2) { c.moveTo(e[k][0], e[k][1]); c.lineTo(e[k + 1][0], e[k + 1][1]); } } c.stroke(); }
    const v = c.createRadialGradient(W / 2, H / 2, 420, W / 2, H / 2, 1150); v.addColorStop(0, 'rgba(8,2,24,0)'); v.addColorStop(1, 'rgba(8,2,24,0.62)'); c.fillStyle = v; c.fillRect(0, 0, W, H);
    // bingkai sasaran mengesan titik panas utama
    const hs = S[HOT], hx = hs.x * W, hy = hs.y * H, z = 92 + 8 * Math.sin(TAU * t * 4); void hs;
    c.strokeStyle = '#ffffff'; c.lineWidth = 6; c.lineCap = 'round'; for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { c.beginPath(); c.moveTo(hx + a * z, hy + b * (z - 34)); c.lineTo(hx + a * z, hy + b * z); c.lineTo(hx + a * (z - 34), hy + b * z); c.stroke(); } c.beginPath(); c.moveTo(hx - 12, hy); c.lineTo(hx + 12, hy); c.moveTo(hx, hy - 12); c.lineTo(hx, hy + 12); c.stroke();
    // bar skala warna (tanpa angka)
    const g = c.createLinearGradient(0, 930, 0, 430); STOPS.forEach((s, i) => g.addColorStop(i / 6, `rgb(${s})`)); c.fillStyle = 'rgba(10,4,26,0.5)'; c.beginPath(); c.roundRect(1802, 418, 56, 524, 16); c.fill(); c.fillStyle = g; c.beginPath(); c.roundRect(1814, 430, 32, 500, 8); c.fill(); const my = 680 - 190 * Math.sin(TAU * t); c.fillStyle = '#fff'; c.beginPath(); c.moveTo(1806, my); c.lineTo(1780, my - 14); c.lineTo(1780, my + 14); c.fill();
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
