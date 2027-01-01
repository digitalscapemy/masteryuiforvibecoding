import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Letupan dilihat dari atas blok bandar bercahaya. */
type C = CanvasRenderingContext2D;
const fr = (x: number) => x - Math.floor(x);
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const rgb = (h: string) => { if (h[0] === 'r') return h.match(/[\d.]+/g)!.slice(0, 3).map(Number); const s = h.length < 6 ? h.replace(/[^#]/g, '$&$&') : h; const n = parseInt(s.slice(1, 7), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const mix = (a: string, b: string, k: number, o = 1) => { const p = rgb(a), q = rgb(b); k = cl(k); return `rgba(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join(',')},${o})`; };
const al = (a: string, o: number) => `rgba(${rgb(a).join(',')},${cl(o).toFixed(3)})`;
const rg = (c: C, x: number, y: number, r: number, ...s: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => g.addColorStop(i / (s.length - 1), v)); return g; };
type Ink = string | CanvasGradient | CanvasPattern | null;
const P = (c: C, d: string, f: Ink, s?: Ink, w = 3) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: Ink, s?: Ink, w = 3, a = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), a, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number, f: Ink, s?: Ink, lw = 3) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw; c.stroke(); } };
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

const bg = (c: C) => { c.fillStyle = '#05070e'; c.fillRect(0, 0, W, H); const r = mulberry32(13); c.save(); c.translate(W / 2, H / 2); c.rotate(-0.16); c.translate(-W / 2 - 200, -H / 2 - 250); const S = 152; for (let y = 0; y < 12; y++) for (let x = 0; x < 17; x++) { const X = x * S, Y = y * S; c.fillStyle = '#3a2410'; c.fillRect(X, Y, S, 20); c.fillRect(X, Y, 20, S); const park = r() > 0.9; rr(c, X + 24, Y + 24, S - 28, S - 28, 5, park ? '#0c2018' : '#0a0e1a'); if (park) for (let i = 0; i < 14; i++) el(c, X + 34 + r() * 106, Y + 34 + r() * 106, 11, 11, '#12301f'); else { const n = 2 + Math.floor(r() * 2), m = 2 + Math.floor(r() * 2), w = (S - 36) / n, h = (S - 36) / m; for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const a = X + 28 + i * w, b = Y + 28 + j * h, l = r(); rr(c, a + 5, b + 6, w - 5, h - 5, 2, '#000000'); rr(c, a, b, w - 6, h - 6, 2, mix('#141c30', '#2a3654', l)); rr(c, a + 5, b + 5, w - 16, h - 16, 1, mix('#101728', '#1f2a44', l)); for (let k = 0; k < 5; k++) { const e = r() > 0.5; rr(c, e ? a + r() * (w - 12) : a + w - 9, e ? b + h - 9 : b + r() * (h - 12), 4, 4, 0, ['#ffcf7a', '#ffe8b0', '#8fc4ff'][k % 3]); } } } gl(c, X + 10, Y + 10, 62, '#ffa83a', 0.5); } c.restore(); P(c, 'M-40 260C300 340 420 620 760 700S1300 760 1400 1120', null, '#0a1a34', 120); P(c, 'M-40 260C300 340 420 620 760 700S1300 760 1400 1120', null, '#10264a', 90); };
const draw = (c: C, t: number) => {
  c.save(); c.translate(W / 2, H / 2); c.rotate(-0.16); c.translate(-W / 2 - 200, -H / 2 - 250); for (let y = 0; y < 12; y++) for (let k = 0; k < 7; k++) { const d = k % 2 ? 1 : -1, u = ((fr(k / 7 + y * 0.37) + d * t * 1 + 2) % 1) * 2590; rr(c, u, y * 152 + (d > 0 ? 12 : 5), 9, 4, 2, d > 0 ? '#fff4d0' : '#ff5a4a'); } for (let x = 0; x < 17; x++) for (let k = 0; k < 5; k++) { const d = k % 2 ? 1 : -1, u = ((fr(k / 5 + x * 0.43) + d * t * 1 + 2) % 1) * 1830; rr(c, x * 152 + (d > 0 ? 5 : 12), u, 4, 9, 2, d > 0 ? '#ff5a4a' : '#fff4d0'); } c.restore();
  const F: [number, number, number, number, string, string][] = [[620, 380, 330, 0, '#ffd25a', '#ff8a3a'], [1340, 560, 380, 0.26, '#6fc8ff', '#ffffff'], [960, 820, 260, 0.52, '#ff6fa0', '#ffe0c0'], [1620, 220, 240, 0.72, '#a8ff9a', '#ffffff'], [260, 800, 230, 0.86, '#c89aff', '#ffffff']];
  F.forEach(([x, y, R, o, a, b], k) => { const u = fr(t * 2 - o) / 0.9; if (u > 1) return; const e = 1 - Math.exp(-4.5 * u), fd = (1 - ss(0.45, 1, u)) * ss(0, 0.03, u); gl(c, x, y, R * 1.5, a, fd * 0.34); c.globalCompositeOperation = 'lighter'; for (let i = 0; i < 200; i++) { const z = 1 - 2 * (i + 0.5) / 200, an = i * 2.39996 + k, q = Math.sqrt(1 - z * z), p = 1 + 0.3 * z * e, d = R * 0.78 * e * q * p, e0 = 1 - Math.exp(-4.5 * Math.max(0, u - 0.07)), d0 = R * 0.78 * e0 * q * p, s = (1.6 + 2.6 * (z + 1) / 2) * (1 - 0.3 * u), cl2 = i % 3 ? a : b; ln(c, x + Math.cos(an) * d0, y + Math.sin(an) * d0, x + Math.cos(an) * d, y + Math.sin(an) * d, al(cl2, fd * 0.6), s); el(c, x + Math.cos(an) * d, y + Math.sin(an) * d, s, s, al('#ffffff', fd * (0.5 + 0.25 * (z + 1)))); } c.globalCompositeOperation = 'source-over'; }); vg(c, 0.4);
};
export const C0696AerialBurst: React.FC = stage(bg, draw);
