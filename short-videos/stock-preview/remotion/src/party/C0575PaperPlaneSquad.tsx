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
const full = (c: C, f: string | CanvasGradient) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: string | CanvasGradient, rot = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); c.fill(); };
const pg = (c: C, p: number[][], f: string | CanvasGradient, s?: string, w = 1) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); c.fillStyle = f; c.fill(); if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const ln = (c: C, p: number[][], s: string | CanvasGradient, w: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const at = (c: C, x: number, y: number, rot: number, s: number | [number, number], f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); if (typeof s === 'number') c.scale(s, s); else c.scale(s[0], s[1]); f(); c.restore(); };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(5)})`; };
const mx = (a: string, b: string, k0: number) => { const k = Math.max(0, Math.min(1, k0)), p = parseInt(a.slice(1), 16), q = parseInt(b.slice(1), 16), f = (s: number) => Math.round(((p >> s) & 255) * (1 - k) + ((q >> s) & 255) * k); return '#' + ((1 << 24) | (f(16) << 16) | (f(8) << 8) | f(0)).toString(16).slice(1); };
const sm = (a: number, b: number, x: number) => { const k = Math.max(0, Math.min(1, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const arr = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
/** Jaring segi tiga berjitter: [[x,y]×3, hingar, cx, cy]. */
const tris = (x0: number, y0: number, w: number, h: number, nx: number, ny: number, seed: number) => { const r = mulberry32(seed), P = arr((nx + 1) * (ny + 1), (i) => { const a = i % (nx + 1), b = Math.floor(i / (nx + 1)); return [x0 + ((a + (b % 2) * 0.5 + (r() - 0.5) * 0.55) * w) / nx, y0 + ((b + (r() - 0.5) * 0.55) * h) / ny]; }), o: {p: number[][]; n: number; x: number; y: number}[] = []; for (let b = 0; b < ny; b++) for (let a = 0; a < nx; a++) { const i = b * (nx + 1) + a, q = [P[i], P[i + 1], P[i + nx + 1], P[i + nx + 2]]; for (const p of b % 2 ? [[q[0], q[1], q[3]], [q[0], q[3], q[2]]] : [[q[0], q[1], q[2]], [q[1], q[3], q[2]]]) o.push({p, n: r(), x: (p[0][0] + p[1][0] + p[2][0]) / 3, y: (p[0][1] + p[1][1] + p[2][1]) / 3}); } return o; };

/** Origami: skuad kapal terbang kertas terbang berformasi dan bergelung di langit pastel dengan jejak bertitik. */
const bg = (c: C) => { full(c, lg(c, 0, 0, 0, H, '#c9c4f5', '#e6d4f5', '#fde8d8')); for (const q of tris(-80, -80, W + 160, H + 160, 11, 7, 4)) pg(c, q.p, `rgba(255,255,255,${0.02 + q.n * 0.13})`); };
const draw = (c: C, t: number) => {
  const cl = (x: number, y: number, s: number) => at(c, x, y, 0, s, () => { [[-120, 46], [-62, 74], [14, 92], [84, 66], [136, 40]].forEach(([X, R], m) => { for (let k = 0; k < 6; k++) { const a = Math.PI + (k / 6) * Math.PI, b = a + Math.PI / 6; pg(c, [[X, 30], [X + Math.cos(a) * R * 1.1, 30 + Math.sin(a) * R], [X + Math.cos(b) * R * 1.1, 30 + Math.sin(b) * R]], mx('#ffffff', '#d3c6f0', (k / 6) * 0.75 + (m % 2) * 0.08)); } pg(c, [[X - R * 1.1, 30], [X + R * 1.1, 30], [X + R * 0.7, 48], [X - R * 0.7, 48]], '#cdbfec'); }); }); for (let i = 0; i < 4; i++) cl(W + 260 - 2440 * fr(t + i / 4), 190 + ((i * 271) % 620), 1 + (i % 2) * 0.5); const P = (u: number): number[] => { const x0 = -360 + 2640 * u, q = sm(0.3, 0.64, u); const a = q * TAU, R = 250; return [x0 * 1 + Math.sin(a) * R - 160 * Math.sin(Math.PI * q) * 0 + (q > 0 && q < 1 ? 0 : 0), 800 - 240 * sm(0, 1, u) - (1 - Math.cos(a)) * R * 1.05 + 40 * Math.sin(u * 9)]; }; const pl = (x: number, y: number, a: number, s: number, h: string, rl: number) => at(c, x, y, a, s, () => { pg(c, [[74, 0], [-62, -46 - 10 * rl], [-36, -4]], h); pg(c, [[74, 0], [-36, -4], [-44, 32]], mx(h, '#6a5aa8', 0.35)); pg(c, [[74, 0], [-44, 32], [-22, 8]], mx(h, '#6a5aa8', 0.5)); pg(c, [[74, 0], [-62, 42 + 10 * rl], [-22, 8]], mx(h, '#ffffff', 0.4)); ln(c, [[74, 0], [-36, -4]], 'rgba(120,100,180,.4)', 2.4); });
  for (let g = 0; g < 2; g++) { const F = [[0, 0], [-1, -1], [-1, 1], [-2, -2], [-2, 2]]; F.forEach(([a, b], i) => { const u = fr(t + g * 0.5 + 0.2) * 1.18 - 0.02 + a * 0.04, at0 = (v: number) => { const p = P(v), q = P(v + 0.003), d = Math.atan2(q[1] - p[1], q[0] - p[0]); return [p[0] - Math.sin(d) * b * 84, p[1] + Math.cos(d) * b * 84, d]; }; for (let k = 2; k < 26; k++) { const v = u - k * 0.0082, p = at0(v); el(c, p[0], p[1], 4.6 - k * 0.11, 4.6 - k * 0.11, ca('#8a74c9', 0.75 * (1 - k / 26))); } const p = at0(u); pl(p[0] + 10, p[1] + 26, p[2], 1.3, '#c9b8e8', 0); pl(p[0], p[1], p[2], 1.3, ['#ffffff', '#ffe28a', '#ffffff', '#d5c4fa', '#ffe28a', '#ffffff', '#d5c4fa'][i], wave(t, 8, i * 0.2)); }); }
};
export const C0575PaperPlaneSquad: React.FC = () => <Cv draw={draw} bg={bg} />;
