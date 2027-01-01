import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Periuk tanah liat anar memancut atas rangoli. */
type C = CanvasRenderingContext2D;
const fr = (x: number) => x - Math.floor(x);
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const rgb = (h: string) => { if (h[0] === 'r') return h.match(/[\d.]+/g)!.slice(0, 3).map(Number); const s = h.length < 6 ? h.replace(/[^#]/g, '$&$&') : h; const n = parseInt(s.slice(1, 7), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const mix = (a: string, b: string, k: number, o = 1) => { const p = rgb(a), q = rgb(b); k = cl(k); return `rgba(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join(',')},${o})`; };
const al = (a: string, o: number) => `rgba(${rgb(a).join(',')},${cl(o).toFixed(3)})`;
const lg = (c: C, x0: number, y0: number, x1: number, y1: number, ...s: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => g.addColorStop(i / (s.length - 1), v)); return g; };
const rg = (c: C, x: number, y: number, r: number, ...s: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => g.addColorStop(i / (s.length - 1), v)); return g; };
type Ink = string | CanvasGradient | CanvasPattern | null;
const P = (c: C, d: string, f: Ink, s?: Ink, w = 3) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: Ink, s?: Ink, w = 3, a = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), a, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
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
/** Bayang sentuh lembut. */
const sd = (c: C, x: number, y: number, rx: number, ry: number, o = 0.4, col = '#000000') => { c.save(); c.translate(x, y); c.scale(rx, ry); c.fillStyle = rg(c, 0, 0, 1, al(col, o), al(col, o * 0.62), al(col, o * 0.2), al(col, 0)); c.fillRect(-1, -1, 2, 2); c.restore(); };
const vg = (c: C, o = 0.35, col = '#000000') => { const g = c.createRadialGradient(W / 2, H * 0.48, H * 0.42, W / 2, H / 2, W * 0.66); g.addColorStop(0, al(col, 0)); g.addColorStop(1, al(col, o)); c.fillStyle = g; c.fillRect(0, 0, W, H); };
/** Lapisan kabur: dilukis pada 1/4 saiz, dikaburkan sekali, dibesarkan semula. Untuk lapisan pegun sahaja. */
const bl = (c: C, px: number, f: (c: C) => void) => { const [e, g] = mk(W / 2, H / 2), [e2, g2] = mk(W / 2, H / 2), m = c.getTransform(); g.setTransform(m.a / 4, m.b / 4, m.c / 4, m.d / 4, m.e / 4, m.f / 4); g.lineCap = g.lineJoin = 'round'; f(g); g2.filter = `blur(${px / 2}px)`; g2.drawImage(e, 0, 0); c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.imageSmoothingQuality = 'high'; c.drawImage(e2, 0, 0, W * 2, H * 2); c.restore(); };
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

const X = 760, Y = 800;
const bg = (c: C) => { c.fillStyle = lg(c, 0, 0, 0, 640, '#24060c', '#4a0f1a', '#6a1a22'); c.fillRect(0, 0, W, H); for (let i = 0; i < 9; i++) { const x = i * 240 - 40; P(c, `M${x} 620V300Q${x} 180 ${x + 110} 120Q${x + 220} 180 ${x + 220} 300V620Z`, '#3a0a14', '#8a3a2a', 5); } c.fillStyle = lg(c, 0, 600, 0, H, '#5a1a1c', '#2e0a10'); c.fillRect(0, 600, W, 480); bl(c, 8, (c) => { for (let i = 0; i < 22; i++) { const x = 30 + i * 92; gl(c, x, 592, 60, '#ffb04a', 0.8); el(c, x, 590, 7, 12, '#fff0c0'); } });
  at(c, X, Y + 60, 0, [1, 0.36], () => { const Q = ['#ff8a2a', '#ffd23f', '#e8305a', '#2fb88a', '#ffffff', '#8a3fd0']; [[560, 24, 0], [450, 24, 1], [340, 16, 2], [230, 12, 3]].forEach(([R, n, k]) => { el(c, 0, 0, R, R, mix('#2e0a10', Q[k], 0.32), Q[4], 5); for (let i = 0; i < n; i++) at(c, 0, 0, i * TAU / n, 1, () => { P(c, `M0 ${-R + 8}C${-R * 0.13} ${-R * 0.92} ${-R * 0.1} ${-R * 0.8} 0 ${-R * 0.78}C${R * 0.1} ${-R * 0.8} ${R * 0.13} ${-R * 0.92} 0 ${-R + 8}Z`, Q[(k + i) % 4]); el(c, 0, -R * 0.89, R * 0.025, R * 0.025, Q[4]); }); }); el(c, 0, 0, 170, 170, '#ffb04a', '#ffffff', 5); }); [[200, 860], [1330, 870], [420, 1000], [1120, 1010]].forEach(([x, y]) => { sd(c, x, y + 14, 90, 18, 0.5); P(c, `M${x - 62} ${y - 20}Q${x} ${y + 48} ${x + 62} ${y - 20}Q${x} ${y - 2} ${x - 62} ${y - 20}Z`, lg(c, x - 60, 0, x + 60, 0, '#7a3418', '#d8783a', '#6a2a14')); el(c, x, y - 20, 62, 13, '#e89a4a'); el(c, x, y - 19, 50, 9, '#5a2410'); }); };
