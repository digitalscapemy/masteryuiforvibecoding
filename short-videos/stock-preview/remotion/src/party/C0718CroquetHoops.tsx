import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Bola kroket bergolek melalui gawang di rumput berjalur. */
type C = CanvasRenderingContext2D;
const PI = Math.PI;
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

const V = (x: number, z: number) => { const k = 700 / (700 + z); return [960 + x * k, 430 + 560 * k, k]; };
const bg = (c: C) => { c.fillStyle = lg(c, 0, 0, 0, 440, '#f8dca0', '#fbeecb'); c.fillRect(0, 0, W, 560); const r = mulberry32(4); for (let i = 0; i < 90; i++) { const x = r() * W, y = 330 + r() * 150; el(c, x, y, 60 + r() * 80, 46 + r() * 60, mix('#5a8a4a', '#a8b85a', r())); } for (let i = 0; i < 160; i++) { const x = r() * W, y = 300 + r() * 180; P(c, `M${x} ${y}q14 -12 30 -2`, null, r() > 0.5 ? '#d8d87a88' : '#3a6a3a88', 9); } rr(c, 0, 440, W, 90, 0, '#4a7a42'); for (let i = 0; i < 130; i++) el(c, r() * W, 440 + r() * 80, 16 + r() * 14, 12 + r() * 10, mix('#3a6a38', '#7aa04e', r())); for (let i = -60; i < 60; i++) { const q = [V(i * 190, 5200), V((i + 1) * 190, 5200), V((i + 1) * 190, -260), V(i * 190, -260)]; pl(c, q, i % 2 ? '#8ab84e' : '#6a9f42'); } for (let i = 0; i < 900; i++) { const z = -250 + r() ** 2.4 * 3600, [x, y, k] = V(-3600 + r() * 7200, z); c.globalAlpha = 0.5; P(c, `M${x} ${y}q${4 * k} ${-16 * k} ${10 * k} ${-26 * k}`, null, r() > 0.5 ? '#b8d86a' : '#4f8436', 4.5 * k); } c.globalAlpha = 1; for (let i = 0; i < 9; i++) { const [x, y, k] = V(-1900 + i * 480, 900 + (i % 3) * 420); el(c, x + 100 * k, y, 420 * k, 34 * k, '#3a6a3444'); } nz(c, 0.13, 3, 3); };
const hoop = (c: C, x: number, z: number, top: boolean) => { const [X, Y, k] = V(x, z), w = 88 * k, h = 190 * k; if (!top) { P(c, `M${X - w + 130 * k} ${Y + 8 * k}L${X + 280 * k} ${Y + 34 * k}`, null, '#2f5a2a55', 12 * k); return; } P(c, `M${X - w} ${Y}V${Y - h + 40 * k}Q${X - w} ${Y - h} ${X - w + 40 * k} ${Y - h}H${X + w - 40 * k}Q${X + w} ${Y - h} ${X + w} ${Y - h + 40 * k}V${Y}`, null, '#b8c0b0', 20 * k); P(c, `M${X - w - 2 * k} ${Y}V${Y - h + 40 * k}Q${X - w} ${Y - h} ${X - w + 40 * k} ${Y - h - 2 * k}H${X + w - 40 * k}Q${X + w} ${Y - h} ${X + w - 2 * k} ${Y - h + 40 * k}V${Y}`, null, '#ffffff', 13 * k); };
const draw = (c: C, t: number) => {
  const H0: [number, number][] = [[-560, 120], [60, 520], [640, 60], [1150, 900], [-1150, 1100]]; const BL: [number, number, number, number, number, string, string][] = [[-560, 120, 1, 0, 1, '#d8402f', '#ff9a80'], [60, 520, -1, 0.3, 1, '#2f6ab0', '#9ac8f0'], [640, 60, 1, 0.55, 1, '#f0b02e', '#fff0a8'], [1150, 900, -1, 0.75, 1, '#2a2a30', '#8a8a98']]; const it: [number, () => void][] = []; H0.forEach(([x, z]) => { hoop(c, x, z, false); it.push([z, () => hoop(c, x, z, true)]); });
  BL.forEach(([hx, hz, d, o, , q, l]) => { const u = fr(t - o), dist = lp(-1500, 1500, u) , z = hz - dist * 0.72, x = hx + d * dist * 0.5; if (z < -420 || z > 3000) return; const fd = ss(0, 0.05, u) * (1 - ss(0.95, 1, u)); it.push([z + 2, () => { const [X, Y, k] = V(x, z), r = 62 * k; c.globalAlpha = fd; el(c, X + 46 * k, Y + 5 * k, r * 1.5, r * 0.3, '#2f5a2a66'); el(c, X, Y - r, r, r, rg(c, X - r * 0.4, Y - r * 1.5, r * 1.9, l, q, mix(q, '#1a1020', 0.55))); c.save(); c.beginPath(); c.arc(X, Y - r, r, 0, TAU); c.clip(); const a = dist / 62; for (let i = 0; i < 2; i++) { const s = Math.sin(a + i * PI), cs = Math.cos(a + i * PI); if (cs > 0) P(c, `M${X - r} ${Y - r + s * r * 0.95}Q${X} ${Y - r + s * r * 0.95 + 18 * k * cs} ${X + r} ${Y - r + s * r * 0.95}`, null, '#fff6e0cc', 13 * k * cs); } c.restore(); el(c, X - r * 0.36, Y - r * 1.42, r * 0.2, r * 0.13, '#ffffffbb', null, 0, -0.6); c.globalAlpha = 1; }]); });
  it.push([60, () => { const [X, Y, k] = V(-860, -60); at(c, X, Y, 0.32, k, () => { ln(c, 40, 6, 200, 26, '#2f5a2a55', 24); rr(c, -14, -560, 28, 560, 10, lg(c, -14, 0, 14, 0, '#c8905a', '#f0c48a', '#a8703f')); rr(c, -14, -560, 28, 120, 10, '#d8402f'); rr(c, -96, -56, 192, 76, 16, lg(c, 0, -56, 0, 20, '#e0a868', '#a86a38')); [-82, 66].forEach((d) => rr(c, d, -56, 16, 76, 3, '#d8402f')); }); }]); it.sort((a, b) => b[0] - a[0]).forEach(([, f]) => f()); for (let i = 0; i < 30; i++) { const u = fr(t + i * 0.618); gl(c, ((i * 277) % W) + 46 * wave(t, 1, i * 0.2), 900 - u * 620, 12 + (i % 3) * 6, '#fff3c0', 0.7 * Math.sin(PI * u), false); } c.fillStyle = lg(c, 0, 0, W, 700, '#ffdf9a66', '#ffdf9a00'); c.fillRect(0, 0, W, H);
};
export const C0718CroquetHoops: React.FC = stage(bg, draw);
