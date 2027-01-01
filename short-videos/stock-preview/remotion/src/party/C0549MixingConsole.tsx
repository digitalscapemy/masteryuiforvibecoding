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
const rg = (c: C, x: number, y: number, r: number, ...s: Stop[]) => st(c.createRadialGradient(x, y, 0, x, y, r), s);
const full = (c: C, f: string | CanvasGradient) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: string | CanvasGradient, rot = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); c.fill(); };
const pg = (c: C, p: number[][], f: string | CanvasGradient, s?: string, w = 1) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); c.fillStyle = f; c.fill(); if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const ln = (c: C, p: number[][], s: string | CanvasGradient, w: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(5)})`; };
const mx = (a: string, b: string, k0: number) => { const k = Math.max(0, Math.min(1, k0)), p = parseInt(a.slice(1), 16), q = parseInt(b.slice(1), 16), f = (s: number) => Math.round(((p >> s) & 255) * (1 - k) + ((q >> s) & 255) * k); return '#' + ((1 << 24) | (f(16) << 16) | (f(8) << 8) | f(0)).toString(16).slice(1); };
const glow = (c: C, x: number, y: number, r: number, h: string, a: number, add = true) => { if (a <= 0 || r <= 0) return; const o = c.globalCompositeOperation; if (add) c.globalCompositeOperation = 'lighter'; c.fillStyle = rg(c, x, y, r, ca(h, a), [0.35, ca(h, a * 0.4)], [1, ca(h, 0)]); c.fillRect(x - r, y - r, 2 * r, 2 * r); c.globalCompositeOperation = o; };
const sh = (c: C, x: number, y: number, rx: number, ry: number, a: number, h = '#000000') => { c.save(); c.translate(x, y); c.scale(1, ry / rx); c.fillStyle = rg(c, 0, 0, rx, ca(h, a), [0.5, ca(h, a * 0.55)], [1, ca(h, 0)]); c.fillRect(-rx, -rx, 2 * rx, 2 * rx); c.restore(); };
const vig = (c: C, a: number, h = '#000000') => { c.fillStyle = st(c.createRadialGradient(W / 2, H / 2, H * 0.45, W / 2, H / 2, W * 0.62), [ca(h, 0), ca(h, a)]); c.fillRect(0, 0, W, H); };
const sm = (a: number, b: number, x: number) => { const k = Math.max(0, Math.min(1, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const iso = (cx: number, cy: number, s: number) => (x: number, y: number, z: number) => [cx + (x - y) * 0.866 * s, cy + (x + y) * 0.5 * s - z * s];

/** Isometrik gelap: konsol bunyi dengan fader bergerak sendiri dan meter LED menari. */
const I = iso(910, 352, 96), P0 = (x: number, y: number, z = 0.5) => I(x, y, z + (4.6 - y) * 0.12); const bg = (c: C) => { full(c, lg(c, 0, 0, W, H, '#1c2126', '#101316')); for (let i = -12; i < 20; i++) { ln(c, [I(i, -8, 0), I(i, 16, 0)], 'rgba(255,255,255,.035)', 2); ln(c, [I(-12, i, 0), I(16, i, 0)], 'rgba(255,255,255,.035)', 2); } const q = (p: number[][], f: string, s = '#3f474f') => pg(c, p, f, s, 2); const b = I(3.4, 6, -0.4); sh(c, b[0], b[1], 900, 260, 0.6); q([I(-1, 5.4, 0), I(7.4, 5.4, 0), P0(7.4, 5.4), P0(-1, 5.4)], '#1f252b'); q([I(7.4, 0, 0), I(7.4, 5.4, 0), P0(7.4, 5.4), P0(7.4, 0)], '#161a1e'); q([P0(-1, 0), P0(7.4, 0), P0(7.4, 5.4), P0(-1, 5.4)], '#2b323a', '#55606a'); q([P0(-1, 0, 0.5), P0(7.4, 0, 0.5), P0(7.4, 0, 1.75), P0(-1, 0, 1.75)], '#20262c', '#55606a'); q([P0(-0.86, 1.5), P0(7.26, 1.5), P0(7.26, 1.54), P0(-0.86, 1.54)], '#14181b'); for (let i = 0; i < 16; i++) { const x = -0.8 + i * 0.51; q([P0(x, 0.16), P0(x + 0.45, 0.16), P0(x + 0.45, 5.24), P0(x, 5.24)], i % 2 ? '#2f373f' : '#333c45', '#232a30'); ln(c, [P0(x + 0.225, 3), P0(x + 0.225, 4.9)], '#0c0f11', 7); for (let k = 0; k < 9; k++) ln(c, [P0(x + 0.1, 3 + k * 0.237), P0(x + 0.17, 3 + k * 0.237)], '#7a8691', 1.6); } };
const draw = (c: C, t: number) => {
  const OR = '#ff9a3a', GR1 = '#4ae08a', RD = '#ff4a4a'; for (let i = 0; i < 16; i++) { const x = -0.8 + i * 0.51, v = Math.max(0.06, Math.min(1, 0.5 + 0.28 * wave(t, 6 + (i % 4), i * 0.37) + 0.2 * wave(t, 13 + (i % 5), i * 0.61))); for (let k = 0; k < 14; k++) { const z0 = 0.5 + 0.55 + 0.1 + k * 0.074, on = k / 14 < v, h = k > 11 ? RD : k > 8 ? OR : GR1; pg(c, [P0(x + 0.05, 0, z0), P0(x + 0.38, 0, z0), P0(x + 0.38, 0, z0 + 0.052), P0(x + 0.05, 0, z0 + 0.052)], on ? h : mx(h, '#14181b', 0.84)); } const m = P0(x + 0.22, 0, 1.1 + v * 0.8); glow(c, m[0], m[1], 62, v > 0.64 ? OR : GR1, 0.32); }
  for (let i = 0; i < 16; i++) { const x = -0.8 + i * 0.51; for (let k = 0; k < 5; k++) { const p = P0(x + 0.225, 0.42 + k * 0.23), a = -Math.PI * 0.75 + Math.PI * 1.5 * (0.5 + 0.45 * wave(t, 1 + (k % 2), i * 0.23 + k * 0.31)); el(c, p[0], p[1] + 5, 15, 9, 'rgba(0,0,0,.5)'); el(c, p[0], p[1], 15, 9, '#171b1f'); el(c, p[0], p[1] - 5, 14, 8.4, ['#8f9aa5', OR, '#8f9aa5', GR1, '#8f9aa5'][k]); ln(c, [[p[0], p[1] - 5], [p[0] + Math.sin(a) * 11, p[1] - 5 - Math.cos(a) * 6.6]], '#111417', 3); } for (let k = 0; k < 3; k++) { const on = wave(t, 2, i * 0.13 + k * 0.33) > 0.1, f = sm(-0.1, 0.3, wave(t, 2, i * 0.13 + k * 0.33)), y = 1.7 + k * 0.33; void on; pg(c, [P0(x + 0.08, y), P0(x + 0.37, y), P0(x + 0.37, y + 0.2), P0(x + 0.08, y + 0.2)], mx('#1a1f23', [RD, OR, GR1][k], f)); const q = P0(x + 0.22, y + 0.1); glow(c, q[0], q[1], 34, [RD, OR, GR1][k], 0.4 * f); } const f = 0.5 + 0.3 * wave(t, 1, i * 0.0625 * 2) + 0.15 * wave(t, 3, i * 0.17), y = 3.05 + 1.8 * f, B = (X: number, Y: number, Z: number) => P0(x + 0.225 + X, y + Y, 0.5 + Z), h = i > 13 ? RD : i % 4 === 0 ? OR : '#dfe6ec'; pg(c, [B(-0.13, 0.14, 0), B(0.13, 0.14, 0), B(0.13, 0.11, 0.16), B(-0.13, 0.11, 0.16)], mx(h, '#000000', 0.45)); pg(c, [B(0.13, -0.14, 0), B(0.13, 0.14, 0), B(0.13, 0.11, 0.16), B(0.13, -0.11, 0.16)], mx(h, '#000000', 0.62)); pg(c, [B(-0.13, -0.11, 0.16), B(0.13, -0.11, 0.16), B(0.13, 0.11, 0.16), B(-0.13, 0.11, 0.16)], h); ln(c, [B(-0.12, 0, 0.165), B(0.12, 0, 0.165)], '#14181b', 3); }
  vig(c, 0.35);
};
export const C0549MixingConsole: React.FC = () => <Cv draw={draw} bg={bg} />;
