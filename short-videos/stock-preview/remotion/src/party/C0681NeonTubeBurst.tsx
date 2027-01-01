import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Papan neon letupan menyala berperingkat di dinding bata. */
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
const rr = (c: C, x: number, y: number, w: number, h: number, r: number, f: Ink, s?: Ink, lw = 3) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw; c.stroke(); } };
/** Lengkung licin melalui titik. */
const cv = (c: C, p: number[][], s: Ink, w: number) => { c.beginPath(); c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < p.length - 1; i++) c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2); const e = p[p.length - 1]; c.lineTo(e[0], e[1]); c.strokeStyle = s as string; c.lineWidth = w; c.stroke(); };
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

const X = 1260, Y = 520;
const bg = (c: C) => { c.fillStyle = '#120d14'; c.fillRect(0, 0, W, H); const r = mulberry32(4); for (let y = 0; y < 23; y++) for (let x = -1; x < 17; x++) { const a = x * 122 + (y % 2) * 61, b = y * 48; rr(c, a + 3, b + 3, 116, 42, 3, lg(c, 0, b, 0, b + 46, mix('#2a1a20', '#3f262c', r()), mix('#1a1016', '#2a1a20', r()))); for (let k = 0; k < 3; k++) el(c, a + r() * 110 + 6, b + r() * 36 + 6, 2 + r() * 7, 1 + r() * 3, '#00000033'); } nz(c, 0.07, 5, 2); c.fillStyle = rg(c, X, Y, 1300, '#00000000', '#00000044', '#000000aa'); c.fillRect(0, 0, W, H); P(c, `M${X} ${Y + 60}C${X + 20} 900 ${X + 400} 800 1960 980`, null, '#050308', 7); };
const draw = (c: C, t: number) => {
  const u = fr(t * 2 + 0.62), on = (k: number) => { const s = ss(0.05 + k * 0.1, 0.08 + k * 0.1, u), fl = u < 0.14 + k * 0.1 && u > 0.05 + k * 0.1 ? 0.6 + 0.4 * Math.sin(u * 700) : 1; return s * fl * (1 - ss(0.9, 0.97, u)); }, tube = (pts: number[][], q: string, o: number) => { cv(c, pts.map(([x, y]) => [x + 12, y + 15]), '#00000066', 11); cv(c, pts, mix('#3a3038', q, 0.2), 11); if (o > 0.01) { cv(c, pts, al(q, o * 0.16), 50); cv(c, pts, al(q, o * 0.4), 24); cv(c, pts, al(q, o), 12); cv(c, pts, al('#ffffff', o * 0.9), 5); } };
  gl(c, X, Y, 880, '#ff3f9a', 0.26 * on(2)); gl(c, X, Y, 700, '#3fa0ff', 0.3 * on(4)); const ray = (n: number, r0: number, r1: number, off: number, q: string, k: number, bend: number) => { for (let i = 0; i < n; i++) { const a = off + i * TAU / n; tube([0, 0.25, 0.5, 0.75, 1].map((s) => { const R = lp(r0, r1, s), b = a + bend * s; return [X + Math.cos(b) * R, Y + Math.sin(b) * R]; }), q, on(k)); } };
  tube(Array.from({length: 41}, (_, i) => [X + Math.cos(i * TAU / 40) * 46, Y + Math.sin(i * TAU / 40) * 46]), '#ffd23f', on(0)); ray(12, 86, 190, 0, '#ff3f9a', 1, 0); ray(12, 130, 290, TAU / 24, '#ff7ab8', 2, 0.12); ray(12, 236, 390, 0, '#3fa0ff', 3, 0.12); for (let i = 0; i < 12; i++) { const a = TAU / 24 + 0.12 + i * TAU / 12, x = X + Math.cos(a) * 366, y = Y + Math.sin(a) * 366; if (i % 2) tube(Array.from({length: 11}, (_, j) => { const q = j * TAU / 10 - PI / 2, R = j % 2 ? 11 : 27; return [x + Math.cos(q) * R, y + Math.sin(q) * R]; }), '#ffd23f', on(4)); else tube(Array.from({length: 17}, (_, j) => [x + Math.cos(j * TAU / 16) * 15, y + Math.sin(j * TAU / 16) * 15]), '#3fffd0', on(4)); }
  [[46, 0], [190, 1], [290, 2], [390, 3]].forEach(([R, k]) => { for (let i = 0; i < 6; i++) { const a = i * TAU / 6 + (k === 2 ? TAU / 24 + 0.12 : k === 3 ? 0.12 : 0); el(c, X + Math.cos(a) * R, Y + Math.sin(a) * R, 8, 8, '#1a1418', '#4a4048', 2); } }); vg(c, 0.45);
};
export const C0681NeonTubeBurst: React.FC = stage(bg, draw);
