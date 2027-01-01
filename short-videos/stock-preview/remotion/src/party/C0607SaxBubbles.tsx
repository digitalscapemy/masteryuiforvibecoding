import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, TAU, useT, W, wave} from '../lib';

/** Saksofon emas meniup buih emas dalam asap biru kelab jazz. */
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
const pl = (c: C, pts: number[][], f: Ink, s?: Ink, w = 3, close = true) => { c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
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
/** Bayang sentuh lembut. */
const sd = (c: C, x: number, y: number, rx: number, ry: number, o = 0.4, col = '#000000') => { c.save(); c.translate(x, y); c.scale(rx, ry); c.fillStyle = rg(c, 0, 0, 1, al(col, o), al(col, o * 0.62), al(col, o * 0.2), al(col, 0)); c.fillRect(-1, -1, 2, 2); c.restore(); };
const vg = (c: C, o = 0.35, col = '#000000') => { const g = c.createRadialGradient(W / 2, H * 0.48, H * 0.42, W / 2, H / 2, W * 0.66); g.addColorStop(0, al(col, 0)); g.addColorStop(1, al(col, o)); c.fillStyle = g; c.fillRect(0, 0, W, H); };
/** Lapisan kabur: dilukis pada 1/4 saiz, dikaburkan sekali, dibesarkan semula. Untuk lapisan pegun sahaja. */
const bl = (c: C, px: number, f: (c: C) => void) => { const [e, g] = mk(W / 2, H / 2), [e2, g2] = mk(W / 2, H / 2), m = c.getTransform(); g.setTransform(m.a / 4, m.b / 4, m.c / 4, m.d / 4, m.e / 4, m.f / 4); g.lineCap = g.lineJoin = 'round'; f(g); g2.filter = `blur(${px / 2}px)`; g2.drawImage(e, 0, 0); c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.imageSmoothingQuality = 'high'; c.drawImage(e2, 0, 0, W * 2, H * 2); c.restore(); };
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

const BZ = (u: number) => { const p = [[930, 190], [1010, 130], [1120, 150], [1170, 300], [1235, 560], [1290, 850], [1400, 960], [1530, 900], [1560, 740], [1555, 560]], n = p.length - 1, x = cl(u) * n, i = Math.min(n - 1, Math.floor(x)), f = x - i, g = (k: number) => p[cl(k, 0, n)], h = (a: number) => { const [A, B, C0, D] = [g(i - 1)[a], g(i)[a], g(i + 1)[a], g(i + 2)[a]]; return 0.5 * (2 * B + (C0 - A) * f + (2 * A - 5 * B + 4 * C0 - D) * f * f + (3 * B - A - 3 * C0 + D) * f * f * f); }; return [h(0), h(1)]; };
const sax = (c: C) => {
  const L: number[][] = [], R: number[][] = [], M: number[][] = [], n = 120; for (let i = 0; i <= n; i++) { const u = i / n, [x, y] = BZ(u), a = BZ(Math.max(0, u - 0.01)), b = BZ(Math.min(1, u + 0.01)), q = Math.atan2(b[1] - a[1], b[0] - a[0]) + PI / 2, r = 13 + 50 * ss(0.1, 0.78, u) + 120 * Math.pow(ss(0.84, 1, u), 1.8); L.push([x + Math.cos(q) * r, y + Math.sin(q) * r]); R.push([x - Math.cos(q) * r, y - Math.sin(q) * r]); M.push([x + Math.cos(q) * r * 0.35, y + Math.sin(q) * r * 0.35]); }
  pl(c, [...L, ...R.reverse()], lg(c, 950, 200, 1620, 900, '#fff0b0', '#d99a2b', '#8a4f10', '#f3c65a', '#7a430c'), '#5a300a', 2); R.reverse();
  cv(c, M.slice(20, 112), '#fff6cf', 7); cv(c, R.slice(8, 108).map((p, i) => [lp(p[0], M[i + 8][0], 0.25), lp(p[1], M[i + 8][1], 0.25)]), '#6b3a0c88', 10);
  el(c, 1555, 556, 172, 44, lg(c, 1380, 0, 1730, 0, '#ffe9a0', '#b87718', '#fff2c0')); el(c, 1555, 560, 152, 34, rg(c, 1555, 570, 150, '#1a0d04', '#6a3b0d', '#d9982c'));
  P(c, 'M945 205L880 262L862 246L922 178Z', '#14161f', '#3a4058', 2);
  for (let i = 0; i < 9; i++) { const u = 0.36 + i * 0.045, [x, y] = BZ(u), r = 24 + i * 1.5; sd(c, x - 24, y + 12, r * 1.2, r * 1.2, 0.5); el(c, x - 30, y, r, r, lg(c, x - 50, y - 24, x, y + 24, '#fff4c4', '#cf8f26', '#7c450e'), '#5a300a', 2); el(c, x - 30, y, r * 0.55, r * 0.55, lg(c, x - 40, y - 12, x - 20, y + 12, '#a3661a', '#ffe79a')); }
  const rod = [[1090, 330], [1150, 560], [1215, 820]]; cv(c, rod, '#7a450f', 11); cv(c, rod.map((p) => [p[0] - 2, p[1] - 2]), '#ffe9a6', 4); cv(c, [[1330, 560], [1390, 700], [1440, 760]], '#8a5212', 10);
};
const bg = (c: C) => { c.fillStyle = rg(c, 1350, 420, 1400, '#1c3468', '#0d1a3a', '#050a18'); c.fillRect(0, 0, W, H); c.globalCompositeOperation = 'lighter'; pl(c, [[1250, -20], [1450, -20], [1900, 1080], [880, 1080]], lg(c, 0, 0, 0, H, '#5f8cff55', '#5f8cff11')); c.globalCompositeOperation = 'source-over'; bl(c, 40, (c) => { el(c, 500, 900, 700, 120, '#3b62b02a'); el(c, 1500, 980, 600, 90, '#6f97e02a'); }); sd(c, 1380, 1050, 420, 50, 0.7); sax(c); };
const draw = (c: C, t: number) => {
  for (let i = 0; i < 14; i++) { const u = fr(t + i * 0.618), x = 200 + ((i * 411) % 1700) + 120 * wave(t, 1, i * 0.2), y = 1000 - u * 620; gl(c, x, y, 260 + (i % 4) * 60, '#3e66b8', Math.sin(PI * u) * 0.13); }
  for (let i = 0; i < 34; i++) { const u = fr(t * (i % 3 === 0 ? 2 : 1) + i * 0.618), s = 1 - Math.pow(1 - u, 2), x = 1555 + (((i * 37) % 21) - 10) * 7 * (0.6 + s * 1.2) - s * (120 + ((i * 53) % 420)) + 26 * wave(t, 2, i * 0.37), y = 556 - s * (430 + ((i * 29) % 160)), r = (9 + ((i * 17) % 26)) * ss(0, 0.12, u) * (1 - ss(0.9, 1, u) * 0.4), o = ss(0, 0.05, u) * (1 - ss(0.86, 1, u)); if (o < 0.01) continue;
    c.globalAlpha = o; el(c, x, y, r, r, rg(c, x, y, r, '#ffe08a10', '#ffd06a30', '#ffcf5ecc'), '#ffe9a8', 1.6); el(c, x - r * 0.38, y - r * 0.4, r * 0.24, r * 0.15, '#fffbe8', null, 0, -0.7); el(c, x + r * 0.4, y + r * 0.45, r * 0.1, r * 0.1, '#fff3c8'); c.globalAlpha = 1; gl(c, x, y, r * 2.6, '#ffb93e', o * 0.35); }
  for (let i = 0; i < 9; i++) { const k = pulse(t, i / 9, 0.05), [x, y] = BZ(0.36 + i * 0.045); gl(c, x - 30, y, 70, '#fff0b0', k * 0.9); } const s = fr(t * 2), [gx, gy] = BZ(0.1 + s * 0.9); gl(c, gx, gy, 120, '#fff3c0', Math.sin(PI * s) * 0.55); vg(c, 0.45);
};
export const C0607SaxBubbles: React.FC = stage(bg, draw);
