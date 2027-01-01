import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Steelpan dari atas: riak bunyi berlari pada lekuk nada. */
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
/** Tekstur bintik pegun (kertas/kanvas/pasir). */
const nz = (c: C, o = 0.06, seed = 3, px = 2, x = 0, y = 0, w = W, h = H) => { const r = mulberry32(seed), [e, g] = mk(256, 256), d = g.createImageData(256, 256); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * r() * 255 * o; } g.putImageData(d, 0, 0); c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.scale(px / 2, px / 2); c.fillStyle = c.createPattern(e, 'repeat')!; c.fillRect(x * 2 / px, y * 2 / px, w * 2 / px, h * 2 / px); c.restore(); };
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

const CX = 680, CY = 540, N: [number, number, number, number][] = [...Array.from({length: 12}, (_, i) => [i * TAU / 12, 330, 74, 60] as [number, number, number, number]), ...Array.from({length: 8}, (_, i) => [i * TAU / 8 + 0.2, 190, 54, 46] as [number, number, number, number]), ...Array.from({length: 4}, (_, i) => [i * TAU / 4 + 0.5, 74, 38, 33] as [number, number, number, number])];
const bg = (c: C) => {
  c.fillStyle = lg(c, 0, 0, W, H, '#ffeec6', '#f6dca6', '#eac88c'); c.fillRect(0, 0, W, H); for (let i = 0; i < 24; i++) P(c, `M-20 ${i * 52}Q480 ${i * 52 - 40} 960 ${i * 52}T1940 ${i * 52 - 10}`, null, i % 2 ? '#d9b27a55' : '#fff6dc77', 12); nz(c, 0.25, 7, 2); bl(c, 26, (c) => el(c, CX + 50, CY + 60, 480, 480, '#6a42166e'));
  el(c, CX, CY, 472, 472, lg(c, CX - 470, CY - 470, CX + 470, CY + 470, '#8ff0e6', '#1ba7a5', '#0b5f68')); el(c, CX, CY, 452, 452, lg(c, CX - 450, CY - 450, CX + 450, CY + 450, '#565f6b', '#f6f9fc', '#8f9aa6')); const g = c.createConicGradient(0.6, CX, CY); ['#eef4f8', '#9fb0bd', '#dfe9ef', '#7f93a3', '#f7fbfd', '#a9bac6', '#d2dfe7', '#8397a6', '#eef4f8'].forEach((v, i) => g.addColorStop(i / 8, v)); el(c, CX, CY, 430, 430, g); el(c, CX, CY, 430, 430, rg(c, CX - 90, CY - 120, 620, '#ffffff66', '#4f7f9233', '#123a4a99'));
  N.forEach(([a, r, w, h]) => at(c, CX + Math.cos(a) * r, CY + Math.sin(a) * r, a + PI / 2, 1, () => { el(c, 0, 0, w, h, lg(c, -w, -h, w, h, '#55717f', '#dbe7ee', '#ffffff')); el(c, 0, 0, w - 7, h - 7, lg(c, -w, -h, w, h, '#f4fafc', '#b9cad5', '#7d95a4')); el(c, 0, 0, w, h, null, '#3e5967aa', 2); })); for (let i = 0; i < 28; i++) el(c, CX + Math.cos(i * TAU / 28) * 462, CY + Math.sin(i * TAU / 28) * 462, 6, 6, '#eafffb', '#0b5f68', 2);
};
const SEQ = [0, 5, 14, 3, 21, 8, 16, 11, 2, 18, 6, 22, 9, 13, 4, 19, 1, 23, 7, 15];
const draw = (c: C, t: number) => {
  const nn = SEQ.length; SEQ.forEach((k, i) => { const u = fr(t - i / nn) * nn / 3; if (u > 1) return; const [a, r, w, h] = N[k], x = CX + Math.cos(a) * r, y = CY + Math.sin(a) * r, o = (1 - u) ** 2 * ss(0, 0.04, u), q = ['#21d3c6', '#ffb52e', '#ff6f7d'][i % 3]; gl(c, x, y, 150, q, o * 0.8); c.save(); c.beginPath(); c.arc(CX, CY, 430, 0, TAU); c.clip(); for (let j = 0; j < 3; j++) { const v = u * 1.1 - j * 0.12; if (v > 0) at(c, x, y, a + PI / 2, 1, () => el(c, 0, 0, w * (0.3 + v * 2.4), h * (0.3 + v * 2.4), null, al(j % 2 ? '#ffffff' : q, (1 - u) * 0.8), 5)); } c.restore(); });
  const f = t * nn, i = Math.floor(f) % nn, v = f - Math.floor(f), e = ss(0.1, 0.9, v); [0, 1].forEach((m) => { const g = (j: number) => { const jj = ((j % nn) + nn) % nn, [a, r] = N[SEQ[jj]]; return [CX + Math.cos(a) * r, CY + Math.sin(a) * r]; }; const A = (i % 2 === m) ? g(i) : g(i - 1), B = (i % 2 === m) ? g(i) : g(i + 1), x = lp(A[0], B[0], e), y = lp(A[1], B[1], e), lift = (i % 2 === m) ? 44 * ss(0.15, 1, v) : 44 * (1 - ss(0.6, 1, v)) + 26 * Math.sin(PI * v); const hx = m ? 1240 : 1000, hy = m ? 1010 : 1150, dx = hx - x, dy = hy - y, L = Math.hypot(dx, dy), ex = x + dx / L * 400, ey = y + dy / L * 400; ln(c, x + 22 + lift * 0.5, y + 26 + lift * 0.7, ex + 30, ey + 44, '#1d33402e', 20); ln(c, x, y - lift, ex, ey, lg(c, x, y, ex, ey, '#f6d39a', '#a86a34'), 15); ln(c, x - 3, y - lift - 3, ex - 3, ey - 3, '#ffeec9aa', 4); el(c, x, y - lift, 24, 24, rg(c, x - 7, y - lift - 8, 32, '#ffb5a8', '#e8523f', '#8f2418')); });
  c.save(); c.globalAlpha = 0.16; [[1560, 120, 2.4], [1900, 700, 2.9]].forEach(([x, y, a], k) => { for (let j = 0; j < 9; j++) { const q = a + (j - 4) * 0.34 + 0.05 * wave(t, 2, j * 0.1 + k * 0.3); at(c, x, y, q, 1.5, () => P(c, 'M0 0C80 -46 220 -40 320 20C220 4 90 12 0 0Z', '#4a2c10')); } }); c.restore();
};
export const C0617SteelPanRipple: React.FC = stage(bg, draw);
