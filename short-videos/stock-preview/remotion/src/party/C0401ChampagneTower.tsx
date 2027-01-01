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
const el = (c: C, x: number, y: number, rx: number, ry: number, f: string | CanvasGradient, rot = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); c.fill(); };
const es = (c: C, x: number, y: number, rx: number, ry: number, s: string | CanvasGradient, w: number, rot = 0, a0 = 0, a1 = TAU) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, a0, a1); c.stroke(); };
const ln = (c: C, p: number[][], s: string | CanvasGradient, w: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const at = (c: C, x: number, y: number, rot: number, s: number | [number, number], f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); if (typeof s === 'number') c.scale(s, s); else c.scale(s[0], s[1]); f(); c.restore(); };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(3)})`; };
const glow = (c: C, x: number, y: number, r: number, h: string, a: number, add = true) => { if (a <= 0 || r <= 0) return; const o = c.globalCompositeOperation; if (add) c.globalCompositeOperation = 'lighter'; c.fillStyle = rg(c, x, y, r, ca(h, a), [0.35, ca(h, a * 0.4)], [1, ca(h, 0)]); c.fillRect(x - r, y - r, 2 * r, 2 * r); c.globalCompositeOperation = o; };
const sh = (c: C, x: number, y: number, rx: number, ry: number, a: number, h = '#000000') => { c.save(); c.translate(x, y); c.scale(1, ry / rx); c.fillStyle = rg(c, 0, 0, rx, ca(h, a), [0.5, ca(h, a * 0.55)], [1, ca(h, 0)]); c.fillRect(-rx, -rx, 2 * rx, 2 * rx); c.restore(); };
const vig = (c: C, a: number, h = '#000000') => { c.fillStyle = st(c.createRadialGradient(W / 2, H / 2, H * 0.45, W / 2, H / 2, W * 0.62), [ca(h, 0), ca(h, a)]); c.fillRect(0, 0, W, H); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const arr = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const spk = (c: C, x: number, y: number, r: number, h: string, a: number) => { if (a <= 0.01) return; glow(c, x, y, r * 0.7, h, a * 0.5); c.fillStyle = ca('#ffffff', a); c.beginPath(); for (let i = 0; i < 8; i++) { const q = i % 2 ? r * 0.07 : i % 4 ? r * 0.62 : r, b = (i * Math.PI) / 4 - Math.PI / 2; c.lineTo(x + Math.cos(b) * q, y + Math.sin(b) * q); } c.fill(); };

/** Menara gelas coupe lima tingkat: air emas dituang dari atas dan melimpah dari gelas ke gelas. */
const X0 = 1290, DX = 148, DY = 142, TOP = 235;
const GL = arr(5, (r) => arr(r + 1, (i) => ({r, i, x: X0 + (i - r / 2) * DX, y: TOP + r * DY}))).flat();
const coupe = (c: C, a: number) => {
  el(c, 0, 138, 44, 8, lg(c, -44, 0, 44, 0, ca('#8a6a3a', a), ca('#fff3cf', a), ca('#6d5028', a)));
  pf(c, 'M-4 52C-3 90 -3 118 -12 136L12 136C3 118 3 90 4 52Z', lg(c, -8, 0, 8, 0, ca('#7c5d2e', a), ca('#fffbe8', a), ca('#8d6b36', a)));
  pf(c, 'M-70 0C-66 34 -36 54 0 56C36 54 66 34 70 0Z', lg(c, -70, 0, 70, 0, '#a8661a', '#ffd873', '#f0a93a', '#ffe79a', '#9a5a14'));
  pf(c, 'M-58 8C-52 32 -30 46 -14 49C-36 38 -48 24 -52 8Z', 'rgba(255,255,240,.6)');
  el(c, 0, 0, 70, 12, lg(c, 0, -12, 0, 12, '#fff2b8', '#f4b94c')); es(c, 0, 0, 71, 12.5, 'rgba(255,255,255,.85)', 2.2);
};
const bg = (c: C) => {
  full(c, lg(c, 0, 0, 0, H, '#0b0810', '#1c1118', '#2b1a14')); const r = mulberry32(8);
  for (let i = 0; i < 90; i++) { const x = r() * W, y = 90 + r() * 560, q = 14 + r() * 46; glow(c, x, y, q * 1.5, ['#ffb648', '#ff8a3a', '#ffe0a0'][i % 3], 0.1 + r() * 0.12); el(c, x, y, q, q, ca('#ffc873', 0.04 + r() * 0.06)); }
  glow(c, X0, 520, 760, '#ffae45', 0.3);
  c.fillStyle = lg(c, 0, 930, 0, H, '#3a2418', '#120a0a'); c.fillRect(0, 942, W, 140); sh(c, X0, 946, 520, 40, 0.7); glow(c, X0, 985, 620, '#ffb04a', 0.22);
  for (const g of GL) at(c, g.x + (g.r % 2 ? 9 : -9), g.y - 16, 0, 0.94, () => { c.globalAlpha = 0.32; coupe(c, 0.6); }); vig(c, 0.55);
};
const SP = (() => { const r = mulberry32(4); return arr(54, (i) => ({g: GL[Math.floor(r() * GL.length)], a: r() * 2 - 1, p: r(), k: 1 + Math.floor(r() * 3), b: i % 2})); })();
const fall = (c: C, t: number, x: number, y: number, h: number, w: number, ph: number, bend: number) => {
  const f = (u: number) => [x + bend * Math.sqrt(u) + Math.sin(u * 5 + TAU * (3 * t + ph)) * 1.5, y + h * u]; ln(c, arr(13, (i) => f(i / 12)), 'rgba(255,196,86,.55)', w); ln(c, arr(13, (i) => f(i / 12)), 'rgba(255,244,205,.75)', w * 0.34);
  for (let j = 0; j < 4; j++) { const u = fr(t * 10 + j / 4 + ph), q = f(u * u); el(c, q[0], q[1], w * 0.6, w * (0.9 + u), 'rgba(255,250,225,.9)'); }
};
const draw = (c: C, t: number) => {
  fall(c, t, X0 + wave(t, 1) * 3, -20, TOP + 20, 15, 0, 0);
  for (const g of GL) {
    at(c, g.x, g.y, 0, 1, () => coupe(c, 0.85));
    for (let j = 0; j < 5; j++) { const u = fr(t * (2 + (j % 3)) + j * 0.23 + g.x * 0.01), y = g.y + 46 - 44 * u, hw = 50 * (0.35 + 0.65 * u); el(c, g.x + Math.sin(j * 2.3 + g.i) * hw, y, 2.4, 2.4, ca('#fffbe0', 0.9 * Math.min(1, u * 4))); }
    es(c, g.x, g.y, 30 + 34 * fr(t * 3 + g.x * 0.013), 4 + 7 * fr(t * 3 + g.x * 0.013), ca('#ffffff', 0.6 * (1 - fr(t * 3 + g.x * 0.013))), 2);
  }
  for (const g of GL) if (g.r < 4) for (const s of [-1, 1]) fall(c, t, g.x + s * 68, g.y + 3, DY - 8, 6.5, g.x * 0.017 + s * 0.2, s * 9); else for (const s of [-1, 1]) fall(c, t, g.x + s * 69, g.y + 3, 134, 4, g.x * 0.017 + s, s * 7);
  for (const s of SP) spk(c, s.g.x + s.a * 68, s.g.y + (s.b ? 2 : 26), 30, '#ffdf94', pulse(fr(t * s.k), s.p, 0.06) * 0.95);
};
export const C0401ChampagneTower: React.FC = () => <Cv draw={draw} bg={bg} />;
