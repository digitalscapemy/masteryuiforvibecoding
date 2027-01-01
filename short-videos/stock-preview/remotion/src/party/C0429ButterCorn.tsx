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
const ps = (c: C, d: string, s: string | CanvasGradient, w: number) => { c.strokeStyle = s; c.lineWidth = w; c.stroke(new Path2D(d)); };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: string | CanvasGradient, rot = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); c.fill(); };
const pg = (c: C, p: number[][], f: string | CanvasGradient, s?: string, w = 1) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); c.fillStyle = f; c.fill(); if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const ln = (c: C, p: number[][], s: string | CanvasGradient, w: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const at = (c: C, x: number, y: number, rot: number, s: number | [number, number], f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); if (typeof s === 'number') c.scale(s, s); else c.scale(s[0], s[1]); f(); c.restore(); };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(5)})`; };
const mx = (a: string, b: string, k: number) => { const p = parseInt(a.slice(1), 16), q = parseInt(b.slice(1), 16), f = (s: number) => Math.round(((p >> s) & 255) * (1 - k) + ((q >> s) & 255) * k); return '#' + ((1 << 24) | (f(16) << 16) | (f(8) << 8) | f(0)).toString(16).slice(1); };
const glow = (c: C, x: number, y: number, r: number, h: string, a: number, add = true) => { if (a <= 0 || r <= 0) return; const o = c.globalCompositeOperation; if (add) c.globalCompositeOperation = 'lighter'; c.fillStyle = rg(c, x, y, r, ca(h, a), [0.35, ca(h, a * 0.4)], [1, ca(h, 0)]); c.fillRect(x - r, y - r, 2 * r, 2 * r); c.globalCompositeOperation = o; };
const sh = (c: C, x: number, y: number, rx: number, ry: number, a: number, h = '#000000') => { c.save(); c.translate(x, y); c.scale(1, ry / rx); c.fillStyle = rg(c, 0, 0, rx, ca(h, a), [0.5, ca(h, a * 0.55)], [1, ca(h, 0)]); c.fillRect(-rx, -rx, 2 * rx, 2 * rx); c.restore(); };
const vig = (c: C, a: number, h = '#000000') => { c.fillStyle = st(c.createRadialGradient(W / 2, H / 2, H * 0.45, W / 2, H / 2, W * 0.62), [ca(h, 0), ca(h, a)]); c.fillRect(0, 0, W, H); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const arr = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));

/** Makro realistik: jagung bakar berpusing sambil kepingan mentega mencair dan menitis. */
const bg = (c: C) => { full(c, lg(c, 0, 0, W, H, '#5a1f08', '#a8480f', '#7a2c0a')); glow(c, 600, 240, 900, '#ffb43a', 0.45); const r = mulberry32(7); for (let i = 0; i < 40; i++) { const q = 30 + r() * 90; el(c, r() * W, r() * H, q, q, ca('#ffc860', 0.03 + r() * 0.06)); } vig(c, 0.5, '#200800'); };
const N = 18, M = 27, R = 236; const JT = (() => { const r = mulberry32(5); return arr(N * M, () => [r(), r(), r()]); })();
let KN: HTMLCanvasElement[] | null = null;
const kern = (h: string) => mk((c) => { c.translate(50, 50); pf(c, 'M-40 -26C-36 -44 36 -44 40 -26C46 0 44 24 34 38C14 46 -14 46 -34 38C-44 24 -46 0 -40 -26Z', rg(c, -10, -18, 74, mx(h, '#ffffff', 0.5), h, mx(h, '#7a3000', 0.5))); pf(c, 'M-28 -24C-22 -36 16 -36 22 -28C10 -18 -16 -18 -28 -24Z', 'rgba(255,255,255,.72)'); el(c, 14, 22, 15, 7, 'rgba(255,240,170,.45)', -0.3); }, 100, 100, 2);
const draw = (c: C, t: number) => {
  KN ??= ['#ffc51f', '#ffb012', '#ffd64a', '#c9731a', '#6b3210'].map(kern);
  at(c, 960, 660, -0.1, 1, () => {
    sh(c, 30, 270, 1050, 90, 0.6, '#1a0500'); const prof = (x: number) => Math.sqrt(Math.max(0, 1 - ((x + 60) / 1000) ** 6)) * (1 - 0.1 * Math.max(0, x / 900)); pg(c, [...arr(41, (i) => { const x = -1000 + i * 47; return [x, -R * prof(x) * 1.02]; }), ...arr(41, (i) => { const x = 880 - i * 47; return [x, R * prof(x) * 1.02]; })], '#8a4208');
    for (let j = 0; j < N; j++) { const a = (j / N + t) * TAU, z = Math.cos(a); if (z < 0.02) continue; for (let i = 0; i < M; i++) { const q = JT[j * M + i], x = -950 + i * 70 + (j % 2) * 16 + q[0] * 8, pr = prof(x), y = Math.sin(a) * R * pr, h = 0.86 * Math.max(0.1, z); if (pr < 0.25) continue; const k = q[1] > 0.95 ? 4 : q[1] > 0.84 ? 3 : q[1] > 0.5 ? 0 : q[1] > 0.25 ? 1 : 2; c.drawImage(KN![k], x - 39, y - 42 * h, 78, 84 * h); } }
    c.fillStyle = lg(c, 0, -R, 0, R, 'rgba(90,30,0,.35)', [0.25, 'rgba(0,0,0,0)'], [0.6, 'rgba(70,20,0,.05)'], 'rgba(50,10,0,.72)'); c.beginPath(); for (let i = 0; i <= 40; i++) { const x = -1000 + i * 47; c.lineTo(x, -R * prof(x) * 1.03); } for (let i = 40; i >= 0; i--) { const x = -1000 + i * 47; c.lineTo(x, R * prof(x) * 1.03); } c.fill();
    // mentega cair
    const edge = (x: number) => -40 + 60 * Math.sin(x * 0.011) + 26 * Math.sin(x * 0.027 + 2) + 10 * wave(t, 1, x * 0.002); c.beginPath(); c.moveTo(-430, -210); for (let i = 0; i <= 40; i++) { const x = -430 + i * 21.5, e = Math.sin((Math.PI * i) / 40); c.lineTo(x, -210 + (edge(x) + 210) * e ** 0.5); } c.closePath(); c.fillStyle = lg(c, 0, -220, 0, 60, 'rgba(255,240,150,.85)', 'rgba(255,214,70,.6)'); c.fill(); c.strokeStyle = 'rgba(255,252,220,.8)'; c.lineWidth = 5; c.stroke();
    for (let i = 0; i < 6; i++) { const x = -360 + i * 138, u = fr(t * (1 + (i % 2)) + i * 0.37), y0 = edge(x) * 0.8 - 20, y = y0 + 330 * u * u + 40 * u, s = 17 * Math.min(1, u * 5) * (u > 0.9 ? (1 - u) * 10 : 1); ln(c, [[x, y0], [x + 3, Math.min(y, 225)]], ca('#ffe27a', 0.75 * (1 - u * 0.6)), 16 * (1 - 0.5 * u)); el(c, x + 3, y, s, s * 1.35, rg(c, x - 4, y - 6, s * 1.6, '#fffbd0', '#ffd94a', '#e59a10')); }
    const bx = 20 * wave(t, 1), m = 0.9 + 0.1 * wave(t, 1, 0.3); at(c, bx, -226 + 8 * wave(t, 2), 0.05 * wave(t, 1, 0.2), [1.1 / m, m], () => { pf(c, 'M-130 40C-140 20 -130 -50 -116 -56L110 -66C124 -62 136 24 126 42C60 62 -70 60 -130 40Z', lg(c, 0, -60, 0, 56, '#fff6b8', '#ffe168', '#f7c231')); pf(c, 'M-116 -56L-60 -88L150 -96L110 -66Z', '#fffbd8'); pf(c, 'M110 -66L150 -96C160 -60 158 0 126 42C134 10 124 -40 110 -66Z', '#e9b32a'); ps(c, 'M-104 -40L70 -48', 'rgba(255,255,255,.7)', 8); });
  });
  for (let i = 0; i < 7; i++) { const u = fr(t * 2 + i / 7), x = 360 + i * 200; for (const w of [44, 20]) ps(c, `M${x} ${430 - u * 190}c-50 -50 50 -90 0 -150c-28 -36 10 -60 4 -90`, ca('#ffe8c8', 0.12 * Math.sin(Math.PI * u)), w); }
};
export const C0429ButterCorn: React.FC = () => <Cv draw={draw} bg={bg} />;
