import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Pasir melompat dari kulit sepasang bongo pada senja. */
type C = CanvasRenderingContext2D;
const PI = Math.PI;
const fr = (x: number) => x - Math.floor(x);
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const rgb = (h: string) => { if (h[0] === 'r') return h.match(/[\d.]+/g)!.slice(0, 3).map(Number); const s = h.length < 6 ? h.replace(/[^#]/g, '$&$&') : h; const n = parseInt(s.slice(1, 7), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const al = (a: string, o: number) => `rgba(${rgb(a).join(',')},${cl(o).toFixed(3)})`;
const lg = (c: C, x0: number, y0: number, x1: number, y1: number, ...s: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => g.addColorStop(i / (s.length - 1), v)); return g; };
const rg = (c: C, x: number, y: number, r: number, ...s: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => g.addColorStop(i / (s.length - 1), v)); return g; };
type Ink = string | CanvasGradient | CanvasPattern | null;
const P = (c: C, d: string, f: Ink, s?: Ink, w = 3) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: Ink, s?: Ink, w = 3, a = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), a, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number, f: Ink, s?: Ink, lw = 3) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw; c.stroke(); } };
const pl = (c: C, pts: number[][], f: Ink, s?: Ink, w = 3, close = true) => { c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const at = (c: C, x: number, y: number, a: number, s: number | number[], f: () => void) => { c.save(); c.translate(x, y); if (a) c.rotate(a); if (typeof s === 'number') { if (s !== 1) c.scale(s, s); } else c.scale(s[0], s[1]); f(); c.restore(); };
const mk = (w: number, h: number) => { const e = document.createElement('canvas'); e.width = w; e.height = h; return [e, e.getContext('2d', {willReadFrequently: true})!] as const; };
const SPR: Record<string, HTMLCanvasElement> = {};
/** Cahaya tambah (sprite gradien dicache). */
const gl = (c: C, x: number, y: number, r: number, col: string, o = 1, add = true) => {
  if (o <= 0.004 || r <= 0) return;
  let s = SPR[col];
  if (!s) { const [e, g] = mk(128, 128); g.fillStyle = rg(g, 64, 64, 64, al(col, 1), al(col, 0.42), al(col, 0.14), al(col, 0.03), al(col, 0)); g.fillRect(0, 0, 128, 128); s = SPR[col] = e; }
  const a = c.globalAlpha, m = c.globalCompositeOperation; c.globalAlpha = a * cl(o); if (add) c.globalCompositeOperation = 'lighter'; c.drawImage(s, x - r, y - r, r * 2, r * 2); c.globalAlpha = a; c.globalCompositeOperation = m;
};
const vg = (c: C, o = 0.35, col = '#000000') => { const g = c.createRadialGradient(W / 2, H * 0.48, H * 0.42, W / 2, H / 2, W * 0.66); g.addColorStop(0, al(col, 0)); g.addColorStop(1, al(col, o)); c.fillStyle = g; c.fillRect(0, 0, W, H); };
/** Tekstur bintik pegun (kertas/kanvas/pasir). */
const nz = (c: C, o = 0.06, seed = 3, px = 2, x = 0, y = 0, w = W, h = H) => { const r = mulberry32(seed), [e, g] = mk(256, 256), d = g.createImageData(256, 256); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * r() * 255 * o; } g.putImageData(d, 0, 0); c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.scale(px / 2, px / 2); c.fillStyle = c.createPattern(e, 'repeat')!; c.fillRect(x * 2 / px, y * 2 / px, w * 2 / px, h * 2 / px); c.restore(); };
/** Lapisan kabur: dilukis pada 1/4 saiz, dikaburkan sekali, dibesarkan semula. Untuk lapisan pegun sahaja. */
const bl = (c: C, px: number, f: (c: C) => void) => { const [e, g] = mk(W / 2, H / 2), [e2, g2] = mk(W / 2, H / 2), m = c.getTransform(); g.setTransform(m.a / 4, m.b / 4, m.c / 4, m.d / 4, m.e / 4, m.f / 4); g.lineCap = g.lineJoin = 'round'; f(g); g2.filter = `blur(${px / 2}px)`; g2.drawImage(e, 0, 0); c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.imageSmoothingQuality = 'high'; c.drawImage(e2, 0, 0, W * 2, H * 2); c.restore(); };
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

