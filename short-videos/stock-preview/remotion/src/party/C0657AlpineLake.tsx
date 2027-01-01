import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Bunga api poligon bergilir di atas tasik gunung. */
type C = CanvasRenderingContext2D;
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
const pl = (c: C, pts: number[][], f: Ink, s?: Ink, w = 3, close = true) => { c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const mk = (w: number, h: number) => { const e = document.createElement('canvas'); e.width = w; e.height = h; return [e, e.getContext('2d', {willReadFrequently: true})!] as const; };
const SPR: Record<string, HTMLCanvasElement> = {};
/** Cahaya tambah (sprite gradien dicache). */
const gl = (c: C, x: number, y: number, r: number, col: string, o = 1, add = true) => {
  if (o <= 0.004 || r <= 0) return;
  let s = SPR[col];
  if (!s) { const [e, g] = mk(128, 128); g.fillStyle = rg(g, 64, 64, 64, al(col, 1), al(col, 0.42), al(col, 0.14), al(col, 0.03), al(col, 0)); g.fillRect(0, 0, 128, 128); s = SPR[col] = e; }
  const a = c.globalAlpha, m = c.globalCompositeOperation; c.globalAlpha = a * cl(o); if (add) c.globalCompositeOperation = 'lighter'; c.drawImage(s, x - r, y - r, r * 2, r * 2); c.globalAlpha = a; c.globalCompositeOperation = m;
};
/** Pantulan air: salin jalur atas garis y0 ke bawah dengan riak. */
const refl = (c: C, y0: number, h: number, t: number, amp: number, o: number, st = 6, sq = 1) => { const src = c.canvas as HTMLCanvasElement; for (let y = 0; y < h; y += st) { const k = y / h, dx = Math.sin(y * 0.11 - TAU * 3 * t) * amp * (0.3 + k) + Math.sin(y * 0.041 + TAU * 2 * t) * amp * 0.8 * k, sy = y0 - (y * sq) - st; if (sy < 0) break; c.globalAlpha = o * (1 - k * 0.55); c.drawImage(src, 0, sy * 2, W * 2, st * 2, dx - 10, y0 + y, W + 20, st + 0.6); } c.globalAlpha = 1; };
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

const Y0 = 690;
const bg = (c: C) => { const r = mulberry32(12); c.fillStyle = lg(c, 0, 0, 0, Y0, '#10204a', '#2b2f74', '#6a4a98', '#d98ab8'); c.fillRect(0, 0, W, Y0); for (let i = 0; i < 90; i++) pl(c, [[r() * W, r() * 400], [r() * W, r() * 400], [r() * W, r() * 400]], al('#ffffff', 0.006)); const mt = (x: number, w: number, h: number, a: string, b: string, sn: boolean) => { const n = 6, pk = [x, Y0 - h], L = [x - w, Y0], R = [x + w, Y0]; const pts: number[][] = []; for (let i = 0; i <= n; i++) { const u = i / n; pts.push([lp(L[0], pk[0], u) + (i % n ? (r() - 0.5) * 34 : 0), lp(L[1], pk[1], u) + (i % n ? (r() - 0.5) * 24 : 0)]); } for (let i = 1; i <= n; i++) { const u = i / n; pts.push([lp(pk[0], R[0], u) + (i % n ? (r() - 0.5) * 34 : 0), lp(pk[1], R[1], u) + (i % n ? (r() - 0.5) * 24 : 0)]); } const mid = [x + w * 0.08, Y0 - h * 0.45], bt = [x + (r() - 0.5) * 60, Y0]; for (let i = 0; i < pts.length - 1; i++) { const lit = i >= n ? 1 : 0, hh = (Y0 - (pts[i][1] + pts[i + 1][1]) / 2) / h; const col = sn && hh > 0.62 ? mix(lit ? '#8fa4d8' : '#f4f6ff', lit ? '#6a7fc0' : '#ffd9ec', r()) : mix(lit ? a : b, lit ? b : '#8f8ad0', r() * 0.4); pl(c, [pts[i], pts[i + 1], mid], col, col, 1); } pl(c, [pts[0], mid, bt], mix(b, a, 0.3), null); pl(c, [mid, pts[pts.length - 1], bt], a, null); }; mt(300, 420, 400, '#3a3a80', '#6a60b0', true); mt(1640, 460, 440, '#38387c', '#665cac', true); mt(980, 380, 300, '#44428c', '#7a6cbc', true); mt(640, 300, 210, '#2a2c68', '#4a468c', false); mt(1340, 320, 220, '#2a2c68', '#4a468c', false); for (let i = 0; i < 70; i++) { const x = (i / 69) * W, h = 50 + r() * 80 * (Math.abs(x - 960) / 960 + 0.35), y = Y0 + 2; [0, 1, 2].forEach((k) => { const w = h * (0.34 - k * 0.07), yy = y - h * 0.3 * k; pl(c, [[x - w, yy], [x, yy - h * 0.5], [x, yy]], '#12505a'); pl(c, [[x, yy - h * 0.5], [x + w, yy], [x, yy]], '#0b3a46'); }); } };
const draw = (c: C, t: number) => {
  const F: [number, number, number, number, string[]][] = [[620, 300, 210, 0, ['#ff6fb0', '#ffb0d4', '#ffe0f0']], [1290, 230, 240, 0.28, ['#3fe0d0', '#a8fff0', '#ffffff']], [960, 370, 150, 0.5, ['#ffc24a', '#ffe6a0', '#fff8e0']], [1600, 320, 170, 0.66, ['#b48aff', '#dcc8ff', '#ffffff']], [330, 250, 170, 0.82, ['#ff8a5a', '#ffc8a0', '#fff0e0']]];
  F.forEach(([x, y, R, o, q], k) => { const u = fr(t * 2 - o) / 0.8; if (u > 1) return; const e = 1 - (1 - u) ** 3, fd = (1 - ss(0.5, 1, u)) * ss(0, 0.04, u); gl(c, x, y, R * 1.7, q[0], fd * 0.45); for (let L = 0; L < 3; L++) for (let i = 0; i < 12; i++) { const a = i * TAU / 12 + L * 0.26 + k, d = R * e * (0.34 + L * 0.33), s = (30 - L * 5) * (1 - u * 0.55), X = x + Math.cos(a) * d, Y = y + Math.sin(a) * d + 60 * u * u * (L + 1) / 3, n = [-Math.sin(a), Math.cos(a)], f = [Math.cos(a), Math.sin(a)]; const A = [X + f[0] * s * 1.5, Y + f[1] * s * 1.5], B = [X + n[0] * s * 0.45, Y + n[1] * s * 0.45], D = [X - n[0] * s * 0.45, Y - n[1] * s * 0.45], E = [X - f[0] * s * 1.1, Y - f[1] * s * 1.1]; c.globalAlpha = fd; pl(c, [A, B, E], q[L], null); pl(c, [A, D, E], mix(q[L], '#3a2a7a', 0.3), null); c.globalAlpha = 1; } });
  refl(c, Y0, 390, t, 5, 0.9, 5, 1.15); c.fillStyle = lg(c, 0, Y0, 0, H, '#1a3a6a33', '#0f2a5599', '#0a1a3add'); c.fillRect(0, Y0, W, 390); const r = mulberry32(6); for (let i = 0; i < 46; i++) { const x = r() * W, y = Y0 + 20 + r() * 350, w = 50 + r() * 120, k = Math.max(0, wave(t, 2, r())); pl(c, [[x, y], [x + w * 0.5, y - 5], [x + w, y], [x + w * 0.5, y + 5]], al('#dff6ff', 0.22 * k)); } pl(c, [[0, 1080], [0, 950], [180, 930], [320, 990], [420, 1080]], '#0a1a3a'); pl(c, [[0, 950], [180, 930], [140, 1000]], '#24346e'); pl(c, [[1920, 1080], [1920, 930], [1760, 950], [1640, 1010], [1560, 1080]], '#0a1a3a'); pl(c, [[1920, 930], [1760, 950], [1830, 1010]], '#24346e');
};
export const C0657AlpineLake: React.FC = stage(bg, draw);
