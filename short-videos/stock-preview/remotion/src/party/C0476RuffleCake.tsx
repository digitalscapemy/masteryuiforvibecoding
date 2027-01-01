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
const es = (c: C, x: number, y: number, rx: number, ry: number, s: string | CanvasGradient, w: number, rot = 0, a0 = 0, a1 = TAU) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, a0, a1); c.stroke(); };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number | number[], f: string | CanvasGradient) => { c.fillStyle = f; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
const at = (c: C, x: number, y: number, rot: number, s: number | [number, number], f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); if (typeof s === 'number') c.scale(s, s); else c.scale(s[0], s[1]); f(); c.restore(); };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(5)})`; };
const mx = (a: string, b: string, k0: number) => { const k = Math.max(0, Math.min(1, k0)), p = parseInt(a.slice(1), 16), q = parseInt(b.slice(1), 16), f = (s: number) => Math.round(((p >> s) & 255) * (1 - k) + ((q >> s) & 255) * k); return '#' + ((1 << 24) | (f(16) << 16) | (f(8) << 8) | f(0)).toString(16).slice(1); };
const sh = (c: C, x: number, y: number, rx: number, ry: number, a: number, h = '#000000') => { c.save(); c.translate(x, y); c.scale(1, ry / rx); c.fillStyle = rg(c, 0, 0, rx, ca(h, a), [0.5, ca(h, a * 0.55)], [1, ca(h, 0)]); c.fillRect(-rx, -rx, 2 * rx, 2 * rx); c.restore(); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const arr = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));

/** Plastisin: kek pengantin beropol lima tingkat berputar, bunga gula mekar dan mutiara berkilat. */
const X = 1290; const ball = (c: C, x: number, y: number, r: number, a: string) => el(c, x, y, r, r * 0.96, rg(c, x - r * 0.35, y - r * 0.42, r * 1.55, mx(a, '#ffffff', 0.55), a, mx(a, '#5a2a4a', 0.42)));
const bg = (c: C) => { full(c, rg(c, 900, 360, 1400, '#d9f3e6', '#b0e0cc', '#86c6ae')); const r = mulberry32(6); for (let i = 0; i < 160; i++) es(c, r() * W, r() * 800, 20 + r() * 50, 8 + r() * 26, `rgba(255,255,255,${0.1 * r()})`, 3, r() * 3, 0, 2 + r() * 2); for (const [x, y, s] of [[170, 760, 1.2], [440, 810, 0.9], [1830, 780, 1.1]]) { for (const [a, b, q] of [[-80, 20, 90], [70, 10, 100], [0, -60, 110], [-20, 50, 90]]) ball(c, x + a * s, y + b * s, q * s, '#6fbf8f'); for (let i = 0; i < 9; i++) ball(c, x + Math.cos(i * 2.4) * 110 * s, y - 10 + Math.sin(i * 2.4) * 80 * s, 15 * s, i % 2 ? '#ffffff' : '#ff9fb8'); } pf(c, 'M0 880C500 850 1500 850 1920 880L1920 1080L0 1080Z', lg(c, 0, 860, 0, H, '#ffdfe6', '#f5b3c4', '#d98aa2')); sh(c, X + 20, 985, 480, 44, 0.4, '#7a2a4a'); };
const TR = [[330, 905, 150], [262, 760, 138], [198, 626, 124], [138, 506, 108], [84, 402, 92]];
const draw = (c: C, t: number) => {
  c.beginPath(); c.ellipse(X, 950, 400, 66, 0, 0, Math.PI); c.lineTo(X - 400, 926); c.ellipse(X, 926, 400, 66, 0, Math.PI, 0, true); c.closePath(); c.fillStyle = lg(c, X - 400, 0, X + 400, 0, '#c98a5a', '#ffe0b0', '#d99a62', '#a86a42'); c.fill(); el(c, X, 926, 400, 66, rg(c, X - 120, 900, 520, '#fff0d6', '#f2c894', '#d9a06a'));
  TR.forEach(([R, yb, h], k) => { const ry = R * 0.165, cA = k % 2 ? '#ffd3de' : '#fffaf6', cB = k % 2 ? '#d9829c' : '#dcb9b4', rows = 4; rr(c, X - R * 0.94, yb - h, R * 1.88, h, 20, cB);
    for (let j = 0; j < rows; j++) { const y = yb - 12 - ((j + 0.15) * h) / rows, n = Math.round(R / 8.2), dir = k % 2 ? -1 : 1, ph = (dir * t * 4) / n * 1 + j * 0.5 / n; const Q = arr(n, (i) => { const a = (i / n + ph) * TAU; return {x: Math.cos(a), z: Math.sin(a)}; }).filter((q) => q.z > -0.12).sort((a, b) => a.z - b.z); Q.forEach((q) => { const w = (TAU * R) / n * 0.72 * (0.35 + 0.65 * Math.sqrt(Math.max(0, 1 - q.x * q.x))), x = X + q.x * R * 0.97, yy = y + q.z * ry, l = 0.62 - q.x * 0.38; at(c, x, yy, q.x * 0.12, 1, () => { pf(c, `M${-w} -22C${-w * 1.1} 6 ${-w * 0.7} 27 0 25C${w * 0.7} 27 ${w * 1.1} 6 ${w} -22Z`, lg(c, -w, -14, w, 20, mx(cA, '#ffffff', 0.4 * l), mx(cB, cA, 0.35 + 0.6 * l), mx(cB, '#8f4a62', 0.25 * (1 - l)))); ps(c, `M${-w * 0.9} 6C${-w * 0.6} 24 ${w * 0.6} 24 ${w * 0.9} 6`, mx(cA, '#ffffff', 0.5 * l), 3.4); }); }); }
    el(c, X, yb - h, R * 0.95, ry * 0.95, rg(c, X - R * 0.3, yb - h - 10, R * 1.3, '#ffffff', cA, mx(cA, cB, 0.5))); const nb = Math.round(R / 9); arr(nb, (i) => { const a = (i / nb + (t * 2) / nb) * TAU; return [Math.cos(a), Math.sin(a)]; }).filter((p) => p[1] > -0.2).forEach((p) => ball(c, X + p[0] * R * 0.97, yb + 2 + p[1] * ry, 8, '#fff6e6')); });
  const fw = (x: number, y: number, r: number, h: string, ph: number) => { const o = 0.78 + 0.22 * wave(t, 1, ph); for (let j = 0; j < 3; j++) { const n = 6 - j, rr0 = r * (1 - j * 0.28) * o; for (let i = 0; i < n; i++) { const a = (i / n) * TAU + j * 0.5 + ph * 6; ball(c, x + Math.cos(a) * rr0 * 0.55, y + Math.sin(a) * rr0 * 0.5, rr0 * 0.5, mx(h, '#ffffff', j * 0.16)); } } ball(c, x, y, r * 0.2, '#ffd35a'); };
  for (const [x, y, r, h, ph] of [[X - 220, 770, 50, '#ff8fb0', 0], [X - 280, 812, 38, '#ffffff', 0.2], [X - 156, 800, 36, '#ffc9a8', 0.4], [X + 150, 628, 46, '#ffc9a8', 0.6], [X + 206, 664, 36, '#ff8fb0', 0.8], [X + 100, 660, 32, '#ffffff', 0.1], [X - 98, 500, 38, '#ffffff', 0.3], [X - 58, 528, 30, '#ff8fb0', 0.5], [X + 10, 300, 54, '#ff8fb0', 0.15], [X - 46, 322, 36, '#ffffff', 0.45], [X + 60, 326, 36, '#ffc9a8', 0.75]] as [number, number, number, string, number][]) { for (const d of [-0.6, 0.6]) at(c, x, y, (x < X ? Math.PI : 0) + d + 0.06 * wave(t, 2, ph), 1, () => pf(c, `M0 0C${r * 0.5} ${-r * 0.6} ${r * 1.3} ${-r * 0.5} ${r * 1.7} 0C${r * 1.3} ${r * 0.5} ${r * 0.5} ${r * 0.6} 0 0Z`, lg(c, 0, -r * 0.5, 0, r * 0.5, '#9fe0b0', '#5fb482'))); fw(x, y, r, h, ph); }
  for (let i = 0; i < 12; i++) { const u = fr(t + i * 0.618), x = ((i * 263) % 1900) + 50 * Math.sin(u * 7 + i), y = -40 + 1160 * u; at(c, x, y, u * 8 + i, 1, () => { c.scale(1, 0.4 + 0.6 * Math.abs(Math.sin(u * 9 + i))); ball(c, 0, 0, 15, i % 2 ? '#ffb3c6' : '#ffffff'); }); }
};
export const C0476RuffleCake: React.FC = () => <Cv draw={draw} bg={bg} />;
