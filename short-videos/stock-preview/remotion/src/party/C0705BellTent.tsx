import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Khemah loceng boho di padang senja cat air. */
type C = CanvasRenderingContext2D;
const PI = Math.PI;
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const rgb = (h: string) => { if (h[0] === 'r') return h.match(/[\d.]+/g)!.slice(0, 3).map(Number); const s = h.length < 6 ? h.replace(/[^#]/g, '$&$&') : h; const n = parseInt(s.slice(1, 7), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const al = (a: string, o: number) => `rgba(${rgb(a).join(',')},${cl(o).toFixed(3)})`;
const rg = (c: C, x: number, y: number, r: number, ...s: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => g.addColorStop(i / (s.length - 1), v)); return g; };
type Ink = string | CanvasGradient | CanvasPattern | null;
const P = (c: C, d: string, f: Ink, s?: Ink, w = 3) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: Ink, s?: Ink, w = 3, a = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), a, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number, f: Ink, s?: Ink, lw = 3) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw; c.stroke(); } };
const pl = (c: C, pts: number[][], f: Ink, s?: Ink, w = 3, close = true) => { c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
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
/** Gumpalan organik tertutup licin. */
const blob = (c: C, pts: number[][], f: Ink, s?: Ink, w = 3) => { const n = pts.length; c.beginPath(); for (let i = 0; i < n; i++) { const p = pts[i], q = pts[(i + 1) % n], m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]; if (!i) { const o = pts[n - 1]; c.moveTo((o[0] + p[0]) / 2, (o[1] + p[1]) / 2); } c.quadraticCurveTo(p[0], p[1], m[0], m[1]); } c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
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

const wsh = (c: C, x: number, y: number, rx: number, ry: number, q: string, s: number, o = 0.1) => { for (let k = 0; k < 5; k++) { const r = mulberry32(s * 7 + k); blob(c, Array.from({length: 12}, (_, i) => { const a = i * TAU / 12, d = 0.72 + r() * 0.46; return [x + Math.cos(a) * rx * d, y + Math.sin(a) * ry * d]; }), al(q, o)); } };
const bg = (c: C) => { c.fillStyle = '#fdf6ea'; c.fillRect(0, 0, W, H); wsh(c, 1500, 260, 620, 260, '#f6b88a', 1, 0.16); wsh(c, 600, 200, 700, 240, '#f4cfc0', 2, 0.16); wsh(c, 1000, 90, 900, 160, '#c8b8d0', 3, 0.14); wsh(c, 1560, 400, 150, 150, '#ffdf9a', 4, 0.22); el(c, 1560, 410, 74, 74, '#fff6dc'); wsh(c, 400, 640, 700, 130, '#b8a078', 5, 0.14); wsh(c, 1500, 650, 700, 110, '#a89878', 6, 0.14); wsh(c, 960, 880, 1300, 250, '#e0bc7a', 7, 0.18); wsh(c, 700, 1000, 1100, 170, '#c8985a', 8, 0.14); nz(c, 0.11, 3, 4); };
const draw = (c: C, t: number) => {
  const pam = (x: number, y: number, h: number, k: number, q: string) => { const s = 30 * wave(t, 1, -x / 1900) + 12 * wave(t, 3, k * 0.3), X = x + s + (k % 3 - 1) * 22, Y = y - h; P(c, `M${x} ${y}Q${x + s * 0.2} ${y - h * 0.5} ${X} ${Y}`, null, '#b89a62aa', 4); const a = Math.atan2(h * 0.5, X - x - s * 0.2); for (let j = 0; j < 16; j++) { const u = j / 15, px = X - Math.cos(a) * u * 130 + s * 0.16 * (1 - u), py = Y + Math.sin(a) * u * 130 - 30, w = 26 * Math.sin(PI * (0.12 + u * 0.84)) + 5; el(c, px + w * 0.3 * Math.sin(j * 2 + k), py, w, 15, al(q, 0.3), null, 0, -0.5 + 0.1 * wave(t, 2, k * 0.2)); } };
  for (let i = 0; i < 24; i++) pam(20 + i * 84, 900 - (i % 3) * 22, 250 + (i * 47) % 110, i, i % 2 ? '#e8c9a0' : '#d8b088');
  const X = 680, Y = 900, br = 1 + 0.012 * wave(t, 2), sw = 7 * wave(t, 2, 0.2); wsh(c, X + 50, Y + 14, 520, 46, '#7a5a3a', 11, 0.14); const pk = [X, Y - 610], L = [X - 440 * br, Y - 170], R1 = [X + 440 * br, Y - 170]; P(c, `M${pk[0]} ${pk[1]}Q${X - 150} ${Y - 300 + sw} ${L[0]} ${L[1]}L${L[0] + 14} ${Y}H${R1[0] - 14}L${R1[0]} ${R1[1]}Q${X + 150} ${Y - 300 - sw} ${pk[0]} ${pk[1]}Z`, '#fbf0dc'); for (let i = 0; i < 9; i++) { const u = i / 8, x = lp(L[0], R1[0], u); P(c, `M${pk[0]} ${pk[1]}Q${lp(X - 150, X + 150, u)} ${Y - 300 + sw * (1 - 2 * u)} ${x} ${L[1] + 24 * Math.sin(PI * u)}L${lp(L[0] + 14, R1[0] - 14, u)} ${Y}`, null, '#d8bc9488', 4); if (i % 2) P(c, `M${pk[0]} ${pk[1]}Q${lp(X - 150, X + 150, u)} ${Y - 300} ${x} ${L[1] + 24 * Math.sin(PI * u)}L${lp(L[0], R1[0], u + 0.125)} ${L[1] + 24 * Math.sin(PI * (u + 0.125))}Q${lp(X - 150, X + 150, u + 0.125)} ${Y - 300} ${pk[0]} ${pk[1]}Z`, '#e8c8a044'); } for (let i = 0; i < 22; i++) { const u = i / 21, x = lp(L[0], R1[0], u), y = L[1] + 24 * Math.sin(PI * u); P(c, `M${x - 21} ${y}Q${x} ${y + 46 + 5 * wave(t, 3, u)} ${x + 21} ${y}Z`, i % 2 ? '#d88a68cc' : '#f4dcc0'); }
  P(c, `M${X} ${Y - 420}Q${X - 60} ${Y - 200} ${X - 150} ${Y}H${X + 150}Q${X + 60} ${Y - 200} ${X} ${Y - 420}Z`, '#8a5a42'); gl(c, X, Y - 130, 240, '#ffc46a', 0.75 + 0.06 * wave(t, 5)); [-1, 1].forEach((k) => P(c, `M${X} ${Y - 420}Q${X + k * 50} ${Y - 200} ${X + k * 88} ${Y - 6}L${X + k * (200 + sw)} ${Y - 4}Q${X + k * 150} ${Y - 190} ${X} ${Y - 420}Z`, '#f6e6cc', '#d8bc94', 3)); el(c, X, Y - 20, 108, 22, '#fff4dc'); [[-44, '#d88a68'], [0, '#e8b88a'], [44, '#a8b898']].forEach(([d, q]) => rr(c, X + (d as number) - 30, Y - 76, 60, 54, 14, q as string)); ln(c, X, pk[1], X, pk[1] - 60, '#a87a4a', 7); const A = Array.from({length: 9}, (_, j) => [X + j * 15, pk[1] - 60 + Math.sin(j * 0.7 - TAU * 3 * t) * j * 1.1]); pl(c, [...A, ...A.map(([x, y], j) => [x, y + 36 - j * 4]).reverse()], '#d88a68'); [[-1, 1], [1, 0]].forEach(([k]) => { ln(c, lp(X, X + k * 440, 0.9), Y - 210, X + k * 590, Y + 10, '#b89a6a', 3); });
  P(c, `M${X - 190} ${Y + 4}H${X + 190}L${X + 290} ${Y + 110}H${X - 290}Z`, '#c8745a'); for (let i = 0; i < 9; i++) { const u = (i + 0.5) / 9; pl(c, [[X - 220 + i * 55, Y + 52], [X - 196 + i * 55, Y + 34], [X - 172 + i * 55, Y + 52], [X - 196 + i * 55, Y + 72]], i % 2 ? '#f6e6cc' : '#8a4a3a'); void u; } for (let i = 0; i < 30; i++) ln(c, X - 290 + i * 20, Y + 110, X - 292 + i * 20, Y + 124, '#f6e6cc', 3); [[-250, 0], [250, 1]].forEach(([d, k]) => { const f = 1 + 0.1 * wave(t, 7, k * 0.4); gl(c, X + d, Y - 36, 110 * f, '#ffc46a', 0.7); rr(c, X + d - 24, Y - 74, 48, 76, 8, null, '#8a5a42', 6); rr(c, X + d - 10, Y - 36, 20, 34, 3, '#fffaf0'); el(c, X + d, Y - 46, 5, 11 * f, '#ffb84a'); P(c, `M${X + d - 18} ${Y - 76}Q${X + d} ${Y - 112} ${X + d + 18} ${Y - 76}`, null, '#8a5a42', 5); });
  for (let i = 0; i < 16; i++) pam((i < 8 ? i * 42 - 40 : 1120 + (i - 8) * 120), 1100 + (i % 2) * 20, 250 + (i * 61) % 120, i + 30, i % 2 ? '#f0d8b4' : '#e0b890');
};
export const C0705BellTent: React.FC = stage(bg, draw);
