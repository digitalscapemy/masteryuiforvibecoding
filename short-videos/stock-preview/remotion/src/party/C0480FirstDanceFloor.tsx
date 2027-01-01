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
const pf = (c: C, d: string, f: string | CanvasGradient) => { c.fillStyle = f; c.fill(new Path2D(d)); };
const ps = (c: C, d: string, s: string | CanvasGradient, w: number) => { c.strokeStyle = s; c.lineWidth = w; c.stroke(new Path2D(d)); };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: string | CanvasGradient, rot = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); c.fill(); };
const es = (c: C, x: number, y: number, rx: number, ry: number, s: string | CanvasGradient, w: number, rot = 0, a0 = 0, a1 = TAU) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, a0, a1); c.stroke(); };
const pg = (c: C, p: number[][], f: string | CanvasGradient, s?: string, w = 1) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); c.fillStyle = f; c.fill(); if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const ln = (c: C, p: number[][], s: string | CanvasGradient, w: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const at = (c: C, x: number, y: number, rot: number, s: number | [number, number], f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); if (typeof s === 'number') c.scale(s, s); else c.scale(s[0], s[1]); f(); c.restore(); };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(5)})`; };
const glow = (c: C, x: number, y: number, r: number, h: string, a: number, add = true) => { if (a <= 0 || r <= 0) return; const o = c.globalCompositeOperation; if (add) c.globalCompositeOperation = 'lighter'; c.fillStyle = rg(c, x, y, r, ca(h, a), [0.35, ca(h, a * 0.4)], [1, ca(h, 0)]); c.fillRect(x - r, y - r, 2 * r, 2 * r); c.globalCompositeOperation = o; };
const vig = (c: C, a: number, h = '#000000') => { c.fillStyle = st(c.createRadialGradient(W / 2, H / 2, H * 0.45, W / 2, H / 2, W * 0.62), [ca(h, 0), ca(h, a)]); c.fillRect(0, 0, W, H); };

/** Marquetry: lantai tarian parket berukir kosong, corak cahaya gobo bunga berputar di atasnya. */
const X = 960, Y = 540; const WD = ['#8a5430', '#a8693c', '#c48a54', '#6a3c22', '#dba872'];
const wood = (c: C, p: number[][], h: string, a: number, r: () => number) => { pg(c, p, h); const xs = p.map((q) => q[0]), ys = p.map((q) => q[1]), cx = (Math.min(...xs) + Math.max(...xs)) / 2, cy = (Math.min(...ys) + Math.max(...ys)) / 2, R = Math.hypot(Math.max(...xs) - cx, Math.max(...ys) - cy); c.save(); c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); c.clip(); c.translate(cx, cy); c.rotate(a); for (let i = 0; i < R / 2.4; i++) { const y = -R + i * 4.8 + r() * 4; ln(c, [[-R, y], [0, y + (r() - 0.5) * 6], [R, y]], r() > 0.5 ? 'rgba(50,22,8,.2)' : 'rgba(255,220,170,.13)', 0.8 + r() * 1.6); } c.restore(); c.strokeStyle = 'rgba(40,18,8,.75)'; c.lineWidth = 2; c.beginPath(); p.forEach((q) => c.lineTo(q[0], q[1])); c.closePath(); c.stroke(); };
const bg = (c: C) => { const r = mulberry32(4); for (let j = -1; j < 12; j++) for (let i = -1; i < 21; i++) { const x = i * 96, y = j * 96; for (let k = 0; k < 2; k++) { const v = (i + j) % 2; wood(c, v ? [[x + k * 48, y], [x + k * 48 + 48, y], [x + k * 48 + 48, y + 96], [x + k * 48, y + 96]] : [[x, y + k * 48], [x + 96, y + k * 48], [x + 96, y + k * 48 + 48], [x, y + k * 48 + 48]], WD[(i * 3 + j * 5 + k + 40) % 3], v ? 1.57 : 0, r); } }
  const rp = (q: number, a: number) => [X + Math.cos(a) * q, Y + Math.sin(a) * q]; el(c, X, Y, 500, 500, '#3a1e10'); const ring = (n: number, r0: number, r1: number, A: number, B: number, o = 0) => { for (let i = 0; i < n; i++) { const a = ((i + o) / n) * TAU, b = ((i + 1 + o) / n) * TAU, m = (a + b) / 2; wood(c, [rp(r0, a), rp(r1, a), rp(r1, m), rp(r1, b), rp(r0, b)], WD[i % 2 ? A : B], m, r); } }; ring(48, 456, 490, 4, 3); ring(24, 380, 452, 0, 2); for (let i = 0; i < 24; i++) { const a = (i / 24) * TAU; wood(c, [rp(384, a), rp(416, a + 0.06), rp(448, a), rp(416, a - 0.06)], WD[4], a, r); } ring(48, 360, 378, 3, 4, 0.5);
  for (let i = 0; i < 16; i++) { const a = (i / 16) * TAU, R = i % 2 ? 250 : 350, l = [rp(R, a), rp(140, a - TAU / 32), rp(0, 0)], q = [rp(R, a), rp(140, a + TAU / 32), rp(0, 0)]; void l; void q; } el(c, X, Y, 358, 358, WD[1]); for (let i = 0; i < 36; i++) { const a = (i / 36) * TAU, b = ((i + 1) / 36) * TAU; wood(c, [rp(0, 0), rp(356, a), rp(356, b)], WD[i % 2 ? 1 : 0], (a + b) / 2, r); } for (const [n, R, q, of] of [[8, 340, 150, 0.5], [8, 350, 130, 0]]) for (let i = 0; i < n; i++) { const a = ((i + of) / n) * TAU; wood(c, [rp(R, a), rp(q, a - TAU / (n * 2)), rp(0, 0)], WD[of ? 2 : 4], a, r); wood(c, [rp(R, a), rp(q, a + TAU / (n * 2)), rp(0, 0)], WD[3], a, r); } el(c, X, Y, 46, 46, WD[4]); es(c, X, Y, 46, 46, '#3a1e10', 4); c.fillStyle = 'rgba(30,10,40,.42)'; c.fillRect(0, 0, W, H); };
let GB: HTMLCanvasElement | null = null;
const draw = (c: C, t: number) => {
  GB ??= mk((k) => { k.translate(600, 600); k.globalCompositeOperation = 'lighter'; for (let b = 0; b < 3; b++) { k.globalAlpha = [0.3, 0.3, 0.55][b]; const s = [1.02, 0.99, 1][b]; k.save(); k.scale(s, s); for (let i = 0; i < 12; i++) at(k, 0, 0, (i / 12) * TAU, 1, () => { pf(k, 'M0 -120C-60 -190 -56 -300 0 -350C56 -300 60 -190 0 -120Z', '#c79bff'); pf(k, 'M0 -390C-40 -440 -36 -500 0 -540C36 -500 40 -440 0 -390Z', '#ffb3e0'); ps(k, 'M70 -290C130 -350 120 -450 60 -470C20 -480 10 -430 44 -420', '#ffd98a', 13); el(k, 78, -240, 15, 15, '#ffe9c0'); }); for (let i = 0; i < 6; i++) at(k, 0, 0, (i / 6) * TAU, 1, () => pf(k, 'M0 0C-50 -30 -50 -84 0 -104C50 -84 50 -30 0 0Z', '#ffe0a8')); k.restore(); } }, 1200, 1200, 1);
  c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = 0.42 + 0.06 * wave(t, 1); const s = 1.0 + 0.05 * wave(t, 1, 0.25); at(c, X, Y, (TAU * t) / 6, s, () => c.drawImage(GB!, -600, -600, 1200, 1200)); c.globalAlpha = 0.26; for (const [x, y, q, d] of [[250, 250, 0.56, -1], [1680, 260, 0.52, 1], [270, 860, 0.5, 1], [1670, 850, 0.58, -1]]) at(c, x + 40 * wave(t, 1, q), y + 30 * wave(t, 1, q + 0.25), (d * TAU * t) / 6, q, () => c.drawImage(GB!, -600, -600, 1200, 1200)); c.restore();
  glow(c, X + 260 * wave(t, 1), Y + 130 * wave(t, 1, 0.25), 520, '#ffcf8a', 0.24); for (let i = 0; i < 24; i++) { const a = (i / 24 + t) * TAU, R = 560 + 120 * Math.sin(i * 2.4); glow(c, X + Math.cos(a) * R * 1.25, Y + Math.sin(a) * R * 0.75, 30, '#fff3dc', 0.5); } vig(c, 0.55, '#0c0414');
};
export const C0480FirstDanceFloor: React.FC = () => <Cv draw={draw} bg={bg} />;
