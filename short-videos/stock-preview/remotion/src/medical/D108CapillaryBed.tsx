import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Katil kapilari: arteri merah bercabang jadi lapan kapilari lalu bertemu semula sebagai vena biru, sel bertukar warna. */
const ss = (a: number, b: number, x: number) => { const u = Math.min(1, Math.max(0, (x - a) / (b - a))); return u * u * u * (u * (u * 6 - 15) + 10); };
const LV = [[0.13, 0.27, 176], [0.25, 0.36, 92], [0.34, 0.43, 50]];
const yAt = (k: number, u: number) => {
  const m = u < 0.5 ? u : 1 - u; let y = 540 + 26 * Math.sin(u * TAU);
  LV.forEach(([a, b, d], i) => { y += ((k >> (2 - i)) & 1 ? 1 : -1) * d * ss(a, b, m) * (1 + 0.12 * Math.sin(k * 1.7 + i)); });
  return y + 12 * Math.sin(u * 34 + k * 2.3) * ss(0.36, 0.46, m);
};
const wAt = (u: number) => { const m = u < 0.5 ? u : 1 - u; return 74 - 28 * ss(0.12, 0.26, m) - 18 * ss(0.24, 0.36, m) - 11 * ss(0.33, 0.44, m); };
const RED = [214, 40, 57], PUR = [128, 62, 142], BLU = [44, 98, 178];
const col = (u: number, l = 0) => { const k = Math.min(0.9999, ss(0.3, 0.7, u)), a = k < 0.5 ? RED : PUR, b = k < 0.5 ? PUR : BLU, f = (k * 2) % 1; return `rgb(${a.map((v, i) => Math.round(Math.min(255, v + (b[i] - v) * f + l))).join()})`; };
const R = mulberry32(18);
const TIS = Array.from({length: 150}, () => ({x: R() * W, y: R() * H, r: 34 + R() * 34, a: R() * TAU, p: R()}));
const CELL = Array.from({length: 120}, (_, i) => ({k: i % 8, o: R(), n: 1 + (i % 3 === 0 ? 1 : 0), d: R() * 2 - 1}));

export const D108CapillaryBed: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0); g.lineJoin = 'round'; g.lineCap = 'round';
    g.fillStyle = '#fffaf6'; g.fillRect(0, 0, W, H);
    for (const c of TIS) { const d = Math.exp(-(((c.y - 540) / 330) ** 4)); if (d < 0.05) continue; g.save(); g.translate(c.x, c.y); g.rotate(c.a); g.globalAlpha = d * (0.55 + 0.25 * Math.sin(TAU * (t + c.p))); g.strokeStyle = '#f3cdbd'; g.lineWidth = 2.5; g.beginPath(); g.ellipse(0, 0, c.r, c.r * 0.7, 0, 0, TAU); g.stroke(); g.fillStyle = '#f7d8ca'; g.beginPath(); g.arc(c.r * 0.2, 0, 7, 0, TAU); g.fill(); g.restore(); }
    const lin = (l: number) => { const q = g.createLinearGradient(0, 0, W, 0); for (let i = 0; i <= 30; i++) q.addColorStop(i / 30, col(i / 30, l)); return q; };
    const ribbon = (k: number, add: number, fill: string | CanvasGradient, off = 0) => { g.fillStyle = fill; g.beginPath(); const N = 150; for (let i = 0; i <= N; i++) { const u = i / N; g.lineTo(-40 + u * (W + 80), yAt(k, u) - (wAt(u) + add) * (1 - off)); } for (let i = N; i >= 0; i--) { const u = i / N; g.lineTo(-40 + u * (W + 80), yAt(k, u) + (wAt(u) + add) * (1 - off * 0.35)); } g.fill(); };
    for (let k = 0; k < 8; k++) { g.save(); g.translate(7, 13); ribbon(k, 7, 'rgba(160,90,90,0.06)'); g.restore(); }
    const dk = lin(-62), md = lin(8), lt = lin(58);
    for (let k = 0; k < 8; k++) ribbon(k, 7, dk);
    for (let k = 0; k < 8; k++) ribbon(k, 0, md);
    g.strokeStyle = lt; g.globalAlpha = 0.65; g.lineWidth = 6; for (const k of [0]) { g.beginPath(); for (let i = 0; i <= 32; i++) { const u = (i / 32) * 0.2; g.lineTo(-40 + u * (W + 80), yAt(k, u) - wAt(u) * 0.66); } g.stroke(); g.beginPath(); for (let i = 0; i <= 32; i++) { const u = 0.8 + (i / 32) * 0.2; g.lineTo(-40 + u * (W + 80), yAt(k, u) - wAt(u) * 0.66); } g.stroke(); } g.globalAlpha = 1;
    // oksigen meresap keluar di tengah
    for (let i = 0; i < 64; i++) { const p = (i * 0.7548 + t * 3) % 1, k = i % 8, u = 0.36 + 0.26 * ((i * 0.618) % 1), s = i % 2 ? 1 : -1, y = yAt(k, u) + s * (14 + p * 34); g.globalAlpha = Math.sin(Math.PI * p) * 0.9; g.fillStyle = '#ff9d6b'; g.beginPath(); g.arc(-40 + u * (W + 80), y, 4.6, 0, TAU); g.fill(); } g.globalAlpha = 1;
    for (const c of CELL) {
      const u0 = (c.o + t * c.n) % 1, u = u0 + 0.055 * Math.sin(TAU * 2 * u0), x = -40 + u * (W + 80), w = wAt(u), s = Math.min(19, w * 0.74), y = yAt(c.k, u) + c.d * Math.max(0, w - s) * 0.86, sl = (yAt(c.k, u + 0.004) - yAt(c.k, u - 0.004)) / (0.008 * W);
      g.save(); g.translate(x, y); g.rotate(Math.atan(sl) + c.d * 0.5); g.fillStyle = col(u, -46); g.beginPath(); g.ellipse(0, 0, s * 1.16, s * 0.84, 0, 0, TAU); g.fill(); g.fillStyle = col(u, 62); g.beginPath(); g.ellipse(-0.5, -1, s * 0.98, s * 0.66, 0, 0, TAU); g.fill(); g.fillStyle = col(u, 8); g.beginPath(); g.ellipse(0, 0, s * 0.46, s * 0.28, 0, 0, TAU); g.fill(); g.restore();
    }
  }, [t]);
  return <AbsoluteFill style={{background: '#fffaf6'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
