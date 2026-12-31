import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Pixel art 16 warna (320×180): jengkaut ladang mengaut kompos dari longgokan, berundur dan menuang ke dalam treler. */
const GW = 320, GH = 180;
const C = {sky: '#5fb7d9', sky2: '#8fd3e2', sky3: '#c6ecdf', cl: '#ffffff', cl2: '#d5eef2', h1: '#5a9e8a', h2: '#3f7f6c', g1: '#7cc04e', g2: '#58a03c', g3: '#3d7a33', br: '#8a5a34', br2: '#6a4028', br3: '#4a2a20', ye: '#ffc93c', ye2: '#e08c1c', dk: '#2a2433', gy: '#a7b0bd', rd: '#d9473a', rd2: '#a32c33'};
const ss = (x: number) => { const v = Math.min(1, Math.max(0, x)); return v * v * (3 - 2 * v); };
const rr = mulberry32(270);
const DOT = Array.from({length: 240}, () => [rr(), rr(), rr()]);

const draw = (c: CanvasRenderingContext2D, t: number) => {
  const R = (x: number, y: number, w: number, h: number, f: string) => { c.fillStyle = f; c.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
  const disc = (x: number, y: number, r: number, f: string) => { for (let j = -r; j <= r; j++) { const w = Math.floor(Math.sqrt(r * r - j * j + r * 0.6)); R(x - w, y + j, w * 2 + 1, 1, f); } };
  const line = (x0: number, y0: number, x1: number, y1: number, w: number, f: string) => { const n = Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0))); for (let i = 0; i <= n; i++) R(x0 + ((x1 - x0) * i) / n - w / 2, y0 + ((y1 - y0) * i) / n - w / 2, w, w, f); };
  R(0, 0, GW, 60, C.sky); R(0, 60, GW, 30, C.sky2); R(0, 90, GW, 40, C.sky3);
  for (let x = 0; x < GW; x += 4) { R(x, 58, 2, 2, C.sky2); R(x + 2, 60, 2, 2, C.sky); R(x, 88, 2, 2, C.sky3); R(x + 2, 90, 2, 2, C.sky2); }
  const cloud = (x: number, y: number, k: number) => { const X = ((x + t * k * (GW + 80)) % (GW + 80)) - 60; R(X, y + 6, 48, 6, C.cl2); R(X + 4, y + 2, 40, 7, C.cl); R(X + 11, y - 3, 16, 6, C.cl); R(X + 28, y - 1, 10, 5, C.cl); };
  cloud(30, 22, 1); cloud(180, 38, 1); cloud(290, 14, 1);
  for (let x = 0; x < GW; x++) { const h = Math.round(14 + 9 * Math.sin(x / 31) + 5 * Math.sin(x / 13 + 1)); R(x, 124 - h, 1, h, C.h1); const g = Math.round(6 + 6 * Math.sin(x / 22 + 2)); R(x, 126 - g, 1, g, C.h2); }
  // bangsal
  R(18, 88, 52, 36, C.rd); for (let i = 0; i < 14; i++) R(18 - 3 + i * 2, 87 - i, 58 - i * 4, 1, i < 2 ? C.cl : C.rd2); R(36, 102, 16, 22, C.cl); R(38, 104, 12, 20, C.rd2); line(38, 104, 49, 123, 1, C.cl); line(49, 104, 38, 123, 1, C.cl); for (let x = 22; x < 70; x += 6) R(x, 88, 1, 14, C.rd2);
  R(76, 78, 14, 46, C.gy); R(76, 78, 4, 46, C.cl2); R(77, 75, 12, 3, C.gy); for (let y = 84; y < 124; y += 8) R(76, y, 14, 1, '#7d8797');
  // tanah
  R(0, 124, GW, 56, C.g1); R(0, 124, GW, 2, C.g2); R(0, 150, GW, 30, C.br); R(0, 148, GW, 3, C.g3);
  DOT.forEach(([a, b, d], i) => (i < 120 ? R(a * GW, 128 + b * 18, d > 0.5 ? 2 : 1, 1, i % 2 ? C.g2 : '#a4dc6a') : R(a * GW, 153 + b * 26, d > 0.6 ? 3 : 1, 1, i % 3 ? C.br2 : '#a87448')));
  for (let i = 0; i < 40; i++) { const s = Math.round(Math.sin(TAU * (t * 2 + i / 9))); R(i * 8 + 2, 146, 1, 3, C.g2); R(i * 8 + 2 + s, 144, 1, 2, C.g1); }
  // fasa: 0-.18 maju, .18-.3 kaut, .3-.46 angkat+undur, .46-.62 tuang, .62-.85 turun
  const p = (t + 0.3) % 1, fwd = ss(p / 0.18) * (1 - ss((p - 0.3) / 0.2)), lift = ss((p - 0.24) / 0.2) * (1 - ss((p - 0.68) / 0.22)), dump = ss((p - 0.5) / 0.07) * (1 - ss((p - 0.66) / 0.08)), full = p > 0.2 && p < 0.52 ? 1 : 0, left = full ? 1 : p < 0.62 && p > 0.5 ? 1 - ss((p - 0.52) / 0.09) : 0;
  const x = 150 + fwd * 30, bump = Math.round(Math.sin(TAU * t * 12) * 0.6);
  // treler di hadapan jengkaut (kanan jauh) dan longgokan
  const heap = (X: number, w: number, h: number) => { for (let i = 0; i < w; i++) { const hh = Math.round(h * Math.sin((i / (w - 1)) * Math.PI) ** 0.8 + ((i * 7) % 3)); R(X + i, 160 - hh, 1, hh, C.br2); if (hh > 3) { R(X + i, 160 - hh, 1, 2, '#a87448'); } } DOT.slice(0, 70).forEach(([a, b, d]) => { const i = a * w, hh = h * Math.sin((i / w) * Math.PI) ** 0.8; if (b * h < hh - 3) R(X + i, 159 - b * h, d > 0.5 ? 2 : 1, 1, d > 0.7 ? C.g2 : C.br3); }); };
  heap(238, 78, 34 - Math.round(4 * ss((p - 0.2) / 0.06) * (1 - ss((p - 0.9) / 0.1))));
  // wap kompos
  for (let i = 0; i < 6; i++) { const q = (t * 2 + i / 6) % 1; if (q > 0.08 && q < 0.92) R(256 + i * 8 + Math.sin(q * 9 + i) * 3, 122 - q * 34, q < 0.5 ? 2 : 3, q < 0.5 ? 3 : 2, q > 0.6 ? C.sky3 : C.cl); }
  const w = (X: number, r: number) => { disc(X, 160 - r, r, C.dk); disc(X, 160 - r, Math.round(r * 0.55), C.ye); disc(X, 160 - r, 2, C.ye2); const a = (x / r) * 1 + 0; for (let k = 0; k < 8; k++) { const q = a + (k * TAU) / 8; R(X + Math.cos(q) * (r - 1), 160 - r + Math.sin(q) * (r - 1), 2, 2, '#4b4358'); } for (let k = 0; k < 3; k++) { const q = a + (k * TAU) / 3; R(X + Math.cos(q) * r * 0.36, 160 - r + Math.sin(q) * r * 0.36, 1, 1, C.dk); } };
  // baldi: hujung lengan
  const sx = x + 12, sy = 128 + bump, ang = 0.62 - lift * 1.5, ex = sx + Math.cos(ang) * 44, ey = Math.min(151, sy + Math.sin(ang) * 40);
  const curl = -0.2 - lift * 0.5 + dump * 1.5 + (p > 0.2 && p < 0.3 ? -0.3 : 0);
  // ekzos
  for (let i = 0; i < 5; i++) { const q = (t * 6 + i / 5) % 1; if (q < 0.85) R(x + 3 - q * 14 + i, 98 - q * 24 + bump, 2 + q * 5, 2 + q * 4, q < 0.4 ? C.gy : C.cl2); }
  line(x + 4, 120 + bump, sx + (ex - sx) * 0.62, sy + (ey - sy) * 0.62 - 1, 3, C.gy); 
  R(x - 40, 128 + bump, 64, 16, C.ye2); R(x - 40, 122 + bump, 26, 14, C.ye); R(x - 40, 134 + bump, 62, 3, C.dk); R(x + 2, 116 + bump, 24, 20, C.ye); R(x + 2, 116 + bump, 24, 2, '#ffe58a'); R(x + 24, 122 + bump, 2, 3, C.cl); for (let i = 0; i < 4; i++) R(x + 8 + i * 4, 122 + bump, 2, 8, C.ye2);
  R(x - 22, 92 + bump, 24, 36, C.dk); R(x - 20, 95 + bump, 9, 18, C.sky2); R(x - 9, 95 + bump, 9, 24, C.sky2); R(x - 19, 96 + bump, 2, 12, C.cl); R(x - 7, 97 + bump, 2, 14, C.cl); R(x - 25, 89 + bump, 30, 4, C.ye); R(x + 4, 100 + bump, 3, 16, C.dk); R(x - 12, 86 + bump, 4, 3, Math.floor(t * 20) % 2 ? C.rd : '#ff8a5c');
  w(x - 27, 15); w(x + 16, 12);
  line(sx, sy, ex, ey, 5, C.dk); line(sx, sy, ex, ey, 3, C.ye); R(sx - 2, sy - 2, 4, 4, C.gy); 
  // baldi berputar: poligon piksel
  const B: [number, number][] = [[-2, -9], [-3, 7], [3, 11], [20, 10], [15, 6], [3, 4], [2, -9]], co = Math.cos(curl), si = Math.sin(curl), pt = (a: number, b: number): [number, number] => [ex + a * co - b * si, ey + a * si + b * co];
  if (left > 0.02) for (let i = 0; i < 60; i++) { const [a, b] = [DOT[i][0] * 15 + 2, 5 - DOT[i][1] * 13 * left * (1 - DOT[i][0] * 0.4)]; const [X, Y] = pt(a, b); R(X - 1, Y - 1, 3, 3, i % 4 ? C.br2 : i % 8 ? '#a87448' : C.g2); }
  for (let i = 0; i < B.length; i++) { const [a, b] = pt(...B[i]), [d, e] = pt(...B[(i + 1) % B.length]); line(a, b, d, e, 2, i > 1 && i < 4 ? C.gy : C.rd); }
  { const [a, b] = pt(0, 6), [d, e] = pt(16, 8); line(a, b, d, e, 3, C.rd); } R(ex - 2, ey - 2, 4, 4, C.gy);
  // tuang: butiran jatuh ke treler (di bawah titik tuang)
  const tx = 196;
  if (p > 0.51 && p < 0.68) for (let i = 0; i < 44; i++) { const q = (p - 0.51) / 0.17 - DOT[i][2] * 0.55; if (q > 0 && q < 0.42) { const [X, Y] = pt(17 - DOT[i][0] * 9, 4); const y = Y + (q / 0.42) ** 2 * (138 - Y); R(X + DOT[i][1] * 5 - 2, y, DOT[i][0] > 0.5 ? 2 : 3, 2, i % 3 ? C.br2 : '#a87448'); } }
  // treler
  const f2 = 3 + Math.round(6 * ss((p - 0.56) / 0.1) * (1 - ss((p - 0.93) / 0.07)) + (p < 0.0 ? 0 : 0));
  for (let i = 0; i < 40; i++) R(tx + 2 + i, 144 - f2 * Math.sin((i / 39) * Math.PI) - 1, 1, 8, i % 5 ? C.br2 : '#a87448');
  R(tx, 144, 44, 14, C.h2); R(tx, 144, 44, 2, '#7fc0a8'); for (let i = 0; i < 5; i++) R(tx + 3 + i * 10, 146, 1, 12, '#2b5c4e'); R(tx - 6, 156, 56, 2, C.dk); disc(tx + 12, 160, 6, C.dk); disc(tx + 12, 160, 2, C.gy); disc(tx + 33, 160, 6, C.dk); disc(tx + 33, 160, 2, C.gy);
};

export const F270PixelLoader: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const c = ref.current?.getContext('2d'); if (c) { c.clearRect(0, 0, GW, GH); draw(c, t); } }, [t]);
  return <AbsoluteFill style={{background: C.sky}}><canvas ref={ref} width={GW} height={GH} style={{width: W, height: H, imageRendering: 'pixelated'}} /></AbsoluteFill>;
};
