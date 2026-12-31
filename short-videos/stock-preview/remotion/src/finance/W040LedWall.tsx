import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W} from '../lib';

/** Dinding matriks LED dari dekat dan serong: carta lilin jatuh menatal, reben anak panah merah di bawah. */
const GX = 150, GY = 64, r = mulberry32(140), NC = 25, CWD = 6, PER = NC * CWD; // 150 lajur
const CD = (() => { const base = Array.from({length: NC}, (_, i) => ({d: i % 4 === 1 || i % 11 === 6 ? 1 : -1, s: i % 4 === 1 || i % 11 === 6 ? 1 + r() * 2 : 1.6 + r() * 3})); let y = 0; const o = base.map((b) => { const a = y; y += b.d * b.s; return [a, y]; }); const k = (-44 - y) / NC; return o.map(([a, b], i) => ({o: a + k * i, c: b + k * (i + 1), h: 1 + Math.floor(r() * 4), l: 1 + Math.floor(r() * 4)})); })();
const FAULT = Array.from({length: 40}, () => Math.floor(r() * GX * GY)), JIT = Array.from({length: GX * GY}, () => 0.85 + r() * 0.15);
export const W040LedWall: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0); g.fillStyle = '#07070a'; g.fillRect(0, 0, W, H);
    const px = new Uint8Array(GX * GY), set = (x: number, y: number, c: number) => { if (x >= 0 && x < GX && y >= 0 && y < GY) px[y * GX + x] = c; };
    const s = Math.floor(t * PER + 1e-6), fr = s / PER * 44;
    for (let x = 0; x < GX; x++) for (let y = 22; y < 54; y += 8) if ((x + s) % 4 === 0) set(x, y, 5);
    for (let i = -4; i < 34; i++) { const wx = i + Math.floor(s / CWD), m = ((wx % NC) + NC) % NC, q = Math.floor(wx / NC), c = CD[m], x = wx * CWD - s, Y = (v: number) => Math.round(12 - (v - q * 44 + fr)), up = c.c > c.o, a = Y(Math.max(c.o, c.c)), b = Y(Math.min(c.o, c.c)), col = up ? 2 : 1; for (let y = a - c.h; y <= b + c.l; y++) { set(x + 1, y, col); set(x + 2, y, col); } for (let y = a; y <= Math.max(b, a + 1); y++) for (let k = 0; k < 4; k++) set(x + k, y, col); }
    for (let x = 0; x < GX; x++) { set(x, 55, 3); for (let y = 56; y < 64; y++) set(x, y, 0); const k = (x + s * 2) % 15, dx = Math.abs(k - 5); for (let y = 0; y < 5; y++) if (dx <= 4 - y) set(x, 57 + y, 4); if (k > 10 && k < 14) set(x, 59, 3); }
    const C = [[34, 26, 28], [255, 58, 44], [42, 226, 140], [255, 178, 58], [255, 74, 54], [92, 70, 60]], bl = Math.floor(t * 50 + 1e-6);
    // serong: petak mengecil ke kiri
    const P = (x: number, y: number) => { const u = x / GX, sc = 0.62 + 0.72 * u * u + 0.12 * u; return [-60 + (W + 160) * (0.52 * u + 0.48 * u * u) / 1.0, 480 + (y - GY * 0.5) * 17.2 * sc, 6.6 * sc]; };
    for (let y = 0; y < GY; y++) for (let x = 0; x < GX; x++) { const i = y * GX + x; let c = px[i]; const [X, Y, R] = P(x + 0.5, y + 0.5); if (X < -20 || X > W + 20 || Y < -20 || Y > H + 20) continue; if (c && FAULT.includes(i) && (bl + i) % 5 < 2) c = 0; const k = JIT[i];
      if (c && c < 5) { g.fillStyle = `rgba(${C[c].join(',')},.2)`; g.beginPath(); g.arc(X, Y, R * 1.55, 0, 7); g.fill(); }
      g.fillStyle = `rgb(${C[c].map((v) => Math.round(v * k)).join(',')})`; g.beginPath(); g.arc(X, Y, R * 0.82, 0, 7); g.fill();
      if (c && c < 5) { g.fillStyle = 'rgba(255,240,225,.62)'; g.beginPath(); g.arc(X, Y, R * 0.34, 0, 7); g.fill(); } }
    const sh = g.createLinearGradient(0, 0, W, 0); sh.addColorStop(0, 'rgba(4,4,8,.72)'); sh.addColorStop(0.35, 'rgba(4,4,8,.1)'); sh.addColorStop(1, 'rgba(4,4,8,0)'); g.fillStyle = sh; g.fillRect(0, 0, W, H);
  }, [t]);
  return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
