import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Pentas festival luar waktu senja: alur lampu menyapu, bendera berkibar. */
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
const mk = (w: number, h: number) => { const e = document.createElement('canvas'); e.width = w; e.height = h; return [e, e.getContext('2d', {willReadFrequently: true})!] as const; };
const SPR: Record<string, HTMLCanvasElement> = {};
/** Cahaya tambah (sprite gradien dicache). */
const gl = (c: C, x: number, y: number, r: number, col: string, o = 1, add = true) => {
  if (o <= 0.004 || r <= 0) return;
  let s = SPR[col];
  if (!s) { const [e, g] = mk(128, 128); g.fillStyle = rg(g, 64, 64, 64, al(col, 1), al(col, 0.42), al(col, 0.14), al(col, 0.03), al(col, 0)); g.fillRect(0, 0, 128, 128); s = SPR[col] = e; }
  const a = c.globalAlpha, m = c.globalCompositeOperation; c.globalAlpha = a * cl(o); if (add) c.globalCompositeOperation = 'lighter'; c.drawImage(s, x - r, y - r, r * 2, r * 2); c.globalAlpha = a; c.globalCompositeOperation = m;
};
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

const bg = (c: C) => { c.fillStyle = lg(c, 0, 0, 0, 800, '#2a1550', '#6a2470', '#d8486a', '#ff9350', '#ffd07a'); c.fillRect(0, 0, W, H); const r = mulberry32(2); for (let i = 0; i < 80; i++) el(c, r() * W, r() * 330, 1 + r() * 1.8, 1 + r() * 1.8, al('#ffffff', 0.3 + r() * 0.5)); bl(c, 12, (c) => { for (let i = 0; i < 7; i++) { const x = r() * W, y = 360 + r() * 190; rr(c, x, y, 300 + r() * 300, 16 + r() * 14, 12, '#ff8a6a66'); } }); P(c, 'M0 720Q260 620 520 690T1040 660T1560 690T1920 640V900H0Z', '#8a2f66'); P(c, 'M0 770Q300 700 640 750T1300 730T1920 750V900H0Z', '#5a2158'); P(c, 'M0 800H1920V1080H0Z', lg(c, 0, 800, 0, H, '#3f1a4c', '#170a24')); for (let i = 0; i < 9; i++) { const x = 60 + i * 52 + (i > 4 ? 1180 : 0), y = 800 - (i % 3) * 8; pl(c, [[x, y - 46], [x + 46, y + 8], [x - 46, y + 8]], ['#c23a6a', '#e0684a', '#7a3a8a'][i % 3]); pl(c, [[x, y - 46], [x + 10, y + 8], [x - 10, y + 8]], '#ffd07a'); } };
const draw = (c: C, t: number) => {
  const X = 1010, G = 800; c.globalCompositeOperation = 'lighter'; for (let i = 0; i < 10; i++) { const s = (i - 4.5) / 4.5, a = s * 0.8 + 0.34 * wave(t, 1, Math.abs(s) * 0.4) * (i % 2 ? 1 : -1), x0 = X + s * 300, y0 = 470 - (1 - Math.abs(s)) * 120, L = 900, q = ['#ff6fc0', '#ffd26a', '#8a7aff', '#6fe0ff'][(i + Math.floor(t * 4)) % 4 === -1 ? 0 : i % 4]; pl(c, [[x0 - 4, y0], [x0 + 4, y0], [x0 + Math.sin(a + 0.05) * L, y0 - Math.cos(a + 0.05) * L], [x0 + Math.sin(a - 0.05) * L, y0 - Math.cos(a - 0.05) * L]], lg(c, x0, y0, x0 + Math.sin(a) * L, y0 - Math.cos(a) * L, al(q, 0.55), al(q, 0.14), al(q, 0))); } c.globalCompositeOperation = 'source-over'; gl(c, X, 640, 620, '#ff7ac0', 0.42 + 0.06 * wave(t, 10));
  pl(c, [[X, 300], [X + 390, 560], [X + 360, 560], [X, 335], [X - 360, 560], [X - 390, 560]], '#1f0f36'); pl(c, [[X, 335], [X + 350, 556], [X - 350, 556]], lg(c, 0, 335, 0, 556, '#7a2f9c', '#ff5fa8')); for (let i = -6; i <= 6; i++) ln(c, X, 335, X + i * 58, 556, '#1f0f36', 5); for (let j = 1; j < 5; j++) ln(c, X - 350 * j / 5, 335 + 221 * j / 5, X + 350 * j / 5, 335 + 221 * j / 5, '#1f0f36', 4); rr(c, X - 352, 556, 704, 200, 0, lg(c, 0, 556, 0, 756, '#ffb36a', '#ff5f9a', '#6a2a9c')); for (let i = 0; i < 24; i++) { const h = 24 + 120 * Math.abs(wave(t, 3 + (i % 4), i * 0.13)); rr(c, X - 300 + i * 25.4, 740 - h, 17, h, 3, al('#fff0c0', 0.75)); } [-1, 1].forEach((s) => { rr(c, X + s * 420 - 62, 420, 124, 340, 6, '#1f0f36'); for (let i = 0; i < 5; i++) for (let j = 0; j < 2; j++) { el(c, X + s * 420 - 27 + j * 54, 456 + i * 62, 22, 22, '#3a2258'); const k = Math.exp(-5 * fr(t * 20)) * ss(0, 0.15, fr(t * 20)); el(c, X + s * 420 - 27 + j * 54, 456 + i * 62, 11 + 5 * k, 11 + 5 * k, '#6a4a90'); } for (let i = 0; i < 6; i++) ln(c, X + s * 352, 556 + i * 34, X + s * 374, 590 + i * 34, '#1f0f36', 4); rr(c, X + s * 363 - 11, 540, 22, 220, 0, null, '#1f0f36', 5); });
  rr(c, X - 380, 744, 760, 62, 4, '#170a28'); for (let i = 0; i < 19; i++) { const k = 0.5 + 0.5 * Math.cos(TAU * (5 * t - Math.abs(i - 9) / 9)); gl(c, X - 360 + i * 40, 762, 42, '#ffe0a0', k * 0.8); el(c, X - 360 + i * 40, 762, 5, 5, mix('#6a4a5a', '#fff3d0', k)); } rr(c, X - 56, 690, 12, 56, 0, '#170a28'); rr(c, X + 20, 704, 70, 42, 5, '#170a28'); el(c, X - 130, 716, 32, 30, '#170a28'); el(c, X - 176, 690, 30, 5, '#170a28'); el(c, X - 84, 686, 30, 5, '#170a28'); ln(c, X - 176, 690, X - 176, 746, '#170a28', 4); ln(c, X - 84, 686, X - 84, 746, '#170a28', 4);
  [[150, 1000, 1.25], [380, 930, 0.95], [1640, 930, 0.95], [1830, 1000, 1.25]].forEach(([x, y, s], i) => { const h = 520 * s; ln(c, x, y, x, y - h, '#170a24', 10 * s); el(c, x, y - h, 9 * s, 9 * s, '#ffd07a'); const A: number[][] = [], B: number[][] = []; for (let j = 0; j <= 16; j++) { const u = j / 16, w = Math.sin(u * 6 - TAU * 4 * t + i) * 15 * u * s; A.push([x + u * 180 * s, y - h + 10 + w + u * 26 * s]); B.push([x + u * 180 * s, y - h + 120 * s + w * 1.1 - u * 26 * s]); } pl(c, [...A, ...B.reverse()], ['#ff5f9a', '#ffb33f', '#6fd0e0', '#c06aff'][i]); pl(c, [A[5], A[9], B[16 - 9], B[16 - 5]], '#ffffff44'); });
  for (let i = 0; i < 110; i++) { const r = mulberry32(i), x = r() * W, y = 1000 + r() * 90, h = 26 + r() * 46; P(c, `M${x - 4} ${y}Q${x} ${y - h * 0.6} ${x + 9 * wave(t, 2, x / 900)} ${y - h}Q${x + 5} ${y - h * 0.5} ${x + 4} ${y}Z`, '#10061a'); } for (let i = 0; i < 24; i++) { const u = fr(t * 1 + i * 0.618); gl(c, 300 + ((i * 317) % 1400), 1000 - u * 420, 6 + (i % 3) * 4, '#ffd890', Math.sin(PI * u) * 0.6); }
};
export const C0649FestivalStage: React.FC = stage(bg, draw);
