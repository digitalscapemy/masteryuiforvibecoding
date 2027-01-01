import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {H, TAU, useT, W} from '../lib';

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
const el = (c: C, x: number, y: number, rx: number, ry: number, f: string | CanvasGradient, rot = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); c.fill(); };
const pg = (c: C, p: number[][], f: string | CanvasGradient, s?: string, w = 1) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); c.fillStyle = f; c.fill(); if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const ln = (c: C, p: number[][], s: string | CanvasGradient, w: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const sm = (a: number, b: number, x: number) => { const k = Math.max(0, Math.min(1, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const iso = (cx: number, cy: number, s: number) => (x: number, y: number, z: number) => [cx + (x - y) * 0.866 * s, cy + (x + y) * 0.5 * s - z * s];
/** Kotak isometrik: top, kiri (y maks), kanan (x maks). */
const box = (c: C, I: (x: number, y: number, z: number) => number[], x: number, y: number, z: number, w: number, d: number, h: number, a: string, b: string, e: string) => { pg(c, [I(x, y + d, z), I(x + w, y + d, z), I(x + w, y + d, z + h), I(x, y + d, z + h)], b, b, 0.6); pg(c, [I(x + w, y, z), I(x + w, y + d, z), I(x + w, y + d, z + h), I(x + w, y, z + h)], e, e, 0.6); pg(c, [I(x, y, z + h), I(x + w, y, z + h), I(x + w, y + d, z + h), I(x, y + d, z + h)], a, a, 0.6); };

/** Isometrik: kerusi banquet oren melompat dari timbunan dan menyusun diri menjadi barisan kemas. */
const I = iso(1150, 330, 86); const bg = (c: C) => { full(c, lg(c, 0, 0, W, H, '#eef1f4', '#ccd4dc')); pg(c, [I(-4, -2, 0), I(6.6, -2, 0), I(6.6, 7.4, 0), I(-4, 7.4, 0)], '#dfe5ea'); for (let i = 0; i < 11; i++) for (let j = 0; j < 10; j++) if ((i + j) % 2) pg(c, [I(-4 + i * 0.964, -2 + j * 0.94, 0), I(-3.036 + i * 0.964, -2 + j * 0.94, 0), I(-3.036 + i * 0.964, -1.06 + j * 0.94, 0), I(-4 + i * 0.964, -1.06 + j * 0.94, 0)], '#d3dae1'); pg(c, [I(-4, -2, 0), I(6.6, -2, 0), I(6.6, -2, 0.3), I(-4, -2, 0.3)], '#b9c4ce'); pg(c, [I(-4, -2, 0), I(-4, 7.4, 0), I(-4, 7.4, 0.3), I(-4, -2, 0.3)], '#c6d0d9'); };
const ch = (c: C, x: number, y: number, z: number, sq: number, a: number) => { const o = (X: number, Y: number, Z: number) => I(x + X, y + Y, z + Z * sq); if (a) { const p = I(x + 0.35, y + 0.35, 0); el(c, p[0] + 6, p[1] + 5, 46 * (1 - Math.min(0.5, z * 0.22)), 24 * (1 - Math.min(0.5, z * 0.22)), `rgba(50,66,84,${0.3 - Math.min(0.2, z * 0.09)})`); } for (const [X, Y] of [[0.04, 0.04], [0.66, 0.04], [0.04, 0.66], [0.66, 0.66]]) ln(c, [o(X, Y, 0), o(X, Y, 0.55)], '#8a96a2', 5); box(c, o as (x: number, y: number, z: number) => number[], 0, 0, 0.5, 0.1, 0.7, 0.86, '#ffb27a', '#e07a34', '#f0904a'); pg(c, [o(0.1, 0.06, 0.66), o(0.1, 0.64, 0.66), o(0.1, 0.64, 1.28), o(0.1, 0.06, 1.28)], '#ff9f5a'); box(c, o as (x: number, y: number, z: number) => number[], 0, 0, 0.5, 0.72, 0.7, 0.15, '#ffb070', '#e07a34', '#c9642a'); pg(c, [o(0.14, 0.08, 0.651), o(0.66, 0.08, 0.651), o(0.66, 0.62, 0.651), o(0.14, 0.62, 0.651)], '#ffc08a'); };
const N = 20; const draw = (c: C, t0: number) => {
  const t = fr(t0 + 0.62), sx = -3.1, sy = 2.3, L: {k: number; d: () => void}[] = []; for (let i = 0; i < N; i++) { const gx = 0.1 + (i % 4) * 1.42, gy = -0.6 + Math.floor(i / 4) * 1.5, ord = N - 1 - i, a = 0.03 + i * 0.021, p = sm(0, 1, Math.min(1, Math.max(0, (t - a) / 0.11))), b = 0.72 + ord * 0.0095, q = sm(0, 1, Math.min(1, Math.max(0, (t - b) / 0.08))), k = p * (1 - q), st = (N - 1 - i) % 10, sz = st * 0.17, x0 = sx, y0 = sy + Math.floor((N - 1 - i) / 10) * 1.3, hop = Math.abs(Math.sin(k * Math.PI * 2)) * 1.5 * (k > 0 && k < 1 ? 1 : 0), x = x0 + (gx - x0) * k, y = y0 + (gy - y0) * k, z = sz * (1 - sm(0, 0.3, k)) + hop + (k > 0 && k < 1 ? 0.6 * Math.sin(Math.PI * k) : 0), ld = Math.max(0, 1 - Math.abs(t - (a + 0.118)) / 0.02) * (p >= 1 ? 1 : 0); L.push({k: x + y + (k < 0.02 ? st * 0.001 : 0) + (k > 0 && k < 1 ? 0.3 : 0), d: () => ch(c, x, y, z, 1 - 0.16 * ld, k > 0.02 || st === 0 ? 1 : 0)}); } L.sort((a, b) => a.k - b.k).forEach((q) => q.d());
};
export const C0523ChairStackers: React.FC = () => <Cv draw={draw} bg={bg} />;
