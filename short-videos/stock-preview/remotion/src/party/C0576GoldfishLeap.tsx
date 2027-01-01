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
const es = (c: C, x: number, y: number, rx: number, ry: number, s: string | CanvasGradient, w: number, rot = 0, a0 = 0, a1 = TAU) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, a0, a1); c.stroke(); };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number | number[], f: string | CanvasGradient) => { c.fillStyle = f; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
const ln = (c: C, p: number[][], s: string | CanvasGradient, w: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const at = (c: C, x: number, y: number, rot: number, s: number | [number, number], f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); if (typeof s === 'number') c.scale(s, s); else c.scale(s[0], s[1]); f(); c.restore(); };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(5)})`; };
const sm = (a: number, b: number, x: number) => { const k = Math.max(0, Math.min(1, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;

/** Minimalis: ikan emas melompat dari balang ke balang yang lebih besar tanpa henti. */
const bg = (c: C) => { full(c, lg(c, 0, 0, 0, 860, '#e3f3fb', '#f4fafc')); rr(c, 0, 858, W, 222, 0, lg(c, 0, 858, 0, H, '#d5e6ee', '#bdd6e2')); ln(c, [[0, 858], [W, 858]], '#aac9d8', 4); };
const draw = (c: C, t: number) => {
  const n = 3, o = fr(t * n + 0.55), s = 1.62, cx = -70, by = 900, D = 560, R0 = 118, zoom = sm(0.62, 1, o) * 1, K = (k: number) => s ** (k - zoom), bx = (k: number) => cx + D * K(k), rad = (k: number) => R0 * K(k), wl = (k: number) => by - rad(k) * 1.12; const jp = Math.max(0, Math.min(1, (o - 0.18) / 0.4)), fs = (k: number) => 1 * K(k); const bowl = (k: number, back: boolean) => { const x = bx(k), r = rad(k), y = by - r * 0.86, sl = Math.max(0, 1 - Math.abs((k === 0 ? jp - 0.1 : k === 1 ? jp - 0.93 : 9)) / 0.16); if (x - r > W + 100 || r < 4) return; if (back) { el(c, x + r * 0.1, by + 4, r * 1.06, r * 0.11, 'rgba(70,120,146,.28)'); el(c, x, y, r, r * 0.9, 'rgba(255,255,255,.5)'); c.save(); c.beginPath(); c.ellipse(x, y, r * 0.95, r * 0.85, 0, 0, TAU); c.clip(); let d = `M${x - r} ${by + 10}L${x - r} ${wl(k)}`; for (let i = 0; i <= 24; i++) d += `L${x - r + (i / 24) * 2 * r} ${wl(k) + r * 0.035 * Math.sin(i * 0.8 + TAU * t * 9) + r * 0.13 * sl * Math.cos((i / 24 - 0.5) * 12)}`; pf(c, d + `L${x + r} ${by + 10}Z`, lg(c, 0, wl(k), 0, by, '#a8def2', '#6cc0e4')); for (let i = 0; i < 9; i++) el(c, x - r * 0.6 + i * r * 0.15, by - r * 0.07 + (i % 2) * r * 0.03, r * 0.1, r * 0.06, ['#f5e6c8', '#e0cfa8', '#ffffff'][i % 3]); for (let i = 0; i < 2; i++) ps(c, `M${x - r * (0.5 - i * 0.16)} ${by - r * 0.06}q${r * 0.13 * wave(t, 3, i * 0.2)} ${-r * 0.3} ${r * 0.03} ${-r * (0.56 - i * 0.14)}`, '#5fb98a', r * 0.05); c.restore(); } else { es(c, x, y, r, r * 0.9, 'rgba(120,180,206,.85)', Math.max(2, r * 0.024)); c.save(); c.translate(x, by - r * 1.64); es(c, 0, 0, r * 0.56, r * 0.085, 'rgba(120,180,206,.95)', Math.max(2, r * 0.03)); c.restore(); es(c, x, y, r * 0.84, r * 0.75, 'rgba(255,255,255,.85)', r * 0.05, 0, 3.5, 4.1); } };
  for (let k = 4; k >= -5; k--) bowl(k, true); const x0 = bx(0), x1 = bx(1), u = jp, inA = [x0, by - rad(0) * 0.72], inB = [x1, by - rad(1) * 0.72], pk = Math.min(wl(0), wl(1)) - rad(1) * 1.75; const q = (v: number) => { const a = (1 - v) * (1 - v), b = 2 * v * (1 - v), d = v * v; return [a * inA[0] + b * (x0 + x1) / 2 + d * inB[0], a * inA[1] + b * (2 * pk - (inA[1] + inB[1]) / 2) + d * inB[1]]; }; let fx: number[], ang: number, sc: number; if (u <= 0) { fx = [inA[0] - rad(0) * 0.28 * Math.sin((1 - o / 0.18) * Math.PI), inA[1]]; ang = 0; sc = K(0); } else if (u < 1) { fx = q(u); const e = q(u + 0.01); ang = Math.atan2(e[1] - fx[1], e[0] - fx[0]); sc = K(0) * (1 - u) + K(0) * u * 1.0; sc = K(0) * (1 + (s - 1) * u * 0.9); } else { const v = (o - 0.58) / 0.42, z0 = 1 + (s - 1) * 0.9; fx = [inB[0] + 0 * v, inB[1]]; ang = 1.1 * (1 - sm(0, 0.35, v)); sc = K(0) * (z0 + (s - z0) * v); } if (u <= 0 && o < 0.18) ang = -1.1 * sm(0.3, 1, o / 0.18); at(c, fx[0], fx[1], ang, sc * 1.15, () => { const f = wave(t, 18); pf(c, `M-30 0C-52 ${-26 + 10 * f} -74 ${-30 + 14 * f} -78 ${-22 + 16 * f}C-66 -6 -66 6 -78 ${22 + 16 * f}C-74 ${30 + 14 * f} -52 ${26 + 10 * f} -30 0Z`, '#ff9a4a'); pf(c, 'M-12 -20C-4 -44 18 -42 24 -18Z', '#ff8a3a'); pf(c, 'M-40 0C-26 -30 28 -34 46 0C28 32 -26 28 -40 0Z', lg(c, 0, -28, 0, 28, '#ff7a2a', '#ffb45a')); pf(c, `M0 8C-8 ${24 + 6 * f} -18 ${28 + 6 * f} -22 ${24 + 6 * f}C-16 16 -12 10 0 8Z`, '#ff9a4a'); el(c, 28, -5, 5.6, 5.6, '#ffffff'); el(c, 29.5, -5, 3.2, 3.2, '#22323a'); ps(c, 'M14 -16Q8 0 14 15', 'rgba(200,80,10,.4)', 3); });
  for (const [k, c0] of [[0, 0.1], [1, 0.93]] as [number, number][]) { const v = (u - c0) / 0.5 * (k ? 1 : 1), vv = k ? (o - (0.18 + 0.4 * 0.93)) / 0.2 : v; if (vv > 0 && vv < 1) for (let i = 0; i < 13; i++) { const a = -Math.PI * (0.18 + 0.64 * (i / 12)), sp = rad(k) * (1 + (i % 3) * 0.36), X = bx(k) + Math.cos(a) * sp * vv * 0.8, Y = wl(k) - rad(k) * 0.3 + Math.sin(a) * sp * vv * 1.6 + rad(k) * 2.2 * vv * vv; el(c, X, Y, rad(k) * 0.045 * (1 - vv * 0.6), rad(k) * 0.06 * (1 - vv * 0.6), ca('#6cc0e4', 1 - vv)); } } for (let k = 4; k >= -5; k--) bowl(k, false);
};
export const C0576GoldfishLeap: React.FC = () => <Cv draw={draw} bg={bg} />;
