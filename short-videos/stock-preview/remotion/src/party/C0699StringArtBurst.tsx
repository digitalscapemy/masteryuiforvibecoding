import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Benang ditegangkan antara paku membentuk letupan. */
type C = CanvasRenderingContext2D;
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const rgb = (h: string) => { if (h[0] === 'r') return h.match(/[\d.]+/g)!.slice(0, 3).map(Number); const s = h.length < 6 ? h.replace(/[^#]/g, '$&$&') : h; const n = parseInt(s.slice(1, 7), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const mix = (a: string, b: string, k: number, o = 1) => { const p = rgb(a), q = rgb(b); k = cl(k); return `rgba(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join(',')},${o})`; };
const al = (a: string, o: number) => `rgba(${rgb(a).join(',')},${cl(o).toFixed(3)})`;
const lg = (c: C, x0: number, y0: number, x1: number, y1: number, ...s: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => g.addColorStop(i / (s.length - 1), v)); return g; };
const rg = (c: C, x: number, y: number, r: number, ...s: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => g.addColorStop(i / (s.length - 1), v)); return g; };
type Ink = string | CanvasGradient | CanvasPattern | null;
const P = (c: C, d: string, f: Ink, s?: Ink, w = 3) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: Ink, s?: Ink, w = 3, a = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), a, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number, f: Ink, s?: Ink, lw = 3) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw; c.stroke(); } };
const at = (c: C, x: number, y: number, a: number, s: number | number[], f: () => void) => { c.save(); c.translate(x, y); if (a) c.rotate(a); if (typeof s === 'number') { if (s !== 1) c.scale(s, s); } else c.scale(s[0], s[1]); f(); c.restore(); };
const mk = (w: number, h: number) => { const e = document.createElement('canvas'); e.width = w; e.height = h; return [e, e.getContext('2d', {willReadFrequently: true})!] as const; };
/** Bayang sentuh lembut. */
const sd = (c: C, x: number, y: number, rx: number, ry: number, o = 0.4, col = '#000000') => { c.save(); c.translate(x, y); c.scale(rx, ry); c.fillStyle = rg(c, 0, 0, 1, al(col, o), al(col, o * 0.62), al(col, o * 0.2), al(col, 0)); c.fillRect(-1, -1, 2, 2); c.restore(); };
const vg = (c: C, o = 0.35, col = '#000000') => { const g = c.createRadialGradient(W / 2, H * 0.48, H * 0.42, W / 2, H / 2, W * 0.66); g.addColorStop(0, al(col, 0)); g.addColorStop(1, al(col, o)); c.fillStyle = g; c.fillRect(0, 0, W, H); };
const ln = (c: C, x0: number, y0: number, x1: number, y1: number, s: Ink, w = 3) => { c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.strokeStyle = s as string; c.lineWidth = w; c.stroke(); };
/** Kanvas 4K deterministik; lapisan pegun bg dilukis sekali sahaja. */
const stage = (bg: ((c: C) => void) | null, draw: (c: C, t: number) => void): React.FC => {
  let still: HTMLCanvasElement | null = null;
  return () => {
    const t = useT() % 1, ref = React.useRef<HTMLCanvasElement>(null);
    React.useLayoutEffect(() => {
      const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
      if (bg && !still) { const [e, g] = mk(W * 2, H * 2); g.scale(2, 2); g.lineCap = g.lineJoin = 'round'; bg(g); still = e; }
      c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
      if (still) c.drawImage(still, 0, 0); else c.clearRect(0, 0, W * 2, H * 2);
      c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = c.lineJoin = 'round';
      draw(c, t);
    });
    return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
  };
};

