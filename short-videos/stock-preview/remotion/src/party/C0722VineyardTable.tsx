import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Meja panjang di ladang anggur, sapuan impresionis. */
type C = CanvasRenderingContext2D;
const PI = Math.PI;
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const rgb = (h: string) => { if (h[0] === 'r') return h.match(/[\d.]+/g)!.slice(0, 3).map(Number); const s = h.length < 6 ? h.replace(/[^#]/g, '$&$&') : h; const n = parseInt(s.slice(1, 7), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const al = (a: string, o: number) => `rgba(${rgb(a).join(',')},${cl(o).toFixed(3)})`;
const rg = (c: C, x: number, y: number, r: number, ...s: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => g.addColorStop(i / (s.length - 1), v)); return g; };
type Ink = string | CanvasGradient | CanvasPattern | null;
const P = (c: C, d: string, f: Ink, s?: Ink, w = 3) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: Ink, s?: Ink, w = 3, a = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), a, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number, f: Ink, s?: Ink, lw = 3) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw; c.stroke(); } };
const pl = (c: C, pts: number[][], f: Ink, s?: Ink, w = 3, close = true) => { c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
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

const ST: [number, number, number, number, string, number, number][] = (() => { const r = mulberry32(5), o: [number, number, number, number, string, number, number][] = []; const pk = (a: string[]) => a[Math.floor(r() * a.length)]; for (let i = 0; i < 900; i++) { const x = r() * W, y = r() * 520, d = Math.hypot(x - 1420, (y - 400) * 1.3); o.push([x, y, 40 + r() * 60, Math.atan2(y - 400, x - 1420) + PI / 2, d < 90 ? '#fffbe0' : d < 260 ? pk(['#ffe9a0', '#ffdc8a', '#fff0b8']) : d < 620 ? pk(['#ffc87a', '#ffb870', '#f8d090', '#f4a878']) : pk(['#a8b8d8', '#c8b8d0', '#8aa4cc', '#e0c0c0', '#f0c8a8']), 11 + r() * 11, r()]); } for (let i = 0; i < 260; i++) { const x = r() * W, y = 470 + r() * 90; o.push([x, y, 46 + r() * 50, -0.1 + r() * 0.2, pk(['#7a8ab0', '#8a7aa8', '#9a98a8', '#a8a088']), 12 + r() * 8, r()]); } return o; })();
const VP = [1180, 520];
const draw = (c: C, t: number) => {
  c.fillStyle = '#e8c890'; c.fillRect(0, 0, W, H); ST.forEach(([x, y, L, a, q, w, p]) => { const b = a + 0.1 * wave(t, 1, p), dx = Math.cos(b) * L / 2, dy = Math.sin(b) * L / 2; ln(c, x - dx, y - dy, x + dx, y + dy, q, w); }); const ray = (x0: number, u: number) => [lp(VP[0], x0, u), lp(VP[1], 1120, u)];
  for (let i = 0; i < 700; i++) { const r = mulberry32(i), u = 0.04 + 0.96 * Math.sqrt(r()), k = -2600 + r() * 7600, p = ray(k, u); ln(c, p[0] - 30 * u, p[1], p[0] + 34 * u, p[1] + 5 * u, ['#c8984a', '#d8b05a', '#a8883a', '#e0c070', '#b87a48'][i % 5], 6 + 13 * u); } for (let R = -5; R < 9; R++) { const k = -2000 + R * 780 + (R >= 3 ? 560 : 0); for (let i = 0; i < 74; i++) { const r = mulberry32(i + R * 100 + 900), u = 0.05 + (i / 74) ** 1.3 * 1.0, p = ray(k, u), h = 250 * u; if (p[0] < -200 || p[0] > W + 200) continue; for (let j = 0; j < 5; j++) { const s = 7 * wave(t, 2, r() + u) * u, X = p[0] + (r() - 0.5) * 150 * u + s, Y = p[1] - r() * h, a = r() * PI; ln(c, X - Math.cos(a) * 24 * u, Y - Math.sin(a) * 15 * u, X + Math.cos(a) * 24 * u, Y + Math.sin(a) * 15 * u, ['#5a7a34', '#7a9a3e', '#a8b04a', '#d8b848', '#3f6030', '#c89038'][(i + j * 2) % 6], 5 + 15 * u); } if (i % 5 === 0) for (let j = 0; j < 7; j++) el(c, p[0] + ((j % 3) - 1) * 11 * u, p[1] - h * 0.4 + Math.floor(j / 3) * 13 * u, 7.5 * u, 7.5 * u, j % 2 ? '#5a3a7a' : '#7a5a9a'); } }
  const T = (v: number, u: number, h = 0) => { const a = ray(lp(700, 1380, v), u); return [a[0], a[1] - h * u]; }; const fl = (u: number) => 15 * wave(t, 3, u * 1.3); pl(c, [T(0, 0.14, 190), T(1, 0.14, 190), T(1, 0.9, 190), T(0, 0.9, 190)], '#fffaf0'); const side: number[][] = []; for (let i = 0; i <= 16; i++) { const u = lp(0.14, 0.9, i / 16), p = T(0, u, 190); side.push([p[0] - 14 * u + fl(u) * u, p[1] + (110 + 10 * Math.sin(i * 1.3)) * u]); } pl(c, [T(0, 0.14, 190), T(0, 0.9, 190), ...side.reverse()], '#e8dcd0'); const A = T(0, 0.9, 190), B = T(1, 0.9, 190); const ft: number[][] = []; for (let i = 0; i <= 14; i++) { const u = i / 14; ft.push([lp(A[0] - 10, B[0] + 10, u) + 10 * wave(t, 3, u), A[1] + 130 + 12 * Math.sin(u * 15 + TAU * t * 2)]); } pl(c, [A, B, ...ft.reverse()], '#f4e8dc'); for (let i = 0; i < 60; i++) { const r = mulberry32(i + 50), u = r(), x = lp(A[0], B[0], u), y = A[1] + 10 + r() * 100; ln(c, x, y, x + 8 * wave(t, 3, u), y + 34, ['#ffffff', '#d8c8c8', '#c8b8d0', '#fff0d8'][i % 4], 9); } for (let i = 0; i < 90; i++) { const r = mulberry32(i + 150), u = lp(0.16, 0.88, r()), p = T(r(), u, 190); ln(c, p[0] - 22 * u, p[1], p[0] + 22 * u, p[1] + 2, ['#ffffff', '#fff0d0', '#f0e0e0', '#e0d8e8'][i % 4], 9 * u + 2); }
  for (let i = 0; i < 9; i++) { const u = 0.19 + 0.66 * (i / 8) ** 1.5; [0.16, 0.84].forEach((v) => { const p = T(v, u, 190); el(c, p[0], p[1], 50 * u, 15 * u, '#ffffff', '#c8b8c8', 3 * u); const g = [p[0] + (v < 0.5 ? 50 : -50) * u, p[1] - 6 * u]; ln(c, g[0], g[1], g[0], g[1] - 30 * u, '#f4f0f8', 4 * u); el(c, g[0], g[1] - 52 * u, 15 * u, 25 * u, '#f4f0f8aa'); el(c, g[0], g[1] - 44 * u, 12 * u, 16 * u, i % 2 ? '#8a2a4a' : '#f0c860'); }); const m = T(0.5, u, 190); if (i % 2) { for (let j = 0; j < 9; j++) { const r = mulberry32(j + i * 10); el(c, m[0] + (r() - 0.5) * 90 * u, m[1] - r() * 64 * u, 15 * u, 12 * u, ['#e88a7a', '#f4c8a0', '#ffffff', '#7a9a4a'][j % 4]); } } else { rr(c, m[0] - 7 * u, m[1] - 76 * u, 14 * u, 76 * u, 2, '#fff8e8'); gl(c, m[0], m[1] - 90 * u, 74 * u, '#ffc45a', 0.7); el(c, m[0], m[1] - 90 * u, 5 * u, 13 * u * (1 + 0.12 * wave(t, 9, i * 0.3)), '#ffd86a'); } } c.fillStyle = rg(c, 1420, 400, 900, '#ffe9a844', '#ffe9a800'); c.fillRect(0, 0, W, H);
};
export const C0722VineyardTable: React.FC = stage(null, draw);
