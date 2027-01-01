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
const rg = (c: C, x: number, y: number, r: number, ...s: Stop[]) => st(c.createRadialGradient(x, y, 0, x, y, r), s);
const full = (c: C, f: string | CanvasGradient) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: string | CanvasGradient, rot = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); c.fill(); };
const pg = (c: C, p: number[][], f: string | CanvasGradient, s?: string, w = 1) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); c.fillStyle = f; c.fill(); if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const ln = (c: C, p: number[][], s: string | CanvasGradient, w: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(5)})`; };
const mx = (a: string, b: string, k0: number) => { const k = Math.max(0, Math.min(1, k0)), p = parseInt(a.slice(1), 16), q = parseInt(b.slice(1), 16), f = (s: number) => Math.round(((p >> s) & 255) * (1 - k) + ((q >> s) & 255) * k); return '#' + ((1 << 24) | (f(16) << 16) | (f(8) << 8) | f(0)).toString(16).slice(1); };
const glow = (c: C, x: number, y: number, r: number, h: string, a: number, add = true) => { if (a <= 0 || r <= 0) return; const o = c.globalCompositeOperation; if (add) c.globalCompositeOperation = 'lighter'; c.fillStyle = rg(c, x, y, r, ca(h, a), [0.35, ca(h, a * 0.4)], [1, ca(h, 0)]); c.fillRect(x - r, y - r, 2 * r, 2 * r); c.globalCompositeOperation = o; };
const vig = (c: C, a: number, h = '#000000') => { c.fillStyle = st(c.createRadialGradient(W / 2, H / 2, H * 0.45, W / 2, H / 2, W * 0.62), [ca(h, 0), ca(h, a)]); c.fillRect(0, 0, W, H); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const spk = (c: C, x: number, y: number, r: number, h: string, a: number) => { if (a <= 0.01) return; glow(c, x, y, r * 0.7, h, a * 0.5); c.fillStyle = ca('#ffffff', a); c.beginPath(); for (let i = 0; i < 8; i++) { const q = i % 2 ? r * 0.07 : i % 4 ? r * 0.62 : r, b = (i * Math.PI) / 4 - Math.PI / 2; c.lineTo(x + Math.cos(b) * q, y + Math.sin(b) * q); } c.fill(); };
/** Warna logam dari k 0..1 melalui senarai hentian. */
const ramp = (s: string[], k: number) => { const q = Math.max(0, Math.min(0.9999, k)) * (s.length - 1), i = Math.floor(q); return mx(s[i], s[i + 1], q - i); };

/** Gradien fotorealistik: anugerah kristal obelisk dengan pembiasan cyan dan ungu bergerak. */
const X = 1330; const bg = (c: C) => { full(c, rg(c, X, 480, 1500, '#1a2044', '#0b0d1e', '#04040a')); c.fillStyle = lg(c, 0, 850, 0, H, '#0e1020', '#030308'); c.fillRect(0, 850, W, 230); c.fillStyle = lg(c, 0, 840, 0, 870, 'rgba(120,140,220,0)', 'rgba(120,140,220,.16)', 'rgba(120,140,220,0)'); c.fillRect(0, 840, W, 30); };
const CP = ['#060a1e', '#1f4f9a', '#4ad8f0', '#e6fbff', '#9a7af0', '#3a1f7a', '#0c0a24']; const ob = (c: C, t: number) => { const F = (p: number[][], k: number, ang: number) => { c.save(); c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); c.clip(); const y0 = Math.min(...p.map((q) => q[1])), y1 = Math.max(...p.map((q) => q[1])), x0 = Math.min(...p.map((q) => q[0])), x1 = Math.max(...p.map((q) => q[0])), g = c.createLinearGradient(x0, y0, x0 + (x1 - x0) * (1 + ang), y1); for (let i = 0; i <= 14; i++) { const u = i / 14; g.addColorStop(u, ramp(CP, 0.5 + 0.48 * Math.sin(u * 7 + k * 2.3 + 1.4 * Math.sin(TAU * t + k) + 0.8 * Math.sin(u * 13 - TAU * t * 2 + k * 3)))); } c.fillStyle = g; c.fillRect(x0, y0, x1 - x0, y1 - y0); c.globalCompositeOperation = 'lighter'; for (let i = 0; i < 4; i++) { const yy = y0 + (y1 - y0) * (0.5 + 0.6 * wave(t, 1, k * 0.17 + i * 0.25)), hh = 30 + 30 * i; pg(c, [[x0, yy], [x1, yy - 130 * (k % 2 ? 1 : -1)], [x1, yy - 130 * (k % 2 ? 1 : -1) + hh], [x0, yy + hh * 0.6]], ca(['#4ad8f0', '#a86af0', '#ffffff', '#5a8aff'][i], 0.2)); } c.restore(); };
  const A = [X - 130, 800], B = [X + 30, 850], D = [X + 150, 790], a = [X - 84, 300], b = [X + 24, 322], d = [X + 104, 294], T = [X + 14, 130], m = [X - 20, 560]; F([a, b, T], 1, 0.4); F([b, d, T], 2, 0.6); F([a, b, m], 3, 0.3); F([a, m, A], 4, 0.9); F([A, m, B], 5, 0.5); F([b, B, m], 6, 0.2); F([b, d, [X + 92, 560], B], 7, 0.7); F([d, D, B, [X + 92, 560]], 8, 0.4); for (const [p, q, w] of [[a, T, 3], [b, T, 4], [d, T, 3], [a, A, 3], [b, B, 4.5], [d, D, 3], [A, B, 4], [B, D, 3], [a, b, 2.5], [b, d, 2.5]] as [number[], number[], number][]) { ln(c, [p, q], 'rgba(232,250,255,.75)', w); } ln(c, [a, m, B], 'rgba(200,236,255,.4)', 2); ln(c, [A, m, b], 'rgba(200,236,255,.3)', 2); ln(c, [b, [X + 92, 560], D], 'rgba(200,236,255,.3)', 2); };
const draw = (c: C, t: number) => {
  glow(c, X, 480, 560, '#3a4ad0', 0.35); c.save(); c.globalCompositeOperation = 'lighter'; for (let i = 0; i < 7; i++) { const h = ['#ff5a7a', '#ffb04a', '#f5f06a', '#5af0a0', '#4ad8f0', '#5a7aff', '#b06af0'][i], a = 2.62 + i * 0.055 + 0.06 * wave(t, 1); pg(c, [[X - 60, 780], [X - 60 + Math.cos(a) * 1500, 800 - Math.sin(a) * -40 + i * 42 + 40 * wave(t, 1)], [X - 60 + Math.cos(a) * 1500, 860 + i * 42 + 40 * wave(t, 1)]], lg(c, X, 0, X - 1100, 0, ca(h, 0.26), ca(h, 0.1), ca(h, 0))); } c.restore();
  c.save(); c.beginPath(); c.rect(0, 905, W, 180); c.clip(); c.translate(0, 1850); c.scale(1, -1); ob(c, t); c.restore(); c.fillStyle = lg(c, 0, 900, 0, H, 'rgba(6,6,16,.5)', 'rgba(4,4,10,.97)'); c.fillRect(X - 400, 900, 800, 180); pg(c, [[X - 230, 838], [X + 40, 912], [X + 250, 822], [X + 250, 872], [X + 40, 966], [X - 230, 888]], lg(c, X - 230, 0, X + 250, 0, '#15172a', '#4a5074', '#0c0d18', '#33385a', '#0a0b14')); pg(c, [[X - 230, 838], [X + 40, 912], [X + 250, 822], [X, 764]], lg(c, X - 230, 770, X + 250, 910, '#2a2f52', '#12142a')); ln(c, [[X - 230, 838], [X + 40, 912], [X + 250, 822]], 'rgba(190,210,255,.7)', 3); el(c, X + 10, 836, 180, 44, `rgba(90,210,240,${0.2 + 0.07 * wave(t, 1)})`); ob(c, t);
  for (let i = 0; i < 6; i++) spk(c, X + [-84, 14, 104, 30, -130, 24][i], [300, 130, 294, 850, 800, 322][i], 62 + 10 * wave(t, 3, i * 0.2), i % 2 ? '#a88aff' : '#8ae8ff', Math.max(0, wave(t, 2, i * 0.19)) ** 4); for (let i = 0; i < 50; i++) { const u = fr(t + i * i * 0.137), x = X - 420 + ((i * 197) % 840); glow(c, x + 20 * wave(t, 1, i * 0.3), 900 - 800 * u, 12, i % 2 ? '#8ae8ff' : '#b08aff', 0.6 * Math.sin(Math.PI * u)); } vig(c, 0.4);
};
export const C0555CrystalObelisk: React.FC = () => <Cv draw={draw} bg={bg} />;
