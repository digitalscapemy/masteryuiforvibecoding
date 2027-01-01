import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Buah catur gergasi bergerak di atas papan batu taman. */
type C = CanvasRenderingContext2D;
const fr = (x: number) => x - Math.floor(x);
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const rgb = (h: string) => { if (h[0] === 'r') return h.match(/[\d.]+/g)!.slice(0, 3).map(Number); const s = h.length < 6 ? h.replace(/[^#]/g, '$&$&') : h; const n = parseInt(s.slice(1, 7), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const mix = (a: string, b: string, k: number, o = 1) => { const p = rgb(a), q = rgb(b); k = cl(k); return `rgba(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join(',')},${o})`; };
const lg = (c: C, x0: number, y0: number, x1: number, y1: number, ...s: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => g.addColorStop(i / (s.length - 1), v)); return g; };
type Ink = string | CanvasGradient | CanvasPattern | null;
const P = (c: C, d: string, f: Ink, s?: Ink, w = 3) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: Ink, s?: Ink, w = 3, a = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), a, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number, f: Ink, s?: Ink, lw = 3) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw; c.stroke(); } };
const pl = (c: C, pts: number[][], f: Ink, s?: Ink, w = 3, close = true) => { c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
/** Lengkung licin melalui titik. */
const cv = (c: C, p: number[][], s: Ink, w: number) => { c.beginPath(); c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < p.length - 1; i++) c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2); const e = p[p.length - 1]; c.lineTo(e[0], e[1]); c.strokeStyle = s as string; c.lineWidth = w; c.stroke(); };
const at = (c: C, x: number, y: number, a: number, s: number | number[], f: () => void) => { c.save(); c.translate(x, y); if (a) c.rotate(a); if (typeof s === 'number') { if (s !== 1) c.scale(s, s); } else c.scale(s[0], s[1]); f(); c.restore(); };
const mk = (w: number, h: number) => { const e = document.createElement('canvas'); e.width = w; e.height = h; return [e, e.getContext('2d', {willReadFrequently: true})!] as const; };
/** Lapisan kabur: dilukis pada 1/4 saiz, dikaburkan sekali, dibesarkan semula. Untuk lapisan pegun sahaja. */
const bl = (c: C, px: number, f: (c: C) => void) => { const [e, g] = mk(W / 2, H / 2), [e2, g2] = mk(W / 2, H / 2), m = c.getTransform(); g.setTransform(m.a / 4, m.b / 4, m.c / 4, m.d / 4, m.e / 4, m.f / 4); g.lineCap = g.lineJoin = 'round'; f(g); g2.filter = `blur(${px / 2}px)`; g2.drawImage(e, 0, 0); c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.imageSmoothingQuality = 'high'; c.drawImage(e2, 0, 0, W * 2, H * 2); c.restore(); };
/** Kamera perspektif: yaw, pitch, jarak, fokus, pusat skrin. y ke atas. */
const cam = (ya: number, pi: number, d: number, f: number, cx = W / 2, cy = H / 2) => { const a = Math.cos(ya), b = Math.sin(ya), e = Math.cos(pi), g = Math.sin(pi); return (x: number, y: number, z: number) => { const X = x * a - z * b, Z = x * b + z * a, Y = y * e + Z * g, D = Math.max(1, d - y * g + Z * e), k = f / D; return [cx + X * k, cy - Y * k, D, k]; }; };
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

