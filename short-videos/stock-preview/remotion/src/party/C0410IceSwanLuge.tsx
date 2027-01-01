import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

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
const ps = (c: C, d: string, s: string | CanvasGradient, w: number) => { c.strokeStyle = s; c.lineWidth = w; c.stroke(new Path2D(d)); };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: string | CanvasGradient, rot = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); c.fill(); };
const pg = (c: C, p: number[][], f: string | CanvasGradient, s?: string, w = 1) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); c.fillStyle = f; c.fill(); if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const ln = (c: C, p: number[][], s: string | CanvasGradient, w: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(3)})`; };
const mx = (a: string, b: string, k: number) => { const p = parseInt(a.slice(1), 16), q = parseInt(b.slice(1), 16), f = (s: number) => Math.round(((p >> s) & 255) * (1 - k) + ((q >> s) & 255) * k); return '#' + ((1 << 24) | (f(16) << 16) | (f(8) << 8) | f(0)).toString(16).slice(1); };
const glow = (c: C, x: number, y: number, r: number, h: string, a: number, add = true) => { if (a <= 0 || r <= 0) return; const o = c.globalCompositeOperation; if (add) c.globalCompositeOperation = 'lighter'; c.fillStyle = rg(c, x, y, r, ca(h, a), [0.35, ca(h, a * 0.4)], [1, ca(h, 0)]); c.fillRect(x - r, y - r, 2 * r, 2 * r); c.globalCompositeOperation = o; };
const sh = (c: C, x: number, y: number, rx: number, ry: number, a: number, h = '#000000') => { c.save(); c.translate(x, y); c.scale(1, ry / rx); c.fillStyle = rg(c, 0, 0, rx, ca(h, a), [0.5, ca(h, a * 0.55)], [1, ca(h, 0)]); c.fillRect(-rx, -rx, 2 * rx, 2 * rx); c.restore(); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const arr = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const spk = (c: C, x: number, y: number, r: number, h: string, a: number) => { if (a <= 0.01) return; glow(c, x, y, r * 0.7, h, a * 0.5); c.fillStyle = ca('#ffffff', a); c.beginPath(); for (let i = 0; i < 8; i++) { const q = i % 2 ? r * 0.07 : i % 4 ? r * 0.62 : r, b = (i * Math.PI) / 4 - Math.PI / 2; c.lineTo(x + Math.cos(b) * q, y + Math.sin(b) * q); } c.fill(); };
/** Licinkan profil (Catmull-Rom). */
const crv = (p: number[][], n = 10) => { const o: number[][] = []; for (let i = 0; i < p.length - 1; i++) { const a = p[Math.max(0, i - 1)], b = p[i], d = p[i + 1], e = p[Math.min(p.length - 1, i + 2)]; for (let k = 0; k < n; k++) { const u = k / n; o.push(b.map((_, j) => 0.5 * (2 * b[j] + (d[j] - a[j]) * u + (2 * a[j] - 5 * b[j] + 4 * d[j] - e[j]) * u * u + (3 * b[j] - a[j] - 3 * d[j] + e[j]) * u * u * u))); } } o.push(p[p.length - 1]); return o; };
/** Jaring segi tiga berjitter: [[x,y]×3, hingar, cx, cy]. */
const tris = (x0: number, y0: number, w: number, h: number, nx: number, ny: number, seed: number) => { const r = mulberry32(seed), P = arr((nx + 1) * (ny + 1), (i) => { const a = i % (nx + 1), b = Math.floor(i / (nx + 1)); return [x0 + ((a + (b % 2) * 0.5 + (r() - 0.5) * 0.55) * w) / nx, y0 + ((b + (r() - 0.5) * 0.55) * h) / ny]; }), o: {p: number[][]; n: number; x: number; y: number}[] = []; for (let b = 0; b < ny; b++) for (let a = 0; a < nx; a++) { const i = b * (nx + 1) + a, q = [P[i], P[i + 1], P[i + nx + 1], P[i + nx + 2]]; for (const p of b % 2 ? [[q[0], q[1], q[3]], [q[0], q[3], q[2]]] : [[q[0], q[1], q[2]], [q[1], q[3], q[2]]]) o.push({p, n: r(), x: (p[0][0] + p[1][0] + p[2][0]) / 3, y: (p[0][1] + p[1][1] + p[2][1]) / 3}); } return o; };
const clip = (c: C, d: string, f: () => void) => { c.save(); c.clip(new Path2D(d)); f(); c.restore(); };

/** Ukiran ais angsa low-poly: minuman biru mengalir dalam saluran ais dari sayap ke gelas. */
const SW = 'M400 800C330 700 380 560 520 520C640 480 760 500 850 560C880 470 860 400 800 350C730 290 720 190 800 150C880 112 960 160 952 250C948 300 930 330 940 380C960 470 1000 560 960 680C930 770 860 830 780 850L460 850Z';
const WG = 'M420 640C340 560 250 480 210 360C300 400 380 410 450 430C400 360 380 290 390 220C480 330 600 380 690 470C750 530 770 620 720 690C640 760 500 730 420 640Z';
const T1 = tris(360, 120, 640, 750, 12, 14, 7), T2 = tris(190, 200, 600, 540, 11, 11, 19), BK = tris(-400, -200, 2700, 1540, 13, 9, 3);
const bg = (c: C) => { for (const q of BK) pg(c, q.p, mx(mx('#0d2a52', '#2c6fa8', q.y / H), '#8fd0f0', q.n * 0.16), undefined); glow(c, 660, 480, 760, '#6ec8ff', 0.4); c.fillStyle = lg(c, 0, 880, 0, H, '#dcecf8', '#7ba6c8'); c.fillRect(0, 880, W, 200); for (const q of BK) if (q.y > 820) { c.save(); c.beginPath(); c.rect(0, 880, W, 200); c.clip(); pg(c, q.p, ca('#ffffff', q.n * 0.2)); c.restore(); } sh(c, 700, 925, 560, 38, 0.5, '#0a2a50'); };
const CH = crv([[700, 300], [640, 420], [560, 520], [640, 600], [790, 640], [900, 700], [1010, 740], [1090, 770]], 14);
const draw = (c: C, t: number) => {
  const tr = (T: typeof T1, k: number) => T.forEach((q) => { const s = 0.5 + 0.5 * Math.sin(q.n * 20 + q.x * 0.008 - TAU * t * (1 + (q.n > 0.5 ? 1 : 0))), b = q.n * 0.45 + s * 0.45 + k * 0.12; pg(c, q.p, mx(mx('#3f8fc8', '#bfe8fb', b), '#ffffff', Math.max(0, b - 0.72) * 2.4), 'rgba(255,255,255,.35)', 1); });
  pg(c, [[330, 850], [1010, 850], [1060, 920], [280, 920]], lg(c, 0, 850, 0, 920, '#c9ecfb', '#5fa6d2'), 'rgba(255,255,255,.8)', 3); for (let i = 0; i < 9; i++) pg(c, [[340 + i * 76, 852], [416 + i * 76, 852], [370 + i * 80, 918]], `rgba(255,255,255,${0.12 + 0.2 * (0.5 + 0.5 * wave(t, 1, i * 0.2))})`);
  clip(c, SW, () => tr(T1, 0)); ps(c, SW, 'rgba(255,255,255,.75)', 4); pg(c, [[800, 196], [800, 244], [700, 262]], '#8fd4f2', '#ffffff', 3); pg(c, [[846, 196], [862, 206], [848, 216]], '#123a66');
  clip(c, WG, () => tr(T2, 1)); ps(c, WG, 'rgba(255,255,255,.85)', 4);
  // saluran + aliran
  ln(c, CH, 'rgba(235,250,255,.85)', 30); ln(c, CH, 'rgba(20,80,160,.45)', 20); ln(c, CH, '#1f8ff0', 14); for (let i = 0; i < 26; i++) { const u = fr(t * 3 + i / 26), k = Math.floor(u * (CH.length - 4)); ln(c, [CH[k], CH[k + 2], CH[k + 3]], ca('#c8f2ff', 0.9 * Math.sin(Math.PI * Math.min(1, u * 1.02))), 5); }
  const gx = 1150; for (let i = 0; i < 7; i++) { const u = fr(t * 8 + i / 7); el(c, 1094 + 42 * u, 772 + 40 * u * u + 10 * u, 7, 10, '#5fc0ff'); } ps(c, 'M1088 770Q1130 776 1142 850', '#2f9bf5', 11); ps(c, 'M1088 770Q1130 776 1142 850', 'rgba(220,246,255,.8)', 4);
  pg(c, [[gx - 70, 800], [gx + 70, 800], [gx + 52, 922], [gx - 52, 922]], 'rgba(220,244,255,.35)'); const lv = 846 + wave(t, 2) * 3; pg(c, [[gx - 62, lv], [gx - 20, lv + 5 * wave(t, 3)], [gx + 25, lv - 4 * wave(t, 3)], [gx + 62, lv], [gx + 50, 914], [gx - 50, 914]], lg(c, 0, 846, 0, 914, '#55baff', '#1463c4')); pg(c, [[gx - 50, 806], [gx - 30, 806], [gx - 28, 914], [gx - 40, 914]], 'rgba(255,255,255,.4)'); pg(c, [[gx - 70, 800], [gx + 70, 800], [gx + 52, 922], [gx - 52, 922]], 'rgba(0,0,0,0)', 'rgba(255,255,255,.9)', 3.5);
  for (let i = 0; i < 16; i++) spk(c, 300 + ((i * 173) % 700), 200 + ((i * 257) % 640), 38, '#bfeaff', pulse(fr(t * 2), i / 16, 0.045));
  for (let i = 0; i < 60; i++) { const u = fr(t + i * 0.618), x = (i * 331) % W + 30 * Math.sin(u * 6 + i), q = 2 + (i % 4); pg(c, [[x, u * 1120 - 20 - q], [x + q, u * 1120 - 20], [x, u * 1120 - 20 + q], [x - q, u * 1120 - 20]], 'rgba(235,250,255,.7)'); }
};
export const C0410IceSwanLuge: React.FC = () => <Cv draw={draw} bg={bg} />;
