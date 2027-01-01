import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {H, TAU, useT, W, wave} from '../lib';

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
const full = (c: C, f: string | CanvasGradient) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const pf = (c: C, d: string, f: string | CanvasGradient) => { c.fillStyle = f; c.fill(new Path2D(d)); };
const ps = (c: C, d: string, s: string | CanvasGradient, w: number) => { c.strokeStyle = s; c.lineWidth = w; c.stroke(new Path2D(d)); };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: string | CanvasGradient, rot = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); c.fill(); };
const es = (c: C, x: number, y: number, rx: number, ry: number, s: string | CanvasGradient, w: number, rot = 0, a0 = 0, a1 = TAU) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, a0, a1); c.stroke(); };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number | number[], f: string | CanvasGradient) => { c.fillStyle = f; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
const rs = (c: C, x: number, y: number, w: number, h: number, r: number | number[], s: string | CanvasGradient, lw: number) => { c.strokeStyle = s; c.lineWidth = lw; c.beginPath(); c.roundRect(x, y, w, h, r); c.stroke(); };
const pg = (c: C, p: number[][], f: string | CanvasGradient, s?: string, w = 1) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); c.fillStyle = f; c.fill(); if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const ln = (c: C, p: number[][], s: string | CanvasGradient, w: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const at = (c: C, x: number, y: number, rot: number, s: number | [number, number], f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); if (typeof s === 'number') c.scale(s, s); else c.scale(s[0], s[1]); f(); c.restore(); };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(5)})`; };
const mx = (a: string, b: string, k0: number) => { const k = Math.max(0, Math.min(1, k0)), p = parseInt(a.slice(1), 16), q = parseInt(b.slice(1), 16), f = (s: number) => Math.round(((p >> s) & 255) * (1 - k) + ((q >> s) & 255) * k); return '#' + ((1 << 24) | (f(16) << 16) | (f(8) << 8) | f(0)).toString(16).slice(1); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const arr = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const clip = (c: C, d: string, f: () => void) => { c.save(); c.clip(new Path2D(d)); f(); c.restore(); };

/** Kartun garis tebal: mangga kunci berbentuk hati pada pagar jambatan, kunci jatuh dan memercik di sungai. */
const K = '#2a1a33'; const bg = (c: C) => {
  full(c, lg(c, 0, 0, 0, 560, '#ff8f7a', '#ffc27a', '#ffe3a0')); el(c, 560, 420, 130, 130, '#fff3c4'); for (let k = 0; k < 2; k++) for (let i = 0; i < 17; i++) { const h = 90 + ((i * 67 + k * 31) % 150), x = i * 120 - 30 + k * 50; rr(c, x, 520 - h * (k ? 0.7 : 1), 112, h + 40, 0, k ? '#b5527a' : '#d9707f'); if (!k && i % 4 === 1) pg(c, [[x + 20, 520 - h], [x + 56, 440 - h], [x + 92, 520 - h]], '#d9707f'); for (let j = 0; j < 3; j++) for (let m = 0; m < 3; m++) if ((i + j + m + k) % 2) rr(c, x + 18 + m * 28, 540 - h * (k ? 0.7 : 1) + j * 32, 13, 17, 2, '#ffdf8a'); }
  rr(c, 0, 548, W, 540, 0, '#3f9ab0'); rr(c, 0, 548, W, 12, 0, K); };
const lock = (c: C, x: number, y: number, s: number, h: string, r: number, k: number) => at(c, x, y, r, s, () => { ps(c, 'M-34 46C-34 -34 34 -34 34 46', K, 26); ps(c, 'M-34 46C-34 -34 34 -34 34 46', '#d5dde2', 13); const d = k % 3 === 0 ? 'M0 172C-96 108 -86 34 -40 36C-18 36 -6 46 0 60C6 46 18 36 40 36C86 34 96 108 0 172Z' : k % 3 === 1 ? 'M-62 54C-62 44 -54 38 -46 38L46 38C54 38 62 44 62 54L62 134C62 144 54 150 46 150L-46 150C-54 150 -62 144 -62 134Z' : 'M0 36C40 36 66 62 66 98C66 134 40 160 0 160C-40 160 -66 134 -66 98C-66 62 -40 36 0 36Z'; pf(c, d, h); clip(c, d, () => { rr(c, 18, 20, 80, 180, 0, mx(h, '#3a1030', 0.28)); rr(c, -58, 46, 15, 70, 8, 'rgba(255,255,255,.55)'); }); ps(c, d, K, 9); el(c, 0, 92, 11, 11, K); pg(c, [[-6, 94], [6, 94], [10, 122], [-10, 122]], K); });
const LK = arr(15, (i) => ({x: 130 + i * 128, y: 660 + (i % 3) * 62 - (i % 2) * 20, h: ['#ff5f74', '#ffc12e', '#3fc0a8', '#8f7af0', '#ff8fb5', '#5fb4f0'][(i * 5) % 6], s: 0.94 + (i % 3) * 0.13, k: i}));
const draw = (c: C, t: number) => {
  for (let i = 0; i < 22; i++) { const y = 585 + i * 24, x = ((i * 313) % W) + 46 * wave(t, 1, i * 0.17); rr(c, x - 130, y, 190 + (i % 4) * 46, 9, 5, i % 3 ? '#62bccd' : '#ffd9a0'); } const bx = W + 180 - 2300 * fr(t); at(c, bx, 590 + 4 * wave(t, 3), 0.02 * wave(t, 2), 1, () => { pf(c, 'M-110 -10L110 -10L84 30L-88 30Z', '#fff3dc'); ps(c, 'M-110 -10L110 -10L84 30L-88 30Z', K, 7); rr(c, -60, -44, 96, 34, 6, '#ff5f74'); rs(c, -60, -44, 96, 34, 6, K, 7); for (let i = 0; i < 3; i++) rr(c, -48 + i * 28, -36, 16, 14, 2, '#ffe9a8'); });
  // kunci jatuh + percikan
  const p = fr(t + 0.25), kx = 1010, u = Math.min(1, p / 0.42), ky = 130 + 480 * u * u; if (p < 0.42) { for (let i = 0; i < 3; i++) if (u > 0.3) ln(c, [[kx - 26 + i * 26, ky - 90 - i * 14], [kx - 26 + i * 26, ky - 150 - i * 20]], '#ffffff', 7); at(c, kx, ky, p * 13, Math.min(1, p * 16), () => { for (const [w, h] of [[30, K], [14, '#ffc12e']] as [number, string][]) { es(c, 0, -34, 25, 25, h, w); ln(c, [[0, -6], [0, 62]], h, w); ln(c, [[0, 38], [22, 38]], h, w); ln(c, [[0, 60], [26, 60]], h, w); } }); }
  const s = (p - 0.42) / 0.34; if (s > 0 && s < 1) { for (let i = 0; i < 3; i++) { const q = s * 1.3 - i * 0.16; if (q > 0 && q < 1) es(c, kx, 622, 30 + 170 * q, 8 + 40 * q, ca('#ffffff', 1 - q), 9); } for (let i = 0; i < 11; i++) { const a = -Math.PI * ((i + 0.5) / 11), v = 130 + (i % 3) * 50, x = kx + Math.cos(a) * v * s * 1.3, y = 616 + Math.sin(a) * v * 2.3 * s + 430 * s * s, r = 15 * (1 - s); if (y < 640) { el(c, x, y, r + 5, r + 7, K); el(c, x, y, r, r + 2, '#bfeaf5'); } } }
  // pagar
  for (let i = 0; i < 20; i++) { const x = i * 104 - 20; ln(c, [[x, 650], [x + 210, 1000]], K, 15); ln(c, [[x + 210, 650], [x, 1000]], K, 15); } for (let i = 0; i < 20; i++) { const x = i * 104 - 20; ln(c, [[x, 650], [x + 210, 1000]], '#7f93a8', 7); ln(c, [[x + 210, 650], [x, 1000]], '#a5b6c6', 7); }
  for (const [y, h] of [[618, 40], [990, 56]]) { rr(c, -10, y, W + 20, h, 0, '#5f7288'); rr(c, -10, y, W + 20, 12, 0, '#a5b6c6'); rs(c, -10, y, W + 20, h, 0, K, 8); }
  LK.forEach((l, i) => lock(c, l.x, l.y, l.s, l.h, 0.09 * wave(t, 2, i * 0.19) + (i % 2 ? 0.06 : -0.06), l.k)); for (let i = 0; i < 8; i++) { const q = fr(t + i / 8), a = Math.sin(Math.PI * q); at(c, 240 + ((i * 397) % 1500), 600 - 420 * q, 0.3 * Math.sin(q * 8 + i), 0.8 * Math.min(1, a * 2), () => { const d = 'M0 26C-54 -8 -34 -54 0 -24C34 -54 54 -8 0 26Z'; pf(c, d, i % 2 ? '#ff5f74' : '#fff3dc'); ps(c, d, K, 7); }); }
};
export const C0471LoveLocks: React.FC = () => <Cv draw={draw} bg={bg} />;
