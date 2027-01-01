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
const pg = (c: C, p: number[][], f: string | CanvasGradient, s?: string, w = 1) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); c.fillStyle = f; c.fill(); if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const ln = (c: C, p: number[][], s: string | CanvasGradient, w: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(5)})`; };
const mx = (a: string, b: string, k0: number) => { const k = Math.max(0, Math.min(1, k0)), p = parseInt(a.slice(1), 16), q = parseInt(b.slice(1), 16), f = (s: number) => Math.round(((p >> s) & 255) * (1 - k) + ((q >> s) & 255) * k); return '#' + ((1 << 24) | (f(16) << 16) | (f(8) << 8) | f(0)).toString(16).slice(1); };
const glow = (c: C, x: number, y: number, r: number, h: string, a: number, add = true) => { if (a <= 0 || r <= 0) return; const o = c.globalCompositeOperation; if (add) c.globalCompositeOperation = 'lighter'; c.fillStyle = rg(c, x, y, r, ca(h, a), [0.35, ca(h, a * 0.4)], [1, ca(h, 0)]); c.fillRect(x - r, y - r, 2 * r, 2 * r); c.globalCompositeOperation = o; };
const grain = (c: C, a: number, seed = 5, n = 26000, dark = '#000000', light = '#ffffff') => { const r = mulberry32(seed); for (let i = 0; i < n; i++) { c.fillStyle = ca(r() > 0.5 ? light : dark, a * r()); c.fillRect(r() * W, r() * H, 1 + r() * 1.6, 1 + r() * 1.6); } };
const sm = (a: number, b: number, x: number) => { const k = Math.max(0, Math.min(1, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
/** Naik di a..b, turun di c..d (0..1..0). */
const ud = (t: number, a: number, b: number, c: number, d: number) => sm(a, b, t) * (1 - sm(c, d, t));

/** Timbul 3D: tujuh kepingan tangram berpusing dan bercantum menjadi piala. */
const bg = (c: C) => { full(c, lg(c, 0, 0, W, H, '#1f8a8a', '#14686e')); for (let i = 0; i < 25; i++) ln(c, [[i * 80, 0], [i * 80, H]], 'rgba(255,255,255,.05)', 2); for (let i = 0; i < 14; i++) ln(c, [[0, i * 80], [W, i * 80]], 'rgba(255,255,255,.05)', 2); grain(c, 0.04, 3, 22000); };
const PT: [number[][], string][] = [[[[0, 0], [-2, 0], [0, 2]], '#ffc83a'], [[[0, 0], [2, 0], [0, 2]], '#ff9a3a'], [[[-1, 4], [1, 4], [0, 3]], '#ff6f61'], [[[-0.5, 2], [0.5, 2], [0.5, 3], [-0.5, 3]], '#f5f0e0'], [[[-3, 0], [-2, 0], [-2, 1]], '#9ae0c8'], [[[3, 0], [2, 0], [2, 1]], '#5ab8f0'], [[[-1, -1], [0, -1], [1, 0], [0, 0]], '#c9a0f5']]; const SX = [[-250, -190, 2.1], [430, 250, -2.6], [-330, 40, 1.5], [330, -360, 2.2], [-150, 380, -1.9], [500, -90, 3.1], [-370, 330, -2.3]];
const draw = (c: C, t0: number) => {
  const t = fr(t0 + 0.5), S0 = 142, X = 650, Y = 355; const al = ud(t, 0.46, 0.5, 0.56, 0.66); if (al > 0) { glow(c, X, Y + 200, 560, '#ffe28a', 0.4 * al); for (let i = 0; i < 14; i++) { const a = (i / 14) * TAU, r = 500 + 30 * al; ln(c, [[X + Math.cos(a) * r, Y + 200 + Math.sin(a) * r * 0.9], [X + Math.cos(a) * (r + 50 * al), Y + 200 + Math.sin(a) * (r + 50 * al) * 0.9]], ca('#fff3c4', al), 9); } } PT.map(([p, h], i) => { const k = ud(t, 0.06 + i * 0.04, 0.24 + i * 0.04, 0.64 + (6 - i) * 0.018, 0.84 + (6 - i) * 0.018), fl = 1 - k, cx = p.reduce((s, q) => s + q[0], 0) / p.length, cy = p.reduce((s, q) => s + q[1], 0) / p.length, x = X + cx * S0 + SX[i][0] * fl + 24 * fl * wave(t, 1, i * 0.3), y = Y + cy * S0 + SX[i][1] * fl + 24 * fl * wave(t, 1, i * 0.3 + 0.25), a = SX[i][2] * fl * (1 + 0.1 * wave(t, 1, i * 0.2)) + 0 * k, lift = 9 + 62 * Math.sin(Math.PI * k) + 24 * fl; return {p, h, cx, cy, x, y, a, lift, z: lift + i * 0.01}; }).sort((a, b) => a.z - b.z).forEach((q) => { const R = q.p.map(([u, v]) => { const dx = (u - q.cx) * S0 * 0.975, dy = (v - q.cy) * S0 * 0.975; return [q.x + dx * Math.cos(q.a) - dy * Math.sin(q.a), q.y + dx * Math.sin(q.a) + dy * Math.cos(q.a)]; }); c.globalAlpha = 0.3; for (const e of [0, 6, 12]) pg(c, R.map((p) => [p[0] + q.lift * 0.7 + e * 0.6, p[1] + q.lift + e]), 'rgba(2,40,44,.55)', 'rgba(2,40,44,.3)', 8 + e); c.globalAlpha = 1; for (let d = 13; d > 0; d--) { const dk = mx(q.h, '#3a2a1a', 0.36); pg(c, R.map((p) => [p[0] + d * 0.7, p[1] + d]), dk, dk, 5); } pg(c, R, q.h, q.h, 5); const mx0 = Math.min(...R.map((p) => p[0])), my0 = Math.min(...R.map((p) => p[1])), M0 = Math.max(...R.map((p) => p[0])), M1 = Math.max(...R.map((p) => p[1])); pg(c, R, lg(c, mx0, my0, M0, M1, 'rgba(255,255,255,.4)', 'rgba(255,255,255,.04)', 'rgba(60,30,0,.12)')); const g = [R.reduce((s, p) => s + p[0], 0) / R.length, R.reduce((s, p) => s + p[1], 0) / R.length]; const I2 = R.map((p) => [p[0] + (g[0] - p[0]) * 0.1, p[1] + (g[1] - p[1]) * 0.1]); ln(c, [...I2, I2[0]], 'rgba(255,255,255,.4)', 3); });
};
export const C0572TangramCup: React.FC = () => <Cv draw={draw} bg={bg} />;
