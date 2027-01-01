import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Jeti berlampu menuju tasik berkabut. */
type C = CanvasRenderingContext2D;
const PI = Math.PI;
const fr = (x: number) => x - Math.floor(x);
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const rgb = (h: string) => { if (h[0] === 'r') return h.match(/[\d.]+/g)!.slice(0, 3).map(Number); const s = h.length < 6 ? h.replace(/[^#]/g, '$&$&') : h; const n = parseInt(s.slice(1, 7), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const mix = (a: string, b: string, k: number, o = 1) => { const p = rgb(a), q = rgb(b); k = cl(k); return `rgba(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join(',')},${o})`; };
const al = (a: string, o: number) => `rgba(${rgb(a).join(',')},${cl(o).toFixed(3)})`;
const lg = (c: C, x0: number, y0: number, x1: number, y1: number, ...s: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => g.addColorStop(i / (s.length - 1), v)); return g; };
const rg = (c: C, x: number, y: number, r: number, ...s: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => g.addColorStop(i / (s.length - 1), v)); return g; };
type Ink = string | CanvasGradient | CanvasPattern | null;
const P = (c: C, d: string, f: Ink, s?: Ink, w = 3) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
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

const Y0 = 480, V = (x: number, z: number, y = 0) => { const k = 620 / (620 + z); return [960 + x * k, Y0 + (430 - y) * k, k]; };
const bg = (c: C) => { c.fillStyle = lg(c, 0, 0, 0, H, '#5f7488', '#9fb0bc', '#c8ccc8', '#8fa0ac'); c.fillRect(0, 0, W, H); gl(c, 960, 430, 700, '#ffe8c8', 0.35, false); const r = mulberry32(6); for (let L = 0; L < 3; L++) bl(c, 16 - L * 5, (c) => { const q = ['#98a8b2', '#7f919d', '#667986'][L]; let d = `M-20 ${Y0}`; for (let x = -20; x <= 1960; x += 50) d += `L${x} ${Y0 - 50 - r() * (60 + L * 26) - (Math.abs(x - 960) / 960) ** 2 * (60 + L * 60)}`; P(c, d + `L1960 ${Y0}Z`, q); }); c.fillStyle = lg(c, 0, Y0 - 4, 0, H, '#aebac0', '#7c919e', '#425866'); c.fillRect(0, Y0 - 4, W, 610); bl(c, 20, (c) => { for (let i = 0; i < 9; i++) rr(c, r() * W - 300, Y0 - 50 + r() * 70, 700, 34, 17, '#dfe4e266'); }); };
const draw = (c: C, t: number) => {
  for (let i = 0; i < 70; i++) { const r = mulberry32(i), z = 30 + 3600 * r() ** 2, [x, y, k] = V((r() - 0.5) * 5200, z), w = (90 + r() * 190) * k; P(c, `M${x} ${y}q${w / 2} ${7 * k * wave(t, 2, r())} ${w} 0`, null, al(i % 2 ? '#e8eeee' : '#2f4454', 0.34), 5 * k + 1); } const N = 22, gap = 190, w = 215; for (let i = N; i >= -1; i--) { const z = i * gap; if (i % 2 === 0) [-1, 1].forEach((s) => { const a = V(s * w, z), b = V(s * w, z, -190); ln(c, a[0], a[1], b[0], b[1], '#2c3a44', 26 * a[2]); }); } for (let i = 130; i >= -4; i--) { const z = i * 32, a = V(-w, z), b = V(w, z), d = V(w, z + 29), e = V(-w, z + 29), r = mulberry32(i + 50), fog = cl(z / 3600); pl(c, [[a[0] + (r() - 0.5) * 12 * a[2], a[1]], [b[0] + (r() - 0.5) * 12 * a[2], b[1]], d, e], mix(mix('#5f5048', '#8a7868', r()), '#b0b8ba', fog * 0.9)); const g = V(-w, z - 3), h = V(w, z - 3); ln(c, g[0], g[1], h[0], h[1], mix('#2a2422', '#a8b0b4', fog * 0.9), 4 * a[2]); }
  for (let i = 11; i >= 0; i--) [-1, 1].forEach((s, j) => { const z = i * 380 + 30, [x, y, k] = V(s * (w - 26), z), fog = cl(z / 3900), f = 1 + 0.16 * wave(t, 7, i * 0.37 + j * 0.5) + 0.09 * wave(t, 11, i * 0.7); gl(c, x, y - 64 * k, 300 * k * f, '#ffb04a', 0.72 * (1 - fog * 0.4)); const rf = V(s * (w + 40), z, -200); at(c, rf[0], rf[1], 0, [1, 2.2], () => gl(c, 6 * wave(t, 3, i * 0.2), 0, 110 * k, '#ffb04a', 0.35)); at(c, x, y, 0, k, () => { rr(c, -40, -16, 80, 18, 6, mix('#3a2c26', '#a8b0b4', fog * 0.7)); P(c, 'M-32 -18C-50 -50 -44 -92 -22 -108H22C44 -92 50 -50 32 -18Z', '#ffe0a877', mix('#3a2c26', '#a8b0b4', fog * 0.7), 6); P(c, `M-11 -22Q-17 -46 0 ${-78 * f}Q17 -46 11 -22Z`, '#ffc45a'); P(c, `M-5 -22Q-8 -38 0 ${-52 * f}Q8 -38 5 -22Z`, '#fffbe6'); rr(c, -26, -128, 52, 22, 7, mix('#3a2c26', '#a8b0b4', fog * 0.7)); P(c, 'M-36 -66C-62 -150 -30 -176 0 -176S62 -150 36 -66', null, mix('#3a2c26', '#a8b0b4', fog * 0.7), 5); }); });
  for (let i = 0; i < 12; i++) { const u = fr(t + i * 0.618), y = Y0 - 20 + (i * 53) % 260, o = Math.sin(PI * u); at(c, -300 + u * 2500, y, 0, [1, 0.24], () => gl(c, 0, 0, 430, '#e4e8e8', 0.34 * o * (1 - (y - Y0) / 420), false)); } vg(c, 0.34, '#1a2a38');
};
export const C0725DockLanterns: React.FC = stage(bg, draw);
