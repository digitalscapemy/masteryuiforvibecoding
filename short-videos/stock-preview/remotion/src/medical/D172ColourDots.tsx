import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Plat titik penglihatan warna: titik jingga dalam bulatan hijau mendedahkan bentuk hati, mata dan daun bergilir. */
const R = mulberry32(172), RR = 466, CX = 960, CY = 540;
type D = {x: number; y: number; r: number; c: number; p: number; a: number[]};
const heart = (x: number, y: number) => { const a = x / 232, b = -(y - 22) / 236, q = a * a + b * b - 1; return q * q * q - a * a * b * b * b < 0; };
const eye = (x: number, y: number) => { const h = 178 * (1 - (x / 340) ** 2), r = Math.hypot(x, y); return Math.abs(x) < 340 && Math.abs(y) < h && (r < 74 || r > 126); };
const leaf = (x: number, y: number) => { const c = Math.cos(0.7), s = Math.sin(0.7), u = x * c - y * s, v = x * s + y * c; return (Math.abs(u) < 330 && Math.abs(v) < 170 * (1 - (u / 330) ** 2) && Math.abs(v) > 18) || (u < -300 && u > -400 && Math.abs(v) < 20); };
const DT: D[] = []; { const gr = new Map<string, D[]>(), cell = 60; const ok = (x: number, y: number, r: number) => { const a = Math.floor(x / cell), b = Math.floor(y / cell); for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) for (const d of gr.get(`${a + i},${b + j}`) ?? []) if (Math.hypot(d.x - x, d.y - y) < d.r + r + 2) return false; return true; }; for (const [r0, n] of [[26, 2600], [20, 3600], [14, 6000], [9, 9000], [6, 9000]]) for (let i = 0; i < n; i++) { const a = R() * TAU, m = Math.sqrt(R()) * RR, x = Math.cos(a) * m, y = Math.sin(a) * m, r = r0 * (0.86 + R() * 0.24); if (m + r > RR || !ok(x, y, r)) continue; const d = {x, y, r, c: R(), p: R(), a: [heart(x, y), eye(x, y), leaf(x, y)].map(Number)}; DT.push(d); const k = `${Math.floor(x / cell)},${Math.floor(y / cell)}`; gr.set(k, [...(gr.get(k) ?? []), d]); } }
const G = [[118, 154, 92], [150, 180, 108], [92, 134, 96], [172, 190, 130], [128, 168, 128]], O = [[232, 122, 62], [240, 154, 84], [214, 92, 62], [246, 178, 110], [226, 110, 84]];
export const D172ColourDots: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0);
    let q: CanvasGradient = g.createRadialGradient(780, 380, 80, CX, CY, 1200); q.addColorStop(0, '#fbf8f1'); q.addColorStop(0.6, '#efe9dc'); q.addColorStop(1, '#d2c8b4'); g.fillStyle = q; g.fillRect(0, 0, W, H);
    q = g.createRadialGradient(CX + 12, CY + 22, 440, CX + 12, CY + 22, 540); q.addColorStop(0, 'rgba(90,76,52,0.36)'); q.addColorStop(1, 'rgba(90,76,52,0)'); g.fillStyle = q; g.beginPath(); g.arc(CX + 12, CY + 22, 540, 0, TAU); g.fill(); g.fillStyle = '#fffdf8'; g.beginPath(); g.arc(CX, CY, RR + 14, 0, TAU); g.fill();
    const e = (x: number) => { const v = Math.min(1, Math.max(0, x)); return v * v * (3 - 2 * v); };
    for (const d of DT) {
      const dl = (Math.atan2(d.y, d.x) / TAU + 0.5) * 0.06 + (Math.hypot(d.x, d.y) / RR) * 0.05; let k = 0; for (let i = 0; i < 3; i++) if (d.a[i]) { const u = (((t + 0.15 - i / 3 - dl) % 1) + 1) % 1; k = Math.max(k, e(u / 0.06) * (1 - e((u - 0.27) / 0.06))); }
      const i = Math.floor(d.c * 4.99), c = G[i].map((v, j) => v + (O[i][j] - v) * k), sh = 0.94 + 0.09 * Math.sin(TAU * (2 * t + d.p)), pop = 1 + 0.16 * Math.sin(Math.PI * Math.min(1, k)) * (k < 1 ? 1 : 0), r = d.r * pop, b = 3 * Math.sin(TAU * (t + d.p));
      const x = CX + d.x + b * 0.4, y = CY + d.y + b * 0.3; g.fillStyle = `rgb(${c.map((v) => Math.round(Math.min(255, v * sh))).join()})`; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); if (d.r > 11) { g.fillStyle = 'rgba(255,255,255,0.2)'; g.beginPath(); g.arc(x - r * 0.24, y - r * 0.26, r * 0.5, 0, TAU); g.fill(); }
    }
    // contoh warna kecil di sisi
    for (let i = 0; i < 5; i++) { const y = 330 + i * 104, s = 1 + 0.12 * Math.sin(TAU * (2 * t + i * 0.2)); g.fillStyle = `rgb(${G[i].join()})`; g.beginPath(); g.arc(210, y, 30 * s, 0, TAU); g.fill(); g.fillStyle = `rgb(${O[i].join()})`; g.beginPath(); g.arc(1710, y, 30 * (2 - s), 0, TAU); g.fill(); }
  }, [t]);
  return <AbsoluteFill style={{background: '#efe9dc'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
