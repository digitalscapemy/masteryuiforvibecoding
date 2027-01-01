import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** kapal selam piksel dan karang berbentuk 2028: kapal lalu, ikan, gelembung. */
const BIT: Record<string, string[]> = {2: ['01110', '11011', '00011', '00110', '01100', '11000', '11111'], 0: ['01110', '11011', '11011', '11011', '11011', '11011', '01110'], 8: ['01110', '11011', '11011', '01110', '11011', '11011', '01110']};
const Cv: React.FC<{d: (c: CanvasRenderingContext2D) => void}> = ({d}) => {
  const r = React.useRef<HTMLCanvasElement>(null);
  React.useLayoutEffect(() => {
    const c = r.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.save(); d(c); c.restore();
  });
  return <canvas ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />;
};
const rgb = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a: string, b: string, k: number) => { const p = rgb(a), q = rgb(b), z = Math.max(0, Math.min(1, k)); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * z).toString(16).padStart(2, '0')).join(''); };
const lit = (c: string, k: number) => (k > 0 ? mix(c, '#ffffff', k) : mix(c, '#000000', -k));
const md = (a: number, b = 1) => ((a % b) + b) % b;
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
/** n set nombor rawak tetap. */
const rnd = (seed: number, n: number, k = 6) => { const r = mulberry32(seed); return rep(n, () => rep(k, () => r())); };
const P = 10, CR = ['#ff6f61', '#ff9a76', '#f2558a', '#ffc857'], F = rnd(5, 9, 5), BB = rnd(6, 40, 4);
const cell: [number, number, number, number][] = []; ['2', '0', '2', '8'].forEach((d, j) => BIT[d].forEach((r, y) => [...r].forEach((b, x) => { if (b === '1') for (let u = 0; u < 5; u++) for (let v = 0; v < 5; v++) cell.push([34 + j * 32 + x * 5 + u, 52 + y * 5 + v, j, (u * 7 + v * 5 + x * 3 + y * 11) % 10]); })));

export const N0906PixelReefYear: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill style={{background: '#06385a'}}>
      <Cv d={(c) => {
const px = (x: number, y: number, w: number, h: number, k: string) => { c.fillStyle = k; c.fillRect(Math.round(x) * P, Math.round(y) * P, w * P, h * P); };
['#1aa7c4', '#1391b5', '#0f7aa3', '#0b638d', '#094f78', '#073e63', '#06304f'].forEach((k, i) => px(0, i * 14, 192, 15, k));
for (let i = 0; i < 7; i++) { const x = 20 + i * 28 + Math.round(3 * wave(t, 1, i * 0.2)); for (let y = 0; y < 60; y += 2) { c.fillStyle = `rgba(190,250,255,${0.16 * (1 - y / 60)})`; c.fillRect((x - Math.floor(y / 4)) * P, y * P, (5 + (i % 3)) * P, 2 * P); } }
for (let x = 0; x < 192; x++) { const h = Math.round(11 + 3 * Math.sin(x / 9) + 2 * Math.sin(x / 4 + 1)); px(x, 108 - h, 1, h, '#c9a66b'); px(x, 108 - h, 1, 1, '#ecd08f'); if ((x * 7) % 11 < 2) px(x, 108 - h + 4, 1, 1, '#a88450'); }
for (let i = 0; i < 26; i++) { const x = (i * 37) % 192; if (x > 30 && x < 164 && i % 4) continue; for (let y = 0; y < 14 + (i * 5) % 16; y++) px(x + Math.round(1.6 * Math.sin(y * 0.35 + TAU * (t * 2 + i * 0.1)) * (y / 16)), 100 - y, 2, 1, y % 4 ? '#1f8f5f' : '#3cc47c'); }
for (const [x, y, j, k] of cell) { const e = k < 2 && md(t * 4 + k * 0.5 + x * 0.1) < 0.4; px(x + 1, y + 1, 1, 1, '#053049'); px(x, y, 1, 1, e ? '#fff1d6' : k > 7 ? lit(CR[j], 0.35) : k > 5 ? lit(CR[j], -0.2) : CR[j]); }
for (const f of F) { const d = f[2] > 0.5 ? 1 : -1, x = d * (md(f[0] + t * (1 + Math.floor(f[3] * 2))) * 212 - 10), X = d > 0 ? x : 192 + x, y = 12 + f[1] * 34 + Math.round(wave(t, 3, f[4])), k = ['#ffd84d', '#ff8b3d', '#b7f5ff'][Math.floor(f[4] * 3)], w = Math.floor(t * 20) % 2; px(X, y, 5, 3, k); px(X + (d > 0 ? 5 : -1), y + 1, 1, 1, k); px(X + (d > 0 ? -1 - w : 5), y - 1, 1 + w, 5, k); px(X + (d > 0 ? 3 : 1), y + 1, 1, 1, '#06304f'); }
const sx = md(t + 0.35) * 250 - 40, sy = 22 + Math.round(2 * wave(t, 2)); px(sx + 3, sy, 26, 2, '#ffc93c'); px(sx + 1, sy + 2, 30, 8, '#f9b416'); px(sx + 3, sy + 10, 26, 2, '#d98e0c'); px(sx + 12, sy - 5, 9, 5, '#f9b416'); px(sx + 15, sy - 9, 2, 4, '#d98e0c'); px(sx + 15, sy - 9, 5, 1, '#d98e0c'); [6, 13, 20].forEach((q) => { px(sx + q, sy + 3, 5, 5, '#8a5a08'); px(sx + q + 1, sy + 4, 3, 3, '#aef2ff'); }); const r = Math.floor(t * 40) % 2; px(sx - 2, sy + 2 + r * 2, 2, 8 - r * 4, '#5b6b78'); px(sx + 31, sy + 5, 4, 2, '#fff6c2');
for (const b of BB) { const y = 104 - md(b[1] + t * (1 + Math.floor(b[2] * 2))) * 112; c.fillStyle = 'rgba(214,250,255,.75)'; c.fillRect(Math.round(b[0] * 192 + Math.sin(y * 0.3)) * P, Math.round(y) * P, P, P); }
      }} />
    </AbsoluteFill>
  );
};
