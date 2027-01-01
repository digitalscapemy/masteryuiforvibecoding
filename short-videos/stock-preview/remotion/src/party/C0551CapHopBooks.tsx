import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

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
const pg = (c: C, p: number[][], f: string | CanvasGradient, s?: string, w = 1) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); c.fillStyle = f; c.fill(); if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const ln = (c: C, p: number[][], s: string | CanvasGradient, w: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const at = (c: C, x: number, y: number, rot: number, s: number | [number, number], f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); if (typeof s === 'number') c.scale(s, s); else c.scale(s[0], s[1]); f(); c.restore(); };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(5)})`; };
const mx = (a: string, b: string, k0: number) => { const k = Math.max(0, Math.min(1, k0)), p = parseInt(a.slice(1), 16), q = parseInt(b.slice(1), 16), f = (s: number) => Math.round(((p >> s) & 255) * (1 - k) + ((q >> s) & 255) * k); return '#' + ((1 << 24) | (f(16) << 16) | (f(8) << 8) | f(0)).toString(16).slice(1); };
const sh = (c: C, x: number, y: number, rx: number, ry: number, a: number, h = '#000000') => { c.save(); c.translate(x, y); c.scale(1, ry / rx); c.fillStyle = rg(c, 0, 0, rx, ca(h, a), [0.5, ca(h, a * 0.55)], [1, ca(h, 0)]); c.fillRect(-rx, -rx, 2 * rx, 2 * rx); c.restore(); };
const grain = (c: C, a: number, seed = 5, n = 26000, dark = '#000000', light = '#ffffff') => { const r = mulberry32(seed); for (let i = 0; i < n; i++) { c.fillStyle = ca(r() > 0.5 ? light : dark, a * r()); c.fillRect(r() * W, r() * H, 1 + r() * 1.6, 1 + r() * 1.6); } };
const sm = (a: number, b: number, x: number) => { const k = Math.max(0, Math.min(1, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;

/** Claymation: topi graduasi melompat naik tangga timbunan buku plastisin tanpa henti. */
const BC = ['#f0705a', '#2fb0a4', '#ffc83e', '#8a7ad8']; const bg = (c: C) => { full(c, lg(c, 0, 0, W, H, '#fdeadf', '#f7d6cf', '#e9d3ea')); for (const [x, y, r] of [[300, 260, 170], [1560, 820, 260], [1200, 180, 110]]) el(c, x, y, r, r, 'rgba(255,255,255,.28)'); grain(c, 0.06, 3, 20000, '#8a5a5a'); };
const book = (c: C, x: number, y: number, w: number, h: number, col: string, pat: number) => { rr(c, x, y, w, h, 18, lg(c, 0, y, 0, y + h, mx(col, '#ffffff', 0.4), [0.25, col], mx(col, '#3a1a3a', 0.35))); if (pat % 2) { rr(c, x + w * 0.1, y + h * 0.24, w * 0.9 - 10, h * 0.52, 8, lg(c, 0, y, 0, y + h, '#fffaf0', '#e9dcc4')); for (let i = 1; i < 4; i++) ln(c, [[x + w * 0.13, y + h * (0.24 + i * 0.13)], [x + w - 16, y + h * (0.24 + i * 0.13) + 1.5]], 'rgba(150,120,90,.35)', 2); } else { rr(c, x + w * 0.16, y + 4, 20, h - 8, 6, ca('#fff6e0', 0.7)); rr(c, x + w * 0.76, y + 4, 20, h - 8, 6, ca('#fff6e0', 0.7)); el(c, x + w * 0.5, y + h / 2, h * 0.2, h * 0.2, ca('#fff6e0', 0.75)); } };
const draw = (c: C, t: number) => {
  for (let i = 0; i < 9; i++) { const u = fr(t + i * 0.111), x = W + 200 - 2400 * u, y = 150 + ((i * 197) % 620) + 300 * u, r = 20 + (i % 3) * 13; el(c, x, y, r, r, rg(c, x - r * 0.35, y - r * 0.4, r * 1.5, '#ffffff', mx(BC[i % 4], '#ffffff', 0.5), mx(BC[i % 4], '#8a5a7a', 0.3))); }
  const n = 8, sw = 250, shh = 96, q = t * n, o = fr(q), k0 = Math.floor(q); for (let i = 7; i >= -5; i--) { const u = i - o, x = 830 + u * sw, y = 690 - u * shh, id = ((i + k0) % 4 + 4) % 4, sq = i === 1 ? 8 * Math.exp(-Math.abs(o - 1) * 30) : i === 0 ? 8 * Math.exp(-o * 14) : 0; for (let m = 8; m >= 0; m--) { const yy = y + m * shh + (m ? 0 : sq); if (yy > H + 20 || yy < -140) continue; book(c, x - 10 + ((m * 37 + id * 20) % 23) - 11, yy, sw + 22, shh - (m ? 0 : sq) + 3, BC[(id + m) % 4], id + m); } }
  const u = sm(0.14, 1, o) * 0.55 + Math.max(0, (o - 0.14) / 0.86) * 0.45, air = Math.sin(Math.PI * Math.max(0, (o - 0.14) / 0.86)), X = 955 + (u - o) * sw, Y = 690 - (u - o) * shh - 210 * air, sq = o < 0.14 ? 1 - 0.28 * Math.sin((Math.PI * o) / 0.14) : 1 + 0.12 * Math.sin(Math.PI * air); sh(c, X + 8, 690 - (Math.round(u) - o) * shh + 4, 130 * (1 - 0.4 * air), 16, 0.35 * (1 - 0.5 * air), '#4a1a3a'); at(c, X, Y, 0.22 * Math.sin(TAU * Math.max(0, (o - 0.14) / 0.86)) * air - 0.05, [2 - sq, sq], () => { pf(c, 'M-76 -96L-76 -26C-70 2 70 2 76 -26L76 -96Z', lg(c, -76, 0, 76, 0, '#2a2f5a', '#5a64a8', '#232848')); pg(c, [[0, -52], [150, -104], [0, -156], [-150, -104]], lg(c, -150, -150, 150, -60, '#7480c8', '#4a5498', '#323a72'), '#4a5498', 12); pg(c, [[-142, -94], [0, -45], [142, -94], [142, -84], [0, -33], [-142, -84]], '#232848'); el(c, 0, -106, 15, 9, '#ffc83e'); const tw = 30 * Math.sin(TAU * (o - 0.1)) * (0.4 + air * 0.6); ps(c, `M0 -106Q70 -98 112 -88Q${122 + tw * 0.4} -60 ${116 + tw} ${-24 - 18 * air}`, '#e0a51e', 11); el(c, 116 + tw, -18 - 18 * air, 15, 15, '#ffd968'); pf(c, `M${104 + tw} ${-12 - 18 * air}L${98 + tw * 1.3} ${34 - 24 * air}L${138 + tw * 1.3} ${34 - 24 * air}L${128 + tw} ${-12 - 18 * air}Z`, '#ffc83e'); ps(c, 'M-110 -108L-10 -142', 'rgba(255,255,255,.35)', 9); }); if (o < 0.3) for (let i = 0; i < 6; i++) { const s = i % 2 ? 1 : -1, v = o / 0.3; el(c, 955 - o * sw + s * (110 + 70 * v + i * 6), 690 + o * shh - 14 - (i * 9) * v, 15 * (1 - v), 15 * (1 - v), '#fff6ee'); }
};
export const C0551CapHopBooks: React.FC = () => <Cv draw={draw} bg={bg} />;
