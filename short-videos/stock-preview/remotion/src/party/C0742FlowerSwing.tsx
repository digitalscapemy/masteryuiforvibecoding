import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Buaian berbunga berayun di bawah pokok ceri. */
type C = CanvasRenderingContext2D;
const PI = Math.PI;
const fr = (x: number) => x - Math.floor(x);
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const rgb = (h: string) => { if (h[0] === 'r') return h.match(/[\d.]+/g)!.slice(0, 3).map(Number); const s = h.length < 6 ? h.replace(/[^#]/g, '$&$&') : h; const n = parseInt(s.slice(1, 7), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const al = (a: string, o: number) => `rgba(${rgb(a).join(',')},${cl(o).toFixed(3)})`;
type Ink = string | CanvasGradient | CanvasPattern | null;
const P = (c: C, d: string, f: Ink, s?: Ink, w = 3) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: Ink, s?: Ink, w = 3, a = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), a, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number, f: Ink, s?: Ink, lw = 3) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw; c.stroke(); } };
const at = (c: C, x: number, y: number, a: number, s: number | number[], f: () => void) => { c.save(); c.translate(x, y); if (a) c.rotate(a); if (typeof s === 'number') { if (s !== 1) c.scale(s, s); } else c.scale(s[0], s[1]); f(); c.restore(); };
const mk = (w: number, h: number) => { const e = document.createElement('canvas'); e.width = w; e.height = h; return [e, e.getContext('2d', {willReadFrequently: true})!] as const; };
/** Tekstur bintik pegun (kertas/kanvas/pasir). */
const nz = (c: C, o = 0.06, seed = 3, px = 2, x = 0, y = 0, w = W, h = H) => { const r = mulberry32(seed), [e, g] = mk(256, 256), d = g.createImageData(256, 256); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * r() * 255 * o; } g.putImageData(d, 0, 0); c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.scale(px / 2, px / 2); c.fillStyle = c.createPattern(e, 'repeat')!; c.fillRect(x * 2 / px, y * 2 / px, w * 2 / px, h * 2 / px); c.restore(); };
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

