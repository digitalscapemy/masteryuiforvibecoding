import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Rak tiub mortar menembak kipas bergilir di pantai. */
type C = CanvasRenderingContext2D;
const PI = Math.PI;
const fr = (x: number) => x - Math.floor(x);
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const rgb = (h: string) => { if (h[0] === 'r') return h.match(/[\d.]+/g)!.slice(0, 3).map(Number); const s = h.length < 6 ? h.replace(/[^#]/g, '$&$&') : h; const n = parseInt(s.slice(1, 7), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const al = (a: string, o: number) => `rgba(${rgb(a).join(',')},${cl(o).toFixed(3)})`;
const lg = (c: C, x0: number, y0: number, x1: number, y1: number, ...s: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => g.addColorStop(i / (s.length - 1), v)); return g; };
const rg = (c: C, x: number, y: number, r: number, ...s: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => g.addColorStop(i / (s.length - 1), v)); return g; };
type Ink = string | CanvasGradient | CanvasPattern | null;
const P = (c: C, d: string, f: Ink, s?: Ink, w = 3) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: Ink, s?: Ink, w = 3, a = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), a, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number, f: Ink, s?: Ink, lw = 3) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw; c.stroke(); } };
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
/** Bayang sentuh lembut. */
const sd = (c: C, x: number, y: number, rx: number, ry: number, o = 0.4, col = '#000000') => { c.save(); c.translate(x, y); c.scale(rx, ry); c.fillStyle = rg(c, 0, 0, 1, al(col, o), al(col, o * 0.62), al(col, o * 0.2), al(col, 0)); c.fillRect(-1, -1, 2, 2); c.restore(); };
const vg = (c: C, o = 0.35, col = '#000000') => { const g = c.createRadialGradient(W / 2, H * 0.48, H * 0.42, W / 2, H / 2, W * 0.66); g.addColorStop(0, al(col, 0)); g.addColorStop(1, al(col, o)); c.fillStyle = g; c.fillRect(0, 0, W, H); };
const ln = (c: C, x0: number, y0: number, x1: number, y1: number, s: Ink, w = 3) => { c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.strokeStyle = s as string; c.lineWidth = w; c.stroke(); };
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

const Y0 = 880;
const bg = (c: C) => { c.fillStyle = lg(c, 0, 0, 0, Y0, '#08060f', '#150d26', '#2a1a3a'); c.fillRect(0, 0, W, Y0); c.fillStyle = lg(c, 0, Y0, 0, H, '#2a2030', '#0e0a14'); c.fillRect(0, Y0, W, 200); for (let i = 0; i < 12; i++) P(c, `M-20 ${Y0 + 14 + i * 17}Q600 ${Y0 + 4 + i * 18} 1940 ${Y0 + 16 + i * 17}`, null, i % 2 ? '#ffffff08' : '#00000033', 5); };
const T = Array.from({length: 11}, (_, i) => [420 + i * 108, (i - 5) * 0.115]);
const draw = (c: C, t: number) => {
  const COL = ['#ff3fa4', '#5fff8a', '#ffd25a', '#ff3fa4', '#5fff8a']; let gM = 0, gG = 0; const ev = (i: number) => fr(t * 4 - Math.abs(i - 5) / 10 * 0.9 - (i > 5 ? 0.04 : 0));
  T.forEach((_, i) => { const u = ev(i), k = Math.exp(-7 * u) * ss(0, 0.05, u); if (i % 2) gG += k; else gM += k; }); gl(c, 960, 700, 1100, '#ff3fa4', gM * 0.32); gl(c, 960, 700, 1100, '#3fff7a', gG * 0.32);
  T.forEach(([x, a], i) => { for (let b = 0; b < 2; b++) { const u = (ev(i) + b) / 2, L = 1050 * (1 - (1 - u) ** 2.2), q = COL[i % 5], sx = x + Math.sin(a) * 150, sy = Y0 - 150 * Math.cos(a); const pt = (d: number) => [sx + Math.sin(a) * d, sy - Math.cos(a) * d + 80 * (d / 1050) ** 2]; for (let j = 0; j < 26; j++) { const d = L - j * 15 * (1 - u * 0.4); if (d < 0) break; const [X, Y] = pt(d); gl(c, X + Math.sin(j * 7 + i) * j * 0.25, Y, (j ? 18 - j * 0.5 : 46), j ? q : '#ffffff', (1 - j / 26) * (1 - ss(0.75, 1, u))); } for (let j = 0; j < 7; j++) { const v = cl(u * 1.3), d = j * 34 + v * 60; gl(c, sx + Math.sin(a) * d + 30 * v * Math.sin(j * 2 + i), sy - Math.cos(a) * d, 50 + j * 9 + 70 * v, '#8a7a9a', 0.2 * (1 - v) * ss(0, 0.06, u), false); } } });
  refl(c, Y0, 190, t, 5, 0.5, 5, 2.2); c.fillStyle = lg(c, 0, Y0, 0, H, '#2a203022', '#0e0a14ee'); c.fillRect(0, Y0, W, 200); rr(c, 340, Y0 - 22, 1240, 62, 8, lg(c, 0, Y0 - 22, 0, Y0 + 40, '#5a3f2a', '#2a1a10'), '#120a06', 4); sd(c, 960, Y0 + 50, 720, 26, 0.8);
  T.forEach(([x, a], i) => { const u = ev(i), k = Math.exp(-7 * u) * ss(0, 0.05, u), q = COL[i % 5]; at(c, x, Y0 + 10 + 7 * k, a, 1, () => { rr(c, -34, -160, 68, 170, 6, lg(c, -34, 0, 34, 0, '#15131c', '#4a4658', '#6a6478', '#2a2632', '#0c0a12')); rr(c, -38, -164, 76, 16, 6, lg(c, -38, 0, 38, 0, '#2a2632', '#9a94ac', '#2a2632')); el(c, 0, -160, 31, 9, '#050408'); rr(c, -34, -110, 68, 9, 0, q); rr(c, -34, -94, 68, 4, 0, q); ln(c, i < 5 ? 26 : -26, -140, i < 5 ? 26 : -26, -10, al(i % 2 ? '#3fff7a' : '#ff3fa4', 0.25 + k), 5); gl(c, 0, -166, 150, q, k); gl(c, 0, -166, 60, '#ffffff', k); }); });
  for (let i = 0; i < 12; i++) ln(c, 350 + i * 108, Y0 - 12, 440 + i * 100, Y0 + 32, '#00000033', 4); P(c, 'M340 900C240 920 260 980 120 990S-20 1030 -40 1030', null, '#0a0810', 9); for (let i = 0; i < 5; i++) { const u = fr(t + i / 5); gl(c, 300 + i * 340 + 120 * wave(t, 1, i * 0.2), 620 - u * 160, 330, '#6a5a8a', 0.15 * Math.sin(PI * u), false); } vg(c, 0.45);
};
export const C0661MortarFan: React.FC = stage(bg, draw);
