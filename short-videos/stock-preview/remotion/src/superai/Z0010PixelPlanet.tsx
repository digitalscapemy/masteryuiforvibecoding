import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Planet kecil ditumbuhi pokok pertama: planet berputar, pokok tumbuh. Teknik: pixel art. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const os = (t: number, k = 1, ph = 0) => 0.5 - 0.5 * Math.cos(TAU * (k * t + ph));
const fr = (x: number) => ((x % 1) + 1) % 1;
const Z = 10, GW = 192, GH = 108, r7 = mulberry32(77), SS = A(90, () => [Math.floor(r7() * GW), Math.floor(r7() * GH), r7()]);
const land = (a: number, b: number) => Math.sin(a * 2 + 1) * Math.cos(b * 3) + Math.sin(a * 5 + b * 4) * 0.5 + Math.cos(a * 3 - b * 6) * 0.45 + Math.sin(a * 9) * 0.18;

const draw = (c: Ctx, t: number) => {
  const px = (x: number, y: number, k: string, w = 1, h = 1) => { c.fillStyle = k; c.fillRect(Math.round(x) * Z, Math.round(y) * Z, w * Z, h * Z); };
  ['#241a4a', '#3a2464', '#57307a', '#7d3f8c', '#ad5596', '#dd7a9c'].forEach((k, i) => { px(0, i * 18, k, GW, 18); if (i) for (let x = 0; x < GW; x += 2) px(x + (i % 2), i * 18 - 1, k); });
  const st = Math.floor(t * 40);
  for (const s of SS) if ((st + Math.floor(s[2] * 40)) % 20 > 4) px(s[0], s[1] * 0.72, s[2] > 0.7 ? '#ffe9a8' : '#c9b8ff');
  const CX = 66, CY = 66, RR = 31, sp = (Math.floor(t * 120) / 120) * TAU;
  for (let y = -RR - 3; y <= RR + 3; y++) for (let x = -RR - 3; x <= RR + 3; x++) { const d = Math.hypot(x, y); if (d > RR + 0.3) { if (d < RR + 2.6 && (x + y) % 2 === 0) px(CX + x, CY + y, '#a7d8ff'); continue; } const nx = x / (RR + 0.5), ny = y / (RR + 0.5), nz = Math.sqrt(Math.max(0, 1 - nx * nx - ny * ny)), lo = Math.atan2(nx, nz) + sp, la = Math.asin(ny), v = land(lo, la), li = -nx * 0.55 - ny * 0.6 + nz * 0.6 + ((x + y) % 2 ? 0.06 : -0.06), s = li > 0.55 ? 0 : li > 0.12 ? 1 : 2; const k = Math.abs(la) > 1.18 ? ['#ffffff', '#cfe2ff', '#8fa3dd'] : v > 0.75 ? ['#f2d28a', '#cf9a5c', '#7d5a58'] : v > 0.16 ? ['#8fe05a', '#4fae4e', '#2b6b56'] : v > 0.05 ? ['#ffe6a0', '#dcb87c', '#8a6f78'] : ['#4fb4f2', '#2f7fd0', '#274a92']; px(CX + x, CY + y, k[s]); }
  for (let i = 0; i < 9; i++) { const a = (i / 9) * TAU + sp, z = Math.cos(a), x = Math.sin(a) * 39; if (z > 0 || Math.abs(x) > 31) { px(CX + x - 3, CY - 12 + (i % 3) * 11, '#ffffff', 7, 2); px(CX + x - 1, CY - 13 + (i % 3) * 11, '#ffffff', 4, 1); } }
  const g = Math.floor(os(t) * 9.99), TX = CX, TY = CY - RR; px(TX - 4, TY - 0, '#4fae4e', 10, 2); for (let i = 0; i < 4 + g * 1.4; i++) px(TX, TY - 1 - i, i % 3 ? '#8a5334' : '#6d3d2b', 2, 1);
  const hy = TY - 5 - Math.round(g * 1.4), rc = 1.2 + g * 1.05; for (let y = -12; y <= 12; y++) for (let x = -13; x <= 13; x++) { const d = Math.hypot(x * 0.9, y * 1.1) + ((x * 7 + y * 13) % 5) * 0.16; if (d < rc) px(TX + x + 0.5, hy - rc * 0.55 + y, x + y < -rc * 0.5 ? '#ffb3cf' : x + y < rc * 0.45 ? '#f0709c' : '#b5457f'); }
  for (let i = 0; i < 5; i++) { const u = fr(t * 2 + i / 5); if (g > 5) px(TX + 6 + Math.sin(u * 7 + i) * 5 + i * 2, hy + u * 16, '#ffb3cf'); }
  const ma = (Math.floor(t * 100) / 100) * TAU, mx1 = CX + Math.cos(ma) * 56, my = CY + Math.sin(ma) * 15; if (Math.sin(ma) > 0 || Math.abs(mx1 - CX) > RR) for (let y = -4; y <= 4; y++) for (let x = -4; x <= 4; x++) if (Math.hypot(x, y) < 4.4) px(mx1 + x, my + y, x + y < -1 ? '#fff3cf' : '#d3b6b0');
};

export const Z0010PixelPlanet: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