const wsh = (c: C, x: number, y: number, rx: number, ry: number, q: string, s: number, o = 0.1) => { for (let k = 0; k < 4; k++) { const r = mulberry32(s * 7 + k); blob(c, Array.from({length: 11}, (_, i) => { const a = i * TAU / 11, d = 0.7 + r() * 0.5; return [x + Math.cos(a) * rx * d, y + Math.sin(a) * ry * d]; }), al(q, o)); } };
const bg = (c: C) => { c.fillStyle = '#fdfaf4'; c.fillRect(0, 0, W, H); wsh(c, 500, 240, 620, 240, '#c8e4ee', 1, 0.16); wsh(c, 1400, 300, 620, 300, '#fbdce4', 2, 0.16); wsh(c, 900, 760, 900, 170, '#cfe4b8', 3, 0.16); wsh(c, 400, 940, 700, 190, '#b4d69a', 4, 0.17); wsh(c, 1500, 960, 760, 180, '#a8cc90', 5, 0.17); wsh(c, 1280, 900, 320, 46, '#7aa070', 6, 0.14); const r = mulberry32(3); for (let i = 0; i < 70; i++) { const x = r() * W, y = 850 + r() * 220; ln(c, x, y, x + r() * 12 - 6, y - 24 - r() * 30, al('#7ab068', 0.5), 4); if (i % 3 === 0) for (let k = 0; k < 5; k++) el(c, x + Math.cos(k * 1.26) * 7, y - 46 + Math.sin(k * 1.26) * 7, 7, 7, al(['#f4a0b8', '#fff0a8', '#ffffff'][i % 9 / 3 | 0], 0.8)); } P(c, 'M1960 1000C1800 960 1790 700 1760 520C1740 380 1660 260 1500 190C1350 130 1100 130 960 170C1120 90 1380 80 1540 140C1620 100 1660 40 1670 -40H1800C1790 120 1830 200 1960 260Z', '#9a7468'); for (let k = 0; k < 3; k++) { const q = mulberry32(k + 20); blob(c, Array.from({length: 9}, (_, i) => [1840 + Math.cos(i * 0.7) * (90 + q() * 50), 600 + Math.sin(i * 0.7) * (380 + q() * 60)]), al('#6a4a48', 0.1)); } P(c, 'M1540 142C1400 90 1160 92 980 166M1770 520C1750 400 1700 300 1600 230', null, '#c8a090', 7); P(c, 'M1300 120Q1220 50 1120 30M1480 150Q1420 40 1440 -30', null, '#9a7468', 14); nz(c, 0.1, 4, 4); };
const draw = (c: C, t: number) => {
  const cl5 = (x: number, y: number, s: number, k: number, o = 0.72) => { for (let i = 0; i < 5; i++) { const a = i * TAU / 5 + k; el(c, x + Math.cos(a) * 12 * s, y + Math.sin(a) * 12 * s, 12 * s, 9.5 * s, al(['#f8b4c8', '#fcd0dc', '#f090ac', '#ffffff'][k % 4], o), null, 0, a); } el(c, x, y, 4.5 * s, 4.5 * s, '#e0607a'); }; for (let i = 0; i < 250; i++) { const r = mulberry32(i), u = r(), x = lp(880, 1940, u), y = 30 + 150 * Math.sin(u * 2.6 + 0.3) * 0.5 + (r() - 0.5) * 230, s = 1 + r() * 0.9; cl5(x + 7 * wave(t, 1, u), y + 4 * wave(t, 2, r()), s, i); } const a = 0.25 * wave(t, 2), L = 620, px = 1260, py = 126; [-1, 1].forEach((k) => { at(c, px + k * 100, py, a, 1, () => { ln(c, 0, 0, 0, L, '#b89070', 9); ln(c, -2, 0, -2, L, '#e0c0a0', 3); for (let i = 0; i < 40; i++) { const r = mulberry32(i + k * 50 + 100), y = 30 + i * 14.6, s = 7 * Math.sin(i * 0.9); if (i % 2) at(c, s, y, r() * 6, 1, () => P(c, 'M0 0C10 -14 32 -14 42 0C30 10 12 10 0 0Z', al('#7aac6a', 0.8))); else cl5(s * 1.4, y, 0.95 + r() * 0.7, i + 1, 0.85); } }); }); const sx = px + Math.sin(-a) * L, sy = py + Math.cos(a) * L; at(c, sx, sy, a * 0.5, 1, () => { rr(c, -156, 6, 312, 24, 7, '#a87a5a'); rr(c, -156, 0, 312, 20, 7, '#d8a880'); for (let i = 0; i < 6; i++) P(c, `M${-140 + i * 48} 9q20 -6 40 0`, null, '#b0805e', 3); for (let i = 0; i < 22; i++) { const r = mulberry32(i + 300), x = -146 + i * 14; if (i % 3 === 0) at(c, x, 24, 1 + r(), 1, () => P(c, 'M0 0C12 -16 38 -16 50 0C36 12 14 12 0 0Z', al('#7aac6a', 0.85))); else cl5(x, 26 + r() * 20, 1 + r() * 0.6, i, 0.88); } }); el(c, sx, 916, 160 - Math.abs(a) * 120, 15, '#5a7a5030');
  for (let i = 0; i < 60; i++) { const u = fr(t * (1 + (i % 2)) + i * 0.618), x = 300 + fr(i * 0.377) * 1600 - u * 360 + 50 * Math.sin(u * 8 + i), y = 60 + u * 980; at(c, x, y, i + u * 9, [1, 0.45 + 0.5 * Math.sin(u * 18 + i)], () => { c.globalAlpha = Math.min(1, Math.sin(PI * u) * 2) * 0.85; P(c, 'M0 -13C12 -10 13 8 0 14C-13 8 -12 -10 0 -13Z', i % 3 ? '#f8b4c8' : '#fcd8e2'); c.globalAlpha = 1; }); }
};
export const C0742FlowerSwing: React.FC = stage(bg, draw);
