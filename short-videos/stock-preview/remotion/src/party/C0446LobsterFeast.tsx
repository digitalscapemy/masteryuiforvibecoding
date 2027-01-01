import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

type C = CanvasRenderingContext2D;
const mk = (f: (c: C) => void, w = W, h = H, s = 2) => { const k = document.createElement('canvas'); k.width = w * s; k.height = h * s; const c = k.getContext('2d', {willReadFrequently: true})!; c.scale(s, s); f(c); return k; };
const Cv: React.FC<{draw: (c: C, t: number) => void; bg?: (c: C) => void}> = ({draw, bg}) => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null), base = useMemo(() => (bg ? mk(bg) : null), [bg]);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true, alpha: false})! as C;
    c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
    if (base) c.drawImage(base, 0, 0);
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.save(); draw(c, t); c.restore();
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />;
};
type Stop = string | [number, string];
const st = (g: CanvasGradient, s: Stop[]) => { s.forEach((q, i) => (typeof q === 'string' ? g.addColorStop(s.length > 1 ? i / (s.length - 1) : 0, q) : g.addColorStop(q[0], q[1]))); return g; };
const lg = (c: C, x0: number, y0: number, x1: number, y1: number, ...s: Stop[]) => st(c.createLinearGradient(x0, y0, x1, y1), s);
const rg = (c: C, x: number, y: number, r: number, ...s: Stop[]) => st(c.createRadialGradient(x, y, 0, x, y, r), s);
const full = (c: C, f: string | CanvasGradient) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const pf = (c: C, d: string, f: string | CanvasGradient) => { c.fillStyle = f; c.fill(new Path2D(d)); };
const ps = (c: C, d: string, s: string | CanvasGradient, w: number) => { c.strokeStyle = s; c.lineWidth = w; c.stroke(new Path2D(d)); };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: string | CanvasGradient, rot = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); c.fill(); };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number | number[], f: string | CanvasGradient) => { c.fillStyle = f; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
const ln = (c: C, p: number[][], s: string | CanvasGradient, w: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const at = (c: C, x: number, y: number, rot: number, s: number | [number, number], f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); if (typeof s === 'number') c.scale(s, s); else c.scale(s[0], s[1]); f(); c.restore(); };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(5)})`; };
const glow = (c: C, x: number, y: number, r: number, h: string, a: number, add = true) => { if (a <= 0 || r <= 0) return; const o = c.globalCompositeOperation; if (add) c.globalCompositeOperation = 'lighter'; c.fillStyle = rg(c, x, y, r, ca(h, a), [0.35, ca(h, a * 0.4)], [1, ca(h, 0)]); c.fillRect(x - r, y - r, 2 * r, 2 * r); c.globalCompositeOperation = o; };
const vig = (c: C, a: number, h = '#000000') => { c.fillStyle = st(c.createRadialGradient(W / 2, H / 2, H * 0.45, W / 2, H / 2, W * 0.62), [ca(h, 0), ca(h, a)]); c.fillRect(0, 0, W, H); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const arr = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const leaf = (c: C, x: number, y: number, rot: number, l: number, w: number, f: string | CanvasGradient, v?: string) => at(c, x, y, rot, 1, () => { c.fillStyle = f; c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(l * 0.25, -w, l * 0.7, -w * 0.8, l, 0); c.bezierCurveTo(l * 0.7, w * 0.8, l * 0.25, w, 0, 0); c.fill(); if (v) { c.strokeStyle = v; c.lineWidth = Math.max(1, w * 0.07); c.beginPath(); c.moveTo(0, 0); c.lineTo(l * 0.92, 0); c.stroke(); } });
/** Tukar lukisan asas kepada sapuan berus: n sapuan, panjang L, tebal T, arah dir(x,y). */
const oil = (f: (c: C) => void, c: C, n: number, L: number, T: number, seed: number, dir: (x: number, y: number) => number, dots = false) => { const k = mk(f, W, H, 0.5), d = k.getContext('2d', {willReadFrequently: true})!.getImageData(0, 0, W / 2, H / 2).data, r = mulberry32(seed); c.drawImage(k, 0, 0, W, H); c.lineCap = 'round'; for (let i = 0; i < n; i++) { const z = 1 - (i / n) * 0.72, x = r() * W, y = r() * H, p = (Math.floor(y / 2) * (W / 2) + Math.floor(x / 2)) * 4, j = (r() - 0.5) * 38, a = dir(x, y) + (r() - 0.5) * 0.5, l = L * z * (0.6 + r() * 0.7); c.globalAlpha = 0.72; const q = `rgb(${d[p] + j | 0},${d[p + 1] + j | 0},${d[p + 2] + j | 0})`; if (dots) el(c, x, y, T * z, T * z, q); else ln(c, [[x - Math.cos(a) * l, y - Math.sin(a) * l], [x + Math.cos(a) * l, y + Math.sin(a) * l]], q, T * z * (0.6 + r() * 0.8)); } c.globalAlpha = 1; };

/** Lukisan minyak klasik: udang kara merah atas pinggan dengan lemon, sesungut bergerak dan wap naik. */
const X = 1190, Y = 720;
const lob = (c: C) => {
  for (let i = 0; i < 4; i++) for (const s of [-1, 1]) ps(c, `M${-40 + i * 34} ${s * 40}C${-60 + i * 34} ${s * 110} ${-90 + i * 30} ${s * 120} ${-130 + i * 30} ${s * 150}`, '#b52a18', 15 - i);
  for (const s of [-1, 1]) { ps(c, `M-110 ${s * 40}C-180 ${s * 80} -200 ${s * 130} -270 ${s * 130}`, '#b52a18', 34); pf(c, `M-250 ${s * 130}C-290 ${s * 60} -420 ${s * 50} -500 ${s * 96}C-460 ${s * 110} -430 ${s * 118} -410 ${s * 122}C-440 ${s * 140} -470 ${s * 160} -490 ${s * 176}C-420 ${s * 220} -290 ${s * 210} -250 ${s * 130}Z`, '#d63a1f'); pf(c, `M-280 ${s * 110}C-320 ${s * 76} -400 ${s * 74} -440 ${s * 90}C-380 ${s * 104} -330 ${s * 110} -280 ${s * 110}Z`, '#ff8a5a'); el(c, -300, s * 150, 30, 20, '#a02414'); }
  pf(c, 'M-170 0C-160 -50 -60 -80 60 -66L60 66C-60 80 -160 50 -170 0Z', '#d63a1f'); pf(c, 'M-140 -12C-110 -46 -20 -58 50 -50C-10 -34 -80 -26 -140 -12Z', '#ff9468'); ps(c, 'M-20 -66C-36 -20 -36 20 -20 66', '#8f1f10', 6);
  for (let i = 0; i < 6; i++) { const x = 66 + i * 52, r = 66 - i * 5; pf(c, `M${x} ${-r}C${x + 46} ${-r - 4} ${x + 62} ${-r + 10} ${x + 60} 0C${x + 62} ${r - 10} ${x + 46} ${r + 4} ${x} ${r}C${x + 16} 20 ${x + 16} -20 ${x} ${-r}Z`, i % 2 ? '#c9321b' : '#de4526'); ps(c, `M${x + 10} ${-r + 14}C${x + 30} ${-r + 12} ${x + 40} ${-r + 20} ${x + 42} -20`, '#ffab80', 9); ps(c, `M${x} ${-r}C${x + 16} -20 ${x + 16} 20 ${x} ${r}`, '#8f1f10', 5); } for (let i = -2; i < 3; i++) at(c, 384, 0, i * 0.5, 1, () => { pf(c, 'M0 -14C40 -36 92 -30 104 0C92 30 40 36 0 14Z', i % 2 ? '#c9321b' : '#e0502e'); ln(c, [[10, 0], [90, 0]], '#8f1f10', 4); }); for (const s of [-1, 1]) el(c, -160, s * 24, 11, 10, '#1a0c0a');
};
const base = (c: C) => {
  full(c, lg(c, 0, 0, 0, H, '#17130f', '#2e2118', '#1f1610')); c.fillStyle = rg(c, 520, 300, 700, 'rgba(196,130,60,.5)', 'rgba(60,30,15,0)'); c.fillRect(0, 0, W, H); pf(c, 'M0 640C600 600 1300 620 1920 650L1920 1080L0 1080Z', lg(c, 0, 620, 0, H, '#6a4630', '#3a2418')); for (let i = 0; i < 9; i++) ps(c, `M${1300 + i * 74} 660C${1340 + i * 70} 800 ${1260 + i * 84} 940 ${1320 + i * 86} 1080`, i % 2 ? '#e6dcc6' : '#a89a80', 60);
  el(c, X + 30, Y + 130, 690, 190, '#170d08'); el(c, X, Y + 84, 690, 196, '#8f8a80'); el(c, X, Y + 70, 690, 196, '#d9d5c8'); el(c, X, Y + 74, 590, 156, '#b6b2a4'); el(c, X - 120, Y + 30, 380, 80, '#ccc8ba'); for (let i = 0; i < 15; i++) leaf(c, X - 480 + i * 74, Y + 110 + Math.sin(i * 2) * 50, i * 1.3, 120, 40, i % 2 ? '#3f6a2c' : '#5c8a3a', '#9cc06a');
  at(c, X + 20, Y + 40, -0.08, [1.12, 0.74], () => lob(c)); for (const [x, y, r] of [[X + 420, Y + 150, 76], [X + 530, Y + 96, 66]]) { el(c, x, y, r, r * 0.84, '#b98a12'); el(c, x - 6, y - 6, r * 0.9, r * 0.74, '#f0c52a'); el(c, x - 8, y - 8, r * 0.76, r * 0.6, '#fff0a0'); for (let i = 0; i < 8; i++) ln(c, [[x - 8, y - 8], [x - 8 + Math.cos(i * 0.785) * r * 0.68, y - 8 + Math.sin(i * 0.785) * r * 0.54]], '#e0b020', 5); }
  rr(c, 438, 420, 64, 420, 8, '#efe2c2'); rr(c, 480, 420, 22, 420, 8, '#b39a70'); el(c, 470, 850, 150, 34, '#a8762c'); el(c, 470, 840, 150, 34, '#e0b352'); rr(c, 436, 800, 70, 40, 8, '#c9983a'); ps(c, 'M470 420L470 396', '#241a12', 7); el(c, 690, 850, 74, 66, '#6a1f2c'); el(c, 674, 830, 34, 24, '#b8485a'); el(c, 780, 880, 62, 56, '#4a1626'); el(c, 768, 862, 26, 18, '#96364a');
};
const bg = (c: C) => { oil(base, c, 30000, 11, 8, 17, (x, y) => (y > 560 ? 0.12 + 0.5 * Math.sin(x * 0.006) : Math.atan2(y - 330, x - 470) + Math.PI / 2)); c.globalAlpha = 0.55; at(c, X + 20, Y + 40, -0.08, [1.12, 0.74], () => lob(c)); c.globalAlpha = 1; vig(c, 0.55, '#080402'); };
const draw = (c: C, t: number) => {
  const g = 0.3 + 0.04 * wave(t, 4, 0.25) + 0.02 * wave(t, 6); glow(c, 470, 340, 560, '#ff9a3a', g); for (let i = 0; i < 26; i++) { const u = fr(t * 3 + i * 0.618), w = Math.sin(Math.PI * Math.min(1, u * 1.15 + 0.1)) * 20, x = 470 + Math.sin(i * 2.7) * w * 0.5 + wave(t, 3, u * 0.3) * 9 * u, y = 396 - 120 * u; ln(c, [[x, y + 12], [x + 2, y - 12]], u < 0.3 ? '#fff6c8' : u < 0.7 ? '#ffd257' : '#ff8f2a', (15 * (1 - u) + 4) * Math.min(1, u * 8)); }
  for (const s of [-1, 1]) for (const k of [0, 1]) { const a = wave(t, 1 + k, s * 0.2 + k * 0.3) * 46, P = arr(18, (i) => { const u = i / 17; return [X - 170 - 30 * u - 430 * u + 130 * u * u, Y + 42 + s * 14 - (150 + k * 130) * u - 190 * u * u * (k ? 0.9 : 0.4) + a * u * u + s * 50 * u]; }); for (let i = 0; i < 17; i++) ln(c, [P[i], P[i + 1]], i % 2 ? '#c2361e' : '#e8603a', 9 * (1 - i / 20)); }
  for (let i = 0; i < 34; i++) { const u = fr(t + i * 0.618), x = X - 260 + ((i * 97) % 620) + Math.sin(u * 7 + i) * 60, y = Y - 40 - 560 * u, a = 0.5 + Math.sin(u * 6 + i); c.globalAlpha = 0.13 * Math.sin(Math.PI * u); ln(c, [[x - Math.cos(a) * 34, y + 44], [x + Math.cos(a) * 34, y - 44]], '#e9dcc4', 30 + 30 * u); } c.globalAlpha = 1;
  glow(c, X - 120, Y - 10, 420, '#ffb46a', 0.1 + 0.03 * wave(t, 4, 0.25));
};
export const C0446LobsterFeast: React.FC = () => <Cv draw={draw} bg={bg} />;
