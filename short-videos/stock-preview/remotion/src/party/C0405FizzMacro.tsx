import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {H, mulberry32, pulse, TAU, useT, W} from '../lib';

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
const el = (c: C, x: number, y: number, rx: number, ry: number, f: string | CanvasGradient, rot = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); c.fill(); };
const es = (c: C, x: number, y: number, rx: number, ry: number, s: string | CanvasGradient, w: number, rot = 0, a0 = 0, a1 = TAU) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, a0, a1); c.stroke(); };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(3)})`; };
const glow = (c: C, x: number, y: number, r: number, h: string, a: number, add = true) => { if (a <= 0 || r <= 0) return; const o = c.globalCompositeOperation; if (add) c.globalCompositeOperation = 'lighter'; c.fillStyle = rg(c, x, y, r, ca(h, a), [0.35, ca(h, a * 0.4)], [1, ca(h, 0)]); c.fillRect(x - r, y - r, 2 * r, 2 * r); c.globalCompositeOperation = o; };
const sh = (c: C, x: number, y: number, rx: number, ry: number, a: number, h = '#000000') => { c.save(); c.translate(x, y); c.scale(1, ry / rx); c.fillStyle = rg(c, 0, 0, rx, ca(h, a), [0.5, ca(h, a * 0.55)], [1, ca(h, 0)]); c.fillRect(-rx, -rx, 2 * rx, 2 * rx); c.restore(); };
const vig = (c: C, a: number, h = '#000000') => { c.fillStyle = st(c.createRadialGradient(W / 2, H / 2, H * 0.45, W / 2, H / 2, W * 0.62), [ca(h, 0), ca(h, a)]); c.fillRect(0, 0, W, H); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const arr = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const spk = (c: C, x: number, y: number, r: number, h: string, a: number) => { if (a <= 0.01) return; glow(c, x, y, r * 0.7, h, a * 0.5); c.fillStyle = ca('#ffffff', a); c.beginPath(); for (let i = 0; i < 8; i++) { const q = i % 2 ? r * 0.07 : i % 4 ? r * 0.62 : r, b = (i * Math.PI) / 4 - Math.PI / 2; c.lineTo(x + Math.cos(b) * q, y + Math.sin(b) * q); } c.fill(); };

/** Makro gelembung soda: buih terbentuk pada kaca, membesar, tanggal dan naik berkilau dalam cecair ambar. */
const bub = (r: number, a: number) => mk((c) => { el(c, r, r, r * 0.95, r * 0.95, rg(c, r * 0.85, r * 0.8, r * 1.25, `rgba(255,236,170,${0.05 * a})`, [0.6, `rgba(255,200,90,${0.16 * a})`], [0.86, `rgba(150,70,8,${0.55 * a})`], [1, `rgba(255,240,190,${0.9 * a})`])); es(c, r, r, r * 0.9, r * 0.9, `rgba(255,246,210,${0.75 * a})`, r * 0.045, 0, 0.4, 2.3); el(c, r * 0.62, r * 0.55, r * 0.2, r * 0.12, `rgba(255,255,255,${0.95 * a})`, -0.7); el(c, r * 1.35, r * 1.42, r * 0.13, r * 0.07, `rgba(255,255,255,${0.7 * a})`, -0.7); }, 2 * r, 2 * r, 2);
const bg = (c: C) => { full(c, lg(c, 0, 0, 0, H, '#ffd36a', '#f2a02a', '#b85a0c', '#5e2506')); glow(c, 960, 260, 900, '#ffe9a0', 0.55); const r = mulberry32(6); for (let i = 0; i < 60; i++) { const q = 30 + r() * 120; el(c, r() * W, r() * H, q, q, ca('#fff0b8', 0.02 + r() * 0.05)); } vig(c, 0.5, '#2c0e00'); };
const PT = (() => { const r = mulberry32(12); return arr(360, () => { const z = r() ** 2.4; return {x: r() * W, p: r(), s: 4 + z * 46, k: z > 0.35 ? 1 : 1 + Math.floor(r() * 2), w: r() * 6, e: r() > 0.5}; }); })();
const ST = (() => { const r = mulberry32(31); return arr(46, (i) => ({x: i % 2 ? r() ** 1.6 * 560 : W - r() ** 1.6 * 560, y: 130 + r() * 840, s: 14 + r() * 42, p: r()})); })();
let B: HTMLCanvasElement[] | null = null;
const draw = (c: C, t: number) => {
  B ??= [bub(60, 1), bub(60, 0.5)];
  for (const q of PT) { const u = fr(q.p + t * q.k), y = H + 70 - (H + 160) * u, s = q.s * (0.55 + 0.45 * u), x = q.x + Math.sin(u * 9 + q.w) * (6 + q.s * 0.4); c.drawImage(B[q.e ? 0 : 1], x - s, y - s, 2 * s, 2 * s); }
  for (const q of ST) { const u = fr(q.p + t), g = Math.min(1, u / 0.66), f = Math.max(0, (u - 0.66) / 0.34), s = q.s * Math.sqrt(g) * (1 - 0.1 * f), y = q.y - f * f * (q.y + 120), x = q.x + Math.sin(f * 14) * 9; if (s > 1) { if (!f) sh(c, x + 4, y + s * 0.9, s * 0.9, s * 0.25, 0.25, '#5a2400'); c.drawImage(B[0], x - s, y - s, 2 * s, 2 * s); } }
  for (let i = 0; i < 12; i++) spk(c, (i * 733) % W, (i * 389) % H, 46, '#fff0b0', pulse(fr(t * 2), i / 12, 0.05) * 0.9);
};
export const C0405FizzMacro: React.FC = () => <Cv draw={draw} bg={bg} />;
