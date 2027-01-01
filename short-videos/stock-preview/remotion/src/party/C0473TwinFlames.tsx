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
const rr = (c: C, x: number, y: number, w: number, h: number, r: number | number[], f: string | CanvasGradient) => { c.fillStyle = f; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(5)})`; };
const glow = (c: C, x: number, y: number, r: number, h: string, a: number, add = true) => { if (a <= 0 || r <= 0) return; const o = c.globalCompositeOperation; if (add) c.globalCompositeOperation = 'lighter'; c.fillStyle = rg(c, x, y, r, ca(h, a), [0.35, ca(h, a * 0.4)], [1, ca(h, 0)]); c.fillRect(x - r, y - r, 2 * r, 2 * r); c.globalCompositeOperation = o; };
const sm = (a: number, b: number, x: number) => { const k = Math.max(0, Math.min(1, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;

/** Realistik makro: dua api lilin saling mendekat dan bersatu menjadi satu nyala besar. */
const X = 760; const bg = (c: C) => { full(c, '#060302'); glow(c, X, 480, 900, '#7a3208', 0.5); const r = mulberry32(3); for (let i = 0; i < 26; i++) { const q = 30 + r() * 80; el(c, r() * W, r() * H, q, q, ca('#ff9a3a', 0.015 + r() * 0.03)); } };
const FL = (c: C, x: number, y: number, s: number, lean: number, t: number, ph: number, a: number) => { const j = wave(t, 3, ph) * 7 + wave(t, 7, ph * 2) * 3, H0 = 330 * s, W0 = 66 * s, tx = x + lean + j, ty = y - H0 - wave(t, 5, ph) * 12; const sh0 = (k: number, h: number) => `M${x} ${y + 14 * k}C${x - W0 * k} ${y - 4} ${x - W0 * k * 1.12 + lean * 0.12} ${y - H0 * 0.32} ${x + lean * 0.42 - W0 * 0.42 * k} ${y - H0 * 0.6 * h}C${x + lean * 0.66 - W0 * 0.14 * k} ${y - H0 * 0.8 * h} ${tx} ${y - (y - ty) * h} ${tx} ${y - (y - ty) * h}C${x + lean * 0.86 + W0 * 0.18 * k} ${y - H0 * 0.76 * h} ${x + lean * 0.5 + W0 * 0.66 * k} ${y - H0 * 0.52 * h} ${x + W0 * k * 1.02 + lean * 0.14} ${y - H0 * 0.27}C${x + W0 * k} ${y} ${x + W0 * 0.4 * k} ${y + 12 * k} ${x} ${y + 14 * k}Z`;
  c.globalAlpha = a; glow(c, x + lean * 0.4, y - H0 * 0.45, 420 * s, '#ff8a22', 0.5); for (const [k, h, o] of [[1.16, 1.05, 0.14], [1.08, 1.02, 0.22], [1, 1, 0.55]]) pf(c, sh0(k, h), lg(c, 0, ty, 0, y, `rgba(255,120,20,${o * 0.9})`, [0.45, `rgba(255,190,70,${o})`], [0.8, `rgba(255,220,130,${o})`], [1, `rgba(70,110,255,${o * 0.9})`])); pf(c, sh0(0.76, 0.86), lg(c, 0, ty, 0, y, 'rgba(255,214,120,.55)', [0.4, 'rgba(255,244,200,.95)'], [0.75, 'rgba(255,250,226,.95)'], [0.95, 'rgba(255,190,90,.5)'], 'rgba(80,120,255,.15)')); pf(c, sh0(0.5, 0.66), lg(c, 0, y - H0 * 0.66, 0, y, 'rgba(255,255,255,.4)', 'rgba(255,255,248,.95)', 'rgba(255,240,200,.1)')); c.globalAlpha = 1; };
const can = (c: C, x: number, t: number) => { const g = lg(c, x - 92, 0, x + 92, 0, '#3a1608', [0.2, '#b9743a'], [0.5, '#ffe6b8'], [0.8, '#a8622c'], '#2f1006'); rr(c, x - 92, 812, 184, 300, 0, g); c.fillStyle = lg(c, 0, 812, 0, 1060, 'rgba(255,200,110,.55)', 'rgba(60,16,4,.75)'); c.fillRect(x - 92, 812, 184, 300); el(c, x, 812, 92, 22, lg(c, x - 92, 0, x + 92, 0, '#b9783c', '#fff0cc', '#a8662e')); el(c, x, 814, 72, 15, rg(c, x, 812, 76, '#fff6d6', '#ffd68a', '#d98f3e')); for (const [dx, h] of [[-88, 120], [66, 90], [-40, 50]]) { rr(c, x + dx, 818, 22, h + 8 * wave(t, 1, dx), 11, 'rgba(255,226,170,.75)'); el(c, x + dx + 11, 818 + h + 8 * wave(t, 1, dx), 13, 15, '#ffe9c0'); } ps(c, `M${x} 814C${x - 3} 796 ${x + 3} 782 ${x} 764`, '#1a0a06', 9); el(c, x, 766, 6, 6, '#ff7a2e'); };
const draw = (c: C, t: number) => {
  const o = sm(0.08, 0.92, 0.5 - 0.5 * Math.cos(TAU * t)), d = 250 - 92 * o; glow(c, X, 560, 760, '#ff9a3a', 0.26 + 0.14 * o + 0.012 * wave(t, 3, 0.25)); can(c, X - d, t); can(c, X + d, t); const L = d * (0.1 + 0.84 * o); const m = sm(0.7, 1, o); FL(c, X - d, 768, 1, L, t, 0, 1); FL(c, X + d, 768, 1, -L, t, 0.37, 1); if (m > 0.01) FL(c, X, 620, 1.15 * (0.4 + 0.6 * m), 4 * wave(t, 2), t, 0.6, m);
  for (let i = 0; i < 26; i++) { const u = fr(t * (1 + (i % 2)) + i * 0.618), x = X + Math.sin(i * 2.4) * 200 * (1 - 0.5 * o) + Math.sin(u * 7 + i) * 50, y = 560 - 600 * u, r = 3.6 * (1 - u) + 1; glow(c, x, y, r * 6, '#ff9a3a', 0.5 * Math.sin(Math.PI * u)); el(c, x, y, r, r, ca('#ffe2a0', Math.sin(Math.PI * u) * (0.3 + 0.7 * o))); }
};
export const C0473TwinFlames: React.FC = () => <Cv draw={draw} bg={bg} />;
