import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Pulau voxel dengan gerai DJ, pinggan berputar dan pembesar suara melompat. */
type C = CanvasRenderingContext2D;
const PI = Math.PI;
const fr = (x: number) => x - Math.floor(x);
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const rgb = (h: string) => { if (h[0] === 'r') return h.match(/[\d.]+/g)!.slice(0, 3).map(Number); const s = h.length < 6 ? h.replace(/[^#]/g, '$&$&') : h; const n = parseInt(s.slice(1, 7), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const mix = (a: string, b: string, k: number, o = 1) => { const p = rgb(a), q = rgb(b); k = cl(k); return `rgba(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join(',')},${o})`; };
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
/** Bayang sentuh lembut. */
const sd = (c: C, x: number, y: number, rx: number, ry: number, o = 0.4, col = '#000000') => { c.save(); c.translate(x, y); c.scale(rx, ry); c.fillStyle = rg(c, 0, 0, 1, al(col, o), al(col, o * 0.62), al(col, o * 0.2), al(col, 0)); c.fillRect(-1, -1, 2, 2); c.restore(); };
const iso = (ox: number, oy: number, s: number) => (x: number, y: number, z = 0) => [ox + (x - y) * s * 0.866, oy + (x + y) * s * 0.5 - z * s];
/** Kotak isometrik: x,y tapak, z bawah, saiz, warna atas/kiri/kanan. */
const box = (c: C, I: (x: number, y: number, z?: number) => number[], x: number, y: number, z: number, w: number, d: number, h: number, t: string, l: string, r: string) => { pl(c, [I(x, y + d, z), I(x + w, y + d, z), I(x + w, y + d, z + h), I(x, y + d, z + h)], l, l, 0.8); pl(c, [I(x + w, y, z), I(x + w, y + d, z), I(x + w, y + d, z + h), I(x + w, y, z + h)], r, r, 0.8); pl(c, [I(x, y, z + h), I(x + w, y, z + h), I(x + w, y + d, z + h), I(x, y + d, z + h)], t, t, 0.8); };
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

const bg = (c: C) => { c.fillStyle = rg(c, 960, 480, 1100, '#5a4bd0', '#3a2f9c', '#211a63'); c.fillRect(0, 0, W, H); const r = mulberry32(4); for (let i = 0; i < 90; i++) { const s = 3 + r() * 5; rr(c, r() * W, r() * H, s, s, 0, al('#ffffff', 0.15 + r() * 0.4)); } };
const draw = (c: C, t: number) => {
  const fl = 14 * wave(t, 1), I = iso(960, 560 + fl, 36), B = (x: number, y: number, z: number, w: number, d: number, h: number, col: string) => box(c, I, x, y, z, w, d, h, mix(col, '#ffffff', 0.22), mix(col, '#1a1250', 0.12), mix(col, '#1a1250', 0.38)); sd(c, 960, 1010, 360 - fl * 3, 40, 0.5, '#0c0838');
  const bt = (o: number) => Math.abs(Math.sin(PI * (t * 20 + o))); const A = 7;
  for (let k = 0; k < 4; k++) { const q = k * 1.35; B(-A + q, -A + q, -2 - k * 1.1, 2 * A - 2 * q, 2 * A - 2 * q, 1.1, k ? ['', '#8a5a3a', '#74482e', '#5c3823'][k] : '#8a5a3a'); } B(-A, -A, -0.9, 14, 14, 0.9, '#ffcf3f');
  for (let i = 0; i < 7; i++) for (let j = 0; j < 7; j++) { const p = (i + j + Math.floor(t * 20)) % 4; const on = p === 0, x = -A + i * 2, y = -A + j * 2; const q = [I(x + 0.1, y + 0.1, 0.02), I(x + 1.9, y + 0.1, 0.02), I(x + 1.9, y + 1.9, 0.02), I(x + 0.1, y + 1.9, 0.02)]; pl(c, q, on ? ['#ff5fa8', '#3fe0d0', '#ffffff'][(i * 2 + j) % 3] : (i + j) % 2 ? '#f4b92f' : '#ffd95a'); }
  const obj: [number, () => void][] = []; const add = (x: number, y: number, f: () => void) => obj.push([x + y, f]);
  add(-6, -4, () => { B(-6.4, -5.6, 0, 1, 1, 9, '#6a5be0'); B(-6.4, 4.6, 0, 1, 1, 9, '#6a5be0'); B(-6.4, -5.6, 9, 1, 11.2, 0.9, '#8577f0'); for (let i = 0; i < 6; i++) { const on = (i + Math.floor(t * 20)) % 2, col = ['#ff5fa8', '#3fe0d0', '#ffe25a'][i % 3]; B(-5.4, -4.8 + i * 1.8, 8.5, 0.7, 0.9, 0.7, on ? col : '#3a2f7c'); const p = I(-4.9, -4.3 + i * 1.8, 8.6); if (on) gl(c, p[0], p[1], 90, col, 0.7); } });
  const spk = (x: number, y: number, o: number, n: number) => { for (let k = 0; k < n; k++) { const b = bt(o + k * 0.5) * 0.35 * (k ? 1 : 0), z = k * 2.9 + b * (k + 1); add(x + 1.5 + k * 0.01, y + 1.5, () => { B(x, y, z, 2.8, 2.8, 2.8, k % 2 ? '#4a3db0' : '#2f2680'); const P0 = (u: number, v: number) => I(x + 2.81, y + u, z + v), r = 0.9 + 0.2 * (1 - bt(o + k * 0.5)); pl(c, Array.from({length: 8}, (_, i) => P0(1.4 + Math.cos(i * TAU / 8 + 0.39) * r * 1.2, 1.4 + Math.sin(i * TAU / 8 + 0.39) * r * 1.2)), '#ffcf3f'); pl(c, Array.from({length: 8}, (_, i) => P0(1.4 + Math.cos(i * TAU / 8 + 0.39) * r * 0.8, 1.4 + Math.sin(i * TAU / 8 + 0.39) * r * 0.8)), '#1a1250'); const Q = (u: number, v: number) => I(x + u, y + 2.81, z + v); pl(c, Array.from({length: 8}, (_, i) => Q(1.4 + Math.cos(i * TAU / 8 + 0.39) * r * 1.2, 1.4 + Math.sin(i * TAU / 8 + 0.39) * r * 1.2)), '#ffe27a'); pl(c, Array.from({length: 8}, (_, i) => Q(1.4 + Math.cos(i * TAU / 8 + 0.39) * r * 0.8, 1.4 + Math.sin(i * TAU / 8 + 0.39) * r * 0.8)), '#241a66'); }); } }; spk(-4, -6.6, 0, 3); spk(-6.6, 3.4, 0.5, 3);
  add(1, 0.6, () => { B(-1.6, -3.6, 0, 3.4, 7.4, 2.6, '#ff5fa8'); B(-1.8, -3.8, 2.6, 3.8, 7.8, 0.5, '#fff3d8'); for (let i = 0; i < 8; i++) { const h = 0.3 + 1.6 * Math.abs(Math.sin(TAU * (t * (3 + (i % 3)) + i * 0.2))); const q = [I(1.81, -3.2 + i * 0.86, 0.3), I(1.81, -2.6 + i * 0.86, 0.3), I(1.81, -2.6 + i * 0.86, 0.3 + h), I(1.81, -3.2 + i * 0.86, 0.3 + h)]; pl(c, q, i % 2 ? '#ffe25a' : '#3fe0d0'); } B(-1.2, -1, 3.1, 2.6, 2, 0.4, '#3a2f9c'); for (let i = 0; i < 3; i++) B(-0.8 + i * 0.75, -0.3 + 0.5 * wave(t, 2, i * 0.3), 3.5, 0.4, 0.5, 0.35, '#ffe25a');
    [-2.45, 2.45].forEach((y, k) => { const C0 = (r: number, z: number, a0 = 0, n = 24) => Array.from({length: n}, (_, i) => { const a = a0 + i * TAU / n; return I(0.1 + Math.cos(a) * r, y + Math.sin(a) * r, z); }); pl(c, C0(1.25, 3.15), '#14103a'); pl(c, C0(1.25, 3.4), '#2a2270'); pl(c, C0(0.95, 3.41), null, '#4a3fb0', 2); const a = TAU * 5 * t * (k ? -1 : 1); [0, PI].forEach((o) => pl(c, [I(0.1, y, 3.42), I(0.1 + Math.cos(a + o) * 1.2, y + Math.sin(a + o) * 1.2, 3.42), I(0.1 + Math.cos(a + o + 0.5) * 1.2, y + Math.sin(a + o + 0.5) * 1.2, 3.42)], '#ffffff33')); pl(c, C0(0.45, 3.43), k ? '#3fe0d0' : '#ffe25a'); const m = I(0.1 + Math.cos(a) * 0.3, y + Math.sin(a) * 0.3, 3.44); el(c, m[0], m[1], 4, 3, '#14103a'); }); });
  [[3.6, -5.4, '#3fe0d0', 0], [4.6, 3.8, '#ff8a3f', 0.5], [3.2, 0.2, '#8fe05a', 0.25]].forEach(([x, y, col, o]) => { const X = x as number, Y = y as number, b = bt(o as number) * 0.9; add(X + 0.7, Y + 0.7, () => { const s = I(X + 0.8, Y + 0.8, 0.02); el(c, s[0], s[1], 46 - b * 12, 24 - b * 6, '#a8701f66'); B(X, Y, b, 0.55, 1.6, 0.5, mix3(col as string)); B(X, Y, 0.5 + b, 1.6, 1.6, 1.5, col as string); B(X + 0.1, Y + 0.1, 2 + b, 1.4, 1.4, 1.3, col as string); [0.35, 0.95].forEach((e) => { pl(c, [I(X + 1.51, Y + e, 2.6 + b), I(X + 1.51, Y + e + 0.28, 2.6 + b), I(X + 1.51, Y + e + 0.28, 2.95 + b), I(X + 1.51, Y + e, 2.95 + b)], '#14103a'); }); B(X + 0.5, Y + 0.5, 3.3 + b, 0.6, 0.6, 0.6, '#fff3d8'); }); });
  obj.sort((a, b) => a[0] - b[0]).forEach(([, f]) => f());
  for (let i = 0; i < 16; i++) { const u = fr(t + i * 0.618), a = i * 2.4, x = 960 + Math.cos(a) * (430 + 50 * (i % 5)), y = 960 - u * 820, k = Math.sin(PI * u), J = iso(x, y, 11 * k + 0.1); box(c, J, -0.5, -0.5, 0, 1, 1, 1, ['#ffe25a', '#ff8ac4', '#7ff0e4'][i % 3], ['#e0a82f', '#d94a8c', '#2fb8aa'][i % 3], ['#b8821f', '#a82f6a', '#1f8a80'][i % 3]); }
};
const mix3 = (h: string) => '#' + rgb(h).map((v) => Math.round(v * 0.6).toString(16).padStart(2, '0')).join('');
export const C0647TurntableBooth: React.FC = stage(bg, draw);
