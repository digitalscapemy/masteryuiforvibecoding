import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kunci rumah berpusing dalam lubang, cahaya keluar. */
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
const ln = (c: C, x0: number, y0: number, x1: number, y1: number, s: Ink, w = 3) => { c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.strokeStyle = s as string; c.lineWidth = w; c.stroke(); };
const star = (c: C, x: number, y: number, R: number, r: number, n: number, a: number, f: Ink, s?: Ink, w = 3) => pl(c, Array.from({length: n * 2}, (_, i) => { const q = a + (i * Math.PI) / n - Math.PI / 2, k = i % 2 ? r : R; return [x + Math.cos(q) * k, y + Math.sin(q) * k]; }), f, s, w);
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

const bg = (c: C) => { c.fillStyle = lg(c, 0, 0, W, 0, '#0a3238', '#0f444a', '#0a2e34'); c.fillRect(0, 0, W, H); const r = mulberry32(3); for (let i = 0; i < 260; i++) { const y = r() * H; P(c, `M0 ${y}C500 ${y + r() * 24 - 12} 1100 ${y + r() * 24 - 12} 1920 ${y + r() * 20 - 10}`, null, al(i % 2 ? '#041c20' : '#2a7a80', 0.1 + r() * 0.14), 1.5 + r() * 3); } rr(c, -40, 90, 860, 900, 20, null, '#04181c', 22); rr(c, -36, 96, 860, 900, 20, null, '#2a747a', 5); };
const draw = (c: C, t: number) => {
  const a = 1.35 * ss(0.12, 0.36, t) * (1 - ss(0.72, 0.94, t)), L = ss(0.24, 0.5, t) * (1 - ss(0.66, 0.88, t)), X = 1240, Y = 560; c.save(); c.globalCompositeOperation = 'lighter'; const gx = 1686; c.fillStyle = lg(c, gx - 900, 0, gx, 0, al('#ffb84a', 0), al('#ffb84a', 0.1 * L), al('#ffd88a', 0.6 * L)); c.fillRect(gx - 900, 0, 900, H); for (let i = 0; i < 9; i++) { const y = 90 + i * 112, w = 30 + 14 * wave(t, 1, i * 0.3); pl(c, [[gx, y - 12], [gx, y + 12], [gx - 1100, y + (y - 540) * 1.1 + w * 3], [gx - 1100, y + (y - 540) * 1.1 - w * 3]], lg(c, gx, 0, gx - 1100, 0, al('#ffe0a0', 0.3 * L), al('#ffc05a', 0))); } c.restore(); rr(c, gx, 0, 300, H, 0, lg(c, gx, 0, W, 0, '#020d10', '#06262b')); rr(c, gx - 4, 0, 24, H, 0, mix('#02090b', '#fff0c0', L)); gl(c, gx + 8, 540, 560, '#ffc05a', 0.5 * L);
  c.save(); c.shadowColor = '#00000099'; c.shadowBlur = 50; c.shadowOffsetX = 20; c.shadowOffsetY = 30; rr(c, X - 210, Y - 430, 420, 860, 60, '#8a5c1a'); c.restore(); rr(c, X - 210, Y - 430, 420, 860, 60, lg(c, X - 210, Y - 430, X + 210, Y + 430, '#fff0b8', '#d8a03c', '#8a5c1a', '#e8bc5e', '#a06c20')); rr(c, X - 184, Y - 404, 368, 808, 44, null, '#6a4410', 6); rr(c, X - 180, Y - 400, 368, 808, 44, null, '#fff4c899', 4); for (let i = 0; i < 90; i++) ln(c, X - 190, Y - 396 + i * 9, X + 190, Y - 396 + i * 9, i % 2 ? '#ffffff12' : '#4a2a0812', 3); [[0, -350], [0, 350]].forEach(([dx, dy], i) => { el(c, X + dx, Y + dy, 30, 30, rg(c, X - 10, Y + dy - 10, 42, '#fff8d8', '#c8902e', '#6a4410')); at(c, X, Y + dy, 0.6 + i, 1, () => rr(c, -23, -4, 46, 8, 3, '#4a2c08')); }); at(c, X, Y - 190, 0, 1, () => { el(c, 6, 12, 112, 112, '#3a220866'); el(c, 0, 0, 106, 106, rg(c, -36, -40, 180, '#fffbe4', '#e8b850', '#8a5c1a', '#c8902e')); el(c, 0, 0, 80, 80, null, '#7a4e1444', 6); P(c, 'M-70 -44Q-40 -86 14 -88', null, '#ffffffbb', 11); });
  const KY = Y + 110; el(c, X, KY, 116, 116, rg(c, X - 30, KY - 40, 190, '#ffe8a8', '#c8902e', '#6a4410')); el(c, X, KY, 90, 90, rg(c, X, KY, 92, '#3a2208', '#8a5c1a', '#e8bc5e')); gl(c, X, KY, 250, '#ffc45a', 0.9 * L); at(c, X, KY, a, 1, () => { el(c, 0, 0, 70, 70, lg(c, -70, -70, 70, 70, '#fff0b8', '#a87424', '#e8b850')); rr(c, -10, -54, 20, 108, 7, mix('#1a0e04', '#ffe8a8', L)); }); at(c, X + 10, KY + 16, a, 1, () => { c.globalAlpha = 0.3; P(c, 'M-26 60C-130 90 -150 250 0 280C150 250 130 90 26 60Z', '#1a0e04'); c.globalAlpha = 1; }); at(c, X, KY, a, 1, () => { rr(c, -17, -40, 34, 120, 9, lg(c, -17, 0, 17, 0, '#8a94a0', '#ffffff', '#a8b0bc', '#5a6470')); rr(c, -30, 62, 60, 24, 8, lg(c, -30, 0, 30, 0, '#7a8490', '#ffffff', '#6a7480')); c.beginPath(); c.moveTo(-26, 84); c.bezierCurveTo(-140, 110, -150, 270, 0, 290); c.bezierCurveTo(150, 270, 140, 110, 26, 84); c.closePath(); c.moveTo(42, 220); c.arc(0, 220, 42, 0, TAU, true); c.fillStyle = lg(c, -120, 90, 120, 280, '#ffffff', '#b0b8c4', '#e8ecf2', '#7a8490'); c.fill('evenodd'); c.strokeStyle = '#4a545f'; c.lineWidth = 3; c.stroke(); P(c, 'M-88 146Q-60 108 -20 100', null, '#ffffff', 8); el(c, 0, 220, 46, 46, null, '#5a6470', 4); }); const kx = X - Math.sin(a) * 262, ky = KY + Math.cos(a) * 262, sw = 0.12 * wave(t, 2) + 0.22 * Math.sin(a * 2) ; at(c, kx, ky, sw, 1, () => { el(c, 0, 30, 46, 46, null, '#5a6470', 11); el(c, 0, 30, 46, 46, null, '#e8ecf2', 5); ln(c, 0, 76, 0, 110, '#c8d0d8', 7); P(c, 'M0 104L70 160V232H-70V160Z', lg(c, -70, 104, 70, 232, '#ffb86a', '#e8743a', '#b84a1e'), '#7a2c0e', 4); rr(c, -16, 180, 32, 52, 4, '#fff0c8'); P(c, 'M-54 164L0 120', null, '#ffe8c8', 6); });
  for (let i = 0; i < 46; i++) { const r = mulberry32(i), u = fr(t * (1 + i % 2) + r()), x = gx - u * 900 * (0.4 + r() * 0.6), y = r() * H + 50 * Math.sin(u * 5 + i); gl(c, x, y, 6 + r() * 12, '#ffe0a0', L * Math.sin(PI * u)); } const gt = ss(0.02, 0.14, t) * (1 - ss(0.14, 0.22, t)) * 1; if (gt > 0) star(c, X - 150, Y - 370, 60 * gt, 5 * gt, 4, 0.2, '#ffffff'); vg(c, 0.5);
};
export const C0763GlowingKeyhole: React.FC = stage(bg, draw);
