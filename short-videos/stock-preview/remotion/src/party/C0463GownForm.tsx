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
const full = (c: C, f: string | CanvasGradient) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const pf = (c: C, d: string, f: string | CanvasGradient) => { c.fillStyle = f; c.fill(new Path2D(d)); };
const ps = (c: C, d: string, s: string | CanvasGradient, w: number) => { c.strokeStyle = s; c.lineWidth = w; c.stroke(new Path2D(d)); };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: string | CanvasGradient, rot = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); c.fill(); };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number | number[], f: string | CanvasGradient) => { c.fillStyle = f; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
const ln = (c: C, p: number[][], s: string | CanvasGradient, w: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(5)})`; };
const mx = (a: string, b: string, k0: number) => { const k = Math.max(0, Math.min(1, k0)), p = parseInt(a.slice(1), 16), q = parseInt(b.slice(1), 16), f = (s: number) => Math.round(((p >> s) & 255) * (1 - k) + ((q >> s) & 255) * k); return '#' + ((1 << 24) | (f(16) << 16) | (f(8) << 8) | f(0)).toString(16).slice(1); };
const glow = (c: C, x: number, y: number, r: number, h: string, a: number, add = true) => { if (a <= 0 || r <= 0) return; const o = c.globalCompositeOperation; if (add) c.globalCompositeOperation = 'lighter'; c.fillStyle = rg(c, x, y, r, ca(h, a), [0.35, ca(h, a * 0.4)], [1, ca(h, 0)]); c.fillRect(x - r, y - r, 2 * r, 2 * r); c.globalCompositeOperation = o; };
const grain = (c: C, a: number, seed = 5, n = 26000, dark = '#000000', light = '#ffffff') => { const r = mulberry32(seed); for (let i = 0; i < n; i++) { c.fillStyle = ca(r() > 0.5 ? light : dark, a * r()); c.fillRect(r() * W, r() * H, 1 + r() * 1.6, 1 + r() * 1.6); } };
const fr = (x: number) => ((x % 1) + 1) % 1;
const arr = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const spk = (c: C, x: number, y: number, r: number, h: string, a: number) => { if (a <= 0.01) return; glow(c, x, y, r * 0.7, h, a * 0.5); c.fillStyle = ca('#ffffff', a); c.beginPath(); for (let i = 0; i < 8; i++) { const q = i % 2 ? r * 0.07 : i % 4 ? r * 0.62 : r, b = (i * Math.PI) / 4 - Math.PI / 2; c.lineTo(x + Math.cos(b) * q, y + Math.sin(b) * q); } c.fill(); };

/** Cat air: gaun pengantin pada patung jahit, skirt berpusing dan tompok warna merebak. */
const X = 720;
const wash = (c: C, x: number, y: number, R: number, h: string, a: number, seed: number, sq = 1) => { const r = mulberry32(seed), o = arr(9, () => [r() * TAU, 2 + Math.floor(r() * 5), r()]); for (let k = 0; k < 12; k++) { c.fillStyle = ca(h, a); c.beginPath(); for (let i = 0; i <= 90; i++) { const q = (i / 90) * TAU; let m = 1 - k * 0.035; o.forEach(([p, f, w]) => (m += Math.sin(q * f + p + k * 0.5 * w) * 0.07 * w)); c.lineTo(x + Math.cos(q) * R * m, y + Math.sin(q) * R * m * sq); } c.fill(); } };
const bg = (c: C) => { full(c, '#fbf8f4'); wash(c, 700, 560, 500, '#f2c3c0', 0.028, 5); wash(c, 1000, 300, 250, '#c9cfe0', 0.03, 8); wash(c, 380, 840, 250, '#e9b0b4', 0.028, 11, 0.7); wash(c, 1700, 900, 180, '#f2c3c0', 0.025, 19, 0.6); wash(c, 430, 250, 170, '#e6d3b4', 0.03, 23); const r = mulberry32(8); for (let i = 0; i < 100; i++) { const a = r() * TAU, d = 360 + r() * 420, q = r() * r() * 12; el(c, X + Math.cos(a) * d, 560 + Math.sin(a) * d * 0.7, q, q, ca(r() > 0.5 ? '#e59aa0' : '#a9b2cc', 0.28)); } grain(c, 0.06, 5, 40000, '#a09080'); };
let BL: HTMLCanvasElement[] | null = null;
const draw = (c: C, t: number) => {
  BL ??= ['#eba6ac', '#b4bcd8'].map((h, i) => mk((k) => wash(k, 200, 200, 180, h, 0.045, 31 + i), 400, 400, 1)); for (let i = 0; i < 6; i++) { const u = fr(t + i / 6), s = 110 + 380 * u, q = [[330, 420], [1110, 640], [500, 900], [1020, 200], [300, 700], [950, 930]][i]; c.globalAlpha = Math.sin(Math.PI * u) * 0.55; c.drawImage(BL[i % 2], q[0] - s / 2, q[1] - s / 2, s, s); } c.globalAlpha = 1;
  rr(c, X - 6, 830, 12, 140, 4, 'rgba(110,90,80,.5)'); ps(c, `M${X} 960L${X - 110} 1010M${X} 960L${X + 110} 1010M${X} 960L${X + 10} 1020`, 'rgba(110,90,80,.5)', 11);
  // skirt berpusing: lipatan
  const n = 34, top = 520, bot = 950, wv = (a: number) => 1 + 0.06 * Math.sin(a * 5 - TAU * t * 2), P = arr(n + 1, (i) => { const a = (i / n) * Math.PI, b = a; const R = 372 * wv(b); return [X - Math.cos(a) * R, bot + Math.sin(a) * 46 + 17 * Math.sin(a * 9 - TAU * t * 2), a]; });
  for (let i = 0; i < n; i++) { const p = P[i], q = P[i + 1], sdw = 0.5 + 0.5 * Math.sin(((i + 0.5) / n) * Math.PI * 9 - TAU * t * 2 + 0.8), x0 = X - Math.cos(p[2]) * 74, x1 = X - Math.cos(q[2]) * 74; c.beginPath(); c.moveTo(x0, top); c.quadraticCurveTo(x0 + (p[0] - x0) * 0.35, top + 190, p[0], p[1]); c.lineTo(q[0], q[1]); c.quadraticCurveTo(x1 + (q[0] - x1) * 0.35, top + 190, x1, top); c.closePath(); c.fillStyle = lg(c, 0, top, 0, bot, mx('#fffefc', '#e5cfd2', sdw * 0.6), mx('#fffdfb', '#d3b4bd', sdw)); c.fill(); }
  for (let i = 1; i < n; i += 2) { const p = P[i], x0 = X - Math.cos(p[2]) * 74; c.beginPath(); c.moveTo(x0, top); c.quadraticCurveTo(x0 + (p[0] - x0) * 0.35, top + 190, p[0], p[1]); c.strokeStyle = 'rgba(150,110,122,.28)'; c.lineWidth = 2.4; c.stroke(); } ln(c, P, 'rgba(150,110,122,.55)', 3); for (let i = 0; i < n; i++) el(c, P[i][0], P[i][1] - 6, 7, 7, 'rgba(255,255,255,.9)');
  // bodis
  const B = `M${X - 76} 524C${X - 72} 460 ${X - 112} 410 ${X - 112} 350C${X - 90} 330 ${X - 50} 330 ${X} 362C${X + 50} 330 ${X + 90} 330 ${X + 112} 350C${X + 112} 410 ${X + 72} 460 ${X + 76} 524C${X + 40} 538 ${X - 40} 538 ${X - 76} 524Z`, TR = `M${X - 112} 350C${X - 128} 300 ${X - 136} 262 ${X - 120} 240C${X - 80} 226 ${X - 50} 222 ${X - 40} 190L${X + 40} 190C${X + 50} 222 ${X + 80} 226 ${X + 120} 240C${X + 136} 262 ${X + 128} 300 ${X + 112} 350C${X + 80} 400 ${X - 80} 400 ${X - 112} 350Z`; pf(c, TR, lg(c, X - 130, 0, X + 130, 0, '#cbb49c', '#efe0cc', '#b79d84')); ps(c, `M${X} 200L${X} 372M${X - 120} 300C${X - 50} 320 ${X + 50} 320 ${X + 120} 300`, 'rgba(120,90,70,.3)', 2.6); rr(c, X - 30, 158, 60, 36, 10, '#8f6a4e'); el(c, X, 158, 30, 10, '#b98a66'); el(c, X, 140, 12, 18, '#8f6a4e');
  pf(c, B, lg(c, X - 112, 0, X + 112, 0, '#dcc3c8', '#fffefc', '#f7ecec', '#cfb2ba')); ps(c, B, 'rgba(150,110,122,.5)', 2.6); for (let i = 0; i < 46; i++) { const a = i * 2.4, d = Math.sqrt((i + 1) / 47), x = X + Math.cos(a) * 92 * d, y = 436 + Math.sin(a) * 82 * d; for (let k = 0; k < 5; k++) el(c, x + Math.cos(k * 1.26 + i) * 6, y + Math.sin(k * 1.26 + i) * 6, 5, 4, 'rgba(210,150,160,.45)'); el(c, x, y, 3, 3, '#fff'); } pf(c, `M${X - 82} 508C${X - 40} 526 ${X + 40} 526 ${X + 82} 508L${X + 82} 534C${X + 40} 552 ${X - 40} 552 ${X - 82} 534Z`, '#e2a0a6');
  const s1 = wave(t, 2) * 16; for (const s of [-1, 1]) { pf(c, `M${X + 40} 530C${X + 40 + s * 24} 620 ${X + 50 + s * 34 + s1} 720 ${X + 44 + s * 46 + s1 * 1.6} 800L${X + 74 + s * 46 + s1 * 1.6} 790C${X + 76 + s * 30 + s1} 700 ${X + 60 + s * 10} 610 ${X + 40} 530Z`, 'rgba(226,160,166,.75)'); pf(c, `M${X + 40} 528C${X + 40 + s * 30} 490 ${X + 40 + s * 80} 494 ${X + 40 + s * 76} 528C${X + 40 + s * 76} 560 ${X + 40 + s * 28} 560 ${X + 40} 528Z`, '#e9b0b4'); } el(c, X + 40, 528, 12, 13, '#cf868e');
  for (let i = 0; i < 20; i++) spk(c, X + Math.sin(i * 2.4) * 300, 380 + ((i * 97) % 560), 26, '#ffe3cf', pulse(fr(t * 2), i / 20, 0.04));
};
export const C0463GownForm: React.FC = () => <Cv draw={draw} bg={bg} />;
