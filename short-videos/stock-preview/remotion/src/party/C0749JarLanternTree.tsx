import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Balang lampu berayun pada dahan oak. */
type C = CanvasRenderingContext2D;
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

const bg = (c: C) => { c.fillStyle = lg(c, 0, 0, 0, H, '#0c140a', '#1a2410', '#10180c'); c.fillRect(0, 0, W, H); const r = mulberry32(9); for (let i = 0; i < 90; i++) { const x = r() * W, y = 120 + r() * 800, s = 14 + r() * 50, q = ['#ffc45a', '#ffe0a0', '#a8c86a', '#ff9a4a'][i % 4]; el(c, x, y, s, s, al(q, 0.03 + r() * 0.1), al(q, 0.1), 2); } P(c, 'M-40 -20H1960V60C1700 130 1500 60 1260 110S800 50 560 120S140 70 -40 150Z', '#1f160e'); [[300, 110, 220, 250], [760, 90, 900, 260], [1300, 100, 1180, 240], [1640, 90, 1760, 240], [1000, 90, 1060, 200]].forEach(([a, b, d, e]) => P(c, `M${a} ${b}Q${(a + d) / 2 + 20} ${(b + e) / 2 - 10} ${d} ${e}`, null, '#1f160e', 22)); for (let i = 0; i < 40; i++) P(c, `M${r() * W} ${10 + r() * 70}q60 ${r() * 20 - 10} 130 0`, null, '#4a3622', 4); };
const J: number[][] = [[200, 260, 0.9], [430, 400, 1.15], [660, 250, 0.8], [890, 430, 1.25], [1110, 280, 0.9], [1330, 400, 1.1], [1560, 260, 0.85], [1760, 410, 1.15]];
const draw = (c: C, t: number) => {
  const lf = (x: number, y: number, a: number, s: number, p: number, q: string) => at(c, x, y, a + 0.1 * wave(t, 2, p), s, () => { P(c, 'M0 0C6 -16 18 -12 22 -22C34 -30 40 -16 52 -24C66 -28 68 -12 82 -10C92 -4 92 6 82 10C68 14 66 28 52 24C40 18 34 30 22 22C18 12 6 16 0 0Z', q); ln(c, 4, 0, 78, 0, '#8aa85a55', 3); }); for (let i = 0; i < 120; i++) { const r = mulberry32(i); lf(r() * W, 10 + r() * 190, r() * TAU, 0.7 + r() * 0.7, r(), ['#22351a', '#2f4a22', '#3f5c2a', '#1a2a14'][i % 4]); }
  J.forEach(([x, L, s], i) => { const a = (0.07 + 0.02 * (i % 3)) * wave(t, 2, i * 0.17), X = x + Math.sin(-a) * L, Y = 60 + Math.cos(a) * L, f = 1 + 0.12 * wave(t, 7, i * 0.3) + 0.07 * wave(t, 12, i * 0.7); gl(c, X, Y + 90 * s, 330 * s * f, '#ffb04a', 0.55); at(c, x, 60, a, 1, () => { ln(c, 0, 0, 0, L - 40 * s, '#b89a6a', 4); at(c, 0, L, 0, s, () => { P(c, 'M-40 2C-46 -46 46 -46 40 2', null, '#8a8a80', 5); P(c, 'M-44 22C-70 36 -72 60 -72 80V150C-72 176 -56 184 -36 184H36C56 184 72 176 72 150V80C72 60 70 36 44 22Z', lg(c, -72, 0, 72, 0, '#ffe8b055', '#ffffff14', '#ffe0a022', '#ffffff44'), '#ffe8c0aa', 3.5); rr(c, -46, -6, 92, 30, 7, lg(c, -46, 0, 46, 0, '#6a6a60', '#d8d8c8', '#8a8a7a', '#c8c8b8', '#5a5a50')); for (let k = 0; k < 9; k++) ln(c, -42 + k * 10.4, -2, -42 + k * 10.4, 20, '#4a4a4055', 2); rr(c, -52, 26, 104, 16, 6, '#c8a878'); P(c, 'M-4 34q-30 -22 -36 -2q6 16 36 4q30 12 36 -4q-6 -20 -36 2M-4 36l-14 34M0 36l16 30', null, '#e0c090', 5); el(c, 0, 172, 58, 12, '#8a6a3a88'); rr(c, -24, 118, 48, 54, 6, lg(c, -24, 0, 24, 0, '#e8c890', '#fff6dc', '#d8b070')); el(c, 0, 118, 24, 6, '#fff3c8'); gl(c, 0, 92, 130 * f, '#ffc45a', 0.9); P(c, `M-10 116Q-15 90 ${3 * wave(t, 5, i)} ${56 - 22 * (f - 1)}Q15 90 10 116Z`, '#ffb83a'); P(c, 'M-5 116Q-7 100 0 82Q8 100 5 116Z', '#fffbe4'); P(c, 'M-56 60Q-60 110 -54 158', null, '#ffffff99', 7); el(c, 50, 66, 5, 12, '#ffffff77'); }); }); }); for (let i = 0; i < 50; i++) { const r = mulberry32(i + 400); lf(r() * W, -10 + r() * 90, r() * TAU, 0.9 + r() * 0.8, r(), ['#16240f', '#22351a', '#2f4a22'][i % 3]); } for (let i = 0; i < 46; i++) { const r = mulberry32(i + 600), k = Math.max(0, wave(t, 2 + (i % 2), r())); gl(c, r() * W + 70 * wave(t, 1, r()), 300 + r() * 720 + 40 * wave(t, 1, r()), 13 + r() * 9, '#e8f07a', k); } vg(c, 0.45);
};
export const C0749JarLanternTree: React.FC = stage(bg, draw);