const bg = (c: C) => { c.fillStyle = lg(c, 0, 0, W, 0, '#4a2c1c', '#5a3624', '#442818'); c.fillRect(0, 0, W, H); const r = mulberry32(5); for (let b = 0; b < 4; b++) { const y0 = b * 272; c.save(); c.beginPath(); c.rect(0, y0, W, 268); c.clip(); c.fillStyle = mix('#3f2416', '#6a4028', r()); c.fillRect(0, y0, W, 268); const kx = r() * W, ky = y0 + 60 + r() * 150; for (let i = 0; i < 60; i++) { const y = y0 + i * 4.8; const d = Math.abs(y - ky), bp = 46 * Math.exp(-((d / 60) ** 2)) * Math.sign(y - ky || 1); c.globalAlpha = 0.28; P(c, `M-10 ${y}C${kx - 300} ${y + 6 * Math.sin(i * 0.3)} ${kx - 120} ${y + bp} ${kx} ${y + bp}S${kx + 300} ${y} 1930 ${y + 9 * Math.sin(i * 0.2)}`, null, r() > 0.5 ? '#1f0f08' : '#8a5a3a', 1.5 + r() * 3.5); } c.globalAlpha = 1; c.restore(); c.fillStyle = '#1a0c06'; c.fillRect(0, y0 + 268, W, 5); } c.fillStyle = lg(c, 0, 0, W, H, '#ffe0b01c', '#00000000', '#00000066'); c.fillRect(0, 0, W, H); };
const nail = (c: C, x: number, y: number) => { ln(c, x, y, x + 11, y + 14, '#00000066', 6); el(c, x, y, 7, 7, lg(c, x - 6, y - 6, x + 6, y + 6, '#fff6dc', '#c8a050', '#6a4a1a')); };
const draw = (c: C, t: number) => {
  const B: [number, number, number, number, number, string[], number][] = [[520, 430, 340, 48, 0, ['#ff5a5a', '#ffb03a', '#fff0d0'], 17], [1110, 300, 220, 36, 0.3, ['#3fd0e0', '#b0f0ff', '#ffffff'], 13], [1060, 790, 240, 40, 0.55, ['#ffd23f', '#ff8ac0', '#ffffff'], 15], [200, 880, 150, 30, 0.75, ['#8ae07a', '#e0ffc0', '#ffffff'], 11]];
  B.forEach(([x, y, R, n, o, q, sk]) => { const g = 0.5 - 0.5 * Math.cos(TAU * (t - o) + 0.9), m = lp(0.25, 1, ss(0.05, 0.75, g)), pt = (i: number, r0: number) => { const a = i * TAU / n; return [x + Math.cos(a) * r0, y + Math.sin(a) * r0]; }, rad = (i: number) => R * (i % 2 ? 1 : 0.76); const tot = n * 2 * m; for (let L = 0; L < 2; L++) for (let i = 0; i < n; i++) { const id = L * n + i, v = cl(tot - id); if (v <= 0) continue; const A = L ? pt(i, rad(i)) : pt(i, R * 0.13), C0 = L ? pt(i + sk, rad(i + sk) * 0.6) : pt(i, rad(i)), E = [lp(A[0], C0[0], v), lp(A[1], C0[1], v)], vb = v < 1 ? 0 : 1.6 * Math.sin(TAU * 20 * t + i) * Math.exp(-(tot - id - 1) * 0.3); const mx = (A[0] + E[0]) / 2 + vb * 3, my = (A[1] + E[1]) / 2 + vb * 3; P(c, `M${A[0] + 7} ${A[1] + 9}L${E[0] + 7} ${E[1] + 9}`, null, '#00000038', 3); P(c, `M${A[0]} ${A[1]}Q${mx} ${my} ${E[0]} ${E[1]}`, null, L ? al(q[1], 0.85) : q[0], L ? 1.9 : 3.2); } for (let i = 0; i < n; i++) { const p = pt(i, rad(i)); nail(c, p[0], p[1]); if (i % 2) { const s = pt(i, rad(i) * 0.6 * 1.0); void s; } } for (let i = 0; i < 12; i++) { const a = i * TAU / 12; nail(c, x + Math.cos(a) * R * 0.13, y + Math.sin(a) * R * 0.13); } });
  at(c, 1600, 860, 0.3, 1, () => { sd(c, 14, 70, 130, 30, 0.5); rr(c, -60, -70, 120, 140, 6, lg(c, -60, 0, 60, 0, '#a82a3a', '#ff6a6a', '#b8303f')); for (let i = 0; i < 17; i++) ln(c, -60, -66 + i * 8.2, 60, -60 + i * 8.2, i % 2 ? '#ffffff22' : '#5a0f1a44', 3); el(c, 0, -74, 74, 20, '#e8c890', '#8a6030', 4); el(c, 0, -74, 15, 5, '#3a2010'); el(c, 0, 76, 74, 20, '#d8b478', '#8a6030', 4); }); vg(c, 0.35);
};
export const C0699StringArtBurst: React.FC = stage(bg, draw);
