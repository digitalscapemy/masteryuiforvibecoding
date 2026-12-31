import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';
import {Ctx, mod1} from '../ramadan/M201CompassConstruct';

/** Kanvas piksel 384x216, dibesarkan tanpa pelicinan. */
export const Pix: React.FC<{draw: (g: Ctx, t: number) => void; w?: number; h?: number}> = ({draw, w = 384, h = 216}) => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, w, h); draw(g, t); });
  return <canvas ref={ref} width={w} height={h} style={{position: 'absolute', left: 0, top: 0, width: W, height: H, imageRendering: 'pixelated'}} />;
};
const b = (g: Ctx, c: string, x: number, y: number, w: number, h: number) => { g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
const BX = 196, BY = 28, CW = 27, CH = 30, NX = 5, NY = 5, r = mulberry32(17), STARS = Array.from({length: 70}, () => [Math.floor(r() * 384), Math.floor(r() * 120), 1 + Math.floor(r() * 3), r()]), CIT = Array.from({length: 22}, (_, i) => [i * 19 - 6, 60 + r() * 66, 12 + r() * 12]), LIT = Array.from({length: 500}, () => r());
const ORD = Array.from({length: NX * NY}, (_, i) => i).sort((p, q) => ((p * 7) % 25) - ((q * 7) % 25));
const parcel = (g: Ctx, x: number, y: number) => { b(g, '#c98a4b', x, y, 9, 7); b(g, '#e8b272', x, y, 9, 2); b(g, '#e8455a', x + 4, y, 1, 7); b(g, '#e8455a', x + 2, y - 2, 2, 2); b(g, '#e8455a', x + 5, y - 2, 2, 2); };
const draw = (g: Ctx, t: number) => {
  ['#1a1440', '#221a52', '#2d2165', '#3d2a78', '#573589', '#7a4295', '#a3549a', '#cf6f97'].forEach((c, i) => { b(g, c, 0, i * 24, 384, 24); if (i) for (let x = 0; x < 384; x += 2) { b(g, c, x + (i % 2), i * 24 - 1, 1, 1); b(g, c, (x * 2) % 384, i * 24 - 3, 1, 1); } });
  for (const [x, y, k, p] of STARS) if (wave(t, k, p) > -0.35) b(g, wave(t, k, p) > 0.5 ? '#fff' : '#b9a8f0', x, y, 1, 1);
  const mx = 74, my = 44; for (let y = -15; y <= 15; y++) for (let x = -15; x <= 15; x++) { if (x * x + y * y < 230 && (x - 7) ** 2 + (y + 5) ** 2 > 170) b(g, x + y > 6 ? '#ffd98a' : '#fff3c4', mx + x, my + y, 1, 1); }
  for (let q = 0; q < 2; q++) { const x = Math.round(mod1(t + q / 2) * 448) - 64, y = 74 + q * 22; b(g, '#8f5fae', x, y, 40, 4); b(g, '#8f5fae', x + 8, y - 3, 22, 3); b(g, '#b57fc4', x + 10, y - 3, 14, 1); }
  let li = 0; CIT.forEach(([x, h, w], i) => { const y = 190 - h; b(g, i % 2 ? '#2a1d55' : '#241849', x, y, w, h); for (let v = y + 5; v < 178; v += 6) for (let u = x + 2; u < x + w - 2; u += 4) { const l = LIT[li++ % 500]; if (l > 0.6) b(g, l > 0.86 && wave(t, 1, l * 9) < 0 ? '#4a3a80' : '#e9a45f', u, v, 2, 2); } });
  // pangsapuri
  b(g, '#160f33', BX - 5, BY - 7, NX * CW + 14, 172); b(g, '#d9785f', BX - 4, BY - 2, NX * CW + 8, 168); b(g, '#a94f55', BX + NX * CW - 4, BY - 2, 8, 168); b(g, '#f3a27c', BX - 4, BY - 2, 3, 168); b(g, '#7b3450', BX - 8, BY - 8, NX * CW + 16, 7); b(g, '#c25a5c', BX - 8, BY - 8, NX * CW + 16, 2);
  for (let y = BY + 2; y < 190; y += 4) for (let x = BX; x < BX + NX * CW; x += 9) b(g, '#c5664f', x + ((y >> 2) % 2) * 4, y, 4, 1);
  b(g, '#5a3a68', BX + 16, BY - 22, 18, 14); b(g, '#7c5488', BX + 16, BY - 22, 18, 3); b(g, '#3c2750', BX + 18, BY - 8, 2, 3); b(g, '#5a3a68', BX + 90, BY - 24, 2, 16); b(g, '#5a3a68', BX + 84, BY - 22, 14, 1); if (wave(t, 5) > 0) b(g, '#ff5a5a', BX + 90, BY - 26, 2, 2);
  for (let i = 0; i < NX * NY; i++) {
    const cx = i % NX, cy = Math.floor(i / NX), x = BX + 5 + cx * CW, y = BY + 5 + cy * CH, k = ORD.indexOf(i), a = 0.06 + k * 0.026, on = t > a && t < 0.8 + k * 0.007, pop = on ? Math.max(0, 3 - (t - a) * 160) : 0;
    b(g, '#6b2c48', x - 2, y - 2, 21, 20); b(g, on ? '#ffd66e' : '#33265f', x, y, 17, 16); b(g, on ? '#ffeeb0' : '#40317a', x, y, 17, 4); if (on) { b(g, i % 3 ? '#e46a6a' : '#5fc0b0', x, y, 3, 12); b(g, i % 3 ? '#e46a6a' : '#5fc0b0', x + 14, y, 3, 12); if (i % 4 === 1) { b(g, '#7a4a8a', x + 7, y, 1, 4); b(g, '#fff', x + 6, y + 4, 3, 2); } } else { b(g, '#564596', x + 11, y + 2, 1, 5); b(g, '#564596', x + 13, y + 2, 1, 3); }
    b(g, '#6b2c48', x + 8, y, 1, 16); b(g, '#f7c79a', x - 3, y + 16, 23, 3); b(g, '#8f4052', x - 3, y + 19, 23, 1); if (on) parcel(g, x + 4, y + 9 - pop);
  }
  // lif luaran
  const lx = BX - 26, ly = 150 - Math.round((0.5 - 0.5 * Math.cos(t * Math.PI * 4)) * 116); b(g, '#8f86c0', lx, BY - 6, 2, 184); b(g, '#8f86c0', lx + 17, BY - 6, 2, 184); for (let y = BY; y < 190; y += 8) { b(g, '#6a609c', lx + 2, y, 15, 1); } b(g, '#c9c2ea', lx - 2, BY - 9, 23, 4); b(g, '#d9d4f5', lx + 9, BY - 5, 1, ly - BY + 5); b(g, '#f4b942', lx - 2, ly, 23, 24); b(g, '#fff0b0', lx, ly + 2, 19, 15); parcel(g, lx + 1, ly + 13); parcel(g, lx + 10, ly + 13); parcel(g, lx + 5, ly + 6); b(g, '#c4872a', lx - 2, ly + 20, 23, 4);
  b(g, '#20153f', 0, 190, 384, 26); b(g, '#3a2860', 0, 190, 384, 2); for (let x = 0; x < 384; x += 24) b(g, '#e8c86a', x + 4, 205, 12, 1);
  for (const x of [24, 128, 356]) { b(g, '#120b2c', x, 150, 2, 40); b(g, '#120b2c', x - 4, 149, 10, 2); b(g, '#ffe9a0', x - 3, 151, 8, 3); g.globalAlpha = 0.14; for (let q = 0; q < 34; q += 2) b(g, '#ffe9a0', x - 4 - q / 3, 154 + q, 10 + q / 1.5, 2); g.globalAlpha = 1; }
  for (let i = 0; i < 6; i++) { const x = 40 + i * 14; b(g, '#2c6b6b', x + Math.round(wave(t, 1, i / 6)), 178 - (i % 2) * 3, 12, 12); b(g, '#46938a', x + 1 + Math.round(wave(t, 1, i / 6)), 178 - (i % 2) * 3, 7, 3); }
};
export const K209PixelFlats: React.FC = () => <AbsoluteFill style={{background: '#1a1440'}}><Pix draw={draw} /></AbsoluteFill>;
