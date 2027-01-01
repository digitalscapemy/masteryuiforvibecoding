import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Bunga api mini meletup di atas cawan teh. */
type C = CanvasRenderingContext2D;
const PI = Math.PI;
const fr = (x: number) => x - Math.floor(x);
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const rgb = (h: string) => { if (h[0] === 'r') return h.match(/[\d.]+/g)!.slice(0, 3).map(Number); const s = h.length < 6 ? h.replace(/[^#]/g, '$&$&') : h; const n = parseInt(s.slice(1, 7), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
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
/** Lapisan kabur: dilukis pada 1/4 saiz, dikaburkan sekali, dibesarkan semula. Untuk lapisan pegun sahaja. */
const bl = (c: C, px: number, f: (c: C) => void) => { const [e, g] = mk(W / 2, H / 2), [e2, g2] = mk(W / 2, H / 2), m = c.getTransform(); g.setTransform(m.a / 4, m.b / 4, m.c / 4, m.d / 4, m.e / 4, m.f / 4); g.lineCap = g.lineJoin = 'round'; f(g); g2.filter = `blur(${px / 2}px)`; g2.drawImage(e, 0, 0); c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.imageSmoothingQuality = 'high'; c.drawImage(e2, 0, 0, W * 2, H * 2); c.restore(); };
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

const CX = 1260, CY = 760;
const bg = (c: C) => { c.fillStyle = lg(c, 0, 0, 0, 800, '#5f86b0', '#86abd0', '#b6d0e6'); c.fillRect(0, 0, W, H); gl(c, 300, 200, 700, '#dceaf8', 0.35, false); gl(c, 1260, 330, 620, '#2f5a8a', 0.5, false); c.fillStyle = lg(c, 0, 800, 0, H, '#dfeaf4', '#b9cee2'); c.fillRect(0, 800, W, 280); bl(c, 22, (c) => { el(c, CX - 40, 935, 430, 66, '#4a6a8f88'); }); el(c, CX, 912, 360, 72, lg(c, CX - 360, 0, CX + 360, 0, '#c8d8ea', '#ffffff', '#ffffff', '#b4c8de')); el(c, CX, 904, 346, 66, lg(c, 0, 840, 0, 970, '#e4edf6', '#ffffff')); el(c, CX, 904, 322, 58, null, '#e8c068', 5); el(c, CX, 908, 190, 30, '#9ab4d066'); for (let i = 0; i < 18; i++) { const a = i * TAU / 18; at(c, CX + Math.cos(a) * 270, 905 + Math.sin(a) * 46, 0, [1, 0.5], () => star(c, 0, 0, 15, 7, 5, i, '#7fa6d0')); }
  at(c, CX - 300, 940, -0.1, 1, () => { el(c, 0, 0, 62, 20, lg(c, -60, 0, 60, 0, '#f6e0a0', '#c89a3c')); el(c, -4, -3, 46, 12, '#a87a24'); rr(c, 54, -6, 220, 12, 6, lg(c, 0, -6, 0, 6, '#ffeeb8', '#b8862c')); }); };
const draw = (c: C, t: number) => {
  const F: [number, number, number, number, string[]][] = [[1260, 380, 170, 0, ['#ffd25a', '#fff2c0']], [1010, 300, 130, 0.22, ['#ff8fb0', '#ffe0e8']], [1520, 290, 140, 0.44, ['#8ff0e0', '#ffffff']], [1160, 180, 110, 0.64, ['#ffffff', '#ffd25a']], [1400, 480, 90, 0.82, ['#ffb06a', '#fff0d0']]];
  F.forEach(([x, y, R, o, q], k) => { const u0 = fr(t * 2 - o), lf = 0.16; if (u0 < lf) { const v = u0 / lf; for (let j = 0; j < 9; j++) { const w = Math.max(0, v - j * 0.05), X = lp(CX, x, w), Y = lp(CY - 70, y, 1 - (1 - w) ** 1.8); el(c, X, Y, 6 - j * 0.6, 6 - j * 0.6, al(q[0], 1 - j / 9)); } return; } const u = (u0 - lf) / 0.8; if (u > 1) return; const e = 1 - (1 - u) ** 3.2, fd = (1 - ss(0.5, 1, u)) * ss(0, 0.03, u); gl(c, x, y, R * 1.3, q[0], fd * 0.5, false); for (let L = 0; L < 3; L++) for (let i = 0; i < 16; i++) { const a = i * TAU / 16 + L * 0.2 + k, d = R * e * (0.4 + L * 0.3), X = x + Math.cos(a) * d, Y = y + Math.sin(a) * d + 34 * u * u; ln(c, x + Math.cos(a) * d * 0.72, y + Math.sin(a) * d * 0.72 + 26 * u * u, X, Y, al(q[L % 2], fd * 0.9), 3.4); if (L === 2) star(c, X, Y, 9 * (1 - u * 0.5), 4, 5, a, al('#ffffff', fd)); else el(c, X, Y, 4, 4, al('#ffffff', fd)); } });
  for (let i = 0; i < 3; i++) { const p: number[][] = []; for (let j = 0; j <= 20; j++) { const u = j / 20; p.push([CX - 70 + i * 70 + Math.sin(u * 7 - TAU * 2 * t + i * 2) * 46 * u, CY - 60 - u * 360]); } for (let j = 0; j < 19; j++) ln(c, p[j][0], p[j][1], p[j + 1][0], p[j + 1][1], al('#ffffff', 0.26 * Math.sin(PI * j / 20)), 26 + j * 1.4); }
  const S = lg(c, CX - 220, 0, CX + 220, 0, '#b8cce2', '#ffffff', '#f4f8fc', '#a8c0da'); P(c, `M${CX + 190} ${CY - 20}C${CX + 330} ${CY - 50} ${CX + 340} ${CY + 90} ${CX + 150} ${CY + 80}`, null, '#a8c0da', 30); P(c, `M${CX + 190} ${CY - 22}C${CX + 326} ${CY - 50} ${CX + 334} ${CY + 86} ${CX + 150} ${CY + 76}`, null, '#ffffff', 20); P(c, `M${CX - 220} ${CY - 60}C${CX - 216} ${CY + 60} ${CX - 130} ${CY + 140} ${CX - 80} ${CY + 148}H${CX + 80}C${CX + 130} ${CY + 140} ${CX + 216} ${CY + 60} ${CX + 220} ${CY - 60}Z`, S); for (let i = 0; i < 7; i++) { const a = -0.9 + i * 0.3, x = CX + Math.sin(a) * 190; at(c, x, CY + 20 + Math.cos(a) * 18, 0, [Math.cos(a), 1], () => { star(c, 0, 0, 26, 11, 8, 0, '#7fa6d0'); el(c, 0, 0, 7, 7, '#e8c068'); }); } P(c, `M${CX - 206} ${CY + 2}Q${CX} ${CY + 62} ${CX + 206} ${CY + 2}`, null, '#e8c068', 5); el(c, CX, CY - 60, 222, 46, lg(c, CX - 220, 0, CX + 220, 0, '#dbe6f2', '#ffffff', '#c8d8ea'), '#e8c068', 5); el(c, CX, CY - 56, 200, 37, rg(c, CX, CY - 50, 200, '#d98a3a', '#b8642a', '#8a4418')); const r = fr(t * 4); el(c, CX, CY - 54, 150 * r, 26 * r, null, al('#ffe0b0', 0.6 * (1 - r)), 3); el(c, CX - 70, CY - 66, 46, 7, '#ffffff55'); gl(c, CX, CY - 56, 170, '#ffd27a', 0.35 + 0.1 * wave(t, 4));
};
export const C0673TeacupBursts: React.FC = stage(bg, draw);
