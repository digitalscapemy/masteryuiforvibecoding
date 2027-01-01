import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Barisan flamingo menari conga di lagun toska. */
type C = CanvasRenderingContext2D;
const fr = (x: number) => x - Math.floor(x);
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const rgb = (h: string) => { if (h[0] === 'r') return h.match(/[\d.]+/g)!.slice(0, 3).map(Number); const s = h.length < 6 ? h.replace(/[^#]/g, '$&$&') : h; const n = parseInt(s.slice(1, 7), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const mix = (a: string, b: string, k: number, o = 1) => { const p = rgb(a), q = rgb(b); k = cl(k); return `rgba(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join(',')},${o})`; };
const lg = (c: C, x0: number, y0: number, x1: number, y1: number, ...s: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => g.addColorStop(i / (s.length - 1), v)); return g; };
type Ink = string | CanvasGradient | CanvasPattern | null;
const P = (c: C, d: string, f: Ink, s?: Ink, w = 3) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: Ink, s?: Ink, w = 3, a = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), a, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number, f: Ink, s?: Ink, lw = 3) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw; c.stroke(); } };
const pl = (c: C, pts: number[][], f: Ink, s?: Ink, w = 3, close = true) => { c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const at = (c: C, x: number, y: number, a: number, s: number | number[], f: () => void) => { c.save(); c.translate(x, y); if (a) c.rotate(a); if (typeof s === 'number') { if (s !== 1) c.scale(s, s); } else c.scale(s[0], s[1]); f(); c.restore(); };
const mk = (w: number, h: number) => { const e = document.createElement('canvas'); e.width = w; e.height = h; return [e, e.getContext('2d', {willReadFrequently: true})!] as const; };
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

const bg = (c: C) => { c.fillStyle = lg(c, 0, 0, 0, 640, '#fff0c9', '#ffd9b0', '#ffc2a8'); c.fillRect(0, 0, W, H); el(c, 1500, 330, 130, 130, '#ffe79a'); P(c, 'M0 600Q300 500 620 580T1240 560T1920 590V680H0Z', '#57b8a5'); P(c, 'M0 640Q400 590 800 630T1920 620V700H0Z', '#3a9c92'); P(c, 'M0 672H1920V1080H0Z', lg(c, 0, 672, 0, H, '#3fc8c4', '#1a9fae', '#0f7f95')); };
const leaf = (c: C, x: number, y: number, a: number, s: number, col: string) => at(c, x, y, a, s, () => { for (let i = 0; i < 9; i++) [-1, 1].forEach((e) => P(c, `M${i * 44} 0Q${i * 44 + 40} ${e * (90 - i * 7)} ${i * 44 + 92} ${e * (118 - i * 11)}Q${i * 44 + 60} ${e * 40} ${i * 44 + 30} 0Z`, col)); ln(c, -40, 0, 410, 0, col, 9); });
const draw = (c: C, t: number) => {
  for (let i = 0; i < 26; i++) { const y = 700 + i * 15, w = 60 + (i % 5) * 34, sp = 1 + (i % 3), x = fr(i * 0.618 - t * sp) * (W + 400) - 200; rr(c, x, y, w, 5, 3, i % 2 ? '#8fe8dc88' : '#ffffff55'); }
  const n = 8, sp = 300, cols = ['#ff6f91', '#ff86a3', '#ff5a80', '#ff9cb2']; for (let k = n; k >= -1; k--) {
    const x = k * sp + t * sp * 4 % sp - 60, id = ((k - Math.floor(t * 4)) % 4 + 4) % 4, col = cols[id], dk = mix(col, '#c0305a', 0.5), p = t * 8, s = Math.sin(TAU * p), h = Math.abs(Math.sin(TAU * p)) * 22, y = 620 - h;
    [0, 0.5].forEach((o, j) => { const q = TAU * (p + o), lift = Math.max(0, Math.sin(q)) * 86, fx = Math.cos(q) * -52, hx = x + (j ? 14 : -14), kx = hx - 26 + fx * 0.3 - lift * 0.5, ky = (y + 60 + 850 - lift) / 2, X = hx + fx, Y = 850 - lift; c.globalAlpha = 1; ln(c, hx, y + 50, kx, ky, j ? '#e0557a' : dk, 11); ln(c, kx, ky, X, Y, j ? '#e0557a' : dk, 10); el(c, kx, ky, 9, 9, dk); pl(c, [[X - 6, Y - 4], [X + 40, Y + 8], [X - 10, Y + 8]], dk); if (lift < 6) el(c, X + 6, 860, 46, 9, null, '#ffffffaa', 4); });
    const hdx = 92 + 24 * Math.sin(TAU * p * 1 + 0.6), hdy = -250 + 14 * s; P(c, `M${x + 70} ${y - 6}C${x + 150} ${y - 40} ${x + 40} ${y - 130} ${x + 70} ${y - 190}S${x + hdx + 20} ${y + hdy - 40} ${x + hdx + 20} ${y + hdy}`, null, col, 30);
    at(c, x, y, 0.06 * s, 1, () => { P(c, 'M-130 -10C-110 -70 -20 -92 50 -66C96 -50 104 10 60 40C10 74 -70 60 -104 26Z', col); P(c, 'M-176 -34C-130 -60 -60 -70 10 -46C40 -30 30 20 -20 26C-70 32 -130 6 -176 -34Z', dk); P(c, 'M-150 -26C-100 -40 -50 -44 0 -30M-110 -8C-70 -16 -40 -18 -6 -8', null, '#ffc2d0', 6); });
    at(c, x + hdx + 20, y + hdy, 0.3 + 0.12 * s, 1, () => { el(c, 6, -4, 32, 26, col); P(c, 'M28 -16C62 -14 76 6 66 44C58 34 46 22 24 14Z', '#fff3e0'); P(c, 'M70 14C76 26 72 40 66 46C58 36 54 30 50 26Z', '#2a1f33'); el(c, 12, -8, 7, 7, '#fff'); el(c, 14, -8, 4, 4, '#2a1f33'); const H0 = ['#ffd23a', '#2fb8a8', '#ffffff', '#7a5bd6'][id]; pl(c, [[-20, -24], [22, -32], [-8, -88]], H0); el(c, -8, -88, 10, 10, '#fff6dc'); ln(c, -14, -44, 14, -48, '#ffffff99', 6); });
    c.globalAlpha = 0.18; el(c, x, 930, 120, 30, col); c.globalAlpha = 1;
  }
  [[-60, 1090, -0.9, 1.3], [60, 1120, -0.4, 1.2], [1980, 1090, -2.3, 1.3], [1860, 1130, -2.75, 1.2]].forEach(([x, y, a, s], i) => leaf(c, x, y, a + 0.04 * wave(t, 2, i * 0.2), s, i % 2 ? '#0d6b63' : '#158a78'));
};
export const C0633FlamingoConga: React.FC = stage(bg, draw);
