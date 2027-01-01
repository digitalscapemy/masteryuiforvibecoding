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
const grain = (c: C, a: number, seed = 5, n = 26000, dark = '#000000', light = '#ffffff') => { const r = mulberry32(seed); for (let i = 0; i < n; i++) { c.fillStyle = ca(r() > 0.5 ? light : dark, a * r()); c.fillRect(r() * W, r() * H, 1 + r() * 1.6, 1 + r() * 1.6); } };
const fr = (x: number) => ((x % 1) + 1) % 1;
const arr = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));

/** Doodle: roket pensel kuning melancar di langit buku nota, serbuk serutan menjadi asap. */
const K = '#22368a'; const bg = (c: C) => { full(c, '#fdfcf6'); for (let i = 0; i < 20; i++) ln(c, [[0, 76 + i * 54], [W, 76 + i * 54]], '#bcd6ef', 2.4); ln(c, [[150, 0], [150, H]], '#f2a3a8', 3.4); for (let i = 0; i < 5; i++) { el(c, 66, 130 + i * 205, 23, 23, '#d9d8d0'); el(c, 68, 133 + i * 205, 20, 20, '#f3f2ea'); } grain(c, 0.03, 2, 12000); };
const draw = (c: C, t: number) => {
  const wb = (k: number) => 2.2 * wave(t, 6, k); const sk = (d: string, w = 6) => { ps(c, d, K, w); c.save(); c.translate(wb(0.1), wb(0.4)); ps(c, d, ca(K, 0.35), w * 0.5); c.restore(); }; for (let i = 0; i < 19; i++) { const u = fr(t * 2 + i * i * 0.137), x = 260 + ((i * 463) % 1600), y = -60 + 1200 * u, q = i % 4; at(c, x, y, 0.3 * wave(t, 1, i * 0.3), 1, () => { if (q === 0) { const p = arr(11, (k) => { const a = -Math.PI / 2 + (k * Math.PI) / 5, r = k % 2 ? 12 : 29; return [Math.cos(a) * r, Math.sin(a) * r]; }); ln(c, p, K, 4.5); } else if (q === 1) { ln(c, [[0, -34], [0, 34]], ca(K, 0.5), 4); } else if (q === 2) { es(c, 0, 0, 23, 23, K, 4.5); es(c, 0, 0, 40, 11, K, 4, -0.4); } else { ln(c, [[-13, 0], [13, 0]], K, 4.5); ln(c, [[0, -13], [0, 13]], K, 4.5); } }); }
  const X = 660 + 8 * wave(t, 3), Y = 430 + 20 * wave(t, 2); for (let i = 0; i < 46; i++) { const u = fr(t * 3 + i * 0.618), s = ((i * 37) % 100) / 50 - 1, x = X + s * (40 + 260 * u * u), y = Y + 300 + 480 * u, r = (18 + 84 * u) * (0.6 + ((i * 13) % 10) / 20), a = Math.min(1, u * 8) * Math.min(1, (1 - u) * 3); c.save(); c.globalAlpha = a; if (i % 3) { el(c, x, y, r, r, '#fdfcf6'); c.beginPath(); for (let k = 0; k <= 34; k++) { const q = (k / 34) * TAU * 1.6 + i, v = r * (0.35 + 0.65 * (k / 34)); c.lineTo(x + Math.cos(q) * v, y + Math.sin(q) * v); } c.strokeStyle = K; c.lineWidth = 4.5; c.stroke(); } else { at(c, x, y, u * 7 + i, 0.5 + u * 0.9, () => { pf(c, 'M-34 0C-30 -34 30 -34 34 0L24 8C18 -12 -18 -12 -24 8Z', '#f7dfae'); ps(c, 'M-34 0C-30 -34 30 -34 34 0L24 8C18 -12 -18 -12 -24 8Z', K, 4.5); ps(c, 'M-34 0C-30 -34 30 -34 34 0', '#ffc62e', 7); }); } c.restore(); }
  at(c, X, Y, 0.025 * wave(t, 3, 0.2), 1, () => { const fl = (w: number, h: number, f: string) => { const d = `M${-w} 262C${-w * 1.3} ${262 + h * 0.5} ${-w * 0.3 + wb(0.2) * 4} ${262 + h * 0.7} ${wb(0.3) * 5} ${262 + h}C${w * 0.4 + wb(0.5) * 4} ${262 + h * 0.7} ${w * 1.3} ${262 + h * 0.5} ${w} 262Z`; pf(c, d, f); sk(d, 5.5); }; fl(64, 190 + 26 * wave(t, 12), '#ff8a3a'); fl(34, 110 + 18 * wave(t, 12, 0.3), '#ffe04a'); for (const s of [-1, 1]) { const d = `M${s * 72} 90C${s * 130} 130 ${s * 164} 190 ${s * 158} 270C${s * 130} 232 ${s * 100} 218 ${s * 72} 214Z`; pf(c, d, '#ff6f61'); sk(d); for (let k = 0; k < 4; k++) ln(c, [[s * 84, 130 + k * 22], [s * (106 + k * 9), 146 + k * 24]], K, 3.5); } pf(c, 'M-72 -150L72 -150L72 190L-72 190Z', '#ffc62e'); pf(c, 'M-72 -150L-26 -150L-26 190L-72 190Z', '#ffe07a'); pf(c, 'M30 -150L72 -150L72 190L30 190Z', '#f0a51e'); rr(c, -72, 186, 144, 30, 0, '#c9d6e6'); rr(c, -72, 214, 144, 46, [0, 0, 16, 16], '#f79aa8'); pf(c, 'M-72 -150C-50 -172 -44 -130 -24 -152C-6 -172 8 -130 26 -152C44 -172 52 -130 72 -150L0 -330Z', '#f9e2b6'); pf(c, 'M-25 -268L25 -268L0 -330Z', K); sk('M-72 -150L-72 190L72 190L72 -150M-26 -146L-26 188M28 -146L28 188M-72 188L-72 216L72 216L72 188M-72 200L72 200M-72 216L-72 246Q-72 260 -56 260L56 260Q72 260 72 246L72 216M-72 -150C-50 -172 -44 -130 -24 -152C-6 -172 8 -130 26 -152C44 -172 52 -130 72 -150L0 -330Z'); el(c, 0, -30, 46, 46, '#fdfcf6'); el(c, 0, -30, 34, 34, '#9fd4f5'); sk('M46 -30A46 46 0 1 1 -46 -30A46 46 0 1 1 46 -30M34 -30A34 34 0 1 1 -34 -30A34 34 0 1 1 34 -30', 5); ps(c, 'M-18 -40Q-12 -52 2 -54', '#ffffff', 7); for (const s of [-1, 1]) for (let k = 0; k < 3; k++) { const y = -250 + k * 70, l = 60 + 30 * wave(t, 6, k * 0.3 + (s > 0 ? 0.5 : 0)); ln(c, [[s * (110 + k * 18), y], [s * (110 + k * 18), y + l]], ca(K, 0.7), 5); } });
};
export const C0560PencilRocket: React.FC = () => <Cv draw={draw} bg={bg} />;
