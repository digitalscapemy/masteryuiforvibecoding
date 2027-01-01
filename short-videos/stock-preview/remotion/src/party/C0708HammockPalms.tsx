import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Buaian berayun antara dua pokok palma. */
type C = CanvasRenderingContext2D;
const PI = Math.PI;
const fr = (x: number) => x - Math.floor(x);
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const rgb = (h: string) => { if (h[0] === 'r') return h.match(/[\d.]+/g)!.slice(0, 3).map(Number); const s = h.length < 6 ? h.replace(/[^#]/g, '$&$&') : h; const n = parseInt(s.slice(1, 7), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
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
/** Lapisan kabur: dilukis pada 1/4 saiz, dikaburkan sekali, dibesarkan semula. Untuk lapisan pegun sahaja. */
const bl = (c: C, px: number, f: (c: C) => void) => { const [e, g] = mk(W / 2, H / 2), [e2, g2] = mk(W / 2, H / 2), m = c.getTransform(); g.setTransform(m.a / 4, m.b / 4, m.c / 4, m.d / 4, m.e / 4, m.f / 4); g.lineCap = g.lineJoin = 'round'; f(g); g2.filter = `blur(${px / 2}px)`; g2.drawImage(e, 0, 0); c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.imageSmoothingQuality = 'high'; c.drawImage(e2, 0, 0, W * 2, H * 2); c.restore(); };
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

const bg = (c: C) => { c.fillStyle = lg(c, 0, 0, 0, 720, '#3a1a6a', '#8a2f8a', '#e8506a', '#ff8f4a', '#ffd07a'); c.fillRect(0, 0, W, 722); el(c, 960, 600, 150, 150, '#fff0b8'); gl(c, 960, 600, 620, '#ffd07a', 0.55); bl(c, 9, (c) => { const r = mulberry32(4); for (let i = 0; i < 9; i++) rr(c, r() * W - 200, 200 + r() * 260, 300 + r() * 420, 14 + r() * 18, 14, i % 2 ? '#ff9a7a66' : '#6a2a8a55'); }); };
const draw = (c: C, t: number) => {
  c.fillStyle = lg(c, 0, 700, 0, H, '#ffb060', '#d8486a', '#5a1f6a'); c.fillRect(0, 700, W, 380); for (let i = 0; i < 44; i++) { const y = 706 + i * 6.4, w = (120 + i * 7) * (0.55 + 0.45 * wave(t, 3, i * 0.23)); rr(c, 960 - w + 16 * wave(t, 2, i * 0.13), y, w * 2, 3.4, 2, al('#fff0b8', 0.8 - i * 0.014)); } for (let i = 0; i < 26; i++) { const y = 720 + (i * 37) % 250; rr(c, fr(i * 0.618 + t * (i % 2 ? 1 : -1)) * 2200 - 150, y, 90 + (i % 3) * 60, 4, 2, '#7a2a7a55'); }
  const K = '#1c0a2c'; P(c, 'M260 960Q500 850 960 860T1680 960Q1800 1010 1960 1020V1090H-40V1020Q120 1010 260 960Z', K); const s = wave(t, 2), tr = (x: number, top: number, b: number, p: number) => { const q = s * 5; P(c, `M${x - 20} 930C${x + b * 0.1} 700 ${x + b * 0.5} 500 ${x + b + q - 8} ${top}H${x + b + q + 9}C${x + b * 0.5 + 24} 500 ${x + b * 0.1 + 34} 700 ${x + 26} 930Z`, K); for (let i = 0; i < 11; i++) { const a = -PI / 2 + (i - 5) * 0.42 + 0.06 * wave(t, 2, p + i * 0.07); at(c, x + b + q, top, a, 1.25, () => { const d = a < -PI / 2 ? 1 : -1; P(c, `M0 0Q90 ${d * 34} 210 ${-d * 46}`, null, K, 7); for (let j = 1; j < 15; j++) { const u = j / 15, px = 2 * (1 - u) * u * 90 + u * u * 210, py = 2 * (1 - u) * u * d * 34 - u * u * d * 46; [-1, 1].forEach((e) => ln(c, px, py, px + 26, py + e * (44 - 26 * u) - d * 10, K, 5)); } }); } [-12, 4, 16].forEach((d, i) => el(c, x + b + q + d, top + 16 + (i % 2) * 8, 13, 14, K)); }; tr(520, 240, -70, 0); tr(1400, 200, 90, 0.4);
  const A = [500, 640], B = [1452, 620], dx = s * 46, dy = -Math.abs(s) * 9, M = [976 + dx, 800 + dy]; const L = [700 + dx * 0.7, 726 + dy], R = [1250 + dx * 0.7, 720 + dy]; for (let i = -4; i <= 4; i++) { ln(c, A[0], A[1], L[0], L[1] + i * 4, K, 3); ln(c, B[0], B[1], R[0], R[1] + i * 4, K, 3); } P(c, `M${L[0]} ${L[1] - 16}Q${M[0]} ${M[1] + 66} ${R[0]} ${R[1] - 16}L${R[0]} ${R[1] + 16}Q${M[0]} ${M[1] + 156} ${L[0]} ${L[1] + 16}Z`, K); P(c, `M${L[0]} ${L[1] - 16}Q${M[0]} ${M[1] + 66} ${R[0]} ${R[1] - 16}`, null, '#ff9a5a', 4); for (let i = 1; i < 24; i++) { const u = i / 24, v = 1 - u, x = v * v * L[0] + 2 * v * u * M[0] + u * u * R[0], y = v * v * (L[1] + 16) + 2 * v * u * (M[1] + 156) + u * u * (R[1] + 16); ln(c, x, y, x + 3 * wave(t, 2, u) - s * 5, y + 26, K, 3); } rr(c, 1130 + dx, 734 + dy, 86, 40, 18, '#4a1a4a');
  for (let i = 0; i < 5; i++) { const u = fr(t + i * 0.13), x = -80 + u * 2100, y = 300 + i * 26 + 40 * Math.sin(u * 7 + i), f = 13 * wave(t, 12, i * 0.3); P(c, `M${x - 26} ${y - f}Q${x - 12} ${y - 9} ${x} ${y}Q${x + 12} ${y - 9} ${x + 26} ${y - f}`, null, K, 5); }
};
export const C0708HammockPalms: React.FC = stage(bg, draw);
