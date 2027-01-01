import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const al = (h: string, a: number) => `rgba(${RGB(h).join(',')},${clamp(a)})`;
const fill = (c: any, f: any) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const paint = (c: any, f?: any, s?: any, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const poly = (c: any, p: any[], f?: any, s?: any, w?: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); paint(c, f, s, w); };
const line = (c: any, p: any[], s: any, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); paint(c, null, s, w); };
const circ = (c: any, x: number, y: number, r: number, f?: any, s?: any, w?: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); paint(c, f, s, w); };
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const rr = (c: any, x: number, y: number, w: number, h: number, r: number, f?: any, s?: any, lw?: number) => { c.beginPath(); c.roundRect(x, y, w, h, r); paint(c, f, s, lw); };
const at = (c: any, x: number, y: number, r: number, s: any, fn: () => void) => { c.save(); c.translate(x, y); if (r) c.rotate(r); if (Array.isArray(s)) c.scale(s[0], s[1]); else if (s !== 1) c.scale(s, s); fn(); c.restore(); };
const hills = (c: any, y: number, amp: number, n: number, ph: number, f: any, seed = 1, base = H) => { const r = mulberry32(seed), a = r() * 6, b = r() * 6; c.beginPath(); c.moveTo(0, base); for (let x = 0; x <= W; x += 12) c.lineTo(x, y + amp * (Math.sin((x / W) * TAU * n + a + ph) * 0.6 + Math.sin((x / W) * TAU * (n * 2 + 1) + b + ph * 2) * 0.4)); c.lineTo(W, base); c.closePath(); paint(c, f); };
const star = (x: number, y: number, n: number, R: number, q: number, a = 0) => Array.from({length: n * 2}, (_, i) => { const r = i % 2 ? q : R, u = a + (i * Math.PI) / n; return [x + Math.cos(u) * r, y + Math.sin(u) * r]; });
const ngon = (x: number, y: number, n: number, R: number, a = 0) => Array.from({length: n}, (_, i) => [x + Math.cos(a + (i * TAU) / n) * R, y + Math.sin(a + (i * TAU) / n) * R]);
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** kereta api mainan membawa blok bentuk; gerabak bergerak, roda berputar. Teknik: flat vektor. */
const SH = (c: any, k: number, s: number, h: string) => { if (k === 0) circ(c, 0, 0, s, h); else if (k === 1) poly(c, ngon(0, s * 0.15, 3, s * 1.2, -Math.PI / 2), h); else if (k === 2) rr(c, -s * 0.85, -s * 0.85, s * 1.7, s * 1.7, 6, h); else if (k === 3) { c.beginPath(); c.arc(0, s * 0.4, s, Math.PI, 0); paint(c, h); } else if (k === 4) poly(c, star(0, 0, 4, s * 1.15, s * 0.45, 0.785), h); else { circ(c, 0, 0, s * 0.8, null, h, s * 0.42); } };
const BG = (c: any) => { fill(c, '#f5c64b'); circ(c, 420, 330, 150, '#fbe08c'); circ(c, 420, 330, 100, '#fff3c6'); };
const DR = (c: any, t: number) => {
  const r = mulberry32(9);
  [[620, '#eaa93a', 3, 1, 80], [700, '#de8a35', 2, 1, 120]].forEach(([y, h, n, v, a]: any, l) => { hills(c, y, a * 0.5, n, t * TAU * v * n * 0, h, l + 3); });
  // bukit perenggan: bar teks tanpa huruf, bergerak 1 tempoh
  for (let l = 0; l < 2; l++) { const P = 960, o = t * P * (l + 1); for (let i = -1; i < 3; i++) for (let j = 0; j < 7; j++) { const q = mulberry32(j * 7 + l * 50 + 1), w = 180 + q() * 520 - (6 - j) * 26, x = i * P - (o % P) + 200 + l * 260 + q() * 60; rr(c, x - w / 2, 560 + l * 130 + j * 36, w, 22, 11, l ? '#c9542f' : '#e07a34'); } }
  c.fillStyle = '#2b3a67'; c.fillRect(0, 872, W, 220); c.fillStyle = '#1f2a4d'; c.fillRect(0, 900, W, 200);
  for (let i = -1; i < 26; i++) rr(c, i * 80 - ((t * 1280) % 80), 872, 44, 16, 4, '#8a5a3a'); rr(c, -10, 860, W + 20, 12, 3, '#dfe6f2');
  const bob = (i: number) => 3 * wave(t, 8, i * 0.17), COL = ['#d8452f', '#2f6fb0', '#f3efe2', '#2b3a67', '#3f9a7e'];
  const wheel = (x: number, y: number, R: number) => at(c, x, y, (t * 1280 * Math.round((R * TAU * 16) / 1280 * 1) * 0) + t * TAU * 4, 1, () => { circ(c, 0, 0, R, '#1d2440'); circ(c, 0, 0, R * 0.72, '#f3efe2'); for (let k = 0; k < 6; k++) { c.rotate(TAU / 6); rr(c, -4, 0, 8, R * 0.72, 2, '#d8452f'); } circ(c, 0, 0, R * 0.22, '#1d2440'); });
  for (let i = 0; i < 5; i++) { const x = 60 + i * 262, y = 826 + bob(i); rr(c, x + 218, y - 26, 60, 12, 4, '#1d2440'); rr(c, x, y - 70, 226, 74, 12, COL[i]); rr(c, x, y - 70, 226, 16, 8, al('#ffffff', 0.25)); for (let k = 0; k < 2; k++) at(c, x + 60 + k * 106, y - 118, 0.05 * wave(t, 2, i * 0.3 + k * 0.4), 1, () => { rr(c, -46, -46, 92, 94, 14, k ? '#f3efe2' : '#fbe08c'); SH(c, (i * 2 + k) % 6, 26, COL[(i + k + 1) % 5 === 2 ? 0 : (i + k + 1) % 5]); }); wheel(x + 52, y + 8, 30); wheel(x + 174, y + 8, 30); }
  const X = 1375, y = 826 + bob(6); rr(c, X, y - 170, 130, 176, 14, '#d8452f'); rr(c, X - 14, y - 190, 158, 26, 10, '#2b3a67'); rr(c, X + 26, y - 142, 78, 62, 10, '#bfe3ee'); rr(c, X + 120, y - 104, 220, 110, 26, '#2f6fb0'); rr(c, X + 180, y - 104, 16, 110, 2, '#fbe08c'); rr(c, X + 262, y - 104, 16, 110, 2, '#fbe08c'); rr(c, X + 278, y - 176, 34, 76, 6, '#1d2440'); rr(c, X + 266, y - 192, 58, 22, 8, '#1d2440'); poly(c, [[X + 330, y - 30], [X + 392, y + 42], [X + 318, y + 42]], '#f3efe2'); circ(c, X + 344, y - 70, 15, '#fff3c6'); wheel(X + 66, y - 8, 46); wheel(X + 190, y + 8, 30); wheel(X + 276, y + 8, 30);
  const A = TAU * 4 * t; line(c, [[X + 66 + Math.cos(A) * 24, y - 8 + Math.sin(A) * 24], [X + 276 + Math.cos(A) * 14, y + 8 + Math.sin(A) * 14]], '#1d2440', 9);
  for (let i = 0; i < 9; i++) { const u = fr(t * 2 + i / 9); at(c, X + 295 - u * 620, y - 210 - u * 170 - 20 * Math.sin(u * 6), u * 1.5, Math.sin(u * Math.PI) * (0.6 + u), () => SH(c, i % 6, 30, '#fff7df')); }
};
export const Z0403SymbolTrain: React.FC = () => <Scene bg={BG} draw={DR} />;
