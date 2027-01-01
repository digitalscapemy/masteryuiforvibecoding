import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Kemuncak bunga api memenuhi langit teluk. */
type C = CanvasRenderingContext2D;
const PI = Math.PI;
const fr = (x: number) => x - Math.floor(x);
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const rgb = (h: string) => { if (h[0] === 'r') return h.match(/[\d.]+/g)!.slice(0, 3).map(Number); const s = h.length < 6 ? h.replace(/[^#]/g, '$&$&') : h; const n = parseInt(s.slice(1, 7), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const mix = (a: string, b: string, k: number, o = 1) => { const p = rgb(a), q = rgb(b); k = cl(k); return `rgba(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join(',')},${o})`; };
const al = (a: string, o: number) => `rgba(${rgb(a).join(',')},${cl(o).toFixed(3)})`;
const lg = (c: C, x0: number, y0: number, x1: number, y1: number, ...s: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => g.addColorStop(i / (s.length - 1), v)); return g; };
const rg = (c: C, x: number, y: number, r: number, ...s: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => g.addColorStop(i / (s.length - 1), v)); return g; };
type Ink = string | CanvasGradient | CanvasPattern | null;
const P = (c: C, d: string, f: Ink, s?: Ink, w = 3) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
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
/** Pantulan air: salin jalur atas garis y0 ke bawah dengan riak. */
const refl = (c: C, y0: number, h: number, t: number, amp: number, o: number, st = 6, sq = 1) => { const src = c.canvas as HTMLCanvasElement; for (let y = 0; y < h; y += st) { const k = y / h, dx = Math.sin(y * 0.11 - TAU * 3 * t) * amp * (0.3 + k) + Math.sin(y * 0.041 + TAU * 2 * t) * amp * 0.8 * k, sy = y0 - (y * sq) - st; if (sy < 0) break; c.globalAlpha = o * (1 - k * 0.55); c.drawImage(src, 0, sy * 2, W * 2, st * 2, dx - 10, y0 + y, W + 20, st + 0.6); } c.globalAlpha = 1; };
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

const Y0 = 860;
const bg = (c: C) => { c.fillStyle = lg(c, 0, 0, 0, Y0, '#0c0620', '#1f0f3f', '#4a1f5a'); c.fillRect(0, 0, W, Y0); P(c, `M0 ${Y0}V820Q400 780 800 820T1500 800T1920 826V${Y0}Z`, '#0a0618'); const r = mulberry32(4); for (let i = 0; i < 120; i++) rr(c, r() * W, 824 + r() * 32, 3, 4, 0, '#ffd88acc'); };
const CO = [['#ffcf5a', '#fff0b8'], ['#ff4a5a', '#ffb0a0'], ['#c07aff', '#f0d8ff'], ['#ffffff', '#ffe08a'], ['#ff8a2a', '#ffe0a0'], ['#5fd0ff', '#e0f8ff'], ['#ff6fc0', '#ffe0f0']];
const draw = (c: C, t: number) => {
  for (let i = 0; i < 9; i++) { const u = fr(t + i * 0.618); gl(c, 150 + i * 210, 420 - u * 160, 420, i % 2 ? '#7a3a8a' : '#a8503a', 0.2 * Math.sin(PI * u)); }
  for (let k = 0; k < 18; k++) { const r = mulberry32(k * 7 + 1), x = 130 + ((k * 0.618) % 1) * 1660, y = 110 + r() * 400, R = 150 + r() * 210, u = fr(t * 2 - k / 18) / 0.8; burst(c, x, y, R, u, 74, k, CO[k % 7], {w: 3.6, tail: 0.18 + r() * 0.16, g: 0.3 + r() * 0.5, glit: k % 3 === 0 ? 1 : 0}); if (u < 0.5) gl(c, x, y, R * 1.5, CO[k % 7][0], (0.5 - u) * 0.6 * ss(0, 0.05, u)); }
  for (let i = 0; i < 15; i++) { const x = 90 + i * 124, u = fr(t * 4 + (i * 0.37) % 1), a = (((i * 53) % 20) / 20 - 0.5) * 0.4, L = 420 * (1 - (1 - u) ** 2); for (let j = 0; j < 9; j++) { const d = L - j * 17; if (d > 0) gl(c, x + Math.sin(a) * d, Y0 - 20 - Math.cos(a) * d, j ? 13 : 26, CO[i % 7][0], (1 - j / 9) * (1 - u)); } gl(c, x, Y0 - 12, 70, '#ffe0a0', 0.5 + 0.5 * Math.exp(-5 * u)); }
  c.fillStyle = '#12082a'; c.fillRect(0, Y0, W, H - Y0); refl(c, Y0, 220, t, 10, 0.8, 6, 3.4); c.fillStyle = lg(c, 0, Y0, 0, H, '#1f0f3f22', '#0c0620aa'); c.fillRect(0, Y0, W, 220); vg(c, 0.35);
};
export const C0700FinaleBarrage: React.FC = stage(bg, draw);
