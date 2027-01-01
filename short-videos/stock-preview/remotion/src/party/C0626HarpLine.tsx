import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Harpa garis emas: tali dipetik berombak. */
type C = CanvasRenderingContext2D;
const PI = Math.PI;
const fr = (x: number) => x - Math.floor(x);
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
/** Lengkung licin melalui titik. */
const cv = (c: C, p: number[][], s: Ink, w: number) => { c.beginPath(); c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < p.length - 1; i++) c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2); const e = p[p.length - 1]; c.lineTo(e[0], e[1]); c.strokeStyle = s as string; c.lineWidth = w; c.stroke(); };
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
/** Tekstur bintik pegun (kertas/kanvas/pasir). */
const nz = (c: C, o = 0.06, seed = 3, px = 2, x = 0, y = 0, w = W, h = H) => { const r = mulberry32(seed), [e, g] = mk(256, 256), d = g.createImageData(256, 256); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * r() * 255 * o; } g.putImageData(d, 0, 0); c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.scale(px / 2, px / 2); c.fillStyle = c.createPattern(e, 'repeat')!; c.fillRect(x * 2 / px, y * 2 / px, w * 2 / px, h * 2 / px); c.restore(); };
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

const bg = (c: C) => { c.fillStyle = lg(c, 0, 0, W, H, '#fcf8ee', '#f6eedd', '#efe3cb'); c.fillRect(0, 0, W, H); for (let i = 0; i < 7; i++) el(c, 1330, 540, 430 + i * 44, 430 + i * 44, null, al('#c49a45', 0.14 - i * 0.017), 2); nz(c, 0.05, 2, 3); };
const nk = (u: number) => { const a = [1000, 250], b = [1150, 430], d = [1330, 190], e = [1610, 150], v = 1 - u; return [0, 1].map((k) => v ** 3 * a[k] + 3 * v * v * u * b[k] + 3 * v * u * u * d[k] + u ** 3 * e[k]); };
const draw = (c: C, t: number) => {
  const g = (o = 1) => lg(c, 950, 100, 1650, 1000, al('#8a6420', o), al('#e2bb62', o), al('#a37a2c', o)), sb = (u: number) => [lp(1044, 1560, u), lp(900, 500, u) + 40 * Math.sin(PI * u) * 0 - 0];
  const N = 30; for (let i = 0; i < N; i++) { const u = 0.04 + (i / (N - 1)) * 0.92, a = nk(u), b = [lp(1060, 1600, u), lp(930, 330, Math.pow(u, 1.1))]; const d = (((i / N * 0.5 - t * 2) % 1) + 1) % 1, am = (d < 0.5 ? 0 : 1) * Math.exp(-(1 - d) * 9) + 0; const q = fr(t * 2 - i / N * 0.5), A = 17 * Math.exp(-5 * q) * ss(0, 0.03, q) * (0.4 + (1 - u) * 0.8); void am; for (let k = 0; k < 2; k++) { const p: number[][] = []; for (let j = 0; j <= 24; j++) { const v = j / 24; p.push([lp(a[0], b[0], v) + Math.sin(PI * v) * A * Math.sin(q * 150 + k * PI), lp(a[1], b[1], v)]); } cv(c, p, k ? al('#c49a45', 0.4) : mix(i % 7 === 0 ? '#b4552f' : i % 7 === 3 ? '#3a4a5a' : '#c49a45', '#ffdf8f', A / 20), 2.4); } const o = Math.exp(-5 * q) * ss(0, 0.03, q); gl(c, lp(a[0], b[0], 0.5), lp(a[1], b[1], 0.5), 90, '#f6cf74', o * 0.45, false); el(c, a[0], a[1] - 4, 4, 4, '#a37a2c'); el(c, b[0], b[1], 3.4, 3.4, '#a37a2c');
    if (i % 2 === 0) { const w = q, x = lp(a[0], b[0], 0.35) - 60 * w + 30 * Math.sin(w * 7 + i), y = lp(a[1], b[1], 0.3) - w * 250; c.globalAlpha = Math.sin(PI * w) * 0.9; el(c, x, y, 4 + (i % 3) * 3, 4 + (i % 3) * 3, i % 4 ? null : '#d9ae52', '#c49a45', 2.4); c.globalAlpha = 1; } }
  const nkp = Array.from({length: 41}, (_, i) => nk(i / 40)); [[0, 9], [-22, 3.5], [24, 3.5]].forEach(([o, w]) => cv(c, nkp.map(([x, y]) => [x, y + o]), g(), w));
  P(c, 'M1000 250C940 220 940 150 1000 140C1050 136 1066 186 1030 200C1008 206 998 186 1010 176', null, g(), 8); [[0, 9], [26, 3.5], [-13, 3.5]].forEach(([o, w]) => ln(c, 984 + o, 236, 1012 + o, 950, g(), w)); P(c, 'M1032 966C1200 800 1440 560 1626 300', null, g(), 9); P(c, 'M1070 976C1240 820 1480 590 1664 330', null, g(), 3.5); P(c, 'M1626 300C1680 240 1680 170 1610 150', null, g(), 9); P(c, 'M1664 330C1730 240 1720 130 1612 122', null, g(), 3.5); P(c, 'M930 1000H1180M950 1000Q960 950 1012 950H1060Q1120 960 1150 1000', null, g(), 8); for (let i = 0; i < 5; i++) ln(c, 975 + i * 2, 300 + i * 130, 1030 + i * 4, 312 + i * 130, g(), 4);
  for (let k = 0; k < 3; k++) { const s = 0.06 * wave(t, 2, k * 0.2); at(c, 1008 + k * 4, 420 + k * 190, s, 1, () => { P(c, 'M0 0C-50 -10 -74 -54 -60 -90C-20 -84 4 -44 0 0', null, g(), 3.5); P(c, 'M0 0C-26 -30 -40 -60 -60 -90', null, g(0.7), 2); }); }
  const gp = fr(t); gl(c, ...(nk(gp) as [number, number]), 60, '#ffe7a8', Math.sin(PI * gp), false);
};
export const C0626HarpLine: React.FC = stage(bg, draw);
