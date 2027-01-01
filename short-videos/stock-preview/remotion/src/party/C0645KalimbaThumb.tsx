import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Bilah kalimba dipetik bergilir dengan riak bunyi. */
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

const X0 = 640, Y0 = 560, N = 17, L = (i: number) => 430 - Math.abs(i - 8) * 22, TX = (i: number) => X0 + (i - 8) * 32;
const bg = (c: C) => { c.fillStyle = lg(c, 0, 0, W, H, '#8a9168', '#737b55', '#555c3e'); c.fillRect(0, 0, W, H); for (let i = 0; i < 90; i++) P(c, `M-20 ${i * 13}Q960 ${i * 13 + 8} 1940 ${i * 13}`, null, i % 2 ? '#ffffff08' : '#0000000a', 5); nz(c, 0.12, 5, 2); bl(c, 34, (c) => rr(c, X0 - 310, 130, 680, 900, 110, '#1c2010bb'));
  const wood = (x: number, y: number, w: number, h: number, r: number, A: string, B: string) => { rr(c, x, y, w, h, r, lg(c, x, y, x + w, y + h, A, B)); c.save(); c.beginPath(); c.roundRect(x, y, w, h, r); c.clip(); const q = mulberry32(3); for (let i = 0; i < 70; i++) { const X = x + i * (w / 70); P(c, `M${X} ${y - 10}C${X + 24 * Math.sin(i * 0.3)} ${y + h * 0.3} ${X - 18 * Math.sin(i * 0.2)} ${y + h * 0.7} ${X + 8} ${y + h + 10}`, null, q() > 0.5 ? '#7a3c1030' : '#ffe0a028', 2 + q() * 6); } c.restore(); }; rr(c, X0 - 316, 96, 632, 920, 104, '#6a3410'); wood(X0 - 316, 84, 632, 916, 104, '#eab066', '#b96c2c'); rr(c, X0 - 306, 94, 612, 896, 96, null, '#ffe2ac77', 4);
  el(c, X0, 770, 104, 104, '#8a4a1c'); el(c, X0, 774, 92, 92, rg(c, X0, 800, 100, '#3a1a0a', '#1a0a04')); for (let i = 0; i < 24; i++) { const a = i * TAU / 24; at(c, X0 + Math.cos(a) * 122, 770 + Math.sin(a) * 122, a + PI / 2, 1, () => P(c, 'M-10 0Q0 -14 10 0Q0 8 -10 0Z', '#8a4a1c')); } sd(c, X0, 262, 330, 40, 0.5); rr(c, X0 - 290, 214, 580, 34, 14, lg(c, 0, 214, 0, 248, '#f6f2e6', '#9a9484', '#5a5548')); rr(c, X0 - 290, 306, 580, 22, 10, lg(c, 0, 306, 0, 328, '#fff8e0', '#b0a890', '#6a6250')); [-250, -84, 84, 250].forEach((x) => { el(c, X0 + x, 231, 13, 13, '#d9d3c0', '#5a5548', 3); ln(c, X0 + x - 8, 231, X0 + x + 8, 231, '#5a5548', 3); }); };
const draw = (c: C, t: number) => {
  const seq = [8, 5, 10, 3, 12, 7, 9, 1, 14, 6, 11, 4, 15, 8, 2, 13], hit = (i: number) => { let m = 9; seq.forEach((s, j) => { if (s === i) m = Math.min(m, fr(t - j / 16) * 16); }); return m; };
  for (let i = 0; i < N; i++) { const u = hit(i), v = u < 5 ? Math.exp(-0.9 * u) * ss(0, 0.06, u) : 0, x = TX(i) + 5 * v * Math.sin(u * 50), y1 = 170, y2 = 300 + L(i) - 120, w = 23 + 4 * v * Math.cos(u * 50); rr(c, x - w / 2 + 9, y1 + 14, w, y2 - y1, 10, '#3a1a0655'); rr(c, x - w / 2, y1, w, y2 - y1, 11, lg(c, x - w / 2, 0, x + w / 2, 0, '#8f8b80', '#ffffff', '#c9c5b8', '#7a766a')); rr(c, x - w / 2 + 3, y2 - 60, w - 6, 54, 9, lg(c, 0, y2 - 60, 0, y2, '#ffffff00', '#ffffffcc')); el(c, x, y2 - 30, 5, 5, i % 3 === 2 ? '#c8402c' : '#5a7a4a'); if (v > 0.02) { gl(c, x, y2 - 20, 110, '#ffe6a0', v * 0.7); for (let k = 0; k < 3; k++) { const q = u * 0.5 - k * 0.18; if (q > 0 && q < 1) el(c, x, y2 - 20, 30 + q * 220, 30 + q * 220, null, al('#fff3c8', (1 - q) ** 2 * 0.6), 4); } } }
  for (let j = 0; j < 16; j++) { const u = fr(t - j / 16) * 3.2, i = seq[j]; if (u > 1) continue; const e = 1 - (1 - u) ** 2, x = TX(i) + e * (560 + (j % 4) * 120), y = 180 + L(i) - 20 - e * (120 + (j % 5) * 60) + 30 * Math.sin(u * 7), k = Math.sin(PI * u); c.globalAlpha = k; at(c, x, y, 0.2 * Math.sin(u * 6), 0.9, () => { el(c, 0, 0, 18, 13, '#f6e2b4', null, 0, -0.4); ln(c, 15, -5, 15, -68, '#f6e2b4', 5); if (j % 2) P(c, 'M15 -68Q42 -54 36 -24', null, '#f6e2b4', 5); }); c.globalAlpha = 1; }
  c.save(); c.globalAlpha = 0.13; [0, 1, 2, 3, 4, 5].forEach((i) => at(c, 1980, 1100, 3.5 + i * 0.22 + 0.05 * wave(t, 2, i * 0.1), 1.8, () => P(c, 'M0 0C90 -70 240 -70 340 0C240 40 90 40 0 0Z', '#10140a'))); c.restore(); vg(c, 0.28);
};
export const C0645KalimbaThumb: React.FC = stage(bg, draw);
