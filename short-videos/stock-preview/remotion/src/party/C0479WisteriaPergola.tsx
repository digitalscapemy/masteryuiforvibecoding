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
const el = (c: C, x: number, y: number, rx: number, ry: number, f: string | CanvasGradient, rot = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); c.fill(); };
const pg = (c: C, p: number[][], f: string | CanvasGradient, s?: string, w = 1) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); c.fillStyle = f; c.fill(); if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const ln = (c: C, p: number[][], s: string | CanvasGradient, w: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const at = (c: C, x: number, y: number, rot: number, s: number | [number, number], f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); if (typeof s === 'number') c.scale(s, s); else c.scale(s[0], s[1]); f(); c.restore(); };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(5)})`; };
const mx = (a: string, b: string, k0: number) => { const k = Math.max(0, Math.min(1, k0)), p = parseInt(a.slice(1), 16), q = parseInt(b.slice(1), 16), f = (s: number) => Math.round(((p >> s) & 255) * (1 - k) + ((q >> s) & 255) * k); return '#' + ((1 << 24) | (f(16) << 16) | (f(8) << 8) | f(0)).toString(16).slice(1); };
const glow = (c: C, x: number, y: number, r: number, h: string, a: number, add = true) => { if (a <= 0 || r <= 0) return; const o = c.globalCompositeOperation; if (add) c.globalCompositeOperation = 'lighter'; c.fillStyle = rg(c, x, y, r, ca(h, a), [0.35, ca(h, a * 0.4)], [1, ca(h, 0)]); c.fillRect(x - r, y - r, 2 * r, 2 * r); c.globalCompositeOperation = o; };
const fr = (x: number) => ((x % 1) + 1) % 1;
/** Tukar lukisan asas kepada sapuan berus: n sapuan, panjang L, tebal T, arah dir(x,y). */
const oil = (f: (c: C) => void, c: C, n: number, L: number, T: number, seed: number, dir: (x: number, y: number) => number, dots = false) => { const k = mk(f, W, H, 0.5), d = k.getContext('2d', {willReadFrequently: true})!.getImageData(0, 0, W / 2, H / 2).data, r = mulberry32(seed); c.drawImage(k, 0, 0, W, H); c.lineCap = 'round'; for (let i = 0; i < n; i++) { const z = 1 - (i / n) * 0.72, x = r() * W, y = r() * H, p = (Math.floor(y / 2) * (W / 2) + Math.floor(x / 2)) * 4, j = (r() - 0.5) * 38, a = dir(x, y) + (r() - 0.5) * 0.5, l = L * z * (0.6 + r() * 0.7); c.globalAlpha = 0.72; const q = `rgb(${d[p] + j | 0},${d[p + 1] + j | 0},${d[p + 2] + j | 0})`; if (dots) el(c, x, y, T * z, T * z, q); else ln(c, [[x - Math.cos(a) * l, y - Math.sin(a) * l], [x + Math.cos(a) * l, y + Math.sin(a) * l]], q, T * z * (0.6 + r() * 0.8)); } c.globalAlpha = 1; };

/** Impasto: laluan pengantin di bawah pergola wisteria ungu, juraian berayun dan kelopak gugur. */
const F = 820; const P = (x: number, y: number, z: number) => [960 + (x * F) / z, 470 + (y * F) / z, F / z];
const base = (c: C) => { full(c, rg(c, 960, 470, 1100, '#fffbe0', [0.12, '#f6efb0'], [0.3, '#a9c97a'], [0.6, '#5f8a5a'], '#2f4a3c')); const q = (a: number[], b: number[], d: number[], e: number[], f: string | CanvasGradient) => pg(c, [a, b, d, e], f); q(P(-210, 330, 3600), P(210, 330, 3600), P(210, 330, 330), P(-210, 330, 330), lg(c, 0, 540, 0, H, '#fff0cf', '#e0c6a8', '#b0907c')); for (let i = 0; i < 40; i++) { const z = 400 + i * 80, a = P(-200 + ((i * 97) % 400), 330, z); el(c, a[0], a[1], 90 * a[2], 11 * a[2], i % 3 ? '#d9b8e0' : '#fff6df'); } for (let i = 13; i >= 0; i--) { const z = 420 + i * 240, g = Math.min(1, i / 12); for (const s of [-1, 1]) { for (let k = 0; k < 4; k++) { const b = P(s * (330 + k * 70), 330 - k * 24, z + k * 40); el(c, b[0], b[1], 110 * b[2], 80 * b[2], mx(['#3f6a3f', '#6f9a4f', '#8fb45f', '#4f7a5a'][k], '#e9eeb0', g * 0.7)); } for (let k = 0; k < 5; k++) { const b = P(s * (270 + k * 34), 300 - (k % 2) * 40, z); el(c, b[0], b[1], 17 * b[2], 15 * b[2], ['#ffffff', '#f2a8c0', '#fff0a0'][k % 3]); } const a = P(s * 260, 330, z), b = P(s * 260, -330, z); ln(c, [a, b], mx('#6a4a34', '#e9dcb0', g * 0.75), 34 * a[2]); ln(c, [[a[0] - s * 8 * a[2], a[1]], [b[0] - s * 8 * b[2], b[1]]], mx('#a87c54', '#fff0cf', g * 0.75), 10 * a[2]); } const a = P(-330, -330, z), b = P(330, -330, z); ln(c, [a, b], mx('#6a4a34', '#e9dcb0', g * 0.75), 36 * a[2]); for (let k = 0; k < 9; k++) { const d = P(-300 + k * 75, -350 - (k % 2) * 30, z); el(c, d[0], d[1], 70 * d[2], 50 * d[2], mx(['#4f7a3f', '#8fae4f', '#6a944a'][k % 3], '#f2f0b8', g * 0.6)); } } };
const bg = (c: C) => { oil(base, c, 21000, 15, 14, 11, (x, y) => Math.atan2(y - 470, x - 960) + (y > 620 ? 1.57 : 0.5)); for (let i = 0; i < 0; i++) void i; };
const ST = (() => { const r = mulberry32(8), o: {x: number; z: number; l: number; p: number; h: number}[] = []; for (let i = 0; i < 64; i++) { const z = 430 + (i % 10) * 250; o.push({x: -300 + r() * 600, z: z + r() * 120, l: 170 + r() * 150, p: r(), h: Math.floor(r() * 3)}); } return o.filter((q) => q.z > 700 || Math.abs(q.x) > 90).sort((a, b) => b.z - a.z); })();
const HU = [['#7a5ac0', '#a98ae6', '#dccbf9'], ['#8f5fb8', '#c08ae0', '#f0d6fa'], ['#5f5ab8', '#8f92e6', '#d2d6fb']];
const draw = (c: C, t: number) => {
  glow(c, 960, 470, 520, '#fff6c8', 0.34 + 0.04 * wave(t, 1)); for (const q of ST) { const g = Math.min(1, (q.z - 430) / 2500), n = 11; for (let k = 0; k < n; k++) { const u = k / (n - 1), sw = (20 * wave(t, 1, q.p + u * 0.12) + 9 * wave(t, 2, q.p * 2 + u * 0.2)) * u, w = 34 * (1 - u) ** 0.8 + 5; for (let m = 0; m < 3; m++) { const a = P(q.x + sw + (m - 1) * w * 0.8, -320 + u * q.l + (m % 2) * 9, q.z), s = a[2]; c.globalAlpha = 0.95; ln(c, [[a[0] - 7 * s, a[1] - 5 * s], [a[0] + (5 + m) * s, a[1] + 8 * s]], mx(HU[q.h][(k + m) % 3], '#fffbe0', g * 0.6), 17 * s * (1 - 0.4 * u)); } } } c.globalAlpha = 1;
  for (let i = 0; i < 46; i++) { const u = fr(t + i * 0.618), z = 450 + ((i * 173) % 1500), a = P(-420 + ((i * 131) % 840) + 50 * Math.sin(u * 7 + i), -330 + 690 * u, z); at(c, a[0], a[1], u * 9 + i, Math.max(0.5, a[2]), () => ln(c, [[-7, 0], [7, 2]], ca(['#c9a8f0', '#f0d6fa', '#a98ae6'][i % 3], Math.min(1, Math.sin(Math.PI * u) * 3)), 11)); }
};
export const C0479WisteriaPergola: React.FC = () => <Cv draw={draw} bg={bg} />;
