import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Biji dandelion bercahaya terlepas lalu menjadi percikan. */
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
const el = (c: C, x: number, y: number, rx: number, ry: number, f: Ink, s?: Ink, w = 3, a = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), a, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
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
/** Lapisan kabur: dilukis pada 1/4 saiz, dikaburkan sekali, dibesarkan semula. Untuk lapisan pegun sahaja. */
const bl = (c: C, px: number, f: (c: C) => void) => { const [e, g] = mk(W / 2, H / 2), [e2, g2] = mk(W / 2, H / 2), m = c.getTransform(); g.setTransform(m.a / 4, m.b / 4, m.c / 4, m.d / 4, m.e / 4, m.f / 4); g.lineCap = g.lineJoin = 'round'; f(g); g2.filter = `blur(${px / 2}px)`; g2.drawImage(e, 0, 0); c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.imageSmoothingQuality = 'high'; c.drawImage(e2, 0, 0, W * 2, H * 2); c.restore(); };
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

const CX = 1320, CY = 470;
const bg = (c: C) => { c.fillStyle = lg(c, 0, 0, W, H, '#04140f', '#0a2a1e', '#061a12'); c.fillRect(0, 0, W, H); const r = mulberry32(4); bl(c, 16, (c) => { for (let i = 0; i < 40; i++) { const x = r() * W, y = 560 + r() * 460, s = 20 + r() * 46; el(c, x, y, s, s, al(['#3f9a6a', '#d8c86a', '#6ac0a0'][i % 3], 0.05 + r() * 0.1)); } for (let i = 0; i < 60; i++) { const x = r() * W; P(c, `M${x} 1100Q${x + 20} 900 ${x + r() * 120 - 60} ${700 + r() * 200}`, null, '#0f3a2688', 14); } }); };
const draw = (c: C, t: number) => {
  for (let i = 0; i < 60; i++) { const r = mulberry32(i), x = r() * W, h = 90 + r() * 240, s = 26 * wave(t, 1, x / 1900) + 10 * wave(t, 3, x / 800); P(c, `M${x - 6} 1085Q${x + s * 0.3} ${1085 - h * 0.6} ${x + s + r() * 50 - 25} ${1085 - h}Q${x + 9 + s * 0.3} ${1085 - h * 0.5} ${x + 7} 1085Z`, i % 2 ? '#0a2a1c' : '#0e3a26'); }
  const sw = 14 * wave(t, 1), X = CX + sw, Y = CY + 3 * wave(t, 2); P(c, `M${CX - 60} 1090C${CX - 40} 880 ${CX + 30} 760 ${X} ${Y + 10}`, null, '#1f5a3a', 17); P(c, `M${CX - 64} 1090C${CX - 44} 880 ${CX + 26} 760 ${X - 3} ${Y + 10}`, null, '#6ac08a88', 4); gl(c, X, Y, 420, '#e8d88a', 0.3 + 0.04 * wave(t, 2));
  const N = 130, sd0 = (x: number, y: number, a: number, L: number, o: number, s: number) => { const ex = x + Math.cos(a) * L, ey = y + Math.sin(a) * L; ln(c, x, y, ex, ey, al('#e8f0d8', o * 0.7), 1.6 * s); for (let k = 0; k < 9; k++) { const b = a + (k - 4) * 0.27, l = 27 * s; ln(c, ex, ey, ex + Math.cos(b) * l, ey + Math.sin(b) * l, al('#ffffff', o * 0.62), 1.2 * s); } gl(c, ex, ey, 20 * s, '#fff0b0', o * 0.5); el(c, x, y, 3.4 * s, 3.4 * s, al('#a8783a', o)); };
  for (let i = 0; i < N; i++) { const z = 1 - 2 * (i + 0.5) / N, a = i * 2.39996 + 0.05 * wave(t, 1), q = Math.sqrt(1 - z * z), dx = Math.cos(a) * q, dy = z, L = 150 * Math.hypot(dx, dy), an = Math.atan2(dy, dx), free = i % 4 === 1; let o = 1; if (free) { const u = fr(t - i * 0.618); o = ss(0.86, 1, u); } if (o > 0.02) sd0(X + dx * 24, Y + dy * 24, an, L * (0.6 + 0.4 * o), o * (0.5 + 0.5 * Math.sin(a)) * 0.5 + 0.4 * o, 1); }
  el(c, X, Y, 26, 26, rg(c, X - 6, Y - 8, 34, '#f0d890', '#9a7a3a', '#4a3a1a'));
  for (let i = 1; i < N; i += 4) { const u = fr(t - i * 0.618) / 0.84; if (u > 1) continue; const z = 1 - 2 * (i + 0.5) / N, a = i * 2.39996, q = Math.sqrt(1 - z * z), e = 1 - (1 - u) ** 1.5, x = X + Math.cos(a) * q * 150 - e * (380 + (i % 7) * 120) + 30 * Math.sin(u * 9 + i), y = Y + z * 150 - e * (80 + (i % 5) * 70) + 20 * Math.sin(u * 7 + i * 2); if (u < 0.6) sd0(x, y + 20, -PI / 2 + 0.3 * Math.sin(u * 8 + i), 34, ss(0, 0.05, u) * (1 - ss(0.52, 0.6, u)), 0.9); else { const v = (u - 0.6) / 0.4; burst(c, x, y - 14, 110, v, 34, i, i % 8 === 1 ? ['#ffd86a', '#fff3c0'] : ['#8affc0', '#e0fff0'], {w: 2.4, tail: 0.16, g: 0.3}); } }
  vg(c, 0.45);
};
export const C0664DandelionBurst: React.FC = stage(bg, draw);
