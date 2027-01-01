import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, mulberry32, pulse, useT, wave} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const mix = (a: string, b: string, k: number) => { const p = RGB(a), q = RGB(b), j = clamp(k); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * j).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${RGB(h).join(',')},${clamp(a)})`;
const kf = (t: number, k: number[][]) => { const x = fr(t); let i = k.length - 1; for (let j = 0; j < k.length; j++) if (x >= k[j][0]) i = j; if (x < k[0][0]) i = k.length - 1; const a = k[i], b = k[(i + 1) % k.length], s = fr(b[0] - a[0]) || 1, u = fr(x - a[0]) / s; return a[1] + (b[1] - a[1]) * u * u * (3 - 2 * u); };
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** lif di perpustakaan tinggi; lif naik turun, lampu berkelip. Teknik: pixel art. */
const S = 12, GW = 160, GH = 90, C1 = ['#f2a541', '#e0563f', '#3fb27f', '#4f8fd8', '#f2e2b0', '#b05fc0'];
const px = (c: any, x: number, y: number, w: number, h: number, k: string) => { c.fillStyle = k; c.fillRect(Math.round(x) * S, Math.round(y) * S, Math.round(w) * S, Math.round(h) * S); };
const BG = (c: any) => {
  px(c, 0, 0, GW, GH, '#231942'); for (let y = 0; y < GH; y += 6) for (let x = (y / 6) % 2 ? -5 : 0; x < GW; x += 10) px(c, x, y, 9, 5, '#2b1f50');
  for (let col = 0; col < 2; col++) { const X = col ? 64 : 8, n = 44; px(c, X - 2, 2, n + 4, 84, '#5a3423'); px(c, X, 4, n, 80, '#3a2030'); const r = mulberry32(col * 9 + 4); for (let j = 0; j < 5; j++) { const y = 18 + j * 16; px(c, X, y, n, 2, '#7d4c30'); let x = X + 1; while (x < X + n - 2) { const w = 1 + Math.floor(r() * 3), h = 7 + Math.floor(r() * 5); if (r() > 0.13) { const k = C1[Math.floor(r() * 6)]; px(c, x, y - h, w, h, k); if (h > 8) px(c, x, y - h + 2, w, 1, '#fff2c8'); } x += w; } } }
  px(c, 0, 86, GW, 4, '#4a2a4f'); for (let x = 0; x < GW; x += 8) px(c, x, 86, 4, 1, '#6b3f70'); px(c, 116, 50, 32, 36, '#1a1232'); px(c, 118, 52, 28, 34, '#36518a'); px(c, 131, 52, 2, 34, '#1a1232'); px(c, 118, 68, 28, 2, '#1a1232'); for (let i = 0; i < 12; i++) { const q = mulberry32(i + 3); px(c, 118 + q() * 27, 52 + q() * 14, 1, 1, '#fff2c8'); }
};
const DR = (c: any, t: number) => {
  const y = Math.round(kf(t, [[0, 66], [0.1, 66], [0.22, 34], [0.34, 34], [0.44, 2], [0.56, 2], [0.72, 50], [0.84, 50], [0.94, 66]])), X = 53;
  px(c, 53, 0, 1, 86, '#8d7bb5'); px(c, 61, 0, 1, 86, '#8d7bb5'); px(c, 57, 0, 1, y, '#d8cdf0'); for (let k = 0; k < 15; k++) px(c, 54 + (k % 2 ? 6 : 0), (k * 6 + Math.round(t * 90)) % 90, 1, 2, '#c9a23a');
  px(c, X, y, 10, 18, '#f2a541'); px(c, X + 1, y + 2, 8, 14, '#5e3a1e'); px(c, X + 1, y + 2, 8, 3, '#ffe9a8'); px(c, X + 2, y + 5, 6, 7, mix('#ffcf6b', '#fff2c8', 0.5 + 0.5 * wave(t, 6))); px(c, X + 3, y + 10, 4, 6, '#7fd6e0'); px(c, X + 3, y + 7, 4, 3, '#dff6f8'); px(c, X + 4, y + 8, 1, 1, '#231942'); px(c, X + 6, y + 8, 1, 1, '#231942'); px(c, X + 4, y + 6, 1, 1, '#e0563f'); px(c, X - 1, y - 1, 12, 1, '#ffe9a8'); px(c, X - 1, y + 18, 12, 1, '#8a5a1e');
  // lengan keluar semasa berhenti, buku bercahaya
  const a = [0.05, 0.28, 0.5, 0.78].reduce((m, q) => Math.max(m, pulse(t, q, 0.04)), 0), d = t < 0.16 || (t > 0.4 && t < 0.64) ? 1 : -1, L = Math.round(a * 11); if (L) { px(c, d > 0 ? X + 10 : X - L, y + 11, L, 1, '#dff6f8'); px(c, d > 0 ? X + 9 + L : X - L - 2, y + 8, 3, 5, '#fff2c8'); px(c, d > 0 ? X + 9 + L : X - L - 2, y + 10, 3, 1, '#e0563f'); }
  for (let i = 0; i < 26; i++) { const r = mulberry32(i + 31), q = Math.floor(fr(t * 2 + r()) * 8); if (q < 3) { const x = [8, 64][i % 2] + Math.floor(r() * 43), yy = 7 + Math.floor(r() * 5) * 16 + 4; px(c, x, yy, 1, 1, ['#fff2c8', '#ffffff', '#ffe08a'][q]); if (q === 1) { px(c, x - 1, yy, 3, 1, al('#fff2c8', 0.5)); px(c, x, yy - 1, 1, 3, al('#fff2c8', 0.5)); } } }
  for (const [x, k] of [[30, 0], [86, 0.5]]) { const g = Math.round(2 + wave(t, 4, k)); for (let q = 5; q > 0; q--) px(c, x - q * 2 - g, 1, q * 4 + g * 2, 5 - q + 3, al('#ffcf6b', 0.09)); px(c, x - 2, 0, 4, 3, '#ffcf6b'); px(c, x - 1, 3, 2, 1, '#fff2c8'); }
  // kucing di tingkap
  const tl = Math.round(1.4 * wave(t, 3)); px(c, 120, 81, 9, 5, '#120c24'); px(c, 127, 77, 5, 5, '#120c24'); px(c, 127, 75, 1, 2, '#120c24'); px(c, 131, 75, 1, 2, '#120c24'); px(c, 117 + 0, 78 + tl, 1, 5 - tl, '#120c24'); px(c, 118, 83, 2, 1, '#120c24'); if (fr(t * 3) > 0.08) { px(c, 128, 79, 1, 1, '#3fe08f'); px(c, 130, 79, 1, 1, '#3fe08f'); }
};
export const Z0422ShelfElevator: React.FC = () => <Scene bg={BG} draw={DR} />;
