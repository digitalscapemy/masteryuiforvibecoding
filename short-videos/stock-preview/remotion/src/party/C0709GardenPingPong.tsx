import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Bola pingpong melantun antara dua bet di laman kertas. */
type C = CanvasRenderingContext2D;
const fr = (x: number) => x - Math.floor(x);
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const rgb = (h: string) => { if (h[0] === 'r') return h.match(/[\d.]+/g)!.slice(0, 3).map(Number); const s = h.length < 6 ? h.replace(/[^#]/g, '$&$&') : h; const n = parseInt(s.slice(1, 7), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const al = (a: string, o: number) => `rgba(${rgb(a).join(',')},${cl(o).toFixed(3)})`;
type Ink = string | CanvasGradient | CanvasPattern | null;
const P = (c: C, d: string, f: Ink, s?: Ink, w = 3) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: Ink, s?: Ink, w = 3, a = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), a, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number, f: Ink, s?: Ink, lw = 3) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw; c.stroke(); } };
const pl = (c: C, pts: number[][], f: Ink, s?: Ink, w = 3, close = true) => { c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const at = (c: C, x: number, y: number, a: number, s: number | number[], f: () => void) => { c.save(); c.translate(x, y); if (a) c.rotate(a); if (typeof s === 'number') { if (s !== 1) c.scale(s, s); } else c.scale(s[0], s[1]); f(); c.restore(); };
const mk = (w: number, h: number) => { const e = document.createElement('canvas'); e.width = w; e.height = h; return [e, e.getContext('2d', {willReadFrequently: true})!] as const; };
/** Tekstur bintik pegun (kertas/kanvas/pasir). */
const nz = (c: C, o = 0.06, seed = 3, px = 2, x = 0, y = 0, w = W, h = H) => { const r = mulberry32(seed), [e, g] = mk(256, 256), d = g.createImageData(256, 256); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * r() * 255 * o; } g.putImageData(d, 0, 0); c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.scale(px / 2, px / 2); c.fillStyle = c.createPattern(e, 'repeat')!; c.fillRect(x * 2 / px, y * 2 / px, w * 2 / px, h * 2 / px); c.restore(); };
/** Bayang jatuh kertas. */
const dsh = (c: C, dx: number, dy: number, b: number, col: string, f: () => void) => { c.save(); c.shadowColor = col; c.shadowBlur = b * 2; c.shadowOffsetX = dx * 2; c.shadowOffsetY = dy * 2; f(); c.restore(); };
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

