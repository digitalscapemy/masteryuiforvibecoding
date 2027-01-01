import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Barisan dram perarakan: batang kayu mengetuk berombak. */
type C = CanvasRenderingContext2D;
const PI = Math.PI;
const fr = (x: number) => x - Math.floor(x);
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const rgb = (h: string) => { if (h[0] === 'r') return h.match(/[\d.]+/g)!.slice(0, 3).map(Number); const s = h.length < 6 ? h.replace(/[^#]/g, '$&$&') : h; const n = parseInt(s.slice(1, 7), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const mix = (a: string, b: string, k: number, o = 1) => { const p = rgb(a), q = rgb(b); k = cl(k); return `rgba(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join(',')},${o})`; };
const al = (a: string, o: number) => `rgba(${rgb(a).join(',')},${cl(o).toFixed(3)})`;
const lg = (c: C, x0: number, y0: number, x1: number, y1: number, ...s: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => g.addColorStop(i / (s.length - 1), v)); return g; };
type Ink = string | CanvasGradient | CanvasPattern | null;
const P = (c: C, d: string, f: Ink, s?: Ink, w = 3) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const pl = (c: C, pts: number[][], f: Ink, s?: Ink, w = 3, close = true) => { c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
/** Lengkung licin melalui titik. */
const cv = (c: C, p: number[][], s: Ink, w: number) => { c.beginPath(); c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < p.length - 1; i++) c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2); const e = p[p.length - 1]; c.lineTo(e[0], e[1]); c.strokeStyle = s as string; c.lineWidth = w; c.stroke(); };
const at = (c: C, x: number, y: number, a: number, s: number | number[], f: () => void) => { c.save(); c.translate(x, y); if (a) c.rotate(a); if (typeof s === 'number') { if (s !== 1) c.scale(s, s); } else c.scale(s[0], s[1]); f(); c.restore(); };
const mk = (w: number, h: number) => { const e = document.createElement('canvas'); e.width = w; e.height = h; return [e, e.getContext('2d', {willReadFrequently: true})!] as const; };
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

const bg = (c: C) => { const r = mulberry32(9), G = 15, Q = 9, g: number[][][] = []; for (let j = 0; j <= Q; j++) { g.push([]); for (let i = 0; i <= G; i++) g[j].push([i * 137 - 60 + (r() - 0.5) * 80, j * 88 - 40 + (r() - 0.5) * 50]); } for (let j = 0; j < Q; j++) for (let i = 0; i < G; i++) { const k = (j / Q), v = () => mix('#7fc4ee', '#dff3fc', k + (r() - 0.5) * 0.18); pl(c, [g[j][i], g[j][i + 1], g[j + 1][i]], v(), null); pl(c, [g[j][i + 1], g[j + 1][i + 1], g[j + 1][i]], v(), null); } pl(c, [[0, 560], [260, 470], [520, 540], [800, 450], [1100, 530], [1420, 440], [1700, 520], [1920, 470], [1920, 700], [0, 700]], '#9fcfae'); pl(c, [[0, 600], [300, 540], [700, 600], [1200, 540], [1600, 600], [1920, 560], [1920, 700], [0, 700]], '#7fb892'); c.fillStyle = lg(c, 0, 640, 0, H, '#f2dcc0', '#d9b48e'); c.fillRect(0, 640, W, 440); for (let i = 0; i < 40; i++) { const x = r() * W, y = 660 + r() * 420; pl(c, [[x, y], [x + 90 + r() * 120, y + 10], [x + 40, y + 40 + r() * 40]], r() > 0.5 ? '#ffffff14' : '#a8744a14'); } };
const draw = (c: C, t: number) => {
  const D = Array.from({length: 7}, (_, i) => { const u = i / 6, s = lp(0.55, 1.5, u ** 1.3); return [lp(260, 1620, u ** 1.12), lp(640, 760, u ** 1.3), s, i]; });
  D.forEach(([x, y, s, i]) => at(c, x, y + 4 * Math.abs(wave(t, 5, i * 0.07)) * s, 0, s, () => {
    const R0 = 170, E = 46, Hh = 170, n = 14, L = (q: number) => cl(0.55 + 0.45 * Math.cos(q - 2.3)); pl(c, [[-150, 178], [190, 178], [330, 226], [-40, 226]], '#8a5a3455'); for (let k = 0; k < n; k++) { const a = PI * k / n, b = PI * (k + 1) / n, q = (a + b) / 2, A = [Math.cos(a) * R0, Math.sin(a) * E], B = [Math.cos(b) * R0, Math.sin(b) * E], l = L(q); pl(c, [[A[0], A[1]], [B[0], B[1]], [B[0], B[1] + Hh]], mix('#8f1a2c', '#ff6a62', l), null); pl(c, [[A[0], A[1]], [B[0], B[1] + Hh], [A[0], A[1] + Hh]], mix('#7a1226', '#ee4a4e', l), null); } for (let k = 0; k < 7; k++) { const a = PI * k / 7, b = PI * (k + 0.5) / 7, d = PI * (k + 1) / 7, p = (q: number, h: number) => [Math.cos(q) * (R0 + 3), Math.sin(q) * (E + 2) + h]; cv(c, [p(a, 18), p(b, Hh - 14), p(b, Hh - 14)], '#fff6e6', 5); cv(c, [p(b, Hh - 14), p(d, 18), p(d, 18)], '#e9dcc8', 5); }
    [[-4, 26], [Hh - 20, 24]].forEach(([h, w]) => { for (let k = 0; k < n; k++) { const a = PI * k / n, b = PI * (k + 1) / n; pl(c, [[Math.cos(a) * (R0 + 8), Math.sin(a) * (E + 5) + h], [Math.cos(b) * (R0 + 8), Math.sin(b) * (E + 5) + h], [Math.cos(b) * (R0 + 8), Math.sin(b) * (E + 5) + h + w], [Math.cos(a) * (R0 + 8), Math.sin(a) * (E + 5) + h + w]], mix('#3a5f9a', '#cfe4ff', L((a + b) / 2)), null); } }); const top = Array.from({length: 20}, (_, k) => [Math.cos(k * TAU / 20) * (R0 + 8), Math.sin(k * TAU / 20) * (E + 5) - 4]); pl(c, top, '#8fb4e0'); for (let k = 0; k < 20; k++) { const a = top[k], b = top[(k + 1) % 20]; pl(c, [[0, -4], [a[0] * 0.93, a[1] * 0.93], [b[0] * 0.93, b[1] * 0.93]], mix('#e6e2da', '#ffffff', 0.5 + 0.5 * Math.cos(k * 0.9)), null); }
    [0, 0.5].forEach((o, j) => { const u = fr(t * 10 - i / 14 + o), l = Math.sin(PI * u) ** 0.8, hx = (j ? 30 : -30), hy = -2, a = (j ? 0.62 : -0.62) * 1, len = 230, ex = hx + Math.sin(a + (j ? 1 : -1) * 0.2) * len, ey = hy - Math.cos(a) * len * 0.72 - 20; const X = hx, Y = hy - l * 78, dx = ex - hx, dy = ey - hy; pl(c, [[X - 5, Y - 4], [X + 5, Y + 4], [X + dx + 9, Y + dy * 0.9 + 5], [X + dx - 9, Y + dy * 0.9 - 5]], lg(c, X, Y, X + dx, Y + dy, '#ffe2ae', '#c98a4a')); pl(c, Array.from({length: 7}, (_, k) => [X + Math.cos(k * TAU / 7) * 12, Y + Math.sin(k * TAU / 7) * 9]), '#fff0d0'); if (u < 0.3) { const v = u / 0.3; pl(c, Array.from({length: 12}, (_, k) => [hx + Math.cos(k * TAU / 12) * (20 + 70 * v), hy + Math.sin(k * TAU / 12) * (6 + 20 * v)]), null, al('#ff5a5a', (1 - v) * 0.8), 5); } });
  }));
  for (let i = 0; i < 34; i++) { const u = fr(t * (1 + (i % 2)) + i * 0.618), x = ((i * 283) % W) + 40 * wave(t, 1, i * 0.3), y = -30 + u * 1140, f = Math.cos(TAU * (3 * u + i * 0.2)), a = i + 3 * u; at(c, x, y, a, 1, () => pl(c, [[-14, -10 * f], [14, -10 * f], [0, 14 * f]], f > 0 ? ['#ee4a4e', '#ffffff', '#3a7fd0'][i % 3] : ['#b02a3a', '#d5dde6', '#2a5fa0'][i % 3])); }
};
export const C0644SnareDrumline: React.FC = stage(bg, draw);
