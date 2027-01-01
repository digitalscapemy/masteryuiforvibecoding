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
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(5)})`; };
const glow = (c: C, x: number, y: number, r: number, h: string, a: number, add = true) => { if (a <= 0 || r <= 0) return; const o = c.globalCompositeOperation; if (add) c.globalCompositeOperation = 'lighter'; c.fillStyle = rg(c, x, y, r, ca(h, a), [0.35, ca(h, a * 0.4)], [1, ca(h, 0)]); c.fillRect(x - r, y - r, 2 * r, 2 * r); c.globalCompositeOperation = o; };
const sh = (c: C, x: number, y: number, rx: number, ry: number, a: number, h = '#000000') => { c.save(); c.translate(x, y); c.scale(1, ry / rx); c.fillStyle = rg(c, 0, 0, rx, ca(h, a), [0.5, ca(h, a * 0.55)], [1, ca(h, 0)]); c.fillRect(-rx, -rx, 2 * rx, 2 * rx); c.restore(); };
const vig = (c: C, a: number, h = '#000000') => { c.fillStyle = st(c.createRadialGradient(W / 2, H / 2, H * 0.45, W / 2, H / 2, W * 0.62), [ca(h, 0), ca(h, a)]); c.fillRect(0, 0, W, H); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const arr = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));

/** Terowong percikan: deretan batang percik api membentuk lorong emas, kamera mara ke hujung. */
const bg = (c: C) => { full(c, rg(c, 960, 500, 1200, '#3a2a5a', '#181434', '#070616')); }; const F = 900, N = 9, PZ = 330; const P = (x: number, y: number, z: number) => [960 + (x * F) / z, 500 + (y * F) / z, F / z];
const SP = (() => { const r = mulberry32(9); return arr(64, () => ({a: r() * TAU, e: (r() - 0.5) * 2, v: 60 + r() * 190, p: r(), k: 3 + Math.floor(r() * 4)})); })();
const draw = (c: C, t: number) => {
  const off = fr(t * 2) * PZ; glow(c, 960, 500, 420, '#ffd98a', 0.6 + 0.05 * wave(t, 3)); pg(c, [P(-130, 300, 3400), P(130, 300, 3400), P(130, 300, 300), P(-130, 300, 300)].map((p) => [p[0], p[1]]), lg(c, 0, 560, 0, H, 'rgba(255,214,140,.35)', 'rgba(120,80,50,.28)'));
  for (let i = 0; i < 26; i++) { const z = 300 + ((i * 130 + 3380 - off * 1.0 + (i % 1)) % 3380); void z; }
  for (let i = N; i >= 0; i--) { const z = i * PZ - off + 420, al = Math.min(1, (z - 150) / 320) * Math.min(1, (N * PZ + 420 - z) / 700), wi = (i + Math.floor(t * 2)) % 2; if (z < 170 || al <= 0) continue;
    for (const s of [-1, 1]) { const a = P(s * 330, 300, z), b = P(s * 300, 20, z), e = P(s * 232, -170, z), k = e[2]; ln(c, [b, e], ca('#c9a06a', al * 0.9), 6 * k); void a; const fl = 0.9 + 0.1 * wave(t, 7, wi * 0.3 + (s > 0 ? 0.5 : 0)); const gk = Math.min(1, k * 0.62); glow(c, e[0], e[1], 330 * k, '#ffae3a', 0.5 * al * fl * gk); glow(c, e[0], e[1], 80 * k, '#fff3c8', 0.9 * al * Math.min(1, k * 1.1)); const g = P(s * 260, 300, z); sh(c, g[0], g[1], 240 * k, 30 * k, 0.28 * al, '#ffb64a');
      c.save(); c.globalCompositeOperation = 'lighter'; c.lineCap = 'round'; SP.forEach((q, j) => { const u = fr(t * q.k + q.p + wi * 0.37 + (s > 0 ? 0.5 : 0)), r0 = q.v * (1 - (1 - u) ** 2), r1 = q.v * (1 - (1 - Math.max(0, u - 0.13)) ** 2), gx = 60 * u * u, x0 = e[0] + Math.cos(q.a) * r0 * k, y0 = e[1] + (Math.sin(q.a) * r0 + gx) * k, x1 = e[0] + Math.cos(q.a) * r1 * k, y1 = e[1] + (Math.sin(q.a) * r1 + 60 * Math.max(0, u - 0.13) ** 2) * k; ln(c, [[x0, y0], [x1, y1]], ca(j % 3 ? '#ffca62' : '#fff6d8', al * (1 - u) * 0.95), Math.max(0.7, 2.6 * k)); if (u > 0.72 && j % 3 === 0) for (let m = 0; m < 4; m++) { const b2 = m * 1.57 + j, w = 14 * k * (1 - u) * 4; ln(c, [[x0, y0], [x0 + Math.cos(b2) * w, y0 + Math.sin(b2) * w]], ca('#ffe9b0', al * (1 - u) * 2.4), Math.max(0.6, 1.5 * k)); } }); c.restore(); } }
  for (let i = 0; i < 50; i++) { const u = fr(t * (1 + (i % 2)) + i * 0.618), x = (i * 347) % W, y = 120 + 980 * u; el(c, x + 30 * Math.sin(u * 7 + i), y, 2.6, 2.6, ca('#ffcf7a', 0.8 * Math.sin(Math.PI * u))); } vig(c, 0.5, '#04030c');
};
export const C0475SparklerTunnel: React.FC = () => <Cv draw={draw} bg={bg} />;
