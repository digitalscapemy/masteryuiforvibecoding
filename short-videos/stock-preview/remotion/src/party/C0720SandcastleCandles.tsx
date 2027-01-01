import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kek istana pasir berlilin di gigi air. */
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

const bg = (c: C) => { c.fillStyle = lg(c, 0, 0, 0, 480, '#7ad0f0', '#c8f0f8'); c.fillRect(0, 0, W, 500); el(c, 1560, 170, 76, 76, '#fffbe0'); gl(c, 1560, 170, 300, '#fffbe0', 0.5); [[360, 150, 1], [900, 90, 0.7]].forEach(([x, y, s]) => at(c, x, y, 0, s, () => { rr(c, -150, 0, 300, 50, 25, '#ffffffdd'); el(c, -40, 0, 64, 54, '#ffffffdd'); el(c, 50, 6, 50, 40, '#ffffffdd'); })); c.fillStyle = lg(c, 0, 430, 0, 720, '#1f9ac0', '#3fc8d8', '#8ae8e0'); c.fillRect(0, 430, W, 320); };
let SA: HTMLCanvasElement | null = null; const sand = (c: C) => { c.fillStyle = lg(c, 0, 660, 0, H, '#f0d09a', '#fbe2b0', '#e8c488'); P(c, 'M-20 760Q480 690 960 720T1940 730V1100H-20Z', lg(c, 0, 690, 0, H, '#e8c48c', '#fbe0ac', '#e6c084')); };
const draw = (c: C, t: number) => {
  for (let i = 0; i < 20; i++) { const y = 446 + i * 11, x = fr(i * 0.618 + t * (i % 2 ? 1 : -1)) * 2200 - 140; rr(c, x, y, 60 + (i % 5) * 40, 4, 2, '#ffffff66'); } sand(c); const s = 0.5 + 0.5 * wave(t, 2), wv = (o: number, q: string, e: number) => { const pts: string[] = []; for (let x = -20; x <= 1960; x += 60) pts.push(`${x} ${lp(706, 800, s) + 20 * Math.sin(x * 0.006 + 1) + 10 * Math.sin(x * 0.017 + o) - e + 34 * ((x - 960) / 960) ** 2}`); P(c, `M-20 600L${pts.join('L')}L1960 600Z`, q); }; wv(0, '#c89a5e66', -16); wv(0, '#ffffff', 0); wv(0, lg(c, 0, 640, 0, 800, '#5fd8dc', '#a8f0e8ee'), 12); for (let i = 0; i < 40; i++) { const x = (i / 39) * W, y = lp(706, 800, s) + 20 * Math.sin(x * 0.006 + 1) - 24 - (i * 37) % 40 + 34 * ((x - 960) / 960) ** 2; el(c, x, y, 6 + (i % 4) * 4, 3 + (i % 3) * 2, '#ffffffaa'); }
  const X = 960, Y = 980; sd(c, X + 110, Y + 20, 520, 60, 0.4, '#8a5a24'); const S = (x0: number, x1: number) => lg(c, x0, 0, x1, 0, '#b8823f', '#f0c682', '#ffe6b4', '#dca860', '#9a6a30'); const r = mulberry32(4); const tier = (w: number, y: number, h: number) => { const e = w * 0.16; P(c, `M${X - w} ${y - h}L${X - w - 14} ${y}A${w + 14} ${e} 0 0 0 ${X + w + 14} ${y}L${X + w} ${y - h}Z`, S(X - w, X + w)); el(c, X, y - h, w, e, lg(c, X - w, 0, X + w, 0, '#e8bc78', '#fff0c8', '#e0b06a')); for (let i = 0; i < 16; i++) { const q = PI * (i + 0.5) / 16, x = X + Math.cos(q) * w, yy = y - h + Math.sin(q) * e; rr(c, x - 15, yy - 24, 30 * Math.max(0.5, Math.sin(q)), 30, 3, S(x - 20, x + 20)); } for (let i = 0; i < 150 * w / 300; i++) { const q = r() * PI, x = X + Math.cos(q) * (w + 6), yy = y - h + Math.sin(q) * e + r() * (h - 10); el(c, x, yy, 1.5 + r() * 2.4, 1.5 + r() * 2, r() > 0.5 ? '#fff6dc' : '#9a6a30'); } }; tier(390, Y, 180); tier(276, Y - 176, 160); tier(168, Y - 332, 140); const sh = (x: number, y: number, q: string, a: number) => at(c, x, y, a, 1, () => { P(c, 'M-26 16Q-30 -14 0 -24Q30 -14 26 16Q0 28 -26 16Z', q, '#ffffff', 3); for (let i = -2; i < 3; i++) ln(c, i * 4, 18, i * 10, -14, '#ffffffbb', 3); }); [-280, -140, 0, 140, 280].forEach((d, i) => { const yy = Y - 86 + 46 * Math.sqrt(1 - (d / 400) ** 2); i % 2 ? sh(X + d, yy, '#ff9a8a', 0) : (star(c, X + d, yy, 34, 15, 5, 0.2, '#ff8a4a', '#ffc090', 4)); }); [-150, 0, 150].forEach((d, i) => sh(X + d, Y - 250 + 30 * Math.sqrt(1 - (d / 290) ** 2), ['#ffc0b0', '#ffffff', '#ffc0b0'][i], 0)); P(c, `M${X - 34} ${Y + 56}V${Y - 30}Q${X} ${Y - 72} ${X + 34} ${Y - 30}V${Y + 56}Z`, '#8a5a24');
  const cn = (x: number, y: number, q: string, k: number) => { const f = 1 + 0.16 * wave(t, 8, k * 0.3) + 0.08 * wave(t, 13, k * 0.7), w = 4 * wave(t, 4, k * 0.2); rr(c, x - 9, y - 92, 18, 92, 4, lg(c, x - 9, 0, x + 9, 0, mix(q, '#3a1a2a', 0.15), mix(q, '#ffffff', 0.4), q)); for (let i = 0; i < 4; i++) pl(c, [[x - 9, y - 70 + i * 22], [x + 9, y - 82 + i * 22], [x + 9, y - 74 + i * 22], [x - 9, y - 62 + i * 22]], '#ffffffcc'); ln(c, x, y - 92, x, y - 102, '#3a2a2a', 3); gl(c, x, y - 124, 90 * f, '#ffb84a', 0.6, false); P(c, `M${x - 11} ${y - 102}Q${x - 15} ${y - 124} ${x + w} ${y - 152 * f ** 0.3}Q${x + 15} ${y - 124} ${x + 11} ${y - 102}Q${x} ${y - 94} ${x - 11} ${y - 102}Z`, '#ff9a2a'); P(c, `M${x - 5} ${y - 103}Q${x - 7} ${y - 116} ${x + w * 0.5} ${y - 134}Q${x + 8} ${y - 116} ${x + 5} ${y - 103}Z`, '#fff3a8'); }; [-100, -50, 0, 50, 100].forEach((d, i) => cn(X + d, Y - 466 + 14 * Math.sqrt(1 - (d / 170) ** 2), ['#ff5a7a', '#3fb8e0', '#ffc82e', '#6ac85a', '#b07ae8'][i], i));
  at(c, 420, 950, -0.2, 1, () => { sd(c, 20, 10, 130, 20, 0.35, '#8a5a24'); P(c, 'M-90 -150H90L66 10H-66Z', lg(c, -90, 0, 90, 0, '#c82f4a', '#ff7a8a', '#d8384f')); el(c, 0, -150, 90, 20, '#a82038'); P(c, 'M-90 -150Q0 -270 90 -150', null, '#ffe07a', 9); star(c, 0, -70, 30, 13, 5, 0, '#ffe07a'); }); at(c, 1500, 980, 0.5, 1, () => { sd(c, 0, 14, 160, 16, 0.3, '#8a5a24'); rr(c, -160, -14, 190, 24, 12, '#3fb8e0'); P(c, 'M30 -34Q130 -40 140 0Q130 36 30 30Z', '#3fb8e0', '#8ae0f4', 4); });
};
export const C0720SandcastleCandles: React.FC = stage(bg, draw);