const LA = (c: C, f: (c: C) => void, d = 9) => dsh(c, 0, d, d * 1.6, '#0a3a2a66', () => f(c));
const bg = (c: C) => { c.fillStyle = '#bfe8e0'; c.fillRect(0, 0, W, H); LA(c, (c) => el(c, 1560, 210, 110, 110, '#fff3c0')); [[330, 200, 1], [980, 130, 0.8]].forEach(([x, y, s]) => LA(c, (c) => at(c, x, y, 0, s, () => P(c, 'M-150 40A50 50 0 0 1 -110 -40A80 80 0 0 1 30 -60A64 64 0 0 1 130 -20A34 34 0 0 1 150 40Z', '#ffffff')))); LA(c, (c) => P(c, 'M-20 560Q300 430 700 520T1400 490T1940 540V1100H-20Z', '#9ad0a0')); const tr = (x: number, y: number, s: number, a: string, b: string) => { LA(c, (c) => rr(c, x - 12 * s, y - 120 * s, 24 * s, 150 * s, 4, '#8a5a3a')); LA(c, (c) => el(c, x, y - 210 * s, 120 * s, 130 * s, a)); LA(c, (c) => el(c, x - 24 * s, y - 190 * s, 74 * s, 80 * s, b), 5); }; tr(180, 620, 1.1, '#5fae78', '#7ac48e'); tr(470, 590, 0.8, '#4a9a68', '#6ab884'); tr(1480, 590, 0.85, '#4a9a68', '#6ab884'); tr(1780, 640, 1.15, '#5fae78', '#7ac48e'); LA(c, (c) => P(c, 'M-20 680Q500 600 1000 660T1940 640V1100H-20Z', '#6cbf7a')); for (let i = 0; i < 24; i++) LA(c, (c) => { rr(c, i * 84 - 10, 600, 44, 120, [14, 14, 0, 0], '#fffaf0'); }, 4); LA(c, (c) => rr(c, -20, 640, W + 40, 18, 0, '#fffaf0'), 4); LA(c, (c) => P(c, 'M-20 760Q500 700 1000 740T1940 730V1100H-20Z', '#4fa868')); nz(c, 0.06, 3, 3); };
const draw = (c: C, t: number) => {
  const T = 760, sh = (f: () => void, d = 8) => { c.save(); c.globalAlpha = 0.22; c.translate(0, d); f(); c.restore(); }; [[470, 1], [1450, 1]].forEach(([x]) => { ln(c, x, T + 40, x - 20, 1040, '#1a4a3a', 22); ln(c, x + 60, T + 40, x + 80, 1040, '#1a4a3a', 22); }); pl(c, [[300, T + 26], [1620, T + 26], [1660, T + 74], [260, T + 74]], '#0a3a2a44'); pl(c, [[420, T - 60], [1500, T - 60], [1680, T + 40], [240, T + 40]], '#2f7a9a'); pl(c, [[240, T + 40], [1680, T + 40], [1680, T + 64], [240, T + 64]], '#1f5a78'); pl(c, [[432, T - 54], [1488, T - 54], [1656, T + 32], [264, T + 32]], null, '#ffffff', 7); ln(c, 348, T - 11, 1572, T - 11, '#ffffff', 5);
  const u = fr(t * 8), side = Math.floor(t * 8) % 2, d = side ? -1 : 1, XL = 400, XR = 1520, x0 = d > 0 ? XL : XR, x1 = d > 0 ? XR : XL, xb = lp(x0, x1, 0.7); let bx: number, by: number; if (u < 0.66) { const k = u / 0.66; bx = lp(x0, xb, k); by = lp(T - 210, T - 30, k) - 200 * 4 * k * (1 - k); } else { const k = (u - 0.66) / 0.34; bx = lp(xb, x1, k); by = lp(T - 30, T - 210, k) - 60 * 4 * k * (1 - k); }
  rr(c, 952, T - 150, 16, 170, 4, '#1a4a3a'); for (let i = 0; i < 2; i++) { pl(c, [[948 - 0, T - 140], [972, T - 158], [972, T - 42], [948, T + 20]], '#fffaf0cc'); } for (let i = 1; i < 6; i++) ln(c, 948, T - 140 + i * 26, 972, T - 158 + i * 20, '#9ac0b0', 2);
  [[XL - 46, 0, '#e8503f'], [XR + 46, 1, '#ffb83a']].forEach(([x, s, q]) => { const mine = s ? (side === 1 ? u : 1 + 1 - u - 1 + 0) : 0; void mine; const hit = s ? (d > 0 ? ss(0.8, 1, u) : 1 - ss(0, 0.35, u)) : (d < 0 ? ss(0.8, 1, u) : 1 - ss(0, 0.35, u)), X = (x as number) + (s ? -1 : 1) * hit * 34, a = (s ? -1 : 1) * (0.34 * hit - 0.14), Y = T - 200 + 10 * wave(t, 4, (s as number) * 0.5), B = () => { rr(c, -15, 76, 30, 110, 10, '#c88a52'); el(c, 0, 0, 86, 96, q as string); }; at(c, X, Y, a, [0.82, 1], () => { sh(B, 14); B(); P(c, 'M-52 74Q0 104 52 74L20 108H-20Z', '#c88a52'); el(c, -20, -24, 38, 46, '#ffffff22'); el(c, -26, -14, 7, 9, '#2a2a30'); el(c, 24, -14, 7, 9, '#2a2a30'); P(c, `M-20 16Q0 ${34 + 10 * hit} 20 16`, null, '#2a2a30', 6); }); });
  const gy = T - 10; el(c, bx, gy, 30 * (1 - (gy - by) / 700), 7, '#0a3a5a55'); for (let i = 5; i > 0; i--) { const uu = u - i * 0.03; if (uu < 0) continue; let X: number, Y: number; if (uu < 0.66) { const k = uu / 0.66; X = lp(x0, xb, k); Y = lp(T - 210, T - 30, k) - 800 * k * (1 - k); } else { const k = (uu - 0.66) / 0.34; X = lp(xb, x1, k); Y = lp(T - 30, T - 210, k) - 240 * k * (1 - k); } el(c, X, Y, 20 - i * 2, 20 - i * 2, al('#ffffff', 0.34 - i * 0.05)); } el(c, bx, by, 24, 24, '#ffffff'); el(c, bx + 5, by + 6, 17, 17, '#f0e8d8'); el(c, bx - 6, by - 7, 8, 7, '#ffffff'); const k = (u - 0.66) * 7; if (k > 0 && k < 1) el(c, xb, T - 10, 30 + 60 * k, (30 + 60 * k) * 0.22, null, al('#ffffff', 1 - k), 5);
  for (let i = 0; i < 9; i++) { const x = 120 + i * 210, y = 1010 + (i % 2) * 34, a = 0.1 * wave(t, 2, i * 0.13); at(c, x, y, a, 1, () => { ln(c, 0, 40, 0, -10, '#2f7a4a', 7); for (let j = 0; j < 6; j++) el(c, Math.cos(j * TAU / 6) * 17, -26 + Math.sin(j * TAU / 6) * 17, 13, 13, ['#ff8a9a', '#fff3c0', '#c0a0e8'][i % 3]); el(c, 0, -26, 10, 10, '#ffb83a'); }); }
};
export const C0709GardenPingPong: React.FC = stage(bg, draw);
