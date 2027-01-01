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
const rg = (c: C, x: number, y: number, r: number, ...s: Stop[]) => st(c.createRadialGradient(x, y, 0, x, y, r), s);
const full = (c: C, f: string | CanvasGradient) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const pf = (c: C, d: string, f: string | CanvasGradient) => { c.fillStyle = f; c.fill(new Path2D(d)); };
const ps = (c: C, d: string, s: string | CanvasGradient, w: number) => { c.strokeStyle = s; c.lineWidth = w; c.stroke(new Path2D(d)); };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: string | CanvasGradient, rot = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); c.fill(); };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number | number[], f: string | CanvasGradient) => { c.fillStyle = f; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
const rs = (c: C, x: number, y: number, w: number, h: number, r: number | number[], s: string | CanvasGradient, lw: number) => { c.strokeStyle = s; c.lineWidth = lw; c.beginPath(); c.roundRect(x, y, w, h, r); c.stroke(); };
const pg = (c: C, p: number[][], f: string | CanvasGradient, s?: string, w = 1) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); c.fillStyle = f; c.fill(); if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const ln = (c: C, p: number[][], s: string | CanvasGradient, w: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const at = (c: C, x: number, y: number, rot: number, s: number | [number, number], f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); if (typeof s === 'number') c.scale(s, s); else c.scale(s[0], s[1]); f(); c.restore(); };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(5)})`; };
const grain = (c: C, a: number, seed = 5, n = 26000, dark = '#000000', light = '#ffffff') => { const r = mulberry32(seed); for (let i = 0; i < n; i++) { c.fillStyle = ca(r() > 0.5 ? light : dark, a * r()); c.fillRect(r() * W, r() * H, 1 + r() * 1.6, 1 + r() * 1.6); } };
const sm = (a: number, b: number, x: number) => { const k = Math.max(0, Math.min(1, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const arr = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const clip = (c: C, d: string, f: () => void) => { c.save(); c.clip(new Path2D(d)); f(); c.restore(); };

/** Ukiran vintaj: buku tetamu terbuka di meja antik, halaman membelek dan pena bulu menari. */
const K = '#3c2314', BU = '#8a2436', PP = '#f2e4c6'; const bg = (c: C) => { full(c, rg(c, 900, 500, 1300, '#f8eed6', PP, '#dcc298')); grain(c, 0.12, 5, 42000, '#7a5228'); for (let i = 0; i < 90; i++) { const y = 700 + i * 4.4; ps(c, `M0 ${y}C500 ${y + 7 * Math.sin(i)} 1300 ${y - 6 * Math.sin(i * 1.3)} 1920 ${y}`, ca(K, 0.2 + 0.3 * ((i % 4) / 4)), 1.5); } ln(c, [[0, 696], [W, 696]], K, 5); rs(c, 44, 44, W - 88, H - 88, 0, K, 4); rs(c, 58, 58, W - 116, H - 116, 0, K, 1.6); };
const hat = (c: C, x: number, y: number, w: number, h: number, n: number, sl: number, a = 1) => { for (let i = 0; i < n; i++) { const q = x + (i / (n - 1)) * w; ln(c, [[q, y], [q + sl, y + h]], ca(K, a), 1.3 + (1.6 * i) / n); } };
const draw = (c: C, t: number) => {
  const X = 800, Y = 800; for (let i = 0; i < 60; i++) ln(c, [[X - 560 + i * 20, Y + 84], [X - 600 + i * 20, Y + 126]], ca(K, 0.5), 2); pf(c, `M${X - 560} ${Y + 60}L${X - 500} ${Y - 190}L${X + 500} ${Y - 190}L${X + 560} ${Y + 60}C${X + 300} ${Y + 90} ${X + 60} ${Y + 90} ${X} ${Y + 104}C${X - 60} ${Y + 90} ${X - 300} ${Y + 90} ${X - 560} ${Y + 60}Z`, BU); ps(c, `M${X - 560} ${Y + 60}L${X - 500} ${Y - 190}L${X + 500} ${Y - 190}L${X + 560} ${Y + 60}C${X + 300} ${Y + 90} ${X + 60} ${Y + 90} ${X} ${Y + 104}C${X - 60} ${Y + 90} ${X - 300} ${Y + 90} ${X - 560} ${Y + 60}Z`, K, 5);
  const pg0 = (s: number, lift: number, o: number) => { const e = `M${X} ${Y + 84 - o}C${X + s * 60} ${Y + 40 - o} ${X + s * 320} ${Y + 50 - o} ${X + s * 534} ${Y + 36 - o}L${X + s * 482} ${Y - 212 - o}C${X + s * 300} ${Y - 200 - o} ${X + s * 70} ${Y - 220 - o} ${X} ${Y - 176 - o}Z`; pf(c, e, '#fbf3de'); ps(c, e, K, 3.4); void lift; }; for (let k = 0; k < 5; k++) for (const s of [-1, 1]) pg0(s, 0, k * 5); for (const s of [-1, 1]) { for (let i = 0; i < 8; i++) { const v = i / 8, y = Y - 176 + v * 210, x0 = X + s * (54 + 6 * v), x1 = X + s * (440 + 50 * v); ps(c, `M${x0} ${y}C${X + s * 150} ${y - 24} ${X + s * 300} ${y - 12} ${x1} ${y - 17}`, ca(K, 0.28), 2); } for (let i = 0; i < 14; i++) ln(c, [[X + s * (4 + i * 3), Y - 172 + i * 1.4], [X + s * (6 + i * 4), Y + 60 - i * 2]], ca(K, 0.5 - i * 0.03), 2); }
  // halaman membelek kanan ke kiri dua kali
  const q = fr(t * 2), th = Math.PI * sm(0.1, 0.8, q); if (q > 0.1 && q < 0.8) { const cx = Math.cos(th), sy = Math.sin(th), bend = 90 * sy, tip = (v: number, u: number) => { const r = u * 508, yy = Y - 196 + v * 258 + (u * 0) + 14 * v * u; return [X + cx * r * (0.96 + 0.1 * v) + bend * Math.sin(u * Math.PI) * 0.4 * (cx > 0 ? 1 : -1), yy - sy * r * 0.66 - bend * Math.sin(u * Math.PI) * 0.3]; }; const P = [...arr(13, (i) => tip(0, i / 12)), ...arr(13, (i) => tip(1, 1 - i / 12))]; pg(c, P, '#fffaec', K, 3.4); for (let i = 1; i < 9; i++) ln(c, arr(11, (k) => tip(i / 9, 0.1 + 0.8 * (k / 10))), ca(K, 0.24), 2); for (let i = 0; i < 12; i++) { const a = tip(0.02, 0.02 + i * 0.014), b = tip(0.98, 0.02 + i * 0.014); ln(c, [a, b], ca(K, 0.45 - i * 0.03), 1.8); } }
  ps(c, `M${X + 4} ${Y + 70}C${X + 20} ${Y + 130} ${X - 20} ${Y + 170} ${X + 26 + 10 * wave(t, 2)} ${Y + 214}`, K, 21); ps(c, `M${X + 4} ${Y + 70}C${X + 20} ${Y + 130} ${X - 20} ${Y + 170} ${X + 26 + 10 * wave(t, 2)} ${Y + 214}`, BU, 14);
  // pena bulu
  const px0 = X + 250 + 120 * wave(t, 2) + 26 * wave(t, 6), py = Y - 96 + 22 * wave(t, 4, 0.2) + 9 * wave(t, 12); at(c, px0, py, 0.5 + 0.13 * wave(t, 2, 0.1) + 0.03 * wave(t, 6), 1, () => { pf(c, 'M0 0L-7 -40L-5 -130L6 -130L7 -40Z', '#fbf3de'); ps(c, 'M0 0L-7 -40L-5 -130M0 0L7 -40L6 -130M0 -4L0 -36', K, 3); const fe = 'M0 -110C-70 -150 -86 -260 -66 -360C-50 -440 -10 -510 46 -560C60 -480 66 -380 50 -290C40 -220 30 -160 6 -110Z'; pf(c, fe, '#fffaec'); ps(c, fe, K, 3.6); ps(c, 'M2 -100C-6 -240 4 -400 44 -550', K, 4.5); for (let i = 0; i < 34; i++) { const u = i / 34, y = -130 - u * 400, x = -4 + 44 * u * u; ps(c, `M${x} ${y}q${-34 + 8 * u} ${-20} ${-62 * Math.sin(Math.PI * (0.12 + u * 0.86)) - 6} ${-50}`, K, 1.9); ps(c, `M${x} ${y}q${20} ${-22} ${44 * Math.sin(Math.PI * (0.1 + u * 0.84)) + 4} ${-56}`, K, 1.9); } pf(c, 'M-60 -330L-30 -348L-62 -362Z', PP); });
  at(c, 1450, 770, 0, 1, () => { for (let i = 0; i < 16; i++) ln(c, [[-90 + i * 14, 124], [-116 + i * 14, 156]], ca(K, 0.5), 2); const d = 'M-40 -40L-40 -6C-110 14 -128 60 -124 124L124 124C128 60 110 14 40 -6L40 -40Z'; pf(c, d, '#fbf3de'); clip(c, d, () => { rr(c, -140, 50, 280, 90, 0, BU); hat(c, -20, -40, 150, 170, 26, -20, 0.8); }); ps(c, d, K, 4.5); rr(c, -52, -60, 104, 24, 5, '#fbf3de'); rs(c, -52, -60, 104, 24, 5, K, 4); el(c, 0, -60, 44, 10, K); hat(c, 4, -58, 44, 20, 9, 0); ps(c, 'M-96 60C-100 84 -98 100 -96 112', '#fffaec', 7); }); for (let i = 0; i < 5; i++) { const u = fr(t + i / 5); ps(c, `M${1180 + i * 120} ${400 - 200 * u}c26 -22 52 16 78 -4s40 -10 52 4`, ca(K, 0.34 * Math.sin(Math.PI * u)), 3); }
};
export const C0522GuestBookQuill: React.FC = () => <Cv draw={draw} bg={bg} />;
