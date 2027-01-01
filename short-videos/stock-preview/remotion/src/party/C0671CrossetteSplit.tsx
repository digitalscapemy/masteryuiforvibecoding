import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

/** Crossette: bintang pecah empat berulang menjadi kekisi. */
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

const draw = (c: C, t: number) => {
  c.fillStyle = lg(c, 0, 0, 0, H, '#0a0a0c', '#131317'); c.fillRect(0, 0, W, H); for (let i = 0; i < 25; i++) for (let j = 0; j < 14; j++) el(c, i * 80, j * 80 + 20, 1.6, 1.6, '#ffffff22');
  const S = 80, node = (x: number, y: number, u: number, d: number, a: number, L: number, hue: number) => { if (u <= 0) return; const g = ss(0, 1, cl(u)), ou = ss(1.9, 3.1, u); if (ou >= 1) return; for (let k = 0; k < 4; k++) { const an = a + k * PI / 2, X = x + Math.cos(an) * L * g, Y = y + Math.sin(an) * L * g, x0 = x + Math.cos(an) * L * Math.max(ou, 0), y0 = y + Math.sin(an) * L * Math.max(ou, 0), q = (hue + d) % 2 ? '#ff8a2a' : '#ffffff'; if (ou < g) { ln(c, x0, y0, X, Y, al(q, 0.2), 9 - d * 2); ln(c, x0, y0, X, Y, al(q, 0.95), 4 - d * 0.8); } if (u < 1) { gl(c, X, Y, 34 - d * 6, q, 0.9); el(c, X, Y, 5 - d, 5 - d, '#ffffff'); } if (d < 2 && u > 1) node(x + Math.cos(an) * L, y + Math.sin(an) * L, u - 1, d + 1, a + PI / 4 * 0 + (d ? PI / 4 : PI / 4), L * (d ? 0.5 : 0.7071), hue); if (u > 0.95 && u < 1.5) { const v = (u - 0.95) / 0.55; el(c, x + Math.cos(an) * L, y + Math.sin(an) * L, 26 * v, 26 * v, null, al(q, 1 - v), 2.5); } } if (u < 0.5) gl(c, x, y, 110 * (1 - u), '#ffffff', (0.5 - u) * 1.6 * ss(0, 0.05, u)); };
  [[960, 420, S * 4, 0, 0], [400, 340, S * 2.5, 0.34, 1], [1520, 340, S * 2.5, 0.34, 1], [680, 700, S * 2, 0.62, 0], [1240, 700, S * 2, 0.62, 0], [960, 180, S * 1.5, 0.8, 1]].forEach(([x, y, L, o, h]) => node(x, y, fr(t * 1 - o) * 5.2, 0, h ? PI / 4 : 0, L, h)); vg(c, 0.4);
};
export const C0671CrossetteSplit: React.FC = stage(null, draw);
