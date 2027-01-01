import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Fon kepala terapung dengan gelombang bunyi antara dua cawan. */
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
/** Bayang sentuh lembut. */
const sd = (c: C, x: number, y: number, rx: number, ry: number, o = 0.4, col = '#000000') => { c.save(); c.translate(x, y); c.scale(rx, ry); c.fillStyle = rg(c, 0, 0, 1, al(col, o), al(col, o * 0.62), al(col, o * 0.2), al(col, 0)); c.fillRect(-1, -1, 2, 2); c.restore(); };
/** Tekstur bintik pegun (kertas/kanvas/pasir). */
const nz = (c: C, o = 0.06, seed = 3, px = 2, x = 0, y = 0, w = W, h = H) => { const r = mulberry32(seed), [e, g] = mk(256, 256), d = g.createImageData(256, 256); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * r() * 255 * o; } g.putImageData(d, 0, 0); c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.scale(px / 2, px / 2); c.fillStyle = c.createPattern(e, 'repeat')!; c.fillRect(x * 2 / px, y * 2 / px, w * 2 / px, h * 2 / px); c.restore(); };
/** Lapisan kabur: dilukis pada 1/4 saiz, dikaburkan sekali, dibesarkan semula. Untuk lapisan pegun sahaja. */
const bl = (c: C, px: number, f: (c: C) => void) => { const [e, g] = mk(W / 2, H / 2), [e2, g2] = mk(W / 2, H / 2), m = c.getTransform(); g.setTransform(m.a / 4, m.b / 4, m.c / 4, m.d / 4, m.e / 4, m.f / 4); g.lineCap = g.lineJoin = 'round'; f(g); g2.filter = `blur(${px / 2}px)`; g2.drawImage(e, 0, 0); c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.imageSmoothingQuality = 'high'; c.drawImage(e2, 0, 0, W * 2, H * 2); c.restore(); };
const ball = (c: C, x: number, y: number, r: number, hi: string, mid: string, lo: string) => { const g = c.createRadialGradient(x - r * 0.38, y - r * 0.42, r * 0.05, x, y, r * 1.02); g.addColorStop(0, hi); g.addColorStop(0.45, mid); g.addColorStop(1, lo); el(c, x, y, r, r, g); };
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

const bg = (c: C) => { c.fillStyle = lg(c, 0, 0, W, H, '#b9a2f2', '#d9a6dc', '#ff9d8f', '#ffb58a'); c.fillRect(0, 0, W, H); el(c, 960, 470, 420, 420, '#ffffff12'); el(c, 960, 470, 560, 560, '#ffffff0e'); bl(c, 60, (c) => { el(c, 300, 900, 400, 200, '#8f78e066'); el(c, 1700, 150, 360, 240, '#ffcf9f77'); }); nz(c, 0.05); };
const draw = (c: C, t: number) => {
  const y = 16 * wave(t, 1), B = (o: number) => { const u = fr(t * 10 + o); return Math.exp(-4 * u) * ss(0, 0.2, u) * 1.6; }, k = B(0); sd(c, 960, 930, 420 - y * 2, 34, 0.35, '#5a2a5a');
  for (let i = 0; i < 5; i++) { const u = fr(t * 2 + i / 5); [-1, 1].forEach((s) => { c.beginPath(); c.ellipse(960 + s * 330, 590 + y, 90 + u * 420, 130 + u * 420, 0, s > 0 ? -0.9 : PI - 0.9, s > 0 ? 0.9 : PI + 0.9); c.strokeStyle = al('#ffffff', (1 - u) * 0.5); c.lineWidth = 10 * (1 - u) + 1; c.stroke(); }); }
  c.save(); c.translate(0, y); for (let j = 0; j < 5; j++) { const p: number[][] = []; for (let i = 0; i <= 90; i++) { const u = i / 90, e = Math.sin(PI * u) ** 1.5; p.push([690 + u * 540, 590 + e * (Math.sin(u * 22 + TAU * 4 * t + j * 0.5) * (70 + 40 * k) * Math.cos(j * 0.6 + TAU * t) + Math.sin(u * 39 - TAU * 5 * t) * 26)]); } cv(c, p, al(['#ffffff', '#fff0c0', '#7b5bd6', '#ff6f7d', '#ffffff'][j], j ? 0.55 : 0.95), j ? 5 : 8); }
  const band = (r: number, w: number, s: Ink) => { c.beginPath(); c.ellipse(960, 560, r, r * 1.12, 0, PI * 1.02, PI * 1.98); c.strokeStyle = s as string; c.lineWidth = w; c.lineCap = 'butt'; c.stroke(); c.lineCap = 'round'; }; band(352, 62, lg(c, 600, 0, 1320, 0, '#3a2a78', '#7b63d8', '#4a3596', '#2c1f5e')); band(330, 22, lg(c, 600, 0, 1320, 0, '#ff8f80', '#ffd0b8', '#ff7f7a')); band(372, 9, lg(c, 600, 0, 1320, 0, '#8f7bea', '#efe6ff', '#8f7bea'));
  [-1, 1].forEach((s) => at(c, 960 + s * 338, 590, 0, [s, 1], () => { rr(c, -2, -160, 44, 170, 16, lg(c, 0, 0, 44, 0, '#c9bff5', '#ffffff', '#8b7fc4')); const q = 1 + 0.035 * k; at(c, 0, 0, 0, [1, q], () => { rr(c, -86, -150, 92, 300, 46, lg(c, -86, 0, 6, 0, '#ff6f6f', '#ffa38f', '#e8585f')); rr(c, -74, -130, 20, 260, 10, '#ffffff33'); rr(c, -4, -158, 90, 316, 44, lg(c, 0, 0, 90, 0, '#2c1f5e', '#6a53c8', '#3f2d8a')); rr(c, 76, -120, 34, 240, 17, lg(c, 76, 0, 110, 0, '#8f7bea', '#4a3596')); rr(c, 8, -134, 15, 268, 8, '#ffffff2a'); for (let i = 0; i < 7; i++) el(c, 93, -84 + i * 28, 4.5, 4.5, i / 7 < 0.25 + 0.75 * k ? '#fff0c0' : '#2c1f5e'); }); gl(c, -60, 0, 170, '#ffd0b0', 0.35 * k); })); c.restore();
  for (let i = 0; i < 26; i++) { const a = i * 2.4 + TAU * t * (i % 2 ? 1 : -1) * 1, r = 520 + ((i * 67) % 300), x = 960 + Math.cos(a) * r * 1.2, yy = 480 + Math.sin(a) * r * 0.6, s = 6 + (i % 4) * 5; if (i % 3) ball(c, x, yy, s, '#ffffff', i % 2 ? '#ff9c8c' : '#a892f0', i % 2 ? '#d85a68' : '#5a45a8'); else el(c, x, yy, s, s, null, '#ffffffbb', 4); }
};
export const C0620HeadphonePulse: React.FC = stage(bg, draw);