const B: number[][] = [[560, 560, 250, 300], [1000, 590, 200, 270]];
const bg = (c: C) => { c.fillStyle = lg(c, 0, 0, 0, 760, '#ffb15a', '#ff8a4a', '#e85f45'); c.fillRect(0, 0, W, H); gl(c, 1480, 420, 600, '#ffe7a0', 0.9); el(c, 1480, 430, 110, 110, '#fff3c8'); P(c, 'M0 640H1920V780H0Z', lg(c, 0, 640, 0, 780, '#c9503f', '#8f3440')); for (let i = 0; i < 9; i++) rr(c, 1480 - 130 + ((i * 47) % 60) - i * 6, 650 + i * 13, 260 - i * 10, 5, 3, '#ffd98a'); bl(c, 9, (c) => { for (let i = 0; i < 9; i++) at(c, -30, 120, -0.5 + i * 0.27, 1.5, () => P(c, 'M0 0C90 -50 230 -40 330 30C220 10 90 16 0 0Z', '#5a2030')); }); P(c, 'M0 770H1920V1080H0Z', lg(c, 0, 770, 0, H, '#8a4a30', '#4a2018')); for (let i = 0; i < 6; i++) { ln(c, 0, 790 + i * i * 10, W, 790 + i * i * 10, '#3a1610', 3 + i); } const r = mulberry32(2); for (let i = 0; i < 300; i++) { const y = 780 + r() * 290; ln(c, r() * W, y, r() * W * 0.1 + r() * W, y, '#ffb07a0c', 3); } bl(c, 24, (c) => { pl(c, [[420, 900], [1160, 880], [700, 1080], [-200, 1080]], '#1f0a0caa'); });
  rr(c, 760, 700, 120, 80, 10, lg(c, 0, 700, 0, 780, '#6b2a18', '#2e0f0a')); B.forEach(([x, y, r0, h]) => { const e = r0 * 0.26, r1 = r0 * 0.78; P(c, `M${x - r0} ${y}C${x - r0} ${y + h * 0.5} ${x - r1 - 10} ${y + h * 0.7} ${x - r1} ${y + h}A${r1} ${e * 0.8} 0 0 0 ${x + r1} ${y + h}C${x + r1 + 10} ${y + h * 0.7} ${x + r0} ${y + h * 0.5} ${x + r0} ${y}Z`, lg(c, x - r0, 0, x + r0, 0, '#3d130b', '#8f3f1c', '#c9682f', '#ffb066', '#a04a22')); c.save(); c.clip(new Path2D(`M${x - r0} ${y}C${x - r0} ${y + h * 0.5} ${x - r1 - 10} ${y + h * 0.7} ${x - r1} ${y + h}A${r1} ${e * 0.8} 0 0 0 ${x + r1} ${y + h}C${x + r1 + 10} ${y + h * 0.7} ${x + r0} ${y + h * 0.5} ${x + r0} ${y}Z`)); for (let i = 1; i < 11; i++) { const q = Math.cos(PI - i * PI / 11); P(c, `M${x + q * r0} ${y + 20}Q${x + q * r0} ${y + h * 0.6} ${x + q * r1} ${y + h + 40}`, null, '#2a0b0666', 3); } c.restore(); [[0.18, 26], [0.86, 20]].forEach(([k, w]) => { const rr0 = lp(r0, r1, k * k) + 3, Y = y + h * k; P(c, `M${x - rr0} ${Y}A${rr0} ${e} 0 0 0 ${x + rr0} ${Y}V${Y + w}A${rr0} ${e} 0 0 1 ${x - rr0} ${Y + w}Z`, lg(c, x - rr0, 0, x + rr0, 0, '#3a3a44', '#dfe2ea', '#6b6d78', '#fff1d8', '#5a5c66')); }); for (let i = 0; i < 4; i++) { const a = 0.5 + i * 0.72, X = x + Math.cos(a) * (r0 + 2), Y = y + Math.sin(a) * e; rr(c, X - 6, Y + 6, 12, h * 0.36, 6, lg(c, X - 6, 0, X + 6, 0, '#6b6d78', '#fff', '#5a5c66')); rr(c, X - 11, Y + h * 0.3, 22, 24, 5, '#c9ccd6', '#4a4c56', 2); } el(c, x, y + 3, r0 + 8, e + 7, lg(c, x - r0, 0, x + r0, 0, '#4a4c56', '#eef0f5', '#7a7c88', '#fff3dc', '#6b6d78')); el(c, x, y - 1, r0 - 4, e - 1, lg(c, x - r0, y, x + r0, y, '#d9b48a', '#f6e0bd', '#fff2d8')); el(c, x, y, r0 * 0.6, e * 0.6, '#c99a6a33'); }); nz(c, 0.05); };
const draw = (c: C, t: number) => {
  const HT = [[0, 0.25, 0.5, 0.625], [0.125, 0.375, 0.75, 0.875]]; B.forEach(([x, y, r0], k) => { const e = r0 * 0.26; HT[k].forEach((o, j) => { const u = fr(t * 4 - o) * 2.4; if (u > 1) return; const r = mulberry32(k * 10 + j + 3); el(c, x, y, (r0 - 8) * u, (e - 4) * u, null, al('#b5713a', (1 - u) ** 2 * 0.7 * ss(0, 0.1, u)), 5); for (let i = 0; i < 130; i++) { const a = r() * TAU, q = Math.sqrt(r()) * 0.9, v = 0.3 + r() * 0.9, h = 330 * v * (1 - (2 * u - 1) ** 2), X = x + Math.cos(a) * r0 * q * (1 + 0.45 * u * v), Y = y + Math.sin(a) * e * q - h + (u > 0.9 ? 0 : 0), s = 1.6 + r() * 3.4; c.globalAlpha = (1 - ss(0.8, 1, u)) * ss(0, 0.05, u); el(c, X, Y, s, s, i % 4 ? '#ffe2a8' : '#fff8e2'); } c.globalAlpha = 1; gl(c, x, y - 60, r0 * 1.1, '#ffd08a', (1 - u) ** 2 * 0.35 * ss(0, 0.15, u)); }); const r = mulberry32(k + 50); for (let i = 0; i < 60; i++) { const a = r() * TAU, q = Math.sqrt(r()) * 0.86, j = 3 * Math.abs(wave(t, 16, r())); el(c, x + Math.cos(a) * r0 * q, y + Math.sin(a) * e * q - j, 2.2, 1.8, '#b98a50'); } });
  for (let i = 0; i < 30; i++) { const u = fr(t + i * 0.618); gl(c, 1100 + ((i * 197) % 900), 760 - u * 620, 5 + (i % 4) * 5, '#ffe7b0', Math.sin(PI * u) * 0.6); } for (let i = 0; i < 14; i++) { const k = 0.5 + 0.5 * wave(t, 3, i * 0.31); rr(c, 1330 + ((i * 71) % 300), 655 + ((i * 37) % 110), 40 + 50 * k, 4, 2, al('#fff0c0', 0.7 * k)); } vg(c, 0.32, '#3a0a10');
};
export const C0627BongoSand: React.FC = stage(bg, draw);
