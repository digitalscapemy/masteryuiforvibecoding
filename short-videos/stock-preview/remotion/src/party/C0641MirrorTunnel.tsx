import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Terowong heksagon bercermin dengan gelang cahaya bergerak ke depan. */
type C = CanvasRenderingContext2D;
const PI = Math.PI;
const fr = (x: number) => x - Math.floor(x);
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const rgb = (h: string) => { if (h[0] === 'r') return h.match(/[\d.]+/g)!.slice(0, 3).map(Number); const s = h.length < 6 ? h.replace(/[^#]/g, '$&$&') : h; const n = parseInt(s.slice(1, 7), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const mix = (a: string, b: string, k: number, o = 1) => { const p = rgb(a), q = rgb(b); k = cl(k); return `rgba(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join(',')},${o})`; };
const al = (a: string, o: number) => `rgba(${rgb(a).join(',')},${cl(o).toFixed(3)})`;
const rg = (c: C, x: number, y: number, r: number, ...s: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => g.addColorStop(i / (s.length - 1), v)); return g; };
type Ink = string | CanvasGradient | CanvasPattern | null;
const P = (c: C, d: string, f: Ink, s?: Ink, w = 3) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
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

const draw = (c: C, t: number) => {
  c.fillStyle = '#01030c'; c.fillRect(0, 0, W, H); const M = 30, cx = 960 + 60 * wave(t, 1), cy = 540 + 34 * wave(t, 1, 0.25), sides = 6, z = (i: number) => 1900 / (i + 0.25), tw = (i: number) => 0.05 * i + 0.4 * wave(t, 1), fo = (i: number) => Math.min(1, i / M);
  const pt = (i: number, k: number) => { const r = z(i), a = tw(i) + k * TAU / sides, d = 1 - 1 / (1 + i * 0.4); return [lp(960, cx, d) + Math.cos(a) * r, lp(540, cy, d) + Math.sin(a) * r]; };
  const ph = fr(t * 15), off = Math.floor(t * 15); for (let i = M; i >= 0; i--) { const a = i - ph, b = i + 1 - ph; if (b < -0.1) continue; const A = Math.max(-0.15, a), id = i + off, br = Math.pow(0.5 + 0.5 * Math.cos(TAU * id / 5), 2), fog = Math.exp(-i * 0.05); for (let k = 0; k < sides; k++) { const q = [pt(A, k), pt(A, k + 1), pt(b, k + 1), pt(b, k)], s = 0.5 + 0.5 * Math.cos(k * TAU / 6 + tw(i) - 1.1), on = (id + k) % 5 === 0; pl(c, q, mix('#020616', on ? '#2b7bff' : '#123a8f', cl((0.16 + 0.5 * s + 0.35 * br) * fog * (on ? 1.3 : 0.75))), al('#6fb4ff', 0.25 * fog), 1.5); const m0 = [lp(q[0][0], q[1][0], 0.2), lp(q[0][1], q[1][1], 0.2)], m1 = [lp(q[3][0], q[2][0], 0.2), lp(q[3][1], q[2][1], 0.2)], m2 = [lp(q[3][0], q[2][0], 0.38), lp(q[3][1], q[2][1], 0.38)], m3 = [lp(q[0][0], q[1][0], 0.38), lp(q[0][1], q[1][1], 0.38)]; pl(c, [m0, m1, m2, m3], al('#cfe6ff', 0.13 * s * fog)); }
    const ring = Array.from({length: sides}, (_, k) => pt(A, k)), bb = [1, 0.3, 0.75, 0.25, 0.55][id % 5], w = Math.min(80, 74 / (A + 0.5)); c.globalCompositeOperation = 'lighter'; const o = bb * fog * ss(-0.2, 0.8, a); pl(c, ring, null, al('#2b7bff', o * 0.28), w * 2.6); pl(c, ring, null, al('#6fc0ff', o * 0.6), w * 1); pl(c, ring, null, al('#ffffff', o), w * 0.34); c.globalCompositeOperation = 'source-over'; }
  gl(c, cx, cy, 260, '#4a9bff', 0.8 + 0.15 * wave(t, 15)); gl(c, cx, cy, 110, '#ffffff', 0.8); for (let i = 0; i < 60; i++) { const u = fr(t * 3 + i * 0.7548), a = i * 2.4 + Math.sin(i * 7) * 2, r = 40 + 1200 * u * u * u, x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r, r2 = r * 0.93; c.globalAlpha = Math.sin(PI * u); ln(c, x, y, cx + Math.cos(a) * r2, cy + Math.sin(a) * r2, '#dff0ff', 1 + 3 * u); } c.globalAlpha = 1; void fo;
};
export const C0641MirrorTunnel: React.FC = stage(null, draw);
