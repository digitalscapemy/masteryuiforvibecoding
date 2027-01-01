import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Barisan roman candle menembak bola warna bergilir. */
type C = CanvasRenderingContext2D;
const PI = Math.PI;
const fr = (x: number) => x - Math.floor(x);
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const rgb = (h: string) => { if (h[0] === 'r') return h.match(/[\d.]+/g)!.slice(0, 3).map(Number); const s = h.length < 6 ? h.replace(/[^#]/g, '$&$&') : h; const n = parseInt(s.slice(1, 7), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const al = (a: string, o: number) => `rgba(${rgb(a).join(',')},${cl(o).toFixed(3)})`;
type Ink = string | CanvasGradient | CanvasPattern | null;
const P = (c: C, d: string, f: Ink, s?: Ink, w = 3) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: Ink, s?: Ink, w = 3, a = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), a, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number, f: Ink, s?: Ink, lw = 3) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw; c.stroke(); } };
const pl = (c: C, pts: number[][], f: Ink, s?: Ink, w = 3, close = true) => { c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const at = (c: C, x: number, y: number, a: number, s: number | number[], f: () => void) => { c.save(); c.translate(x, y); if (a) c.rotate(a); if (typeof s === 'number') { if (s !== 1) c.scale(s, s); } else c.scale(s[0], s[1]); f(); c.restore(); };
const mk = (w: number, h: number) => { const e = document.createElement('canvas'); e.width = w; e.height = h; return [e, e.getContext('2d', {willReadFrequently: true})!] as const; };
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

const COL = ['#ff5a6e', '#ffb52e', '#3fe0b0', '#4aa8ff', '#c07aff'];
const bg = (c: C) => { c.fillStyle = '#232060'; c.fillRect(0, 0, W, H); [[960, 560, 620, '#2a2770'], [960, 620, 440, '#322e82']].forEach(([x, y, r, f]) => el(c, x as number, y as number, r as number, r as number, f as string)); const r = mulberry32(3); for (let i = 0; i < 60; i++) star(c, r() * W, r() * 700, 7, 2, 4, 0, al('#ffffff', 0.2 + r() * 0.4)); P(c, 'M0 890Q480 840 960 880T1920 870V1080H0Z', '#171446'); P(c, 'M0 950Q560 910 1060 945T1920 935V1080H0Z', '#0f0d33'); };
const draw = (c: C, t: number) => {
  const n = 7; for (let i = 0; i < n; i++) { const x = 360 + i * 200, y = 930 + (i % 2) * 14, a = (i - 3) * 0.07, col = COL[i % 5];
    for (let b = 0; b < 5; b++) { const u = fr(t * 2 - b / 5 - i / (n * 5) * 2.0 + 2), q = COL[(i + b) % 5]; if (u > 0.92) continue; const k = u / 0.72, h = 760 * (2 * k - k * k) * 0.92, yy = y - 130 - h, xx = x + Math.sin(a) * (h + 130); if (k < 1) { for (let j = 1; j < 10; j++) { const kk = Math.max(0, k - j * 0.018), hh = 760 * (2 * kk - kk * kk) * 0.92; el(c, x + Math.sin(a) * (hh + 130), y - 130 - hh, 17 * (1 - j / 10), 17 * (1 - j / 10), al(q, 0.5 * (1 - j / 10))); } el(c, xx, yy, 36, 36, al(q, 0.22)); el(c, xx, yy, 21, 21, q); el(c, xx - 6, yy - 6, 7, 7, '#ffffffcc'); } else { const v = (u - 0.72) / 0.2, e = 1 - (1 - v) ** 3, X = x + Math.sin(a) * (699 + 130), Y = y - 130 - 699; for (let j = 0; j < 10; j++) { const w = j * TAU / 10 + b; ln(c, X + Math.cos(w) * (18 + 60 * e), Y + Math.sin(w) * (18 + 60 * e), X + Math.cos(w) * (30 + 84 * e), Y + Math.sin(w) * (30 + 84 * e), al(q, 1 - v), 8); } } }
    const kick = fr(t * 10 - i / n * 2 + 2), kk = Math.exp(-5 * kick) * ss(0, 0.1, kick); at(c, x, y, a, 1, () => { star(c, 0, -142, 20 + 40 * kk, 10 + 12 * kk, 8, kick, al('#fff0b0', 0.3 + 0.7 * kk)); rr(c, -23, -130 + 9 * kk, 46, 150, 8, col); for (let j = 0; j < 4; j++) pl(c, [[-23, -96 + j * 36 + 9 * kk], [23, -118 + j * 36 + 9 * kk], [23, -102 + j * 36 + 9 * kk], [-23, -80 + j * 36 + 9 * kk]], '#ffffff66'); rr(c, -23, -130 + 9 * kk, 46, 16, 6, '#fff3d8'); rr(c, -23, -130, 12, 150, 6, '#ffffff22'); }); el(c, x, y + 22, 60, 11, '#08062288'); }
  for (let i = 0; i < 20; i++) { const u = fr(t * 2 + i * 0.618), x = 260 + ((i * 197) % 1400), y = 860 - u * 200; star(c, x, y, 10 * Math.sin(PI * u), 3, 4, u * 2, al(COL[i % 5], Math.sin(PI * u))); }
};
export const C0653RomanCandles: React.FC = stage(bg, draw);
