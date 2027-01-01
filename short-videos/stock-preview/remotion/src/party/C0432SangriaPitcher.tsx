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
const pf = (c: C, d: string, f: string | CanvasGradient) => { c.fillStyle = f; c.fill(new Path2D(d)); };
const ps = (c: C, d: string, s: string | CanvasGradient, w: number) => { c.strokeStyle = s; c.lineWidth = w; c.stroke(new Path2D(d)); };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: string | CanvasGradient, rot = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); c.fill(); };
const rs = (c: C, x: number, y: number, w: number, h: number, r: number | number[], s: string | CanvasGradient, lw: number) => { c.strokeStyle = s; c.lineWidth = lw; c.beginPath(); c.roundRect(x, y, w, h, r); c.stroke(); };
const pg = (c: C, p: number[][], f: string | CanvasGradient, s?: string, w = 1) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); c.fillStyle = f; c.fill(); if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const at = (c: C, x: number, y: number, rot: number, s: number | [number, number], f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); if (typeof s === 'number') c.scale(s, s); else c.scale(s[0], s[1]); f(); c.restore(); };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(5)})`; };
const mx = (a: string, b: string, k: number) => { const p = parseInt(a.slice(1), 16), q = parseInt(b.slice(1), 16), f = (s: number) => Math.round(((p >> s) & 255) * (1 - k) + ((q >> s) & 255) * k); return '#' + ((1 << 24) | (f(16) << 16) | (f(8) << 8) | f(0)).toString(16).slice(1); };
const glow = (c: C, x: number, y: number, r: number, h: string, a: number, add = true) => { if (a <= 0 || r <= 0) return; const o = c.globalCompositeOperation; if (add) c.globalCompositeOperation = 'lighter'; c.fillStyle = rg(c, x, y, r, ca(h, a), [0.35, ca(h, a * 0.4)], [1, ca(h, 0)]); c.fillRect(x - r, y - r, 2 * r, 2 * r); c.globalCompositeOperation = o; };
const fr = (x: number) => ((x % 1) + 1) % 1;
const arr = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const leaf = (c: C, x: number, y: number, rot: number, l: number, w: number, f: string | CanvasGradient, v?: string) => at(c, x, y, rot, 1, () => { c.fillStyle = f; c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(l * 0.25, -w, l * 0.7, -w * 0.8, l, 0); c.bezierCurveTo(l * 0.7, w * 0.8, l * 0.25, w, 0, 0); c.fill(); if (v) { c.strokeStyle = v; c.lineWidth = Math.max(1, w * 0.07); c.beginPath(); c.moveTo(0, 0); c.lineTo(l * 0.92, 0); c.stroke(); } });
/** Jaring segi tiga berjitter: [[x,y]×3, hingar, cx, cy]. */
const tris = (x0: number, y0: number, w: number, h: number, nx: number, ny: number, seed: number) => { const r = mulberry32(seed), P = arr((nx + 1) * (ny + 1), (i) => { const a = i % (nx + 1), b = Math.floor(i / (nx + 1)); return [x0 + ((a + (b % 2) * 0.5 + (r() - 0.5) * 0.55) * w) / nx, y0 + ((b + (r() - 0.5) * 0.55) * h) / ny]; }), o: {p: number[][]; n: number; x: number; y: number}[] = []; for (let b = 0; b < ny; b++) for (let a = 0; a < nx; a++) { const i = b * (nx + 1) + a, q = [P[i], P[i + 1], P[i + nx + 1], P[i + nx + 2]]; for (const p of b % 2 ? [[q[0], q[1], q[3]], [q[0], q[3], q[2]]] : [[q[0], q[1], q[2]], [q[1], q[3], q[2]]]) o.push({p, n: r(), x: (p[0][0] + p[1][0] + p[2][0]) / 3, y: (p[0][1] + p[1][1] + p[2][1]) / 3}); } return o; };
const clip = (c: C, d: string, f: () => void) => { c.save(); c.clip(new Path2D(d)); f(); c.restore(); };

/** Kaca warna: jag sangria menuang ke gelas, hirisan buah berputar dan cahaya menyapu kepingan kaca. */
const LD = '#1a1216'; const BK = tris(-300, -200, 2600, 1480, 13, 8, 21);
const PL = ['#1d6fa3', '#2f9ac4', '#62c0d6', '#1a4f86', '#3fa98f', '#e9b44c'];
const panel = (c: C, q: (typeof BK)[number], t: number) => { const s = 0.5 + 0.5 * Math.sin((q.x + q.y * 0.6) * 0.0035 - TAU * t + q.n); pg(c, q.p, lg(c, q.p[0][0], q.p[0][1], q.p[2][0], q.p[2][1], mx(PL[Math.floor(q.n * 6)], '#ffffff', 0.12 + 0.35 * s), mx(PL[Math.floor(q.n * 6)], '#081830', 0.28 - 0.2 * s)), LD, 9); };
const PIT = 'M560 330C540 420 470 520 480 700C488 850 570 910 740 910C910 910 990 850 1000 700C1010 520 940 420 920 330L860 300L640 300Z';
const draw = (c: C, t: number) => {
  BK.forEach((q) => panel(c, q, t));
  // jag condong
  const cells = (d: string, x0: number, y0: number, w: number, h: number, f: (x: number, y: number, n: number) => string, n = 7) => clip(c, d, () => { const T = tris(x0, y0, w, h, n, Math.round((n * h) / w), 31); T.forEach((q) => { const s = 0.5 + 0.5 * Math.sin((q.x + q.y) * 0.006 - TAU * t * 2 + q.n * 5); pg(c, q.p, mx(f(q.x, q.y, q.n), '#fff3d0', 0.34 * s), LD, 6); }); });
  at(c, 700, 560, 0.24, 1, () => { c.translate(-740, -600); ps(c, 'M900 400C1090 380 1110 740 905 760', LD, 74); ps(c, 'M900 400C1090 380 1110 740 905 760', '#9fd8e8', 48); ps(c, 'M910 410C1060 400 1080 720 910 746', '#e6f8ff', 12); });
  const P = `M420 300L380 250L500 300L760 310C770 400 800 480 850 600C910 760 830 900 640 900C470 900 380 800 400 640C412 520 430 420 420 300Z`; cells(P, 330, 230, 620, 700, (_, y, n) => (y < 420 ? (n > 0.5 ? '#c9eef6' : '#a4dcea') : mx(n > 0.5 ? '#c81e3c' : '#e8433a', '#5e0a2c', (y - 420) / 900))); ps(c, P, LD, 17);
  ([[520, 560, 84, 0], [700, 660, 92, 1], [540, 770, 80, 2], [690, 490, 60, 2]] as number[][]).forEach(([x, y, r, k], i) => { const a = TAU * t * (i % 2 ? -1 : 1) + i, h = [['#f08a1c', '#ffb84a'], ['#e9c51f', '#fff08a'], ['#6aa82c', '#c3e26a']][k]; el(c, x, y, r + 8, r + 8, LD); el(c, x, y, r, r, h[0]); for (let j = 0; j < 8; j++) { const b = a + (j / 8) * TAU; c.beginPath(); c.moveTo(x, y); c.arc(x, y, r * 0.84, b + 0.06, b + TAU / 8 - 0.06); c.closePath(); c.fillStyle = mx(h[1], '#ffffff', 0.25 + 0.25 * Math.sin(b * 2 + TAU * t)); c.fill(); c.strokeStyle = LD; c.lineWidth = 5; c.stroke(); } });
  // aliran dari muncung ke piala
  const str = 'M388 262C330 300 300 420 296 560L330 560C334 440 356 340 420 300Z'; cells(str, 280, 250, 150, 330, (_, y, n) => (n > 0.4 ? '#e8433a' : '#ff7a5a')); ps(c, str, LD, 10); for (let i = 0; i < 4; i++) { const u = fr(t * 5 + i / 4); el(c, 313 + 50 * (1 - u) ** 3, 300 + 250 * u, 6, 20, 'rgba(255,240,210,.85)'); }
  const GB = 'M190 540L440 540C440 680 400 770 315 780C230 770 190 680 190 540Z'; cells(GB, 180, 530, 270, 260, (_, y, n) => (y < 610 ? '#bfe9f3' : n > 0.5 ? '#c81e3c' : '#f05a44'), 5); ps(c, GB, LD, 14); pf(c, 'M300 780L330 780L326 900L304 900Z', '#9fd8e8'); ps(c, 'M300 780L330 780L326 900L304 900Z', LD, 9); pf(c, 'M220 930C240 896 390 896 410 930Z', '#62c0d6'); ps(c, 'M220 930C240 896 390 896 410 930Z', LD, 11);
  // jendela kanan: buah anggur, limau dan matahari
  const sx = 1440, sy = 420; for (let i = 0; i < 16; i++) { const a = (i / 16 + t / 8) * TAU, b = a + TAU / 16, s = 0.5 + 0.5 * Math.sin(a * 3 + TAU * t); pg(c, [[sx + Math.cos(a) * 170, sy + Math.sin(a) * 170], [sx + Math.cos((a + b) / 2) * (i % 2 ? 330 : 280), sy + Math.sin((a + b) / 2) * (i % 2 ? 330 : 280)], [sx + Math.cos(b) * 170, sy + Math.sin(b) * 170]], mx(i % 2 ? '#f2a52a' : '#f7cf4a', '#ffffff', 0.35 * s), LD, 9); } el(c, sx, sy, 176, 176, LD); for (let i = 0; i < 10; i++) { const a = (i / 10 - t / 10) * TAU; c.beginPath(); c.moveTo(sx, sy); c.arc(sx, sy, 166, a, a + TAU / 10); c.closePath(); c.fillStyle = mx('#ff8a2e', '#ffe08a', 0.5 + 0.5 * Math.sin(a * 3 + TAU * t)); c.fill(); c.strokeStyle = LD; c.lineWidth = 8; c.stroke(); }
  for (let i = 0; i < 18; i++) { const r = Math.floor(Math.sqrt(2 * i + 0.25) - 0.5), k = i - (r * (r + 1)) / 2, x = 1620 + (k - r / 2) * 92, y = 1000 - r * 78 + 0; const Y = 1130 - (y - 560); el(c, x, Y, 50, 50, LD); el(c, x, Y, 42, 42, rg(c, x - 14, Y - 16, 62, mx('#c58ae6', '#ffffff', 0.3 + 0.3 * wave(t, 1, i * 0.21)), '#8a3fb0', '#4a1a70')); } leaf(c, 1620, 690, -2.4, 210, 84, '#3f9a4c', LD); leaf(c, 1620, 690, -0.7, 210, 84, '#6fbf4a', LD); leaf(c, 1620, 690, -2.4, 210, 84, 'rgba(0,0,0,0)', LD);
  rs(c, 12, 12, W - 24, H - 24, 6, LD, 30); glow(c, 300 + 1300 * (0.5 - 0.5 * Math.cos(TAU * t)), 300, 620, '#fff0c0', 0.16);
};
export const C0432SangriaPitcher: React.FC = () => <Cv draw={draw} />;
