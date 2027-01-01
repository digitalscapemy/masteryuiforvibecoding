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
const fr = (x: number) => ((x % 1) + 1) % 1;
const star = (c: C, x: number, y: number, r: number, k: number, n: number, rot: number, f: string | CanvasGradient) => { c.beginPath(); for (let i = 0; i < n * 2; i++) { const a = rot - Math.PI / 2 + (i * Math.PI) / n, q = i % 2 ? r * k : r; c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.closePath(); c.fillStyle = f; c.fill(); };
const clip = (c: C, d: string, f: () => void) => { c.save(); c.clip(new Path2D(d)); f(); c.restore(); };

/** Vektor rata: kelalang makmal menggelegak dan memuntahkan confetti warna-warni. */
const bg = (c: C) => { full(c, lg(c, 0, 0, 0, H, '#5a3fae', '#7a5ad0')); for (let i = 0; i < 20; i++) for (let j = 0; j < 9; j++) { const x = i * 104 + (j % 2) * 52, y = j * 90 + 20; c.beginPath(); for (let k = 0; k < 6; k++) c.lineTo(x + Math.cos(k * 1.0472 + 0.5236) * 52, y + Math.sin(k * 1.0472 + 0.5236) * 52); c.closePath(); c.strokeStyle = 'rgba(255,255,255,.06)'; c.lineWidth = 4; c.stroke(); } rr(c, 0, 860, W, 220, 0, '#f4f0ff'); rr(c, 0, 860, W, 24, 0, '#d5c9f5'); rr(c, 0, 950, W, 130, 0, '#c2b2ec'); for (let i = 0; i < 5; i++) { rr(c, 60 + i * 380, 976, 320, 120, 12, '#b3a0e4'); rr(c, 180 + i * 380, 1000, 80, 14, 7, '#8f78d0'); } };
const draw = (c: C, t: number) => {
  const X = 960, B = 866, lim = ['#c8f04a', '#a0d82a']; el(c, X, B, 300, 20, 'rgba(70,40,140,.3)'); const fl = (x: number, s: number, h: string, h2: string, ph: number, lv: number) => at(c, x, B, 0.012 * wave(t, 12, ph), s, () => { const d = 'M-52 -430L-52 -290L-218 -52C-238 -18 -222 0 -190 0L190 0C222 0 238 -18 218 -52L52 -290L52 -430Z'; pf(c, d, 'rgba(255,255,255,.24)'); clip(c, d, () => { let p = `M-260 20L-260 ${lv}`; for (let i = 0; i <= 26; i++) p += `L${-260 + i * 20} ${lv + 11 * Math.sin(i * 0.7 + TAU * (t * 3 + ph)) + 6 * Math.sin(i * 1.3 - TAU * (t * 2 + ph))}`; pf(c, p + 'L260 20Z', h); let q = `M-260 20L-260 ${lv + 30}`; for (let i = 0; i <= 26; i++) q += `L${-260 + i * 20} ${lv + 34 + 11 * Math.sin(i * 0.7 - TAU * (t * 2 + ph))}`; pf(c, q + 'L260 20Z', h2); for (let i = 0; i < 20; i++) { const u = fr(t * 3 + i * i * 0.137 + ph), y = -4 + (lv + 4) * u, r = (6 + (i % 4) * 4) * Math.min(1, u * 5); el(c, -150 + ((i * 67) % 300) * 1 + 8 * Math.sin(u * 12 + i), y, r * (u > 0.94 ? 1.3 : 1), r, ca('#ffffff', 0.5 * Math.min(1, (1 - u) * 8))); } pg(c, [[-38, -430], [-20, -430], [-20, -286], [-176, -40], [-198, -40], [-38, -292]], 'rgba(255,255,255,.35)'); }); ps(c, d, '#ffffff', 9); rr(c, -68, -446, 136, 26, 13, '#ffffff'); for (let i = 0; i < 4; i++) ln(c, [[90 + i * 22 - 10, -190 + i * 36], [124 + i * 22, -190 + i * 36]], 'rgba(255,255,255,.8)', 6); });
  const Cn = ['#ff6fa8', '#ffd24a', '#4ae0d0', '#ffffff', '#c8f04a', '#ff9a4a']; for (let i = 0; i < 130; i++) { const u = fr(t * 2 + i * i * 0.0713), s = (((i * 73) % 200) / 100 - 1), sp = 560 + ((i * 37) % 300), x = X + s * (50 + 780 * u), y = 430 - sp * 2.1 * u * (1 - u * 0.62) + 1100 * Math.max(0, u - 0.1) ** 2, al = Math.min(1, u * 14) * Math.min(1, (1 - u) * 6); c.globalAlpha = al; at(c, x, y, u * 13 + i, [1, 0.3 + 0.7 * Math.abs(Math.cos(u * 17 + i))], () => { const h = Cn[i % 6], r = 9 + (i % 3) * 4; if (i % 4 === 0) el(c, 0, 0, r, r, h); else if (i % 4 === 1) star(c, 0, 0, r * 1.5, 0.48, 5, 0, h); else if (i % 4 === 2) rr(c, -r, -r * 0.6, 2 * r, r * 1.2, 2, h); else ps(c, `M${-r * 1.8} 0q${r * 0.9} ${-r * 1.4} ${r * 1.8} 0t${r * 1.8} 0`, h, 6); }); c.globalAlpha = 1; } fl(X, 1, lim[0], lim[1], 0, -210); fl(420, 0.62, '#4ae0d0', '#2fb8ac', 0.3, -160); fl(1500, 0.62, '#ff8ab8', '#e8609a', 0.6, -150); for (let i = 0; i < 9; i++) { const u = fr(t * 3 + i * i * 0.137), r = (30 - 12 * (i % 3)) * Math.sin(Math.PI * Math.min(1, u * 1.1)); if (r > 0) { el(c, X - 44 + ((i * 31) % 88) + (i % 2 ? 30 : -30) * u, 420 - 74 * u, r, r, lim[0]); el(c, X - 50 + ((i * 31) % 88) + (i % 2 ? 30 : -30) * u, 412 - 74 * u, r * 0.3, r * 0.3, 'rgba(255,255,255,.7)'); } }
  for (const s of [-1, 1]) { const bx = X + s * 760; rr(c, bx - 92, 800, 184, 66, 10, '#ffffff'); rr(c, bx - 92, 800, 184, 16, 8, '#d5c9f5'); for (let k = 0; k < 3; k++) { const x = bx - 54 + k * 54, h = Cn[(k + (s > 0 ? 1 : 3)) % 6], l = 30 * (0.5 + 0.5 * wave(t, 2, k * 0.3 + s * 0.2)); rr(c, x - 17, 640, 34, 190, [6, 6, 17, 17], 'rgba(255,255,255,.28)'); rr(c, x - 17, 730 - l, 34, 100 + l, [0, 0, 17, 17], h); rs(c, x - 17, 640, 34, 190, [6, 6, 17, 17], '#ffffff', 6); rr(c, x - 9, 660, 7, 140, 4, 'rgba(255,255,255,.5)'); } rr(c, bx - 92, 800, 184, 20, 8, '#ffffff'); }
};
export const C0568FlaskEruption: React.FC = () => <Cv draw={draw} bg={bg} />;
