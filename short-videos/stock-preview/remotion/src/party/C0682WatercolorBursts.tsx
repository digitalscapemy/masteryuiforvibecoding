import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Letupan cat air merebak atas kertas putih. */
type C = CanvasRenderingContext2D;
const fr = (x: number) => x - Math.floor(x);
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const rgb = (h: string) => { if (h[0] === 'r') return h.match(/[\d.]+/g)!.slice(0, 3).map(Number); const s = h.length < 6 ? h.replace(/[^#]/g, '$&$&') : h; const n = parseInt(s.slice(1, 7), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const al = (a: string, o: number) => `rgba(${rgb(a).join(',')},${cl(o).toFixed(3)})`;
const lg = (c: C, x0: number, y0: number, x1: number, y1: number, ...s: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => g.addColorStop(i / (s.length - 1), v)); return g; };
type Ink = string | CanvasGradient | CanvasPattern | null;
const P = (c: C, d: string, f: Ink, s?: Ink, w = 3) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: Ink, s?: Ink, w = 3, a = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), a, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const pl = (c: C, pts: number[][], f: Ink, s?: Ink, w = 3, close = true) => { c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const mk = (w: number, h: number) => { const e = document.createElement('canvas'); e.width = w; e.height = h; return [e, e.getContext('2d', {willReadFrequently: true})!] as const; };
/** Tekstur bintik pegun (kertas/kanvas/pasir). */
const nz = (c: C, o = 0.06, seed = 3, px = 2, x = 0, y = 0, w = W, h = H) => { const r = mulberry32(seed), [e, g] = mk(256, 256), d = g.createImageData(256, 256); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * r() * 255 * o; } g.putImageData(d, 0, 0); c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.scale(px / 2, px / 2); c.fillStyle = c.createPattern(e, 'repeat')!; c.fillRect(x * 2 / px, y * 2 / px, w * 2 / px, h * 2 / px); c.restore(); };
/** Gumpalan organik tertutup licin. */
const blob = (c: C, pts: number[][], f: Ink, s?: Ink, w = 3) => { const n = pts.length; c.beginPath(); for (let i = 0; i < n; i++) { const p = pts[i], q = pts[(i + 1) % n], m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]; if (!i) { const o = pts[n - 1]; c.moveTo((o[0] + p[0]) / 2, (o[1] + p[1]) / 2); } c.quadraticCurveTo(p[0], p[1], m[0], m[1]); } c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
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

const bg = (c: C) => { c.fillStyle = '#fdfbf6'; c.fillRect(0, 0, W, H); nz(c, 0.11, 3, 4); nz(c, 0.05, 8, 2); c.fillStyle = lg(c, 0, 0, 0, H, '#dcecf655', '#ffffff00', '#fbe6dc55'); c.fillRect(0, 0, W, H); };
const draw = (c: C, t: number) => {
  c.globalCompositeOperation = 'multiply'; const F: [number, number, number, number, string, string][] = [[430, 360, 290, 0, '#ff7a6a', '#ffb09a'], [1040, 300, 260, 0.2, '#4a90d0', '#9ac8ee'], [1540, 400, 280, 0.4, '#f0a04a', '#ff9a8a'], [760, 640, 180, 0.6, '#7ab8c8', '#4a78c0'], [1280, 690, 170, 0.78, '#e8708a', '#f4b0b8']];
  F.forEach(([x, y, R, o, a, b], k) => { const u = fr(t - o) / 0.96; if (u > 1) return; const e = 1 - Math.exp(-4 * u), fd = (1 - ss(0.58, 1, u)) * ss(0, 0.06, u); for (let j = 0; j < 4; j++) { const r = mulberry32(k * 20 + j); blob(c, Array.from({length: 14}, (_, i) => { const q = i * TAU / 14, d = R * 0.42 * e * (0.7 + r() * 0.6) * (1 + 0.12 * j); return [x + Math.cos(q) * d, y + Math.sin(q) * d]; }), al(j % 2 ? b : a, fd * 0.13)); } for (let i = 0; i < 30; i++) { const r = mulberry32(k * 100 + i), an = i * TAU / 30 + (r() - 0.5) * 0.12, L = R * (0.68 + 0.34 * r()) * e, r0 = R * 0.16 * e, n = 9, A: number[][] = [], B: number[][] = []; for (let j = 0; j <= n; j++) { const s = j / n, d = lp(r0, L, s), w = (3 + 11 * s ** 2) * (0.5 + 0.8 * e) * (0.75 + 0.5 * r()), px = x + Math.cos(an) * d, py = y + Math.sin(an) * d + 36 * s * s * u; A.push([px - Math.sin(an) * w, py + Math.cos(an) * w]); B.push([px + Math.sin(an) * w, py - Math.cos(an) * w]); } const q = i % 3 ? a : b; pl(c, [...A, ...B.reverse()], al(q, fd * 0.34)); const ex = x + Math.cos(an) * L, ey = y + Math.sin(an) * L + 36 * u; el(c, ex, ey, 13 + 7 * e, 13 + 7 * e, al(q, fd * 0.4)); el(c, ex, ey, 14 + 7 * e, 14 + 7 * e, null, al(mixd(q), fd * 0.4), 2); const sd1 = L * (1.14 + 0.2 * r()); el(c, x + Math.cos(an + 0.1) * sd1, y + Math.sin(an + 0.1) * sd1, 2 + r() * 6, 2 + r() * 6, al(q, fd * 0.45)); } });
  c.globalCompositeOperation = 'source-over';
};
const mixd = (q: string) => '#' + rgb(q).map((v) => Math.round(v * 0.75).toString(16).padStart(2, '0')).join('');
export const C0682WatercolorBursts: React.FC = stage(bg, draw);
