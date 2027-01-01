import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kon pancut api di laman batu dengan percik melantun. */
type C = CanvasRenderingContext2D;
const PI = Math.PI;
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

const Y0 = 900, CN: [number, number, string, number][] = [[480, 1, '#ffd27a', 0], [960, 1.3, '#e6f0ff', 0.33], [1440, 1, '#ffd27a', 0.66]];
const bg = (c: C) => { c.fillStyle = lg(c, 0, 0, 0, 720, '#1a0f0c', '#33201a', '#4a2f24'); c.fillRect(0, 0, W, 760); const r = mulberry32(5); for (let y = 0; y < 15; y++) for (let x = -1; x < 14; x++) rr(c, x * 146 + (y % 2) * 73 + 3, 30 + y * 48, 140, 42, 4, mix('#3a231b', '#6a4434', r() * 0.8)); c.fillStyle = lg(c, 0, 0, 0, 760, '#120806dd', '#12080622'); c.fillRect(0, 0, W, 760); P(c, 'M0 740H1920V1080H0Z', '#2a1c18'); for (let j = 0; j < 7; j++) { const y = 742 + j * j * 6.5, h = 10 + j * 13; for (let i = -1; i < 12 - j * 0.6; i++) { const w = 180 + j * 24; rr(c, i * w + (j % 2) * w / 2 + 3, y + 2, w - 6, h - 3, 6, mix('#3f2c25', '#75574a', r())); } } for (let i = 0; i < 40; i++) { const x = r() * W; blob(c, Array.from({length: 7}, (_, k) => [x + Math.cos(k) * (30 + r() * 40), 730 + Math.sin(k) * (20 + r() * 30)]), ['#1a2a1a', '#22382240', '#16241a'][i % 3]); } [150, 1770].forEach((x) => { rr(c, x - 34, 560, 68, 170, 8, '#14100e', '#5a4030', 4); rr(c, x - 24, 574, 48, 140, 5, '#ffb45a'); gl(c, x, 640, 200, '#ff9a3a', 0.6); ln(c, x, 644, x, 730, '#fff0c8', 14); }); };
const draw = (c: C, t: number) => {
  CN.forEach(([x, s, q, p], k) => { const H0 = 560 * s * (0.84 + 0.16 * wave(t, 2, p)); gl(c, x, Y0 - H0 * 0.35, 620 * s, q === '#e6f0ff' ? '#a8c0e8' : '#ffa83a', 0.5 + 0.06 * wave(t, 9, p)); sd(c, x, Y0 + 20, 330 * s, 46, 0.4, q === '#e6f0ff' ? '#dfe8ff' : '#ffc46a'); c.globalCompositeOperation = 'lighter'; for (let i = 0; i < 420; i++) { const r = mulberry32(i + k * 900), sp = 4 + Math.floor(r() * 5), u = fr(t * sp + r()), a = (r() + r() - 1) * 0.42, v = 0.45 + 0.55 * r(), f = (w: number) => { const hh = H0 * v * (4 * w * (1 - w)) * 1.0, X = x + Math.sin(a) * w * 620 * s * (0.5 + v * 0.5), g0 = Y0 - 60 * s - hh + w * 60 * s; return [X, g0]; }; let P0, P1, o = 1; if (u < 0.82) { const w = u / 0.82; P1 = f(w); P0 = f(Math.max(0, w - 0.03)); o = ss(0, 0.03, w) * (0.45 + 0.55 * Math.sin(w * 70 + i) ** 2); } else { const w = (u - 0.82) / 0.18, b = f(1), dx = Math.sign(a) * 46 * w * r() * 2; P1 = [b[0] + dx, b[1] - 34 * 4 * w * (1 - w) * r()]; P0 = [P1[0] - Math.sign(a) * 5, P1[1] + 2]; o = 1 - w; } ln(c, P0[0], P0[1], P1[0], P1[1], al(r() > 0.3 ? q : '#ffffff', o), 1.6 + r() * 2.6); } c.globalCompositeOperation = 'source-over'; gl(c, x, Y0 - 66 * s, 120 * s, '#ffffff', 0.9);
    at(c, x, Y0, 0, s, () => { sd(c, 0, 6, 70, 12, 0.7); P(c, 'M-50 0L-13 -72H13L50 0Q0 16 -50 0Z', lg(c, -50, 0, 50, 0, '#7a1f2a', '#e8505a', '#ffb0a0', '#c83a48', '#5a1420')); [[-40, -18, 40, -18], [-28, -42, 28, -42]].forEach(([a, b, d, e]) => P(c, `M${a} ${b}Q0 ${b + 10} ${d} ${e}V${e + 9}Q0 ${b + 19} ${a} ${b + 9}Z`, '#ffd88a')); el(c, 0, -72, 13, 4, '#fff6dc'); }); });
  for (let i = 0; i < 8; i++) { const u = fr(t + i * 0.618); gl(c, 240 + i * 210, 500 - u * 380, 240 + 100 * u, '#a8806a', 0.13 * Math.sin(PI * u), false); } vg(c, 0.45);
};
export const C0662FountainGarden: React.FC = stage(bg, draw);
