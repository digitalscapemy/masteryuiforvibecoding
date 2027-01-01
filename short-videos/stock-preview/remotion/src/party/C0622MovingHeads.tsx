import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Lampu kepala bergerak pada kekuda menyapu alur berwarna. */
type C = CanvasRenderingContext2D;
const PI = Math.PI;
const fr = (x: number) => x - Math.floor(x);
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const rgb = (h: string) => { if (h[0] === 'r') return h.match(/[\d.]+/g)!.slice(0, 3).map(Number); const s = h.length < 6 ? h.replace(/[^#]/g, '$&$&') : h; const n = parseInt(s.slice(1, 7), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const mix = (a: string, b: string, k: number, o = 1) => { const p = rgb(a), q = rgb(b); k = cl(k); return `rgba(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join(',')},${o})`; };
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

const X = [230, 540, 850, 1160, 1470, 1780].map((x) => x - 45);
const bg = (c: C) => { c.fillStyle = lg(c, 0, 0, 0, H, '#050717', '#0c1038', '#150a34'); c.fillRect(0, 0, W, H); [120, 210].forEach((y, k) => { const q = k ? 1 : 0.85; ln(c, -20, y, 1940, y, '#05060f', 24); ln(c, -20, y - 4, 1940, y - 4, lg(c, 0, 0, W, 0, '#4a5596', '#98a5e0', '#4a5596'), 8 * q); }); for (let i = 0; i < 26; i++) { ln(c, i * 78, 120, i * 78 + 39, 210, '#3a4480', 10); ln(c, i * 78 + 39, 210, i * 78 + 78, 120, '#5d6ab5', 8); } X.forEach((x) => { rr(c, x - 50, 205, 100, 40, 8, lg(c, 0, 205, 0, 245, '#343c6b', '#12152b')); rr(c, x - 12, 180, 24, 36, 4, '#7c89cc'); }); nz(c, 0.03); };
const draw = (c: C, t: number) => {
  const A = (i: number) => 0.62 * wave(t, 1, i / 6) + 0.25 * wave(t, 2, i / 3), K = (i: number) => mix('#3a6bff', '#ff2fa8', ss(0.25, 0.75, 0.5 + 0.5 * wave(t, 1, i * 0.33 + 0.1))), dim = (i: number) => 0.6 + 0.4 * Math.cos(TAU * (5 * t + i / 2)) ** 2;
  c.globalCompositeOperation = 'lighter'; X.forEach((x, i) => { const a = A(i), L = 1150, y = 330, col = K(i), al2 = (o: number) => col.replace(/,1\)$/, `,${o})`), d = dim(i); [[0.19, 0.16], [0.12, 0.3], [0.05, 0.5]].forEach(([w, o]) => { const g = lg(c, x, y, x + Math.sin(a) * L, y + Math.cos(a) * L, al2(o * d), al2(o * 0.35 * d), al2(0)); pl(c, [[x + Math.cos(a) * 30, y - Math.sin(a) * 30], [x - Math.cos(a) * 30, y + Math.sin(a) * 30], [x + Math.sin(a - w) * L, y + Math.cos(a - w) * L], [x + Math.sin(a + w) * L, y + Math.cos(a + w) * L]], g); }); }); c.globalCompositeOperation = 'source-over';
  X.forEach((x, i) => { const a = A(i), sq = 0.75 + 0.25 * Math.cos(a * 2); P(c, `M${x - 62} 245H${x + 62}V340Q${x + 62} 356 ${x + 46} 356H${x + 40}V272H${x - 40}V356H${x - 46}Q${x - 62} 356 ${x - 62} 340Z`, lg(c, x - 62, 0, x + 62, 0, '#171b36', '#3d4680', '#171b36'), '#5563ad', 2); at(c, x, 322, -a, 1, () => { rr(c, -38, -62 * sq, 76, 104, 22, lg(c, -38, 0, 38, 0, '#1a1f3d', '#5561a6', '#11142a'), '#06070f', 2); for (let k = 0; k < 4; k++) ln(c, -24, -44 + k * 11, 24, -44 + k * 11, '#0b0e1f', 4); el(c, 0, 42, 36, 15, '#0a0c18', '#8593d8', 3); el(c, 0, 43, 29, 11, K(i)); el(c, 0, 43, 16, 6, '#ffffff'); }); const fx = x + Math.sin(a) * 44, fy = 322 + Math.cos(a) * 44; gl(c, fx, fy, 130, i % 2 ? '#7f9dff' : '#ff8ad0', 0.75 * dim(i)); gl(c, fx, fy, 50, '#ffffff', 0.9 * dim(i)); });
  for (let i = 0; i < 22; i++) { const u = fr(t * (1 + (i % 2)) + i * 0.618); gl(c, u * 2400 - 240, 380 + ((i * 131) % 620), 230 + (i % 4) * 60, i % 2 ? '#3a55c8' : '#9a2f9a', 0.13 * Math.sin(PI * u)); } for (let i = 0; i < 70; i++) { const u = fr(t + i * 0.377); gl(c, fr(i * 0.618) * W + 30 * wave(t, 1, i * 0.1), 300 + u * 780, 4 + (i % 4) * 3, '#cdd6ff', 0.5 * Math.sin(PI * u)); } vg(c, 0.45);
};
export const C0622MovingHeads: React.FC = stage(bg, draw);
