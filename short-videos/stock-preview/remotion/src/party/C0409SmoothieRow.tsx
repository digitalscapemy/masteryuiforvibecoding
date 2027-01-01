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
const pf = (c: C, d: string, f: string | CanvasGradient) => { c.fillStyle = f; c.fill(new Path2D(d)); };
const ps = (c: C, d: string, s: string | CanvasGradient, w: number) => { c.strokeStyle = s; c.lineWidth = w; c.stroke(new Path2D(d)); };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: string | CanvasGradient, rot = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); c.fill(); };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number | number[], f: string | CanvasGradient) => { c.fillStyle = f; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
const pg = (c: C, p: number[][], f: string | CanvasGradient, s?: string, w = 1) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); c.fillStyle = f; c.fill(); if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const at = (c: C, x: number, y: number, rot: number, s: number | [number, number], f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); if (typeof s === 'number') c.scale(s, s); else c.scale(s[0], s[1]); f(); c.restore(); };
const sm = (a: number, b: number, x: number) => { const k = Math.max(0, Math.min(1, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
/** Naik di a..b, turun di c..d (0..1..0). */
const ud = (t: number, a: number, b: number, c: number, d: number) => sm(a, b, t) * (1 - sm(c, d, t));
const star = (c: C, x: number, y: number, r: number, k: number, n: number, rot: number, f: string | CanvasGradient) => { c.beginPath(); for (let i = 0; i < n * 2; i++) { const a = rot - Math.PI / 2 + (i * Math.PI) / n, q = i % 2 ? r * k : r; c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.closePath(); c.fillStyle = f; c.fill(); };
const leaf = (c: C, x: number, y: number, rot: number, l: number, w: number, f: string | CanvasGradient, v?: string) => at(c, x, y, rot, 1, () => { c.fillStyle = f; c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(l * 0.25, -w, l * 0.7, -w * 0.8, l, 0); c.bezierCurveTo(l * 0.7, w * 0.8, l * 0.25, w, 0, 0); c.fill(); if (v) { c.strokeStyle = v; c.lineWidth = Math.max(1, w * 0.07); c.beginPath(); c.moveTo(0, 0); c.lineTo(l * 0.92, 0); c.stroke(); } });

/** Lima balang smoothie pelangi terisi bergilir di rak dapur ceria, buah melantun di atas. */
const CL = [['#ff6b81', '#ff97a6', '#e0485f'], ['#ffb03a', '#ffcd78', '#ea8f16'], ['#ffe066', '#fff0a3', '#e9bf2b'], ['#7ed06b', '#b0e79f', '#55ab45'], ['#9a7bea', '#c3aef7', '#7454c9']];
const bg = (c: C) => {
  full(c, '#dff4f1'); for (let x = 0; x < 16; x++) for (let y = 0; y < 9; y++) rr(c, x * 124 - 20, y * 124 - 60 + 0, 116, 116, 10, (x + y) % 2 ? '#e9f9f6' : '#d3efeb'); rr(c, 0, 880, W, 46, 0, '#e7b98a'); rr(c, 0, 926, W, 160, 0, '#cf9a68'); rr(c, 0, 880, W, 10, 0, '#f6d2a8'); rr(c, 0, 926, W, 14, 0, '#b17e50');
};
const fruit = (c: C, k: number) => { if (k === 0) { pf(c, 'M0 44C-40 20 -48 -18 -26 -30C-12 -36 12 -36 26 -30C48 -18 40 20 0 44Z', '#f0455f'); for (let i = 0; i < 9; i++) el(c, ((i * 17) % 44) - 22, ((i * 13) % 42) - 20, 2.6, 4, '#ffe39a'); for (let i = 0; i < 5; i++) leaf(c, 0, -30, -2.7 + i * 0.55, 26, 9, '#3fa35a'); }
  else if (k === 1) { el(c, 0, 0, 46, 36, lg(c, -40, -30, 40, 30, '#ffcf4a', '#ff8a3c'), -0.5); leaf(c, 30, -30, -0.6, 34, 11, '#3fa35a'); el(c, -16, -12, 12, 7, 'rgba(255,255,255,.5)', -0.6); }
  else if (k === 2) { pf(c, 'M-46 -18C-30 40 30 40 48 -22C52 -30 42 -32 38 -24C22 8 -20 8 -36 -24C-40 -32 -50 -28 -46 -18Z', '#ffd83d'); ps(c, 'M-36 -6C-20 24 20 24 38 -8', '#e7b51f', 4); el(c, 44, -28, 6, 5, '#7a5a20'); }
  else if (k === 3) { el(c, 0, 0, 42, 42, '#8a6238'); el(c, 0, 0, 37, 37, '#8fd14f'); el(c, 0, 0, 13, 13, '#f3fbd8'); for (let i = 0; i < 14; i++) el(c, Math.cos((i / 14) * TAU) * 21, Math.sin((i / 14) * TAU) * 21, 2.6, 5, '#2e3b1c', (i / 14) * TAU + Math.PI / 2); }
  else { for (const [x, y] of [[-20, 8], [20, 10], [0, -18], [2, 26]]) { el(c, x, y, 23, 23, rg(c, x - 7, y - 7, 30, '#a594f5', '#5a45b5')); star(c, x + 3, y - 3, 8, 0.5, 5, 0, '#3d2c8c'); } } };
const draw = (c: C, t: number) => {
  for (let k = 0; k < 5; k++) {
    const x = 320 + k * 320, [a, b, d] = CL[k], p = fr(t - k * 0.06), f = ud(p, 0.06, 0.34, 0.74, 0.95), Y1 = 872, Y0 = 560, lv = Y1 - 14 - (Y1 - Y0 - 46) * f, bo = Math.abs(Math.sin(TAU * (t * 2 + k * 0.1)));
    el(c, x, 892, 118, 12, 'rgba(120,70,30,.28)'); const J = `M${x - 92} ${Y0 - 10}C${x - 120} ${Y0 + 30} ${x - 116} ${Y0 + 60} ${x - 116} ${Y0 + 90}L${x - 116} ${Y1 - 40}Q${x - 114} ${Y1} ${x - 74} ${Y1}L${x + 74} ${Y1}Q${x + 114} ${Y1} ${x + 116} ${Y1 - 40}L${x + 116} ${Y0 + 90}C${x + 116} ${Y0 + 60} ${x + 120} ${Y0 + 30} ${x + 92} ${Y0 - 10}Z`;
    at(c, x + 34, Y1 - 30, 0.13, 1, () => { rr(c, -10, -450, 20, 440, 9, '#ffffff'); for (let i = 0; i < 15; i++) pg(c, [[-10, -440 + i * 29], [10, -448 + i * 29], [10, -434 + i * 29], [-10, -426 + i * 29]], d); });
    pf(c, J, 'rgba(255,255,255,.5)'); c.save(); c.clip(new Path2D(J)); if (f > 0.005) { c.fillStyle = a; c.beginPath(); c.moveTo(x - 130, Y1 + 10); for (let i = 0; i <= 20; i++) c.lineTo(x - 130 + i * 13, lv + Math.sin(i * 0.62 + TAU * t * 3 + k) * 7); c.lineTo(x + 130, Y1 + 10); c.fill(); c.fillStyle = b; c.beginPath(); for (let i = 0; i <= 20; i++) c.lineTo(x - 130 + i * 13, lv + Math.sin(i * 0.62 + TAU * t * 3 + k) * 7); for (let i = 20; i >= 0; i--) c.lineTo(x - 130 + i * 13, lv + 22 + Math.sin(i * 0.5 + TAU * t * 2 + k) * 7); c.fill(); for (let i = 0; i < 12; i++) { const u = fr(t * 2 + i * 0.37); el(c, x + Math.sin(i * 4) * 90, Y1 - (Y1 - lv) * u, 5 * (1 - u) + 3, 5 * (1 - u) + 3, b); } } rr(c, x - 98, Y0 + 40, 20, 220, 10, 'rgba(255,255,255,.65)'); rr(c, x - 68, Y0 + 50, 9, 120, 5, 'rgba(255,255,255,.5)'); c.restore();
    ps(c, J, '#7fb8b5', 6); rr(c, x - 104, Y0 - 34, 208, 30, 12, '#b9dcd9'); rr(c, x - 104, Y0 - 34, 208, 10, 6, '#eafaf8');
    const sq = 1 - 0.14 * (1 - Math.min(1, bo * 4)); el(c, x - 30, Y0 - 38, 34 - 16 * bo, 5, 'rgba(60,110,110,.25)'); at(c, x - 30, Y0 - 76 - 116 * bo, wave(t, 1, k * 0.2) * 0.5, [1.1 / sq, 1.1 * sq], () => fruit(c, k));
  }
};
export const C0409SmoothieRow: React.FC = () => <Cv draw={draw} bg={bg} />;
