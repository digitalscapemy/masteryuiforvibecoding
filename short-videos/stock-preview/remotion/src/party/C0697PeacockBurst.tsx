import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Merak membuka ekor daripada bulu cahaya. */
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
/** Lengkung licin melalui titik. */
const cv = (c: C, p: number[][], s: Ink, w: number) => { c.beginPath(); c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < p.length - 1; i++) c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2); const e = p[p.length - 1]; c.lineTo(e[0], e[1]); c.strokeStyle = s as string; c.lineWidth = w; c.stroke(); };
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
const vg = (c: C, o = 0.35, col = '#000000') => { const g = c.createRadialGradient(W / 2, H * 0.48, H * 0.42, W / 2, H / 2, W * 0.66); g.addColorStop(0, al(col, 0)); g.addColorStop(1, al(col, o)); c.fillStyle = g; c.fillRect(0, 0, W, H); };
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

const X = 960, Y = 800;
const bg = (c: C) => { c.fillStyle = rg(c, X, 620, 1200, '#0c4038', '#08261f', '#031412'); c.fillRect(0, 0, W, H); for (let y = 0; y < 15; y++) for (let x = 0; x < 26; x++) { const a = x * 80 + (y % 2) * 40, b = y * 80; c.beginPath(); c.arc(a, b, 40, 0, PI); c.strokeStyle = '#d8b04a12'; c.lineWidth = 2; c.stroke(); c.beginPath(); c.arc(a, b, 26, 0, PI); c.stroke(); } };
const draw = (c: C, t: number) => {
  const op = 0.9 + 0.1 * wave(t, 1); gl(c, X, Y - 200, 800, '#1fd0a0', 0.25 + 0.04 * wave(t, 2)); const ROW: [number, number, number, number][] = [[21, 690, 1, 0], [17, 540, 0.9, 0.2], [13, 400, 0.8, 0.45], [9, 270, 0.66, 0.7]];
  ROW.forEach(([n, R, s, p], L) => { for (let i = 0; i < n; i++) { const k = (i / (n - 1)) * 2 - 1, a = -PI / 2 + k * 1.52 * op + 0.02 * wave(t, 2, k * 0.5 + p), u = fr(t * 2 - Math.abs(k) * 0.3 - p), pu = Math.exp(-3 * u) * ss(0, 0.08, u), rr0 = R * (0.97 + 0.03 * pu), ex = X + Math.cos(a) * rr0, ey = Y - 90 + Math.sin(a) * rr0; cv(c, [[X, Y - 90], [X + Math.cos(a) * rr0 * 0.5, Y - 90 + Math.sin(a) * rr0 * 0.5], [ex, ey]], lg(c, X, Y, ex, ey, '#0a5a48', '#2fd0a0', '#e8d06a'), 4); at(c, ex, ey, a + PI / 2, s, () => { for (let j = -7; j <= 7; j++) { const q = j * 0.2, l = (78 - Math.abs(j) * 3) * (1 + 0.22 * pu), dx = Math.sin(q), dy = -Math.cos(q); ln(c, dx * 30, dy * 30 + 16, dx * l, dy * l + 16, al(j % 2 ? '#3fe0b0' : '#ffd86a', 0.75 + 0.25 * pu), 3.4); gl(c, dx * l, dy * l + 16, 17, j % 2 ? '#7affd8' : '#ffe08a', 0.45 + 0.55 * pu); el(c, dx * l, dy * l + 16, 3, 3, '#fffbe8'); } el(c, 0, 4, 33, 43, '#c8942a'); el(c, 0, 6, 28, 36, '#1f9a7a'); el(c, 0, 10, 20, 25, '#1f6ae0'); P(c, 'M0 -8C16 -6 16 22 0 28C-16 22 -16 -6 0 -8Z', '#0c1a5a'); gl(c, 0, 10, 60, '#4ab0ff', 0.25 + 0.5 * pu); }); } void L; });
  const nd = 4 * wave(t, 2); P(c, `M${X - 90} ${Y + 20}C${X - 130} ${Y - 130} ${X - 60} ${Y - 190} ${X - 34 + nd * 0.4} ${Y - 300}C${X - 24 + nd} ${Y - 360} ${X + 26 + nd} ${Y - 360} ${X + 34 + nd * 0.4} ${Y - 300}C${X + 60} ${Y - 190} ${X + 130} ${Y - 130} ${X + 90} ${Y + 20}Q${X} ${Y + 90} ${X - 90} ${Y + 20}Z`, lg(c, X - 110, 0, X + 110, 0, '#0a2a8a', '#1f7af0', '#3ac0ff', '#1f6ae0', '#08206a')); for (let r = 0; r < 7; r++) for (let j = -3; j <= 3; j++) { const w = 20 + r * 3, x = X + j * (w * 0.9) + (r % 2) * w * 0.45, y = Y - 190 + r * 34; if (Math.abs(x - X) < 50 + r * 8) P(c, `M${x - w / 2} ${y}q${w / 2} ${w * 0.9} ${w} 0`, null, '#8ae0ff88', 3); }
  at(c, X + nd, Y - 330, 0, 1, () => { for (let i = -2; i <= 2; i++) { const q = i * 0.26 + 0.03 * wave(t, 3, i * 0.2); ln(c, 0, -20, Math.sin(q) * 92, -Math.cos(q) * 92 - 10, '#e8d06a', 3); el(c, Math.sin(q) * 96, -Math.cos(q) * 96 - 10, 9, 9, '#2fd0c0', '#e8d06a', 2); } el(c, 0, 0, 40, 38, '#1f6ae0'); [-1, 1].forEach((k) => { P(c, `M${k * 8} -10Q${k * 24} -26 ${k * 36} -6Q${k * 22} 6 ${k * 8} -10Z`, '#f4f8ff'); el(c, k * 20, -8, 7, 7, '#0a0c20'); }); P(c, 'M-10 8H10L0 34Z', '#f0c04a'); }); [-30, 30].forEach((d) => { ln(c, X + d, Y + 56, X + d, Y + 150, '#d8a03a', 9); [-16, 0, 16].forEach((e) => ln(c, X + d, Y + 150, X + d + e, Y + 168, '#d8a03a', 7)); }); el(c, X, Y + 174, 240, 20, '#00000055'); rr(c, X - 300, Y + 168, 600, 14, 7, '#c8942a');
  for (let i = 0; i < 60; i++) { const a = PI + fr(i * 0.618) * PI, r0 = 420 + fr(i * 0.377) * 480, k = Math.max(0, wave(t, 3 + (i % 3), i * 0.37)) ** 3; gl(c, X + Math.cos(a) * r0, Y - 90 + Math.sin(a) * r0 * 0.92, 18, '#fff0b0', k); } vg(c, 0.5);
};
export const C0697PeacockBurst: React.FC = stage(bg, draw);