const draw = (c: C, t: number) => {
  const H0 = 600 * (0.88 + 0.12 * wave(t, 2)) ; gl(c, X, Y - 260, 860, '#ff9a3a', 0.42 + 0.05 * wave(t, 9)); gl(c, X, Y + 40, 560, '#ffc46a', 0.35); [[200, 860], [1330, 870], [420, 1000], [1120, 1010]].forEach(([x, y], i) => { const f = 1 + 0.14 * wave(t, 8, i * 0.3) + 0.08 * wave(t, 13, i * 0.6), X1 = x + 44; gl(c, X1, y - 50, 100 * f, '#ffb04a', 0.7); P(c, `M${X1 - 11} ${y - 22}Q${X1 - 15} ${y - 48} ${X1 + 3 * wave(t, 5, i)} ${y - 80 * f}Q${X1 + 16} ${y - 46} ${X1 + 11} ${y - 22}Z`, '#ffd06a'); P(c, `M${X1 - 5} ${y - 22}Q${X1 - 7} ${y - 38} ${X1} ${y - 54 * f}Q${X1 + 8} ${y - 36} ${X1 + 5} ${y - 22}Z`, '#fffbe0'); });
  c.globalCompositeOperation = 'lighter'; for (let i = 0; i < 760; i++) { const r = mulberry32(i), sp = 4 + Math.floor(r() * 5), u = fr(t * sp + r()), a = (r() + r() - 1) * 0.62, v = 0.4 + 0.6 * r(), dp = (r() - 0.5) * 130, f = (w: number) => [X + Math.sin(a) * w * 760 * (0.4 + 0.6 * v), Y - 62 - H0 * v * 4 * w * (1 - w) * (1 - Math.abs(a) * 0.35) + w * (110 + dp)]; let A: number[], B: number[], o = 1; if (u < 0.8) { const w = u / 0.8; A = f(w); B = f(Math.max(0, w - 0.035)); o = ss(0, 0.04, w) * (0.4 + 0.6 * Math.sin(w * 60 + i) ** 2); } else { const w = (u - 0.8) / 0.2, e = f(1), dx = Math.sin(a) * 130 * w; A = [e[0] + dx, e[1] - 50 * 4 * w * (1 - w) * r()]; B = [A[0] - 7 * Math.sign(a), A[1] + 2]; o = 1 - w; } ln(c, B[0], B[1], A[0], A[1], al(r() > 0.35 ? '#ffc45a' : '#fff4d8', o), 1.6 + r() * 3); if (i % 12 === 0) star(c, A[0], A[1], 13 * o, 3, 4, i, al('#ffe8b0', o)); } c.globalCompositeOperation = 'source-over';
  sd(c, X, Y + 62, 150, 30, 0.6); P(c, `M${X - 40} ${Y - 62}C${X - 150} ${Y - 40} ${X - 150} ${Y + 50} ${X - 60} ${Y + 64}H${X + 60}C${X + 150} ${Y + 50} ${X + 150} ${Y - 40} ${X + 40} ${Y - 62}Z`, lg(c, X - 140, 0, X + 140, 0, '#5a2210', '#b85a2a', '#f0a060', '#c8683a', '#4a1a0c')); P(c, `M${X - 118} ${Y - 10}Q${X} ${Y + 24} ${X + 118} ${Y - 10}`, null, '#ffe0a0', 6); for (let i = -4; i <= 4; i++) { el(c, X + i * 25, Y + 26 - Math.abs(i) * 2.4, 6, 6, i % 2 ? '#ffffff' : '#ffd23f'); } el(c, X, Y - 62, 42, 11, '#f0a060'); el(c, X, Y - 62, 28, 7, '#fff8e0'); gl(c, X, Y - 70, 180, '#fff0c0', 0.95); vg(c, 0.42);
};
export const C0694ClayPotAnar: React.FC = stage(bg, draw);
