import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Guli melantun sepanjang zilofon pelangi plastisin. */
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
const el = (c: C, x: number, y: number, rx: number, ry: number, f: Ink, s?: Ink, w = 3, a = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), a, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number, f: Ink, s?: Ink, lw = 3) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw; c.stroke(); } };
const pl = (c: C, pts: number[][], f: Ink, s?: Ink, w = 3, close = true) => { c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const at = (c: C, x: number, y: number, a: number, s: number | number[], f: () => void) => { c.save(); c.translate(x, y); if (a) c.rotate(a); if (typeof s === 'number') { if (s !== 1) c.scale(s, s); } else c.scale(s[0], s[1]); f(); c.restore(); };
const mk = (w: number, h: number) => { const e = document.createElement('canvas'); e.width = w; e.height = h; return [e, e.getContext('2d', {willReadFrequently: true})!] as const; };
/** Bayang sentuh lembut. */
const sd = (c: C, x: number, y: number, rx: number, ry: number, o = 0.4, col = '#000000') => { c.save(); c.translate(x, y); c.scale(rx, ry); c.fillStyle = rg(c, 0, 0, 1, al(col, o), al(col, o * 0.62), al(col, o * 0.2), al(col, 0)); c.fillRect(-1, -1, 2, 2); c.restore(); };
/** Tekstur bintik pegun (kertas/kanvas/pasir). */
const nz = (c: C, o = 0.06, seed = 3, px = 2, x = 0, y = 0, w = W, h = H) => { const r = mulberry32(seed), [e, g] = mk(256, 256), d = g.createImageData(256, 256); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * r() * 255 * o; } g.putImageData(d, 0, 0); c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.scale(px / 2, px / 2); c.fillStyle = c.createPattern(e, 'repeat')!; c.fillRect(x * 2 / px, y * 2 / px, w * 2 / px, h * 2 / px); c.restore(); };
/** Lapisan kabur: dilukis pada 1/4 saiz, dikaburkan sekali, dibesarkan semula. Untuk lapisan pegun sahaja. */
const bl = (c: C, px: number, f: (c: C) => void) => { const [e, g] = mk(W / 2, H / 2), [e2, g2] = mk(W / 2, H / 2), m = c.getTransform(); g.setTransform(m.a / 4, m.b / 4, m.c / 4, m.d / 4, m.e / 4, m.f / 4); g.lineCap = g.lineJoin = 'round'; f(g); g2.filter = `blur(${px / 2}px)`; g2.drawImage(e, 0, 0); c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.imageSmoothingQuality = 'high'; c.drawImage(e2, 0, 0, W * 2, H * 2); c.restore(); };
/** Bayang jatuh kertas. */
const dsh = (c: C, dx: number, dy: number, b: number, col: string, f: () => void) => { c.save(); c.shadowColor = col; c.shadowBlur = b * 2; c.shadowOffsetX = dx * 2; c.shadowOffsetY = dy * 2; f(); c.restore(); };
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

const COL = ['#ee5a52', '#f58a3d', '#f8c33f', '#8cc955', '#3dbb93', '#3fa7dd', '#6a7be0', '#b06bd6'], X = (i: number) => 330 + i * 180, Y = (i: number) => 830 - i * 34;
const bg = (c: C) => { c.fillStyle = lg(c, 0, 0, 0, H, '#fff4df', '#fbe5c6', '#f0cfa4'); c.fillRect(0, 0, W, H); bl(c, 24, (c) => { pl(c, [[210, 960], [1740, 700], [1830, 800], [300, 1060]], '#a8703a77'); }); nz(c, 0.05, 2, 4);
  [[0, 150], [1, 60]].forEach(([k, d]) => { const y = k ? 92 : -58; c.save(); dsh(c, 4, 12, 14, '#7a452266', () => pl(c, [[200, 842 + y + 40], [1720, 556 + y + 40 - 0], [1720, 590 + y + 40], [200, 888 + y + 40]], '#b9783f')); c.restore(); void d; }); };
const draw = (c: C, t: number) => {
  const N = 8, hits = (i: number) => { let m = 9; for (let b = 0; b < 2; b++) { const u = fr(t * 2 - (i < 8 ? (i + 0.5) / 9 : 0) - b * 0.5 + 2); m = Math.min(m, u < 0.5 ? u / 2 * 10 : 9); } return m; };
  for (let i = N - 1; i >= 0; i--) { const s = hits(i), d = 16 * Math.exp(-3 * s) * Math.cos(s * 9), h = 330 - i * 20, x = X(i), y = Y(i) + d, w = 142; c.save(); c.translate(x, y); c.transform(1, -0.16, 0.12, 1, 0, 0); const path = () => rr(c, -w / 2, -h / 2, w, h, 30, COL[i]); dsh(c, 4, 16 + d * 0.3, 14, '#5a301555', path); rr(c, -w / 2, -h / 2 + 12, w, h, 30, mix(COL[i], '#50204a', 0.3)); path(); rr(c, -w / 2, -h / 2, w, h, 30, lg(c, -w / 2, -h / 2, w / 2, h / 2, '#ffffff55', '#ffffff00', '#00000018')); rr(c, -w / 2 + 16, -h / 2 + 14, w - 50, 16, 8, '#ffffff66'); for (let k = 0; k < 5; k++) P(c, `M${-50 + k * 20} ${-60 + k * 30}q12 -8 26 0`, null, '#00000012', 4); [-h / 2 + 52, h / 2 - 44].forEach((q) => { el(c, 2, q + 4, 17, 17, '#00000030'); el(c, 0, q, 16, 16, rg(c, -5, q - 6, 22, '#fff7e6', '#e8d3b2', '#b28d5d')); }); c.restore(); if (s < 2) for (let k = 0; k < 2; k++) { const u = cl(s / 1.6 - k * 0.16); if (u > 0 && u < 1) el(c, x, y - 20, 60 + u * 130, (60 + u * 130) * 0.5, null, al(COL[i], (1 - u) * 0.8), 8 * (1 - u) + 1); } }
  for (let b = 0; b < 2; b++) { const u = fr(t * 2 - b * 0.5) * 9, s = u - 0.5, i = Math.floor(s), f = s - i, x = X(s), y0 = lp(Y(i), Y(i + 1), f) - 52, y = y0 - 250 * 4 * f * (1 - f) * (i < 0 || i > 6 ? 1.15 : 1), sq = 1 + 0.16 * Math.exp(-f * 16) + 0.16 * Math.exp(-(1 - f) * 16); const g = 1 - 4 * f * (1 - f); if (i >= 0 && i < 8) sd(c, x, y0 + 46, 44 + 30 * (1 - g), 16, 0.18 + 0.3 * g, '#40200f'); const q = COL[(Math.max(0, i) + 4) % 8], o = ss(0, 0.35, u) * (1 - ss(8.6, 9, u)); c.globalAlpha = o; at(c, x, y, 0, [sq, 2 - sq], () => { el(c, 0, 0, 50, 50, rg(c, -16, -18, 74, '#ffffff', q, mix(q, '#20104a', 0.45))); at(c, 0, 0, TAU * u / 3, 1, () => { P(c, 'M-36 -10C-12 -34 14 22 36 4', null, '#ffffffaa', 11); P(c, 'M-28 16C-8 2 10 36 28 20', null, al(COL[b ? 2 : 0], 0.8), 8); }); el(c, -16, -20, 13, 8, '#ffffffdd', null, 0, -0.6); }); c.globalAlpha = 1; }
};
export const C0616XylophoneMarbles: React.FC = stage(bg, draw);
