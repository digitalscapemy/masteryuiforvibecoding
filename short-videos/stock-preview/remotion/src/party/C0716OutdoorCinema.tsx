import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Pawagam taman: skrin kosong, alur projektor berkelip. */
type C = CanvasRenderingContext2D;
const PI = Math.PI;
const fr = (x: number) => x - Math.floor(x);
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const rgb = (h: string) => { if (h[0] === 'r') return h.match(/[\d.]+/g)!.slice(0, 3).map(Number); const s = h.length < 6 ? h.replace(/[^#]/g, '$&$&') : h; const n = parseInt(s.slice(1, 7), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const mix = (a: string, b: string, k: number, o = 1) => { const p = rgb(a), q = rgb(b); k = cl(k); return `rgba(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join(',')},${o})`; };
const al = (a: string, o: number) => `rgba(${rgb(a).join(',')},${cl(o).toFixed(3)})`;
const lg = (c: C, x0: number, y0: number, x1: number, y1: number, ...s: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => g.addColorStop(i / (s.length - 1), v)); return g; };
const rg = (c: C, x: number, y: number, r: number, ...s: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => g.addColorStop(i / (s.length - 1), v)); return g; };
type Ink = string | CanvasGradient | CanvasPattern | null;
const P = (c: C, d: string, f: Ink, s?: Ink, w = 3) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: Ink, s?: Ink, w = 3, a = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), a, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number, f: Ink, s?: Ink, lw = 3) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw; c.stroke(); } };
const pl = (c: C, pts: number[][], f: Ink, s?: Ink, w = 3, close = true) => { c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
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

const bg = (c: C) => { c.fillStyle = lg(c, 0, 0, 0, 800, '#0c1436', '#1a2458', '#2f3a7a'); c.fillRect(0, 0, W, H); const r = mulberry32(9); for (let i = 0; i < 110; i++) el(c, r() * W, r() * 480, 1 + r() * 1.6, 1 + r() * 1.6, al('#ffffff', 0.3 + r() * 0.6)); for (let i = 0; i < 26; i++) { const x = i * 80 - 30 + r() * 30, h = 210 + r() * 170; el(c, x, 740 - h * 0.5, 70 + r() * 40, h * 0.5, i % 2 ? '#14204a' : '#182654'); } P(c, 'M0 760Q500 700 1000 740T1920 730V1080H0Z', '#16352f'); P(c, 'M0 880Q600 830 1200 880T1920 860V1080H0Z', '#1d4238'); for (let i = 0; i < 260; i++) { const x = r() * W, y = 790 + r() * 290; ln(c, x, y, x + r() * 8 - 4, y - 14, '#2a5a48', 3); } [520, 1400].forEach((x) => { rr(c, x - 12, 130, 24, 690, 4, '#0a1030'); ln(c, x, 620, x + (x < 900 ? -130 : 130), 830, '#0a1030', 9); }); rr(c, 496, 120, 928, 540, 8, '#0a1030'); };
const draw = (c: C, t: number) => {
  const f = 0.93 + 0.035 * wave(t, 17) + 0.025 * wave(t, 29) + 0.02 * wave(t, 7); gl(c, 960, 390, 980, '#a8c0ff', 0.26 * f); rr(c, 516, 140, 888, 500, 4, mix('#8a94b8', '#fbfcff', f)); c.fillStyle = rg(c, 960, 390, 560, al('#ffffff', 0.5 * f), al('#ffffff', 0), al('#6a78a8', 0.35)); c.fillRect(516, 140, 888, 500); const px = 960, py = 962; c.globalCompositeOperation = 'lighter'; pl(c, [[px - 6, py - 40], [px + 6, py - 40], [1404, 140], [1404, 640], [516, 640], [516, 140]], lg(c, 0, py, 0, 140, al('#c8d8ff', 0.34 * f), al('#c8d8ff', 0.07 * f), al('#c8d8ff', 0))); for (let i = 0; i < 7; i++) { const k = fr(t * 3 + i * 0.37), x = lp(516, 1404, fr(i * 0.618 + 0.06 * wave(t, 1, i * 0.2))); pl(c, [[px, py - 40], [x - 26, 400], [x + 26, 400]], lg(c, 0, py, 0, 400, al('#e0e8ff', 0.16 * Math.sin(PI * k)), al('#e0e8ff', 0))); } c.globalCompositeOperation = 'source-over';
  for (let i = 0; i < 70; i++) { const r = mulberry32(i), v = r(), w = lp(20, 440, v), x = px + (r() - 0.5) * 2 * w + 26 * wave(t, 1, r()), y = lp(py - 60, 300, v) + 16 * wave(t, 2, r()); gl(c, x, y, 5 + r() * 6, '#dfe8ff', 0.5 * (0.5 + 0.5 * wave(t, 3, r()))); } const moth = (x: number, y: number, s: number, k: number) => at(c, x, y, 0.4 * Math.sin(k * 3 + TAU * t * 2), s, () => { const w = 0.3 + 0.7 * Math.abs(wave(t, 24, k * 0.3)); [-1, 1].forEach((d) => at(c, 0, 0, 0, [d * w, 1], () => { P(c, 'M0 -4C14 -24 36 -22 36 -6C34 8 14 8 0 4Z', '#e8dcc0'); P(c, 'M0 4C12 6 22 18 14 24C6 24 0 14 0 4Z', '#c8b898'); })); rr(c, -3, -8, 6, 22, 3, '#8a7a5a'); }); for (let i = 0; i < 5; i++) { const a = TAU * t * (i % 2 ? 2 : -2) + i * 1.3, v = 0.3 + i * 0.12; moth(px + Math.cos(a) * (60 + 190 * v) + 20 * wave(t, 5, i * 0.2), lp(py - 130, 380, v) + Math.sin(a) * 60, 0.8, i); }
  const sg = (u: number, k: number) => [lp(k ? 1412 : -30, k ? 1960 : 508, u), 150 + 100 * 4 * u * (1 - u) * 0.9 + (k ? -60 * u : -60 * (1 - u)) + 4 * wave(t, 2, u)]; [0, 1].forEach((k) => { cv(c, Array.from({length: 17}, (_, i) => sg(i / 16, k)), '#0a1030', 5); for (let i = 1; i < 8; i++) { const [x, y] = sg(i / 8, k), b = 0.7 + 0.3 * wave(t, 3, i * 0.37 + k * 0.5); gl(c, x, y + 16, 56, '#ffc45a', 0.6 * b); el(c, x, y + 16, 10, 13, mix('#b87a2a', '#fff0c0', b)); } });
  const bl2 = (x: number, y: number, w: number, a: string, b: string) => { pl(c, [[x - w, y], [x + w * 0.9, y - 16], [x + w * 1.1, y + 78], [x - w * 1.1, y + 96]], a); for (let i = 1; i < 6; i++) { const u = i / 6; ln(c, lp(x - w, x + w * 0.9, u), lp(y, y - 16, u), lp(x - w * 1.1, x + w * 1.1, u), lp(y + 96, y + 78, u), b, 9); } ln(c, x - w * 1.04, y + 36, x + w * 0.98, y + 20, b, 9); ln(c, x - w * 1.08, y + 66, x + w * 1.04, y + 50, b, 9); }; bl2(360, 880, 230, '#b8405a', '#e88a9a66'); bl2(1560, 880, 230, '#2f7a9a', '#8ad0e066'); [[260, 866, '#ffb84a'], [360, 856, '#e8dcc8'], [1470, 860, '#ff8a9a'], [1600, 850, '#ffd86a']].forEach(([x, y, q]) => { const X = x as number, Y = y as number; P(c, `M${X - 54} ${Y - 30}Q${X} ${Y - 46} ${X + 54} ${Y - 30}Q${X + 66} ${Y + 6} ${X + 54} ${Y + 40}Q${X} ${Y + 52} ${X - 54} ${Y + 40}Q${X - 66} ${Y + 6} ${X - 54} ${Y - 30}Z`, q as string, '#0a103033', 5); });
  [[470, 900], [1690, 890]].forEach(([x, y]) => { P(c, `M${x - 40} ${y - 40}H${x + 40}L${x + 30} ${y + 46}H${x - 30}Z`, '#ffffff'); for (let i = 0; i < 4; i++) pl(c, [[x - 40 + i * 20 + 2, y - 40], [x - 30 + i * 20, y - 40], [x - 23 + i * 15.5, y + 46], [x - 30 + i * 15, y + 46]], '#e84a4a'); for (let i = 0; i < 11; i++) el(c, x - 34 + (i * 29) % 70, y - 44 - (i * 17) % 26, 14, 12, i % 2 ? '#fff6d8' : '#ffe8a8'); }); rr(c, px - 76, py + 10, 152, 30, 6, '#6a4a34'); [-60, 60].forEach((d) => ln(c, px + d, py + 36, px + d * 1.2, 1076, '#6a4a34', 11)); rr(c, px - 64, py - 46, 128, 58, 12, '#3a3f58', '#5a6288', 4); el(c, px, py - 40, 22, 12, '#f4f8ff'); gl(c, px, py - 46, 110, '#dfe8ff', 0.9 * f); [-40, -24].forEach((d) => el(c, px + d, py - 6, 5, 5, '#8a94b8')); el(c, px + 42, py - 6, 5, 5, '#5aff8a');
};
export const C0716OutdoorCinema: React.FC = stage(bg, draw);
