import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Meriam buluh berbaris, nyala dan gelang asap bergilir. */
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
/** Tekstur bintik pegun (kertas/kanvas/pasir). */
const nz = (c: C, o = 0.06, seed = 3, px = 2, x = 0, y = 0, w = W, h = H) => { const r = mulberry32(seed), [e, g] = mk(256, 256), d = g.createImageData(256, 256); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * r() * 255 * o; } g.putImageData(d, 0, 0); c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.scale(px / 2, px / 2); c.fillStyle = c.createPattern(e, 'repeat')!; c.fillRect(x * 2 / px, y * 2 / px, w * 2 / px, h * 2 / px); c.restore(); };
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

const bg = (c: C) => { c.fillStyle = lg(c, 0, 0, 0, 760, '#0a2a2a', '#124038', '#2a6048', '#8a8a4a'); c.fillRect(0, 0, W, H); const r = mulberry32(5); for (let i = 0; i < 90; i++) el(c, r() * W, r() * 420, 1 + r() * 1.7, 1 + r() * 1.7, '#f4ecc0aa'); el(c, 1640, 190, 62, 62, '#f4ecc0'); el(c, 1616, 176, 54, 54, '#154038'); for (let i = 0; i < 12; i++) { const x = i * 176 - 30 + r() * 60, h = 260 + r() * 150, b = r() * 60 - 30; P(c, `M${x} 760Q${x + b * 0.3} ${760 - h * 0.6} ${x + b} ${760 - h}`, null, '#0c2e2a', 13); for (let k = 0; k < 9; k++) at(c, x + b, 760 - h, -PI / 2 + (k - 4) * 0.45, 1, () => { P(c, `M0 0Q60 ${k < 4 ? 26 : -26} 130 ${k < 4 ? -14 : 14}Q60 ${k < 4 ? 4 : -4} 0 8Z`, '#0c2e2a'); }); } P(c, 'M0 760Q500 720 1000 750T1920 740V1080H0Z', '#1f4a30'); P(c, 'M0 860Q600 820 1200 860T1920 850V1080H0Z', '#163a28');
  at(c, 1510, 770, 0, 1.15, () => { [-170, -60, 60, 170].forEach((x) => rr(c, x - 9, -80, 18, 90, 2, '#2a1a10')); rr(c, -200, -230, 400, 156, 4, '#6a4228'); for (let i = 0; i < 20; i++) ln(c, -198 + i * 21, -228, -198 + i * 21, -76, '#4a2c1a', 3); [[-140, -190], [60, -190]].forEach(([x, y]) => { rr(c, x, y, 84, 84, 4, '#ffcf6a', '#2a1a10', 6); ln(c, x + 42, y, x + 42, y + 84, '#2a1a10', 5); ln(c, x, y + 42, x + 84, y + 42, '#2a1a10', 5); }); rr(c, -34, -196, 68, 120, 4, '#e8a84a', '#2a1a10', 6); pl(c, [[-250, -218], [-150, -350], [150, -350], [250, -218]], '#8a5a34'); for (let i = 0; i < 9; i++) ln(c, -240 + i * 11, -230 - i * 14, 240 - i * 11, -230 - i * 14, '#5a3820', 4); pl(c, [[-160, -346], [0, -420], [160, -346]], '#a8703f'); for (let i = 0; i < 5; i++) rr(c, -60 + i * 4, -66 + i * 18, 120, 10, 2, '#8a5a34'); }); nz(c, 0.07, 3, 3); };
const draw = (c: C, t: number) => {
  for (let i = 0; i < 9; i++) { const x = 80 + i * 160, y = 800 + (i % 2) * 14, f = 1 + 0.2 * wave(t, 8, i * 0.37); ln(c, x, y + 30, x, y - 34, '#2a1a10', 5); gl(c, x, y - 48, 70 * f, '#ffb04a', 0.6); P(c, `M${x - 8} ${y - 34}Q${x - 10} ${y - 52} ${x} ${y - 66 * f}Q${x + 10} ${y - 52} ${x + 8} ${y - 34}Z`, '#ffdf8a'); }
  const seq = [0, 2, 4, 1, 3]; [[230, 960, 0], [480, 985, 1], [740, 960, 2], [1000, 985, 3], [1270, 965, 4]].forEach(([x, y, i]) => { const u = fr(t * 2 - seq.indexOf(i) / 5), k = Math.exp(-9 * u) * ss(0, 0.02, u), a = -0.5, rc = 26 * Math.exp(-7 * u) * ss(0, 0.02, u); for (let s = 0; s < 3; s++) { const v = u * 1.1 - s * 0.05; if (v <= 0 || v >= 1) continue; const d = 330 + 620 * (1 - (1 - v) ** 2), X = x + Math.cos(a) * d * 0.9, Y = y + Math.sin(a) * d - 90 * v, R = 24 + 110 * v; if (s === 0) { c.globalAlpha = (1 - v) * 0.9; for (let w = 0; w < 3; w++) el(c, X, Y, R * 0.55, R, null, ['#f4ecd0', '#cfd8b8', '#8aa088'][w], 20 * (1 - v) + 7 - w * 4, a * 0.6 + w * 0.03); c.globalAlpha = 1; } else el(c, X - 60 * s, Y + 30 * s, R * 0.7, R * 0.6, al('#cfd8b8', (1 - v) * 0.3)); } at(c, x - Math.cos(a) * rc, y - Math.sin(a) * rc, a, 1, () => { ln(c, 40, 30, 60, 110, '#3a2414', 12); ln(c, 90, 30, 60, 110, '#3a2414', 12); rr(c, -60, -30, 330, 60, 12, lg(c, 0, -30, 0, 30, '#c8d86a', '#7a9a3a', '#3a5a24')); [-10, 80, 170, 250].forEach((d) => { rr(c, d, -33, 12, 66, 5, '#e0e88a'); rr(c, d + 9, -32, 4, 64, 2, '#3a5a2488'); }); el(c, 270, 0, 13, 29, '#1a2410', '#e0e88a', 4); el(c, 10, -30, 10, 5, '#1a2410'); const fl = 1 + 0.2 * wave(t, 11, i); P(c, `M0 -32Q0 -46 10 ${-60 * fl}Q20 -46 20 -32Z`, '#ffb04a'); if (k > 0.01) { star(c, 320, 0, 130 * k, 50 * k, 9, u * 20, '#ff8a2a'); star(c, 310, 0, 86 * k, 34 * k, 8, 0.3, '#ffe08a'); gl(c, 320, 0, 330, '#ffb04a', k); } }); el(c, x + 70, y + 92, 130, 12, '#0a1c1455'); });
};
export const C0684BambooCannon: React.FC = stage(bg, draw);
