import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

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
const at = (c: C, x: number, y: number, rot: number, s: number | [number, number], f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); if (typeof s === 'number') c.scale(s, s); else c.scale(s[0], s[1]); f(); c.restore(); };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(5)})`; };
const glow = (c: C, x: number, y: number, r: number, h: string, a: number, add = true) => { if (a <= 0 || r <= 0) return; const o = c.globalCompositeOperation; if (add) c.globalCompositeOperation = 'lighter'; c.fillStyle = rg(c, x, y, r, ca(h, a), [0.35, ca(h, a * 0.4)], [1, ca(h, 0)]); c.fillRect(x - r, y - r, 2 * r, 2 * r); c.globalCompositeOperation = o; };
const fr = (x: number) => ((x % 1) + 1) % 1;
const arr = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const spk = (c: C, x: number, y: number, r: number, h: string, a: number) => { if (a <= 0.01) return; glow(c, x, y, r * 0.7, h, a * 0.5); c.fillStyle = ca('#ffffff', a); c.beginPath(); for (let i = 0; i < 8; i++) { const q = i % 2 ? r * 0.07 : i % 4 ? r * 0.62 : r, b = (i * Math.PI) / 4 - Math.PI / 2; c.lineTo(x + Math.cos(b) * q, y + Math.sin(b) * q); } c.fill(); };

/** Zarah kelopak ros mengalir mengikut lengkung hati, berpusar masuk dan keluar tanpa henti. */
const X = 960, Y = 520; const HP = (a: number, k: number) => [X + k * 16 * Math.sin(a) ** 3 * 23, Y - k * (13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) * 23];
const PT = (() => { const r = mulberry32(5); return arr(620, (i) => ({a: r(), d: (r() + r() + r() - 1.5) / 1.5, s: 10 + r() * 15, p: r(), h: Math.floor(r() * 4), k: i % 5 === 0, q: r() * 6})); })();
let SP: HTMLCanvasElement[] | null = null;
const bg = (c: C) => { full(c, rg(c, X, Y, 1150, '#fffaf2', '#fdeadf', '#f3cdc4')); glow(c, X, Y, 560, '#ffd9c8', 0.5, false); };
const draw = (c: C, t: number) => {
  SP ??= [['#e0304a', '#8f0f2a', '#ff8a98'], ['#c91f3c', '#6e0a20', '#f2687c'], ['#f05a72', '#a82240', '#ffb0ba'], ['#ffc2c6', '#d9838e', '#fff2f0']].map(([a, b, l]) => mk((k) => { k.translate(40, 40); pf(k, 'M0 -32C26 -30 34 2 22 24C10 36 -10 36 -22 24C-34 2 -26 -30 0 -32Z', lg(k, -20, -30, 20, 30, l, a, b)); ps(k, 'M-2 26C-6 6 -2 -12 2 -26', 'rgba(255,255,255,.28)', 2.4); pf(k, 'M-18 14C-26 0 -18 -22 -4 -28C-14 -12 -16 2 -18 14Z', 'rgba(255,255,255,.3)'); }, 80, 80));
  const put = (q: (typeof PT)[number], x: number, y: number, s: number, al: number, u: number) => { if (al <= 0.01) return; c.globalAlpha = al; at(c, x, y, q.q + TAU * t * (q.h % 2 ? 2 : -2), [s, s * (0.3 + 0.7 * Math.abs(wave(t, 2 + (q.h % 2), q.p + u)))], () => c.drawImage(SP![q.h], -40, -40, 80, 80)); c.globalAlpha = 1; };
  for (const q of PT) { const z = 0.5 + 0.5 * wave(t, 1, q.p); if (q.k) { const u = fr(t + q.p), a = q.a * TAU, k = 1 + 2.3 * u ** 1.6, p = HP(a + u * 1.4, k); put(q, p[0], p[1] + 60 * u, (q.s / 32) * (1 + u), Math.min(1, u * 6) * (1 - u), u); } else { const a = (q.a + t) * TAU, w = 1 + q.d * (0.1 + 0.05 * wave(t, 1, q.p)), p = HP(a, w); put(q, p[0] + 9 * wave(t, 2, q.p), p[1] + 9 * wave(t, 2, q.p + 0.25), (q.s / 32) * (0.85 + 0.35 * z), 1, 0); } }
  const P = (o: number) => arr(60, (i) => HP((i / 59) * 0.5 + o * TAU, 1)); for (const o of [t, t + 0.5]) { const Q = P(o); for (let i = 1; i < 60; i++) { glow(c, Q[i][0], Q[i][1], 26, '#ffe3b8', 0.1 * (i / 60), false); } spk(c, Q[59][0], Q[59][1], 60, '#ffe9c8', 0.9); } for (let i = 0; i < 16; i++) { const p = HP(i * 2.4, 1); spk(c, p[0], p[1], 34, '#fff0dc', pulse(fr(t * 2), i / 16, 0.04)); }
};
export const C0481PetalHeartSwirl: React.FC = () => <Cv draw={draw} bg={bg} />;