const V = cam(0.62, 0.44, 1750, 1500, 960, 560), S = 150;
const bg = (c: C) => { c.fillStyle = lg(c, 0, 0, 0, 420, '#a8dcf0', '#e0f4e8'); c.fillRect(0, 0, W, H); const r = mulberry32(7); bl(c, 12, (c) => { for (let i = 0; i < 60; i++) el(c, r() * W, 250 + r() * 110, 70 + r() * 90, 50 + r() * 70, mix('#4a8a4a', '#8ac06a', r())); }); c.fillStyle = lg(c, 0, 340, 0, H, '#8ac860', '#6ab04a', '#4f9440'); c.fillRect(0, 350, W, H); for (let i = 0; i < 900; i++) { const y = 360 + r() ** 1.5 * 720, x = r() * W, k = (y - 300) / 780; ln(c, x, y, x + r() * 8 - 4, y - 18 * k, r() > 0.5 ? '#9ad870' : '#3f8434', 3 * k + 0.6); } const q = (x0: number, z0: number, x1: number, z1: number, y = 0) => [[x0, z0], [x1, z0], [x1, z1], [x0, z1]].map(([x, z]) => V(x, y, z)); pl(c, q(-4.3 * S, -4.3 * S, 4.3 * S, 4.3 * S, -22), '#7a7264'); pl(c, q(-4.3 * S, -4.3 * S, 4.3 * S, 4.3 * S), '#b8ac98'); for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { const a = (i - 4) * S, b = (j - 4) * S, l = r() * 0.16; pl(c, q(a + 3, b + 3, a + S - 3, b + S - 3), (i + j) % 2 ? mix('#4a4e54', '#6a6e74', l * 4) : mix('#f2ece0', '#d8cfbc', l * 4)); } };
const PROF: Record<string, number[][]> = { P: [[46, 0], [46, 14], [30, 26], [20, 50], [17, 92], [30, 100], [18, 108], [29, 126], [29, 140], [18, 158], [0, 164]], R: [[52, 0], [52, 16], [36, 30], [27, 60], [27, 130], [40, 142], [40, 178], [0, 178]], Q: [[56, 0], [56, 18], [38, 34], [24, 80], [20, 160], [38, 172], [22, 182], [42, 232], [30, 240], [12, 250], [11, 262], [0, 270]], K: [[58, 0], [58, 18], [40, 34], [26, 84], [22, 176], [40, 188], [26, 198], [40, 246], [18, 262], [0, 264]], B: [[50, 0], [50, 16], [34, 30], [20, 64], [17, 132], [32, 142], [19, 150], [31, 178], [24, 206], [8, 226], [9, 236], [0, 242]] };
const pc = (c: C, k: string, x: number, z: number, w: boolean) => { const [X, Y, , s] = V(x, 0, z), p = PROF[k]; const A = w ? ['#8a8272', '#fffdf6', '#e6dece', '#a89e8a'] : ['#0e1014', '#5a626e', '#2a2e36', '#08090c']; c.save(); c.globalAlpha = 0.34; const hh = p[p.length - 1][1], sx = V(x + hh * 1.0, 0, z + hh * 0.1); const d = [sx[0] - X, sx[1] - Y]; pl(c, [[X - 42 * s, Y - 6], [X + d[0] - 14 * s, Y + d[1] - 8 * s], [X + d[0] + 10 * s, Y + d[1] + 6 * s], [X + 42 * s, Y + 12 * s]], '#1a2a10'); c.restore(); const L = p.map(([r, y]) => [X - r * s, Y - y * s * 0.94]), R = p.map(([r, y]) => [X + r * s, Y - y * s * 0.94]).reverse(); el(c, X, Y, p[0][0] * s, p[0][0] * s * 0.42, A[3]); pl(c, [...L, ...R], lg(c, X - 50 * s, 0, X + 54 * s, 0, A[0], A[1], A[2], A[3]), A[3], 1); p.forEach(([r, y], i) => { if (i && r > 24 && (p[i - 1][0] > r || (p[i + 1] && p[i + 1][0] < r))) el(c, X, Y - y * s * 0.94, r * s, r * s * 0.34, lg(c, X - r * s, 0, X + r * s, 0, A[2], A[1], A[2])); }); if (k === 'R') for (let i = -1; i < 2; i++) rr(c, X + i * 28 * s - 10 * s, Y - 190 * s * 0.94, 20 * s, 20 * s, 2, A[2]); if (k === 'K') { rr(c, X - 6 * s, Y - 308 * s * 0.94, 12 * s, 48 * s, 2, A[1]); rr(c, X - 19 * s, Y - 296 * s * 0.94, 38 * s, 11 * s, 2, A[2]); } if (k === 'B') ln(c, X + 4 * s, Y - 196 * s, X + 20 * s, Y - 172 * s, A[3], 5 * s); cv(c, L.slice(1, -2).map(([a, b]) => [lp(a, X, 0.45), b]), w ? '#ffffff88' : '#ffffff33', 4 * s); };
const draw = (c: C, t: number) => {
  const M: [number, number[]][] = [[0, [0, 2]], [1, [0, -2]], [2, [-3, 0]], [3, [2, -2]]]; const SET: [string, boolean, number, number][] = [['R', true, 0, 0], ['P', true, 1, 1], ['P', true, 3, 1], ['K', true, 4, 0], ['B', true, 5, 2], ['P', true, 6, 1], ['Q', true, 3, 2], ['P', false, 1, 6], ['R', false, 7, 7], ['K', false, 3, 7], ['P', false, 4, 5], ['P', false, 6, 6], ['B', false, 2, 5], ['P', true, 7, 1], ['Q', false, 5, 7]]; void M;
  const mv: Record<number, number[]> = { 2: [0, 2, 0.02, 0.56], 10: [0, -1, 0.14, 0.68], 6: [3, 0, 0.27, 0.8], 12: [-1, -1, 0.4, 0.92] }; const all = SET.map(([k, w, i, j], n) => { let x = i, z = j; const m = mv[n]; if (m) { const u = fr(t), g = ss(m[2], m[2] + 0.1, u) - ss(m[3] - 0.02, m[3] + 0.07, u); x += m[0] * g; z += m[1] * g; } return [k, w, (x - 3.5) * S, (z - 3.5) * S] as [string, boolean, number, number]; }); all.sort((a, b) => V(b[2], 0, b[3])[2] - V(a[2], 0, a[3])[2]).forEach(([k, w, x, z]) => pc(c, k, x, z, w));
  for (let i = 0; i < 2; i++) { const u = fr(t * 1 + i * 0.5), x = -60 + u * 2040, y = 330 + i * 180 + 70 * Math.sin(u * 14 + i * 2), f = Math.abs(wave(t, 30, i * 0.3)); at(c, x, y, 0.3 * Math.sin(u * 12), 1, () => { [-1, 1].forEach((k) => { at(c, 0, 0, 0, [k * (0.35 + 0.65 * f), 1], () => { P(c, 'M0 0C10 -34 44 -36 46 -14C46 2 20 8 0 2Z', i ? '#ffb83a' : '#ff8ab0'); P(c, 'M0 2C20 6 34 18 26 30C14 36 2 18 0 2Z', i ? '#ff8a2a' : '#e85a90'); }); }); ln(c, 0, -10, 0, 16, '#2a1a1c', 5); }); } c.fillStyle = lg(c, 0, 0, 900, 700, '#fff8d844', '#fff8d800'); c.fillRect(0, 0, W, H);
};
export const C0711GardenChess: React.FC = stage(bg, draw);
