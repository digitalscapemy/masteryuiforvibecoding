import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Bunga api willow emas menjurai di atas pelabuhan perahu layar. */
type C = CanvasRenderingContext2D;
const fr = (x: number) => x - Math.floor(x);
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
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
const ln = (c: C, x0: number, y0: number, x1: number, y1: number, s: Ink, w = 3) => { c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.strokeStyle = s as string; c.lineWidth = w; c.stroke(); };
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

const Y0 = 720;
const bg = (c: C) => { c.fillStyle = lg(c, 0, 0, 0, Y0, '#050a1e', '#0a1738', '#1c2f5c', '#4a4a6e'); c.fillRect(0, 0, W, Y0 + 2); const r = mulberry32(4); for (let i = 0; i < 160; i++) el(c, r() * W, r() * 560, r() * 1.5 + 0.4, r() * 1.5 + 0.4, al('#ffffff', r() * 0.7)); P(c, `M0 ${Y0}V650Q200 600 420 640T800 610T1200 650T1600 600T1920 640V${Y0}Z`, '#0c1530'); for (let i = 0; i < 90; i++) { const x = r() * W, y = 655 + r() * 58; rr(c, x, y, 4 + r() * 5, 4 + r() * 5, 1, ['#ffcf7a', '#ffe7b0', '#ff9a5a'][i % 3]); gl(c, x + 3, y + 3, 16, '#ffc46a', 0.35); } };
const SH: [number, number, number, number, number][] = [[1330, 250, 430, 0, 7], [860, 320, 300, 0.36, 9], [1660, 330, 280, 0.62, 12], [1130, 190, 330, 0.72, 17]];
const boat = (c: C, x: number, y: number, s: number, a: number) => at(c, x, y, a, s, () => { P(c, 'M-120 -18H130L96 26H-90Z', '#0a1126', '#e0b060', 2); P(c, 'M-40 -18L-30 -44H50L66 -18Z', '#141d3a'); [-14, 10, 34].forEach((d) => rr(c, d, -36, 14, 10, 3, '#ffcf7a')); ln(c, 0, -18, 0, -330, '#26335e', 6); ln(c, 0, -60, 110, -56, '#26335e', 7); ln(c, 0, -326, 128, -18, '#33427488', 2); ln(c, 0, -326, -118, -18, '#33427488', 2); P(c, 'M4 -66Q60 -74 108 -62', null, '#4a5a90', 12); el(c, 0, -334, 4, 4, '#fff3c8'); });
const draw = (c: C, t: number) => {
  SH.forEach(([x, y, R, o, s]) => { const u0 = fr(t * 1 - o), lift = 0.1, u = (u0 - lift) / 0.82; if (u0 < lift) { const k = u0 / lift, yy = lp(Y0 - 30, y, 1 - (1 - k) ** 2); for (let i = 0; i < 9; i++) gl(c, x + Math.sin(i * 9) * 2, yy + i * 15, 12 - i, '#ffd890', (1 - i / 9) * 0.9 * (1 - ss(0.8, 1, k))); return; } burst(c, x, y, R, u, 210, s, ['#ffcf6a', '#ffb13a', '#ffe9a8'], {g: 0.95, w: 4.6, tail: 0.3, shell: 0.35, glit: 1}); gl(c, x, y, R * 1.6, '#ffb44a', 0.35 * (1 - ss(0, 0.8, u)) * ss(0, 0.03, u)); });
  c.fillStyle = '#071026'; c.fillRect(0, Y0, W, H - Y0); refl(c, Y0, 360, t, 11, 0.72, 5, 1.5); c.fillStyle = lg(c, 0, Y0, 0, H, '#0a173833', '#050a1ecc'); c.fillRect(0, Y0, W, 360); for (let i = 0; i < 70; i++) { const y = Y0 + 8 + (i / 70) ** 1.4 * 340, x = fr(i * 0.618 + 0.02 * wave(t, 1, i * 0.1)) * W, k = Math.max(0, wave(t, 3, i * 0.37)); rr(c, x, y, 30 + y * 0.06, 2.4, 1, al('#ffd890', k * 0.4)); }
  [[300, 800, 0.72, 0], [560, 850, 0.95, 0.3], [1740, 830, 0.9, 0.55], [1480, 780, 0.6, 0.8]].forEach(([x, y, s, p]) => { const b = 5 * wave(t, 2, p), a = 0.018 * wave(t, 2, p + 0.2); c.save(); c.globalAlpha = 0.3; at(c, x, y + 44 * s, -a, [s, -s * 0.6], () => boat(c, 0, 0, 1, 0)); c.restore(); boat(c, x, y + b, s, a); }); vg(c, 0.4);
};
export const C0651HarborWillow: React.FC = stage(bg, draw);
