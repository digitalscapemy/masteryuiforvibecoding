import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Gembreng terhentak seperti matahari terbit, cetakan ukiran kayu. */
type C = CanvasRenderingContext2D;
const fr = (x: number) => x - Math.floor(x);
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const rgb = (h: string) => { if (h[0] === 'r') return h.match(/[\d.]+/g)!.slice(0, 3).map(Number); const s = h.length < 6 ? h.replace(/[^#]/g, '$&$&') : h; const n = parseInt(s.slice(1, 7), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const al = (a: string, o: number) => `rgba(${rgb(a).join(',')},${cl(o).toFixed(3)})`;
const lg = (c: C, x0: number, y0: number, x1: number, y1: number, ...s: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => g.addColorStop(i / (s.length - 1), v)); return g; };
type Ink = string | CanvasGradient | CanvasPattern | null;
const P = (c: C, d: string, f: Ink, s?: Ink, w = 3) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: Ink, s?: Ink, w = 3, a = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), a, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number, f: Ink, s?: Ink, lw = 3) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw; c.stroke(); } };
const pl = (c: C, pts: number[][], f: Ink, s?: Ink, w = 3, close = true) => { c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const at = (c: C, x: number, y: number, a: number, s: number | number[], f: () => void) => { c.save(); c.translate(x, y); if (a) c.rotate(a); if (typeof s === 'number') { if (s !== 1) c.scale(s, s); } else c.scale(s[0], s[1]); f(); c.restore(); };
const mk = (w: number, h: number) => { const e = document.createElement('canvas'); e.width = w; e.height = h; return [e, e.getContext('2d', {willReadFrequently: true})!] as const; };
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

const K = '#2a100c', CR = '#f7e8c8', R = '#c22a22', G = '#e6a52c';
const bg = (c: C) => { c.fillStyle = CR; c.fillRect(0, 0, W, H); nz(c, 0.14, 4, 4); };
const draw = (c: C, t: number) => {
  const X = 1260, Y = 560, n = 5, u = fr(t * n), A = Math.exp(-2.2 * u) * ss(0, 0.16, u) * 1.2 * (1 - ss(0.6, 1, u)), tilt = -0.1 + 0.2 * A * Math.sin(u * 26);
  c.save(); c.beginPath(); c.rect(36, 36, W - 72, H - 72); c.clip(); for (let i = 0; i < 48; i++) { const a = i * TAU / 48, w = 0.036 + 0.014 * A, r = mulberry32(i); pl(c, [[X + Math.cos(a) * 60, Y + Math.sin(a) * 60], [X + Math.cos(a - w) * 1700, Y + Math.sin(a - w) * 1700], [X + Math.cos(a + w) * 1700, Y + Math.sin(a + w) * 1700]], i % 2 ? R : '#d98a24'); for (let k = 0; k < 6; k++) { const d = fr(r() + t * (1 + (k % 2)) ) * 1200 + 460, L = 40 + r() * 90, b = a + (r() - 0.5) * w * 1.1; ln(c, X + Math.cos(b) * d, Y + Math.sin(b) * d, X + Math.cos(b) * (d + L), Y + Math.sin(b) * (d + L), CR, 5); } }
  c.fillStyle = lg(c, 0, 0, 1000, 0, '#f7e8c8', '#f7e8c8f2', '#f7e8c800'); c.fillRect(0, 0, 900, H); for (let k = 0; k < 4; k++) { const v = fr(t * n + k / 4), rr0 = 330 + v * 520; c.beginPath(); for (let i = 0; i <= 90; i++) { const a = i * TAU / 90, q = rr0 + 9 * Math.sin(a * 24 + k); i ? c.lineTo(X + Math.cos(a) * q, Y + Math.sin(a) * q) : c.moveTo(X + Math.cos(a) * q, Y + Math.sin(a) * q); } c.strokeStyle = al(K, (1 - v) * 0.9 * ss(0, 0.15, v)); c.lineWidth = 16 * (1 - v) + 2; c.stroke(); } c.restore();
  P(c, `M${X - 14} ${Y + 30}L${X - 20} 1060H${X + 20}L${X + 14} ${Y + 30}Z`, K); for (let i = 0; i < 11; i++) ln(c, X - 7, Y + 120 + i * 36, X + 5, Y + 130 + i * 36, CR, 4); pl(c, [[X - 190, 1060], [X, 920], [X + 190, 1060], [X + 150, 1060], [X, 950], [X - 150, 1060]], K);
  at(c, X + 8 * A * Math.sin(u * 60), Y, tilt, [1.12, 0.3 + 0.03 * wave(t, n)], () => { el(c, 8, 20, 404, 404, K); el(c, 0, 0, 400, 400, G, K, 14); for (let i = 1; i < 10; i++) { c.beginPath(); const rr0 = 400 - i * 30; for (let j = 0; j < 60; j++) { const a = j * TAU / 60, b = a + 0.07 + 0.03 * Math.sin(j * 3 + i), s = Math.cos(a - 2.3); c.moveTo(Math.cos(a) * rr0, Math.sin(a) * rr0); c.arc(0, 0, rr0, a, b - 0.02 * (s + 1)); } c.strokeStyle = i % 2 ? K : '#a8641a'; c.lineWidth = i % 2 ? 6 : 10; c.stroke(); } [2.0, 5.1].forEach((a) => { pl(c, [[0, 0], [Math.cos(a) * 385, Math.sin(a) * 385], [Math.cos(a + 0.3) * 385, Math.sin(a + 0.3) * 385]], '#fbe6a8cc'); for (let k = 0; k < 7; k++) { const b = a + 0.03 + k * 0.04; ln(c, Math.cos(b) * 130, Math.sin(b) * 130, Math.cos(b) * 370, Math.sin(b) * 370, G, 4); } }); }); at(c, X + 8 * A * Math.sin(u * 60), Y, tilt, 1, () => { P(c, 'M-128 6C-112 -60 -60 -84 0 -84S112 -60 128 6C70 44 -70 44 -128 6Z', '#f3c050', K, 11); P(c, 'M-84 -22Q-50 -62 10 -62', null, CR, 12); for (let i = 0; i < 6; i++) P(c, `M${40 + i * 12} ${-58 + i * 9}Q${66 + i * 9} ${-24 + i * 6} ${60 + i * 9} ${18 - i * 2}`, null, '#a8641a', 5); rr(c, -16, -128, 32, 48, 6, K); el(c, 0, -84, 40, 13, R, K, 8); });
  const s = u < 0.5 ? ss(0, 0.5, u) : 1 - ss(0.5, 1, u); at(c, X + 590 + 60 * s, Y - 130 - 190 * s, -0.5 + 0.35 * s, 1, () => { P(c, 'M-250 0Q-262 -15 -240 -14L-200 -9L240 -16V18L-200 11L-240 14Q-262 15 -250 0Z', '#f3d9a0', K, 8); for (let i = 0; i < 5; i++) ln(c, -120 + i * 70, 1, -80 + i * 70, 2, '#b8763a', 5); });
  rr(c, 36, 36, W - 72, H - 72, 0, null, K, 14); c.globalAlpha = 1;
};
export const C0650CymbalSun: React.FC = stage(bg, draw);
