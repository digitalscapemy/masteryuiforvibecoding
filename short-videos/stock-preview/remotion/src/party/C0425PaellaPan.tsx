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
const ps = (c: C, d: string, s: string | CanvasGradient, w: number) => { c.strokeStyle = s; c.lineWidth = w; c.stroke(new Path2D(d)); };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: string | CanvasGradient, rot = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); c.fill(); };
const es = (c: C, x: number, y: number, rx: number, ry: number, s: string | CanvasGradient, w: number, rot = 0, a0 = 0, a1 = TAU) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, a0, a1); c.stroke(); };
const pg = (c: C, p: number[][], f: string | CanvasGradient, s?: string, w = 1) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); c.fillStyle = f; c.fill(); if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const at = (c: C, x: number, y: number, rot: number, s: number | [number, number], f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); if (typeof s === 'number') c.scale(s, s); else c.scale(s[0], s[1]); f(); c.restore(); };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(5)})`; };
const glow = (c: C, x: number, y: number, r: number, h: string, a: number, add = true) => { if (a <= 0 || r <= 0) return; const o = c.globalCompositeOperation; if (add) c.globalCompositeOperation = 'lighter'; c.fillStyle = rg(c, x, y, r, ca(h, a), [0.35, ca(h, a * 0.4)], [1, ca(h, 0)]); c.fillRect(x - r, y - r, 2 * r, 2 * r); c.globalCompositeOperation = o; };
const fr = (x: number) => ((x % 1) + 1) % 1;
const arr = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
/** Mozek: lukis scene kecil, kemudian warnakan jubin berjitter daripadanya. */
const mosa = (size: number, seed: number, gap = 1.6) => { const r = mulberry32(seed), nx = Math.ceil(W / size), ny = Math.ceil(H / size), K = mk(() => {}, W, H, 1 / 8), kc = K.getContext('2d', {willReadFrequently: true})!; const T = arr(nx * ny, (i) => { const x = (i % nx) * size, y = Math.floor(i / nx) * size, j = () => gap + r() * size * 0.12; return {p: [[x + j(), y + j()], [x + size - j(), y + j()], [x + size - j(), y + size - j()], [x + j(), y + size - j()]], x: Math.min(W / 8 - 1, Math.floor((x + size / 2) / 8)), y: Math.min(H / 8 - 1, Math.floor((y + size / 2) / 8)), n: (r() - 0.5) * 30, s: r()}; }); return (c: C, t: number, grout: string, f: (k: C) => void) => { kc.setTransform(1 / 8, 0, 0, 1 / 8, 0, 0); kc.lineCap = 'round'; kc.lineJoin = 'round'; f(kc); const d = kc.getImageData(0, 0, W / 8, H / 8).data; full(c, grout); for (const q of T) { const i = (q.y * (W / 8) + q.x) * 4, g = q.n + 20 * Math.max(0, wave(t, 1, q.s)) ** 6; c.fillStyle = `rgb(${d[i] + g | 0},${d[i + 1] + g | 0},${d[i + 2] + g | 0})`; c.beginPath(); c.moveTo(q.p[0][0], q.p[0][1]); c.lineTo(q.p[1][0], q.p[1][1]); c.lineTo(q.p[2][0], q.p[2][1]); c.lineTo(q.p[3][0], q.p[3][1]); c.fill(); } }; };

/** Mozek: kuali paella menggelegak dengan udang, kerang dan lemon disusun daripada jubin. */
const X = 690, Y = 540, R = 430; let M: ReturnType<typeof mosa> | null = null;
const scene = (k: C, t: number) => {
  full(k, lg(k, 0, 0, W, H, '#2a6fa8', '#1f5a94', '#3c8cc0')); for (let i = 0; i < 14; i++) ps(k, arr(25, (j) => `${j ? 'L' : 'M'}${j * 80} ${40 + i * 80 + Math.sin(j * 0.7 + i + TAU * t) * 18}`).join(''), i % 2 ? '#4f9fd0' : '#7fc0e0', 14);
  for (let i = 0; i < 18; i++) { const a = (i / 18) * TAU, q = 500 + 44 * (0.5 + 0.5 * wave(t, 3, i * 0.37)); pg(k, [[X + Math.cos(a - 0.15) * 440, Y + Math.sin(a - 0.15) * 440], [X + Math.cos(a) * q, Y + Math.sin(a) * q], [X + Math.cos(a + 0.15) * 440, Y + Math.sin(a + 0.15) * 440]], i % 2 ? '#ff8a24' : '#ffc23a'); }
  for (const s of [-1, 1]) es(k, X + s * 455, Y, 50, 84, '#3a2a26', 26); el(k, X, Y, R + 26, R + 26, '#2c2322'); el(k, X, Y, R, R, '#e69a1e'); for (let i = 0; i < 90; i++) { const a = i * 2.4, d = R * 0.96 * Math.sqrt((i + 1) / 91), q = 0.5 + 0.5 * wave(t, 2, i * 0.23); el(k, X + Math.cos(a) * d, Y + Math.sin(a) * d, 20 + 14 * q, 20 + 14 * q, i % 3 ? '#ffc43a' : '#f4ae28'); }
  for (let i = 0; i < 26; i++) { const a = i * 2.4 + 1, d = R * 0.9 * Math.sqrt((i + 1) / 27); el(k, X + Math.cos(a) * d, Y + Math.sin(a) * d, 15, 15, i % 2 ? '#5fa83a' : '#c9302a'); }
  for (let i = 0; i < 5; i++) at(k, X + Math.cos((i / 5) * TAU + 0.3) * 225, Y + Math.sin((i / 5) * TAU + 0.3) * 225, (i / 5) * TAU + 1.9 + wave(t, 1, i / 7) * 0.12, 1.5, () => { ps(k, 'M-70 26C-60 -50 40 -66 66 6', '#8f1f12', 62); ps(k, 'M-70 26C-60 -50 40 -66 66 6', '#f2542e', 46); ps(k, 'M-64 20C-52 -40 34 -54 58 2', '#ffc09a', 15); pg(k, [[60, 4], [104, 24], [80, 56]], '#c93a1e'); el(k, -74, 30, 10, 10, '#1d1414'); });
  for (let i = 0; i < 7; i++) at(k, X + Math.cos((i / 7) * TAU + 0.75) * 340, Y + Math.sin((i / 7) * TAU + 0.75) * 340, (i / 7) * TAU + 0.75, 1.3, () => { const o = 0.35 + 0.28 * (0.5 + 0.5 * wave(t, 1, i / 7)); for (const s of [-1, 1]) at(k, -44, 0, s * o, 1, () => { el(k, 50, 0, 60, 29, '#0d1330'); el(k, 52, s * -4, 44, 15, '#6f86b8'); }); el(k, 6, 0, 26, 15, '#ff9a3a'); });
  for (let i = 0; i < 5; i++) at(k, X + Math.cos((i / 5) * TAU + 0.9) * 95, Y + Math.sin((i / 5) * TAU + 0.9) * 95, (i / 5) * TAU + TAU * t * 0 + 1.57, 1, () => { k.beginPath(); k.arc(0, 0, 66, Math.PI, 0); k.fillStyle = '#f2c81e'; k.fill(); k.beginPath(); k.arc(0, 0, 50, Math.PI, 0); k.fillStyle = '#fff3a0'; k.fill(); });
};
const draw = (c: C, t: number) => { M ??= mosa(15, 9, 1.1); M(c, t, '#efe6d6', (k) => scene(k, t)); for (let i = 0; i < 12; i++) { const u = fr(t * 2 + i / 12); glow(c, X + Math.cos(i * 2.4) * 300, Y + Math.sin(i * 2.4) * 300, 90 * Math.sin(Math.PI * u), '#ffe6a0', 0.28 * Math.sin(Math.PI * u)); } };
export const C0425PaellaPan: React.FC = () => <Cv draw={draw} />;
