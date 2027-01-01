import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Letupan cahaya seperti anemon di dasar laut. */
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
const pl = (c: C, pts: number[][], f: Ink, s?: Ink, w = 3, close = true) => { c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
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
const vg = (c: C, o = 0.35, col = '#000000') => { const g = c.createRadialGradient(W / 2, H * 0.48, H * 0.42, W / 2, H / 2, W * 0.66); g.addColorStop(0, al(col, 0)); g.addColorStop(1, al(col, o)); c.fillStyle = g; c.fillRect(0, 0, W, H); };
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

const bg = (c: C) => { c.fillStyle = lg(c, 0, 0, 0, H, '#0a4a8a', '#06306a', '#041a44', '#020c26'); c.fillRect(0, 0, W, H); c.globalCompositeOperation = 'lighter'; bl(c, 14, (c) => { for (let i = 0; i < 7; i++) { const x = 200 + i * 270; pl(c, [[x, -20], [x + 90, -20], [x - 120 + i * 20, 900], [x - 330 + i * 20, 900]], lg(c, 0, 0, 0, 800, '#4fb0ff33', '#4fb0ff00')); } }); c.globalCompositeOperation = 'source-over'; const r = mulberry32(9); for (let L = 0; L < 3; L++) for (let i = 0; i < 16; i++) { const x = (i + r()) * 125 - 40, y = 1100, s = 0.7 + r() * 0.7 + L * 0.15, q = [['#0a2450', '#0c2c5c'], ['#3a1f5a', '#5a2a5a'], ['#a83a5a', '#c8603f']][L][i % 2]; if (r() > 0.5) at(c, x, y, 0, s, () => { const br = (X: number, Y: number, a: number, l: number, w: number, d: number) => { const ex = X + Math.cos(a) * l, ey = Y + Math.sin(a) * l; ln(c, X, Y, ex, ey, q, w); if (d) { br(ex, ey, a - 0.45 - r() * 0.2, l * 0.74, w * 0.74, d - 1); br(ex, ey, a + 0.45 + r() * 0.2, l * 0.74, w * 0.74, d - 1); } else el(c, ex, ey, w * 0.7, w * 0.7, mix(q, '#ffffff', L * 0.12)); }; br(0, 0, -PI / 2, 74, 24, 3); }); else at(c, x, y, 0, s, () => { el(c, 0, -40, 90, 78, q); for (let k = 0; k < 9; k++) P(c, `M${-70 + k * 17} -30q8 -20 0 -40t4 -34`, null, mix(q, '#ffffff', 0.13), 5); }); } };
const draw = (c: C, t: number) => {
  const F: [number, number, number, number, string, string][] = [[480, 420, 260, 0, '#ff6f8a', '#ffd0a0'], [1120, 330, 300, 0.25, '#4fe8e0', '#d8fff0'], [1640, 480, 230, 0.5, '#c07aff', '#ffb0f0'], [820, 620, 190, 0.7, '#ffb84a', '#fff0b0']];
  F.forEach(([x, y, R, o, a, b], k) => { const u = fr(t * 1 - o) / 0.94; if (u > 1) return; const e = 1 - Math.exp(-4.5 * u), fd = (1 - ss(0.5, 1, u)) * ss(0, 0.04, u); gl(c, x, y, R * 1.7, a, 0.5 * fd); c.globalCompositeOperation = 'lighter'; const n = 46; for (let i = 0; i < n; i++) { const z = 1 - 2 * (i + 0.5) / n, an = i * 2.39996, q = Math.sqrt(1 - z * z), L = R * e, dx = Math.cos(an) * q * L, dy = z * L, p: number[][] = []; for (let j = 0; j <= 9; j++) { const v = j / 9, wv = Math.sin(v * 5 - TAU * 3 * t + i) * 17 * v * e; p.push([x + dx * v - dy / (L + 1) * wv, y + dy * v + dx / (L + 1) * wv + 36 * u * v * v]); } cv(c, p, al(a, fd * 0.2), 15); cv(c, p, al(i % 3 ? a : b, fd * 0.75), 5); const E = p[9]; gl(c, E[0], E[1], 34, b, fd); el(c, E[0], E[1], 6, 6, al('#ffffff', fd)); } c.globalCompositeOperation = 'source-over'; gl(c, x, y, 80, b, fd * 0.8); void k; });
  for (let i = 0; i < 12; i++) { const s = i % 2 ? 1 : -1, sp = 1, x = (fr(i * 0.618 + s * t * sp) * 2300) - 190, y = 200 + ((i * 167) % 600) + 26 * wave(t, 2, i * 0.3), z = 0.6 + (i % 3) * 0.25, q = ['#ffb84a', '#ff7a6a', '#6ae0e0', '#e8e0ff'][i % 4]; at(c, x, y, 0.1 * wave(t, 2, i * 0.3 + 0.25) * s, [s * z, z], () => { const tl = 12 * wave(t, 10, i * 0.2); P(c, `M-26 0L-58 ${-20 + tl}L-50 ${tl}L-58 ${20 + tl}Z`, mix(q, '#04245a', 0.25)); P(c, 'M34 0C20 -24 -10 -26 -32 0C-10 26 20 24 34 0Z', q); P(c, 'M8 -19C2 -6 2 6 8 19L-2 20C-8 6 -8 -6 -2 -20Z', '#ffffff99'); el(c, 20, -5, 4, 4, '#04143a'); }); }
  for (let i = 0; i < 40; i++) { const u = fr(t * (1 + (i % 2)) + i * 0.618), x = fr(i * 0.377) * W + 16 * Math.sin(u * 14 + i), y = 1100 - u * 1160, s = 4 + (i % 5) * 3; el(c, x, y, s, s, '#ffffff10', al('#bfe8ff', 0.55), 2); el(c, x - s * 0.35, y - s * 0.35, s * 0.22, s * 0.22, '#ffffffaa'); } vg(c, 0.4, '#010818');
};
export const C0665AnemoneBursts: React.FC = stage(bg, draw);
