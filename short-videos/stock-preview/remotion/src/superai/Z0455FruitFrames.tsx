import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, useT, wave} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const ss = (a: number, b: number, x: number) => { const k = clamp((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const al = (h: string, a: number) => `rgba(${RGB(h).join(',')},${clamp(a)})`;
const fill = (c: any, f: any) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const paint = (c: any, f?: any, s?: any, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const poly = (c: any, p: any[], f?: any, s?: any, w?: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); paint(c, f, s, w); };
const line = (c: any, p: any[], s: any, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); paint(c, null, s, w); };
const circ = (c: any, x: number, y: number, r: number, f?: any, s?: any, w?: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); paint(c, f, s, w); };
const ell = (c: any, x: number, y: number, rx: number, ry: number, a = 0, f?: any, s?: any, w?: number) => { c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), a, 0, TAU); paint(c, f, s, w); };
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const rr = (c: any, x: number, y: number, w: number, h: number, r: number, f?: any, s?: any, lw?: number) => { c.beginPath(); c.roundRect(x, y, w, h, r); paint(c, f, s, lw); };
const path = (c: any, d: string, f?: any, s?: any, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const at = (c: any, x: number, y: number, r: number, s: any, fn: () => void) => { c.save(); c.translate(x, y); if (r) c.rotate(r); if (Array.isArray(s)) c.scale(s[0], s[1]); else if (s !== 1) c.scale(s, s); fn(); c.restore(); };
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** kotak pengesanan mengikuti buah atas tali sawat; buah bergerak, kotak mengunci. Teknik: flat vektor. */
const fruit = (c: any, k: number) => { if (k === 0) { circ(c, 0, 0, 62, '#f58a2a'); circ(c, -18, -20, 20, al('#ffffff', 0.25)); path(c, 'M0 -60 q26 -40 60 -26 q-16 34 -60 26Z', '#3f9a5a'); } else if (k === 1) { path(c, 'M0 -44 C-40 -76 -84 -30 -62 24 C-48 62 -20 70 0 58 C20 70 48 62 62 24 C84 -30 40 -76 0 -44Z', '#e0403a'); rr(c, -4, -76, 8, 34, 4, '#6a4028'); ell(c, -30, -14, 12, 24, 0.4, al('#ffffff', 0.35)); } else if (k === 2) { path(c, 'M-78 -14 Q-60 56 20 54 Q70 50 84 -4 Q60 26 10 20 Q-44 12 -62 -40 Z', '#f6cf3a'); path(c, 'M-78 -14 L-62 -40 L-74 -50 L-88 -24Z', '#6a4a20'); } else if (k === 3) { ell(c, 0, 6, 54, 66, 0, '#8fc43f'); ell(c, 0, 12, 38, 48, 0, '#e8f0b0'); circ(c, 0, 24, 22, '#8a5230'); circ(c, -7, 17, 7, '#c98a5a'); } else { for (let i = 0; i < 9; i++) circ(c, [-36, 0, 36, -18, 18, -36 + 18, 18, 0, 0][i], [-26, -30, -26, 2, 2, 2, 2, 32, 56][i], 21, i % 2 ? '#7a3f9a' : '#8f55b0'); path(c, 'M0 -46 q4 -24 20 -34', null, '#6a4028', 7); } };
const FC = ['#1f7a5a', '#1f7a5a', '#1f7a5a', '#1f7a5a', '#1f7a5a'];
const BG = (c: any) => { fill(c, '#bfe8d8'); c.fillStyle = '#a8dcc8'; for (let i = 0; i < 9; i++) c.fillRect(i * 230 + 40, 0, 120, 760); c.fillStyle = '#8fcbb4'; c.fillRect(0, 730, W, 40); c.fillStyle = '#eaf7f0'; c.fillRect(0, 900, W, 180); for (const x of [250, 960, 1670]) { rr(c, x - 24, 790, 48, 250, 6, '#35566a'); rr(c, x - 70, 1020, 140, 24, 8, '#28424f'); } };
const DR = (c: any, t: number) => {
  rr(c, -40, 740, W + 80, 84, 42, '#28424f'); rr(c, -40, 752, W + 80, 18, 9, '#3f6478'); for (let i = 0; i < 17; i++) { const x = i * 120 + 20; circ(c, x, 790, 22, '#8fb0bc'); at(c, x, 790, TAU * t * 8, 1, () => { rr(c, -18, -4, 36, 8, 2, '#35566a'); rr(c, -4, -18, 8, 36, 2, '#35566a'); }); } for (let i = 0; i < 34; i++) rr(c, i * 64 - 64 + ((t * W) % 64) * 1, 740, 30, 10, 3, '#5f8698');
  // gantri kamera
  rr(c, 830, 120, 260, 30, 8, '#35566a'); for (const x of [840, 1060]) rr(c, x, 120, 20, 630, 4, '#35566a'); rr(c, 890, 140, 140, 96, 18, '#f58a2a'); circ(c, 960, 232, 38, '#28424f'); circ(c, 960, 236, 24, '#7fd8f0'); circ(c, 952, 228, 8, '#ffffff'); poly(c, [[930, 262], [990, 262], [1130, 740], [790, 740]], al('#ffffff', 0.24 + 0.08 * wave(t, 8)));
  for (let i = 0; i < 9; i++) { const u = fr(t + i / 9), x = -140 + u * (W + 280), k = (i * 2) % 5, y = 672 + 0 * k, d = x - 960, f = ss(-300, -40, d), sz = 1; ell(c, x, 738, 66, 9, 0, al('#16303a', 0.35)); at(c, x, k === 4 ? 674 : k === 2 ? 690 : 676, 0, sz, () => fruit(c, k)); if (f > 0.01) { const h = lerp(150, 92, f), col = k === 1 || k === 3 ? '#e0403a' : '#1f9a6a', al_ = Math.min(1, f * 1.5); c.globalAlpha = al_; const q = 30; for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) line(c, [[x + a * h, 672 + b * h - b * q], [x + a * h, 672 + b * h], [x + a * h - a * q, 672 + b * h]], col, 9); if (f > 0.9) { rr(c, x - h - 4, 672 - h - 56, 150, 42, 10, col); rr(c, x - h + 14, 672 - h - 41, 60 + k * 12, 12, 6, '#ffffff'); circ(c, x + h + 2, 672 - h - 34, 22, col); k === 1 || k === 3 ? line(c, [[x + h - 6, 672 - h - 42], [x + h + 10, 672 - h - 26]], '#ffffff', 6) : line(c, [[x + h - 8, 672 - h - 34], [x + h - 1, 672 - h - 27], [x + h + 11, 672 - h - 43]], '#ffffff', 6); } c.globalAlpha = 1; } }
};
void FC;
export const Z0455FruitFrames: React.FC = () => <Scene bg={BG} draw={DR} />;
