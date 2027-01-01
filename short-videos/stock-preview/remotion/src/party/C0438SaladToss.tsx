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
const full = (c: C, f: string | CanvasGradient) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const pf = (c: C, d: string, f: string | CanvasGradient) => { c.fillStyle = f; c.fill(new Path2D(d)); };
const ps = (c: C, d: string, s: string | CanvasGradient, w: number) => { c.strokeStyle = s; c.lineWidth = w; c.stroke(new Path2D(d)); };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: string | CanvasGradient, rot = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); c.fill(); };
const es = (c: C, x: number, y: number, rx: number, ry: number, s: string | CanvasGradient, w: number, rot = 0, a0 = 0, a1 = TAU) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, a0, a1); c.stroke(); };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number | number[], f: string | CanvasGradient) => { c.fillStyle = f; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
const ln = (c: C, p: number[][], s: string | CanvasGradient, w: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const at = (c: C, x: number, y: number, rot: number, s: number | [number, number], f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); if (typeof s === 'number') c.scale(s, s); else c.scale(s[0], s[1]); f(); c.restore(); };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(5)})`; };
const fr = (x: number) => ((x % 1) + 1) % 1;
const arr = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const star = (c: C, x: number, y: number, r: number, k: number, n: number, rot: number, f: string | CanvasGradient) => { c.beginPath(); for (let i = 0; i < n * 2; i++) { const a = rot - Math.PI / 2 + (i * Math.PI) / n, q = i % 2 ? r * k : r; c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.closePath(); c.fillStyle = f; c.fill(); };
const clip = (c: C, d: string, f: () => void) => { c.save(); c.clip(new Path2D(d)); f(); c.restore(); };

/** Gouache: daun, tomato dan timun dilambung berputar di atas mangkuk kayu dalam dapur cerah. */
const X = 960; const dry = (c: C, x: number, y: number, w: number, h: number, a: string, n: number, seed: number) => { const r = mulberry32(seed); for (let i = 0; i < n; i++) { const X0 = x + r() * w, Y = y + r() * h, l = 50 + r() * 180; ln(c, [[X0, Y], [X0 + l, Y + (r() - 0.5) * 12]], ca(a, 0.06 + r() * 0.14), 4 + r() * 18); } };
const bg = (c: C) => { full(c, '#f6e3b8'); dry(c, -100, 0, W + 100, 800, '#fff4d6', 260, 3); dry(c, -100, 0, W + 100, 800, '#eec98a', 160, 4); el(c, X, 470, 560, 470, 'rgba(255,255,255,.28)'); pf(c, 'M0 840C400 822 1500 822 1920 840L1920 1080L0 1080Z', '#e07a4a'); dry(c, -100, 850, W + 100, 220, '#f5a070', 170, 5); dry(c, -100, 850, W + 100, 220, '#b9532c', 120, 6); el(c, X, 1000, 520, 46, 'rgba(110,40,20,.35)'); };
const V: ((c: C) => void)[] = [
  (c) => { pf(c, 'M-90 10C-96 -40 -50 -70 -20 -52C0 -84 60 -74 70 -36C104 -24 100 30 66 36C40 66 -60 66 -90 10Z', '#5fae3c'); pf(c, 'M-64 6C-60 -30 -30 -44 -6 -32C16 -54 46 -44 50 -20C70 -10 66 16 44 20C20 38 -44 40 -64 6Z', '#a5d95a'); ps(c, 'M-76 12C-20 -6 30 -8 84 -4M-20 2L0 -34M10 -4L36 26', '#eafac0', 6); },
  (c) => { el(c, 0, 0, 48, 46, '#c8281e'); el(c, -4, -5, 42, 39, '#ec4a36'); pf(c, 'M-30 -16C-20 -34 4 -36 14 -30C0 -26 -18 -18 -24 -6Z', '#ffa58c'); star(c, 6, -36, 22, 0.35, 5, 0.2, '#3f8a34'); },
  (c) => { el(c, 0, 0, 52, 44, '#3f8f3a'); el(c, 0, 0, 44, 37, '#dff2b0'); for (let i = 0; i < 8; i++) el(c, Math.cos(i * 0.785) * 20, Math.sin(i * 0.785) * 16, 7, 3.5, '#a9d477', i * 0.785); },
  (c) => { el(c, 0, 0, 40, 38, '#d93a72'); el(c, 0, 0, 33, 31, '#fff6f2'); es(c, 0, 0, 18, 17, '#f6c9d6', 4); },
  (c) => { es(c, 0, 0, 50, 28, '#8f4fa0', 12); es(c, 0, 0, 50, 28, '#e5c2ec', 4); },
  (c) => { pf(c, 'M-70 0C-50 -36 50 -36 74 0C50 30 -50 30 -70 0Z', '#2f7d3c'); pf(c, 'M-60 -4C-40 -26 40 -26 62 -2C40 -8 -40 -10 -60 -4Z', '#6fc05a'); ps(c, 'M-64 0L66 0', '#c9eaa0', 5); },
  (c) => { rr(c, -30, -30, 60, 60, 10, '#fff2d2'); rr(c, -30, 14, 60, 16, 8, '#e6cf9c'); },
];
const PT = (() => { const r = mulberry32(13); return arr(40, (i) => ({k: i % 7, a: r(), R: 0.45 + r() * 0.6, d: i % 2 ? 1 : -1, s: 0.8 + r() * 0.5, q: r() * 6})); })();
const draw = (c: C, t: number) => {
  const put = (back: boolean) => PT.forEach((p) => { const u = fr(t * (1 + (p.k % 2)) + p.a), a = Math.PI * (1 - u), isB = p.d < 0; if (isB !== back) return; const x = X + Math.cos(a) * 560 * p.R * p.d * 0.85, y = 780 - Math.sin(Math.PI * u) * 660 * (0.55 + 0.55 * p.R) + 30; at(c, x, y, p.q + TAU * t * (p.k % 2 ? 2 : 1) * p.d, p.s * (back ? 0.86 : 1.06), () => V[p.k](c)); });
  el(c, X, 780, 452, 96, '#6a3a1e'); put(true); for (let i = 0; i < 24; i++) at(c, X + Math.cos(i * 2.4) * 350 * Math.sqrt((i + 1) / 25), 768 + Math.sin(i * 2.4) * 56 * Math.sqrt((i + 1) / 25) + 9 * wave(t, 2, i * 0.3), i, 1.1, () => V[[0, 5, 0, 1, 2, 0, 3][i % 7]](c)); put(false);
  const B = `M${X - 456} 780C${X - 430} 960 ${X - 260} 1016 ${X} 1016C${X + 260} 1016 ${X + 430} 960 ${X + 456} 780C${X + 330} 896 ${X - 330} 896 ${X - 456} 780Z`; pf(c, B, '#b8743c'); clip(c, B, () => { for (let i = 0; i < 9; i++) ps(c, `M${X - 470} ${800 + i * 26}C${X - 200} ${920 + i * 20} ${X + 200} ${920 + i * 20} ${X + 470} ${800 + i * 26}`, i % 2 ? '#8f5226' : '#d99a5c', 9 - i * 0.5); dry(c, X - 420, 860, 500, 140, '#eab67a', 30, 9); dry(c, X + 60, 880, 300, 130, '#7c431e', 30, 10); }); ps(c, `M${X - 456} 780C${X - 330} 896 ${X + 330} 896 ${X + 456} 780`, '#f0c48c', 12);
  for (const s of [-1, 1]) at(c, X + s * 330, 760, s * (0.62 + 0.13 * wave(t, 2, s * 0.25)), 1, () => { pf(c, 'M-14 -360C-16 -380 16 -380 14 -360L12 -60C50 -40 46 60 0 76C-46 60 -50 -40 -12 -60Z', '#d99a5c'); pf(c, 'M-4 -350L2 -350L0 -50C20 -30 18 30 -6 50C-26 30 -24 -20 -6 -50Z', '#f5cf9c'); });
};
export const C0438SaladToss: React.FC = () => <Cv draw={draw} bg={bg} />;
