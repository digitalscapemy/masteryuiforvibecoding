import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Percik dilipat dalam simetri kaleidoskop. */
type C = CanvasRenderingContext2D;
const PI = Math.PI;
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
const vg = (c: C, o = 0.35, col = '#000000') => { const g = c.createRadialGradient(W / 2, H * 0.48, H * 0.42, W / 2, H / 2, W * 0.66); g.addColorStop(0, al(col, 0)); g.addColorStop(1, al(col, o)); c.fillStyle = g; c.fillRect(0, 0, W, H); };
const star = (c: C, x: number, y: number, R: number, r: number, n: number, a: number, f: Ink, s?: Ink, w = 3) => pl(c, Array.from({length: n * 2}, (_, i) => { const q = a + (i * Math.PI) / n - Math.PI / 2, k = i % 2 ? r : R; return [x + Math.cos(q) * k, y + Math.sin(q) * k]; }), f, s, w);
/** Letupan bunga api: u = umur 0..1, zarah balistik dengan seretan + ekor. */
const burst = (c: C, x: number, y: number, R: number, u: number, n: number, seed: number, cols: string[], o: {g?: number; w?: number; tail?: number; flat?: number; shell?: number; glit?: number} = {}) => {
  if (u <= 0 || u >= 1) return;
  const {g = 0.35, w = 3, tail = 0.12, flat = 1, shell = 0.25, glit = 0} = o, r = mulberry32(seed), pos = (k: number) => 1 - Math.exp(-3.4 * k), fade = ss(0, 0.03, u) * (1 - ss(0.5, 1, u));
  if (u < 0.16) gl(c, x, y, R * 0.75, cols[0], (1 - u / 0.16) * 0.75);
  c.save(); c.globalCompositeOperation = 'lighter'; c.lineCap = 'round';
  for (let i = 0; i < n; i++) {
    const z = 1 - 2 * ((i + 0.5) / n), a = i * 2.39996 + r() * 0.35, q = Math.sqrt(1 - z * z), v = R * (1 - shell * r()), dx = Math.cos(a) * q * v, dy = (flat === 1 ? z : z * flat) * v, tw = glit ? 0.45 + 0.55 * Math.sin(u * 90 * glit + i * 7) : 1, k = Math.max(0, u - tail * (0.5 + u)), e0 = pos(k), e1 = pos(u);
    const col = cols[i % cols.length], X = x + dx * e1, Y = y + dy * e1 + g * R * u * u, X0 = x + dx * e0, Y0 = y + dy * e0 + g * R * k * k;
    c.globalAlpha = cl(fade * 0.55 * tw); c.strokeStyle = col; c.lineWidth = w * (1 - u * 0.45); c.beginPath(); c.moveTo(X0, Y0); c.lineTo(X, Y); c.stroke();
    c.globalAlpha = cl(fade * tw); c.fillStyle = mix(col, '#ffffff', 0.55); c.beginPath(); c.arc(X, Y, w * 0.72, 0, TAU); c.fill();
  }
  c.restore();
};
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

let T0: readonly [HTMLCanvasElement, C] | null = null;
const draw = (c: C, t: number) => {
  const S = 620; T0 = T0 ?? mk(S * 2, S * 2); const g = T0[1]; g.setTransform(2, 0, 0, 2, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.lineCap = 'round'; g.fillStyle = '#10041e'; g.fillRect(0, 0, S, S); const hw = Math.tan(PI / 12);
  const Q = [['#ff2fa0', '#ffb0e0'], ['#ffc23a', '#fff0b0'], ['#3f8aff', '#b0e0ff'], ['#b04aff', '#ffd0ff']]; for (let k = 0; k < 9; k++) { const u = fr(t * 2 + k / 9), d = 60 + 560 * fr(k * 0.618), sx = d, sy = d * hw * (0.1 + 0.8 * fr(k * 0.377)) * (0.6 + 0.4 * wave(t, 1, k * 0.2)); burst(g, sx, sy, 90 + d * 0.34, u, 60, k + 3, Q[k % 4], {w: 4, tail: 0.24, g: 0, shell: 0.2}); }
  for (let i = 0; i < 7; i++) { const d = 90 + i * 88 + 30 * wave(t, 1, i * 0.17), y = d * hw * (0.5 + 0.4 * wave(t, 2, i * 0.23)), q = Q[i % 4]; at(g, d, y, TAU * t * (i % 2 ? 1 : -1) * 1 + i, 1, () => { star(g, 0, 0, 34, 14, 6, 0, al(q[0], 0.85), q[1], 3); el(g, 0, 0, 8, 8, '#ffffff'); }); gl(g, d, y, 80, q[0], 0.5); } for (let i = 0; i < 6; i++) { const r0 = fr(t * 2 + i / 6) * 640; g.beginPath(); g.arc(0, 0, r0, 0, PI / 11); g.strokeStyle = al(Q[i % 4][1], 0.5 * Math.sin(PI * r0 / 640)); g.lineWidth = 5; g.stroke(); }
  c.fillStyle = '#10041e'; c.fillRect(0, 0, W, H); c.save(); c.translate(960, 540); c.rotate(TAU * t / 12 * 2); c.scale(1.85, 1.85); for (let i = 0; i < 24; i++) { c.save(); c.rotate(Math.ceil(i / 2) * TAU / 12 * 1); if (i % 2) c.scale(1, -1); c.beginPath(); c.moveTo(-3, -1.5); c.lineTo(S, -1.5); c.lineTo(S, S * hw + 2); c.lineTo(-3, 1.5); c.closePath(); c.clip(); c.drawImage(T0[0], 0, 0, S, S); c.restore(); } c.restore(); gl(c, 960, 540, 190 + 20 * wave(t, 4), '#ffe0f0', 0.9); for (let i = 0; i < 12; i++) { const a = i * TAU / 12 + TAU * t / 12 * 2; star(c, 960 + Math.cos(a) * 46, 540 + Math.sin(a) * 46, 20, 8, 4, a, '#ffffff'); } vg(c, 0.45);
};
export const C0698KaleidoSparks: React.FC = stage(null, draw);
