import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {H, TAU, useT, W} from '../lib';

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
const full = (c: C, f: string | CanvasGradient) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const pf = (c: C, d: string, f: string | CanvasGradient) => { c.fillStyle = f; c.fill(new Path2D(d)); };
const ps = (c: C, d: string, s: string | CanvasGradient, w: number) => { c.strokeStyle = s; c.lineWidth = w; c.stroke(new Path2D(d)); };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: string | CanvasGradient, rot = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); c.fill(); };
const es = (c: C, x: number, y: number, rx: number, ry: number, s: string | CanvasGradient, w: number, rot = 0, a0 = 0, a1 = TAU) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, a0, a1); c.stroke(); };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number | number[], f: string | CanvasGradient) => { c.fillStyle = f; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
const ln = (c: C, p: number[][], s: string | CanvasGradient, w: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const at = (c: C, x: number, y: number, rot: number, s: number | [number, number], f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); if (typeof s === 'number') c.scale(s, s); else c.scale(s[0], s[1]); f(); c.restore(); };
const sm = (a: number, b: number, x: number) => { const k = Math.max(0, Math.min(1, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
/** Naik di a..b, turun di c..d (0..1..0). */
const ud = (t: number, a: number, b: number, c: number, d: number) => sm(a, b, t) * (1 - sm(c, d, t));
const arr = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
/** Titik halftone dalam segi empat: saiz = f(x,y). */
const ht = (c: C, x0: number, y0: number, w: number, h: number, g: number, f: (x: number, y: number) => number, col: string) => { c.fillStyle = col; for (let j = 0; j * g * 0.866 <= h; j++) for (let i = 0; i * g <= w + g; i++) { const x = x0 + i * g + (j % 2 ? g / 2 : 0), y = y0 + j * g * 0.866, q = f(x, y); if (q > 0.3) { c.beginPath(); c.arc(x, y, q, 0, TAU); c.fill(); } } };

/** Kartun garis tebal: gulungan ijazah bergolek masuk, bertindih jadi piramid lalu bergolek keluar. */
const K = '#1f1a33'; const bg = (c: C) => { full(c, '#6fb8e8'); ht(c, 0, 0, W, 860, 34, (_, y) => Math.max(0, (y - 260) / 62), '#8accf2'); for (let i = 0; i < 5; i++) rr(c, 100 + i * 390, 60, 190, 90, 45, 'rgba(255,255,255,.25)'); rr(c, -20, 864, W + 40, 240, 0, K); rr(c, -20, 874, W + 40, 240, 0, '#e8a860'); rr(c, -20, 874, W + 40, 22, 0, '#f9cf92'); for (let i = 0; i < 16; i++) ps(c, `M${i * 130} ${930 + (i % 3) * 36}q40 -9 80 0t50 2`, '#b9743a', 6); };
const R = 84, PS = arr(5, (r) => arr(5 - r, (i) => [960 + (i - (4 - r) / 2) * R * 2.03, 866 - R - r * R * 1.76])).flat(); const roll = (c: C, x: number, y: number, a: number, k: number) => { at(c, x, y, a, 1, () => { el(c, 0, 0, R, R, K); el(c, 0, 0, R - 8, R - 8, '#fff3d6'); c.beginPath(); for (let i = 0; i <= 90; i++) { const u = i / 90, q = u * TAU * 3.1, r = 9 + (R - 21) * u; c.lineTo(Math.cos(q) * r, Math.sin(q) * r); } c.strokeStyle = K; c.lineWidth = 6.5; c.stroke(); es(c, 0, 0, R - 11, R - 11, '#f2d9a4', 6, 0, 0.3, 2.2); const h = ['#e8404e', '#3a6fe0', '#f2b52e'][k % 3]; at(c, 0, -R + 2, 0, 1, () => { for (const s of [-1, 1]) { pf(c, `M0 0C${s * 16} -34 ${s * 56} -32 ${s * 52} -4C${s * 54} 20 ${s * 18} 18 0 0Z`, h); ps(c, `M0 0C${s * 16} -34 ${s * 56} -32 ${s * 52} -4C${s * 54} 20 ${s * 18} 18 0 0Z`, K, 6); } el(c, 0, 0, 16, 15, K); el(c, 0, 0, 10, 9, h); }); }); };
const draw = (c: C, t0: number) => {
  const t = fr(t0 + 0.52); for (let i = 0; i < 3; i++) { const u = fr(t0 + i / 3), x = -260 + 2440 * u, y = 140 + i * 74; for (const e of [7, 0]) for (const [a, b, r] of [[-66, 6, 42], [0, -14, 60], [70, 8, 44]]) el(c, x + a, y + b, r + e, r * 0.66 + e, e ? K : '#ffffff'); } const D = PS.map((p, i) => { const a = 0.02 + i * 0.026, b = 0.66 + (14 - i) * 0.0085, v = Math.max(0, Math.min(1, (t - a) / 0.1)), w = Math.max(0, Math.min(1, (t - b) / 0.17)); let x = p[0], y = p[1]; if (v < 1) { const s = 1 - v; x = p[0] - 1500 * s; y = Math.min(866 - R, p[1] - (p[1] < 760 ? 260 * Math.sin(Math.PI * Math.min(1, v * 1)) : 0) + (866 - R - p[1]) * s); } if (w > 0) { const e = w * w; x = p[0] + 1750 * e; y = p[1] + (866 - R - p[1]) * sm(0, 0.5, w); } const g = v >= 1 && v < 1.01 ? Math.exp(-Math.max(0, t - a - 0.1) * 40) * Math.sin((t - a - 0.1) * 160) * 9 : 0; return [x, y - Math.abs(g), (x - p[0]) / R + 0.12 * ((i % 3) - 1), i]; });
  for (const [x, y] of D) if (x > -200 && x < W + 200) el(c, x + 10, 872, R * (0.95 - Math.min(0.5, (866 - R - y) / 900)), 10, 'rgba(60,30,20,.35)'); D.forEach(([x, y, a, i]) => { if (x > -200 && x < W + 200) roll(c, x, y, a, i); }); const s = ud(t, 0.5, 0.56, 0.62, 0.68); if (s > 0) for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU + 0.26, r = 130 + 60 * s; const X = 960 + Math.cos(a) * r, Y = 866 - R - 4 * R * 1.76 + Math.sin(a) * r * 0.9; if (Y < 300) { ln(c, [[X, Y], [X + Math.cos(a) * 46 * s, Y + Math.sin(a) * 46 * s]], K, 17); ln(c, [[X, Y], [X + Math.cos(a) * 46 * s, Y + Math.sin(a) * 46 * s]], '#ffe04a', 8); } }
};
export const C0552ScrollPyramid: React.FC = () => <Cv draw={draw} bg={bg} />;
