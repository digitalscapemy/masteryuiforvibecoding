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
const el = (c: C, x: number, y: number, rx: number, ry: number, f: string | CanvasGradient, rot = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); c.fill(); };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number | number[], f: string | CanvasGradient) => { c.fillStyle = f; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
const rs = (c: C, x: number, y: number, w: number, h: number, r: number | number[], s: string | CanvasGradient, lw: number) => { c.strokeStyle = s; c.lineWidth = lw; c.beginPath(); c.roundRect(x, y, w, h, r); c.stroke(); };
const pg = (c: C, p: number[][], f: string | CanvasGradient, s?: string, w = 1) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); c.fillStyle = f; c.fill(); if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const ln = (c: C, p: number[][], s: string | CanvasGradient, w: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(5)})`; };
const glow = (c: C, x: number, y: number, r: number, h: string, a: number, add = true) => { if (a <= 0 || r <= 0) return; const o = c.globalCompositeOperation; if (add) c.globalCompositeOperation = 'lighter'; c.fillStyle = rg(c, x, y, r, ca(h, a), [0.35, ca(h, a * 0.4)], [1, ca(h, 0)]); c.fillRect(x - r, y - r, 2 * r, 2 * r); c.globalCompositeOperation = o; };
const arr = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
/** Tukar lukisan asas kepada sapuan berus: n sapuan, panjang L, tebal T, arah dir(x,y). */
const oil = (f: (c: C) => void, c: C, n: number, L: number, T: number, seed: number, dir: (x: number, y: number) => number, dots = false) => { const k = mk(f, W, H, 0.5), d = k.getContext('2d', {willReadFrequently: true})!.getImageData(0, 0, W / 2, H / 2).data, r = mulberry32(seed); c.drawImage(k, 0, 0, W, H); c.lineCap = 'round'; for (let i = 0; i < n; i++) { const z = 1 - (i / n) * 0.72, x = r() * W, y = r() * H, p = (Math.floor(y / 2) * (W / 2) + Math.floor(x / 2)) * 4, j = (r() - 0.5) * 38, a = dir(x, y) + (r() - 0.5) * 0.5, l = L * z * (0.6 + r() * 0.7); c.globalAlpha = 0.72; const q = `rgb(${d[p] + j | 0},${d[p + 1] + j | 0},${d[p + 2] + j | 0})`; if (dots) el(c, x, y, T * z, T * z, q); else ln(c, [[x - Math.cos(a) * l, y - Math.sin(a) * l], [x + Math.cos(a) * l, y + Math.sin(a) * l]], q, T * z * (0.6 + r() * 0.8)); } c.globalAlpha = 1; };

/** Lukisan minyak: bangsal kayu bercahaya pada senja, kelip-kelip menari dan bintang mula muncul. */
const X = 1230; const base = (c: C) => {
  full(c, lg(c, 0, 0, 0, 760, '#1c2a5e', '#4a4f92', '#a86a90', '#f0a070')); for (let i = 0; i < 9; i++) el(c, (i * 373) % W, 380 + ((i * 97) % 220), 300, 22, i % 2 ? '#d98a8a' : '#7a5a98'); for (let i = 0; i < 14; i++) el(c, i * 150 - 20, 720 - 30 * Math.sin(i * 1.7), 110, 90 + 40 * Math.sin(i * 2.3), i % 2 ? '#26305a' : '#2f3a62'); c.fillStyle = lg(c, 0, 720, 0, H, '#4a5a3a', '#2c3f2c', '#16241c'); c.fillRect(0, 730, W, 350); pf(c, `M${X - 90} 800L${X + 90} 800L${X + 210} 1080L${X - 420} 1080Z`, '#b08458'); el(c, X, 850, 430, 60, '#e0a050');
  pg(c, [[X - 330, 810], [X - 330, 520], [X - 200, 350], [X, 260], [X + 200, 350], [X + 330, 520], [X + 330, 810]], '#8a3a2c'); for (let i = 0; i < 22; i++) ln(c, [[X - 320 + i * 30, 340 + Math.abs(i - 10.5) * 20], [X - 320 + i * 30, 806]], i % 2 ? '#a84a36' : '#6e2a24', 9); ln(c, [[X - 362, 540], [X - 214, 344], [X, 244], [X + 214, 344], [X + 362, 540]], '#3a2430', 34); ln(c, [[X - 356, 528], [X - 210, 332], [X, 232], [X + 210, 332], [X + 356, 528]], '#6a4a5a', 12); rr(c, X - 150, 520, 300, 290, 0, '#ffdf8a'); rr(c, X - 130, 540, 260, 270, 0, '#ffefb8'); for (const s of [-1, 1]) { rr(c, s > 0 ? X + 152 : X - 302, 520, 150, 290, 0, '#7a3226'); ln(c, [[X + s * 156, 526], [X + s * 298, 804]], '#f0dcc0', 12); ln(c, [[X + s * 298, 526], [X + s * 156, 804]], '#f0dcc0', 12); rs(c, s > 0 ? X + 156 : X - 298, 524, 142, 282, 0, '#f0dcc0', 11); } rr(c, X - 54, 350, 108, 96, 8, '#ffd870'); ln(c, [[X, 350], [X, 446]], '#f0dcc0', 9); ln(c, [[X - 54, 398], [X + 54, 398]], '#f0dcc0', 9);
  for (let i = 0; i < 5; i++) { el(c, X - 100 + i * 50, 690 + (i % 2) * 20, 38, 11, '#ffffff'); rr(c, X - 130 + i * 50, 690 + (i % 2) * 20, 60, 50, 6, '#f6dcb0'); } for (let i = 0; i < 260; i++) { const x = (i * 197) % W, y = 850 + ((i * 89) % 230); if (Math.abs(x - X + 40) > 250) el(c, x, y, 7, 6, ['#f4e0ea', '#e8a0b0', '#f2cf6a', '#b9a0e0'][i % 4]); } };
const bg = (c: C) => { oil(base, c, 26000, 17, 10, 23, (x, y) => (y > 760 ? -1.3 + 0.4 * Math.sin(x * 0.01) : Math.abs(x - X) < 340 && y > 260 ? 1.57 : 0.1 + 0.5 * Math.sin(x * 0.0035 + y * 0.004))); };
const draw = (c: C, t: number) => {
  glow(c, X, 640, 620, '#ffb44a', 0.3 + 0.03 * wave(t, 3, 0.25)); for (const [a, b, s] of [[[X - 350, 540], [420, 420], 130], [[X + 350, 540], [1900, 400], 110], [[X - 340, 560], [120, 620], 120]] as [number[], number[], number][]) { ln(c, arr(25, (i) => { const u = i / 24; return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u + s * 4 * u * (1 - u)]; }), '#241a2c', 4); for (let i = 1; i < 14; i++) { const u = i / 14, x = a[0] + (b[0] - a[0]) * u, y = a[1] + (b[1] - a[1]) * u + s * 4 * u * (1 - u) + 12, g = 0.6 + 0.4 * wave(t, 2 + (i % 2), i * 0.23); glow(c, x, y, 66, '#ffc45a', 0.6 * g); for (let k = 0; k < 3; k++) ln(c, [[x - 7 + k * 5, y - 7], [x - 3 + k * 4, y + 9]], k === 1 ? '#fff6cf' : '#ffcf6a', 7); } }
  for (let i = 0; i < 44; i++) { const q = 2 + (i % 2), x = ((i * 269) % W) + 60 * wave(t, 1, i * 0.13) + 24 * wave(t, q, i * 0.3), y = 660 + ((i * 131) % 380) + 44 * wave(t, 1, i * 0.29 + 0.25), a = Math.max(0, wave(t, q, i * 0.41)) ** 1.5; glow(c, x, y, 46, '#e9ff8a', 0.8 * a); ln(c, [[x - 4, y + 2], [x + 4, y - 2]], ca('#fbffd0', a), 7); } for (let i = 0; i < 40; i++) { const x = (i * 331) % W, y = 20 + ((i * 71) % 330); if (Math.abs(x - X) < 230 && y > 210) continue; const a = 0.35 + 0.6 * Math.max(0, wave(t, 1 + (i % 3), i * 0.37)); ln(c, [[x - 4, y], [x + 4, y + 1]], ca('#fff6dc', a), 5); glow(c, x, y, 22, '#dfe4ff', 0.5 * a); }
};
export const C0468BarnReception: React.FC = () => <Cv draw={draw} bg={bg} />;
