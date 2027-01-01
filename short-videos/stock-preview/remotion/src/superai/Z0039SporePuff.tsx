import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Cendawan bola debu menyembur spora: topi mengempis, spora menyembur. Teknik: gouache. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sm = (x: number) => { const u = Math.min(1, Math.max(0, x)); return u * u * (3 - 2 * u); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: number[][], f?: Paint, s?: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const S = (c: Ctx, p: number[][], f?: Paint, s?: Paint, w = 2) => { const n = p.length, m = (i: number) => [(p[i % n][0] + p[(i + 1) % n][0]) / 2, (p[i % n][1] + p[(i + 1) % n][1]) / 2]; c.beginPath(); c.moveTo(m(0)[0], m(0)[1]); for (let i = 1; i <= n; i++) { const q = m(i); c.quadraticCurveTo(p[i % n][0], p[i % n][1], q[0], q[1]); } c.closePath(); FS(c, f, s, w); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const E = (c: Ctx, x: number, y: number, a: number, b: number, k: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), k, 0, TAU); FS(c, f, s, w); };
const Q = (c: Ctx, d: string, f?: Paint, s?: Paint, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, Math.max(0.01, r)); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const G = (c: Ctx, x: number, y: number, r: number, k: string, a = 1) => { const h = (v: number) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0'); c.fillStyle = RG(c, x, y, r, k + h(a), k + h(a * 0.38), k + h(a * 0.1), k + '00'); c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.08) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };

const draw = (c: Ctx, t: number) => {
  BG(c, '#16302a', '#21463a', '#0f241f'); G(c, 1200, 300, 900, '#6fa36a', 0.35); for (let i = 0; i < 9; i++) { const x = 60 + i * 235 + (i % 2) * 40; P(c, [[x - 42 - (i % 3) * 14, 1000], [x - 24, -10], [x + 30, -10], [x + 50 + (i % 3) * 12, 1000]], i % 2 ? '#16302a' : '#1b3a31'); } for (let i = 0; i < 5; i++) { c.fillStyle = LG(c, 900 + i * 160, 0, 500 + i * 160, 1000, '#ffeaa522', '#ffeaa500'); c.beginPath(); c.moveTo(900 + i * 190, -10); c.lineTo(980 + i * 190, -10); c.lineTo(560 + i * 210, 1000); c.lineTo(380 + i * 200, 1000); c.fill(); }
  S(c, [[-200, 900], [300, 790], [800, 860], [1300, 800], [1900, 850], [2200, 900], [2200, 1300], [-200, 1300]], '#2b5238'); S(c, [[-200, 980], [400, 880], [900, 940], [1500, 890], [2200, 960], [2200, 1400], [-200, 1400]], '#3c6b3f');
  const PF = [[640, 900, 1.35, 0], [1010, 930, 0.85, 0.34], [330, 950, 0.72, 0.67]];
  for (const [x, y, s, p] of PF) { const u = fr(t * 2 + p), sq = Math.exp(-u * 7) * sm(u * 18); for (let i = 0; i < 170; i++) { const r = mulberry32(i * 7 + 3), d0 = r() * 0.16, v = cl((u - d0) / 0.84); if (v <= 0 || v >= 1) continue; const a = -Math.PI / 2 + (r() - 0.5) * 1.1, e = 1 - Math.pow(1 - v, 2.6), hx = x + Math.cos(a) * e * 430 * s + 130 * v * v + 24 * Math.sin(v * 8 + i), hy = y - 215 * s + Math.sin(a) * e * (300 + r() * 330) * s + 60 * v * v; const al = Math.min(1, v * 12) * (1 - v) ** 0.8; if (i < 34) G(c, hx, hy, (40 + v * 120) * s, '#e8c56a', 0.2 * al); else C(c, hx, hy, (2 + r() * 3.6) * s, `rgba(255,${215 + Math.floor(r() * 35)},140,${al})`); }
    T(c, x, y, 0, s, () => { E(c, 0, 10, 190, 26, 0, '#12251c88'); const k = 1 - 0.17 * sq, w = 1 + 0.1 * sq; Q(c, 'M-46 10C-60 -40 -50 -80 -40 -110H40C50 -80 60 -40 46 10Z', '#cdb78d', '#8d774f', 4); T(c, 0, 0, 0, w, () => { Q(c, 'M0 -230C96 -230 158 -170 152 -98C146 -40 70 -30 0 -30C-70 -30 -146 -40 -152 -98C-158 -170 -96 -230 0 -230Z', RG(c, -50, -170, 260, '#fff7e2', '#ecd9b2', '#b89a66', '#7e6540')); for (let i = 0; i < 40; i++) { const a = i * 2.4, d = Math.sqrt(i / 40), px = Math.cos(a) * d * 126, py = -128 + Math.sin(a) * d * 84; P(c, [[px - 9, py + 6], [px, py - 9], [px + 9, py + 6]], i % 2 ? '#a5854f99' : '#fffaf0aa'); } E(c, 0, -222, 26, 9, 0, '#4a361d'); E(c, 0, -226, 16 + 14 * sq, 5 + 5 * sq, 0, '#2c1f10'); }, k); }); }
  for (let i = 0; i < 46; i++) { const x = (i * 211) % 2000 - 40, h = 70 + (i * 37) % 150, a = 12 * wave(t, 1, i * 0.1), y = 1100; for (let k = -2; k < 3; k++) { c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + k * 12, y - h * 0.6, x + k * 34 + a, y - h + Math.abs(k) * 20); c.strokeStyle = ['#5f9150', '#4a7c46', '#7fae5c'][i % 3]; c.lineWidth = 9 - Math.abs(k) * 2; c.stroke(); } } for (let i = 0; i < 12; i++) T(c, (i * 373) % W, 1000 + (i * 29) % 70, i, 1, () => Q(c, 'M0 0C20 -34 74 -34 104 0C74 30 20 30 0 0Z', ['#b5672e', '#d08a3a', '#8c4a26'][i % 3])); GR(c, 0.13);
};

export const Z0039SporePuff: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
