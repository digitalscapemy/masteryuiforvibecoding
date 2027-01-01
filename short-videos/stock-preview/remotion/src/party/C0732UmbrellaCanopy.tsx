import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Siling payung berwarna berputar dilihat dari bawah. */
type C = CanvasRenderingContext2D;
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const rgb = (h: string) => { if (h[0] === 'r') return h.match(/[\d.]+/g)!.slice(0, 3).map(Number); const s = h.length < 6 ? h.replace(/[^#]/g, '$&$&') : h; const n = parseInt(s.slice(1, 7), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const mix = (a: string, b: string, k: number, o = 1) => { const p = rgb(a), q = rgb(b); k = cl(k); return `rgba(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join(',')},${o})`; };
const lg = (c: C, x0: number, y0: number, x1: number, y1: number, ...s: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => g.addColorStop(i / (s.length - 1), v)); return g; };
type Ink = string | CanvasGradient | CanvasPattern | null;
const P = (c: C, d: string, f: Ink, s?: Ink, w = 3) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: Ink, s?: Ink, w = 3, a = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), a, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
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

const bg = (c: C) => { c.fillStyle = lg(c, 0, 0, W, H, '#3fa0ec', '#7ac4f6', '#4fb0f0'); c.fillRect(0, 0, W, H); [[400, 300, 1.5], [1400, 760, 1.8], [1500, 200, 1.1]].forEach(([x, y, s]) => at(c, x, y, 0, s, () => { [[-100, 10, 60], [-30, -20, 84], [60, -6, 76], [130, 16, 50], [20, 24, 90]].forEach(([a, b, r]) => el(c, a, b, r, r * 0.7, '#ffffffcc')); })); pl(c, [[0, 0], [230, 0], [330, 540], [230, H], [0, H]], '#e8a07a'); pl(c, [[0, 0], [120, 0], [190, 540], [120, H], [0, H]], '#d8886a'); pl(c, [[W, 0], [W - 230, 0], [W - 330, 540], [W - 230, H], [W, H]], '#f0c88a'); pl(c, [[W, 0], [W - 120, 0], [W - 190, 540], [W - 120, H], [W, H]], '#e0b070'); for (let i = 0; i < 6; i++) { const y = 20 + i * 180, k = 1 - Math.abs(y + 70 - 540) / 1100; pl(c, [[30, y], [150 + 50 * k, y + 20], [150 + 50 * k, y + 118], [30, y + 130]], '#5a7a9a'); pl(c, [[W - 30, y], [W - 150 - 50 * k, y + 20], [W - 150 - 50 * k, y + 118], [W - 30, y + 130]], '#5a7a9a'); pl(c, [[30, y], [90, y + 10], [90, y + 124], [30, y + 130]], '#7a9aba'); pl(c, [[W - 30, y], [W - 90, y + 10], [W - 90, y + 124], [W - 30, y + 130]], '#7a9aba'); } };
const Q = ['#ff4f5e', '#ff9a2e', '#ffd83a', '#4fc86a', '#2fb8d8', '#5a6af0', '#b05ae8', '#ff7ac0'];
const draw = (c: C, t: number) => {
  for (let j = 0; j < 5; j++) ln(c, -20, 130 + j * 210, W + 20, 130 + j * 210, '#2a3a5a', 4); const U: number[][] = []; for (let j = 0; j < 5; j++) for (let i = 0; i < 8; i++) U.push([130 + i * 245 + (j % 2) * 120 - 40, 130 + j * 210, (i * 3 + j * 5) % 8, i * 0.13 + j * 0.27]); U.forEach(([x, y, q, p], n) => { const a = (n % 2 ? 1 : -1) * TAU / 8 * 2 * t + n, sx = 9 * wave(t, 1, p), sy = 7 * wave(t, 2, p), R = 138 * (1 + 0.025 * wave(t, 2, p + 0.2)), tl = [0.13 * wave(t, 1, p + 0.1), 0.13 * wave(t, 1, p + 0.35)], col = Q[q], dk = mix(col, '#2a1a5a', 0.22), li = mix(col, '#ffffff', 0.28); const hx = x + sx + tl[0] * 200, hy = y + sy + tl[1] * 200; at(c, x + sx, y + sy, 0, 1, () => { for (let i = 0; i < 8; i++) { const a0 = a + i * TAU / 8, a1 = a0 + TAU / 8, m = a0 + TAU / 16, A = [Math.cos(a0) * R, Math.sin(a0) * R], B = [Math.cos(a1) * R, Math.sin(a1) * R], M = [Math.cos(m) * R * 0.84, Math.sin(m) * R * 0.84], s = 0.5 + 0.5 * Math.cos(m - 2.2); P(c, `M${tl[0] * 90} ${tl[1] * 90}L${A[0]} ${A[1]}Q${M[0]} ${M[1]} ${B[0]} ${B[1]}Z`, mix(dk, li, s * 0.9 + (i % 2) * 0.1)); } for (let i = 0; i < 8; i++) { const a0 = a + i * TAU / 8; ln(c, tl[0] * 90, tl[1] * 90, Math.cos(a0) * R, Math.sin(a0) * R, '#2a2a4a', 3); el(c, Math.cos(a0) * (R + 3), Math.sin(a0) * (R + 3), 5, 5, '#f0f0f8'); const s0 = [Math.cos(a0) * R * 0.5 + tl[0] * 45, Math.sin(a0) * R * 0.5 + tl[1] * 45]; ln(c, s0[0], s0[1], tl[0] * 140, tl[1] * 140, '#2a2a4a99', 2.4); } }); ln(c, x + sx + tl[0] * 90, y + sy + tl[1] * 90, hx, hy, '#e8e8f0', 7); el(c, hx, hy, 11, 11, '#8a5a34', '#5a3820', 3); });
  for (let i = 0; i < 4; i++) { const a = -0.5 + i * 0.3 + 0.05 * wave(t, 1, i * 0.2); c.globalCompositeOperation = 'lighter'; pl(c, [[960, -200], [960 + Math.sin(a) * 1700, -200 + Math.cos(a) * 1700], [960 + Math.sin(a + 0.09) * 1700, -200 + Math.cos(a + 0.09) * 1700]], '#fff8d014'); c.globalCompositeOperation = 'source-over'; }
};
export const C0732UmbrellaCanopy: React.FC = stage(bg, draw);
