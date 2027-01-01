import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Trem terbuka berhias bergerak di taman voxel. */
type C = CanvasRenderingContext2D;
const PI = Math.PI;
const fr = (x: number) => x - Math.floor(x);
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const rgb = (h: string) => { if (h[0] === 'r') return h.match(/[\d.]+/g)!.slice(0, 3).map(Number); const s = h.length < 6 ? h.replace(/[^#]/g, '$&$&') : h; const n = parseInt(s.slice(1, 7), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const mix = (a: string, b: string, k: number, o = 1) => { const p = rgb(a), q = rgb(b); k = cl(k); return `rgba(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join(',')},${o})`; };
const al = (a: string, o: number) => `rgba(${rgb(a).join(',')},${cl(o).toFixed(3)})`;
const lg = (c: C, x0: number, y0: number, x1: number, y1: number, ...s: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => g.addColorStop(i / (s.length - 1), v)); return g; };
const rg = (c: C, x: number, y: number, r: number, ...s: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => g.addColorStop(i / (s.length - 1), v)); return g; };
type Ink = string | CanvasGradient | CanvasPattern | null;
const P = (c: C, d: string, f: Ink, s?: Ink, w = 3) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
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
const iso = (ox: number, oy: number, s: number) => (x: number, y: number, z = 0) => [ox + (x - y) * s * 0.866, oy + (x + y) * s * 0.5 - z * s];
/** Kotak isometrik: x,y tapak, z bawah, saiz, warna atas/kiri/kanan. */
const box = (c: C, I: (x: number, y: number, z?: number) => number[], x: number, y: number, z: number, w: number, d: number, h: number, t: string, l: string, r: string) => { pl(c, [I(x, y + d, z), I(x + w, y + d, z), I(x + w, y + d, z + h), I(x, y + d, z + h)], l, l, 0.8); pl(c, [I(x + w, y, z), I(x + w, y + d, z), I(x + w, y + d, z + h), I(x + w, y, z + h)], r, r, 0.8); pl(c, [I(x, y, z + h), I(x + w, y, z + h), I(x + w, y + d, z + h), I(x, y + d, z + h)], t, t, 0.8); };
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

const I = iso(960, 610, 40);
const draw = (c: C, t: number) => {
  c.fillStyle = lg(c, 0, 0, 0, H, '#c8ecf4', '#f4f4dc'); c.fillRect(0, 0, W, H); const B = (x: number, y: number, z: number, w: number, d: number, h: number, q: string) => box(c, I, x, y, z, w, d, h, mix(q, '#ffffff', 0.2), mix(q, '#2a3a5a', 0.1), mix(q, '#2a3a5a', 0.3)); const P4 = 8, sc = fr(t * 8) * P4, L = 36;
  pl(c, [I(-L, -30), I(L, -30), I(L, 30), I(-L, 30)], '#9ad07a'); for (let i = -6; i < 7; i++) for (let j = -4; j < 5; j++) { const a = i * P4 - sc + (j % 2 ? 4 : 0), b = j * 7; if (Math.abs(b) > 4) pl(c, [I(a, b), I(a + 2, b), I(a + 2, b + 2), I(a, b + 2)], '#8ac46a'); } pl(c, [I(-L, -3.4), I(L, -3.4), I(L, 3.8), I(-L, 3.8)], '#c8bfae'); for (let i = -40; i < 42; i++) { const a = i * 1 - (sc % 1) * 1; if (i % 1 === 0) pl(c, [I(a * 1, -1.9, 0.02), I(a + 0.5, -1.9, 0.02), I(a + 0.5, 1.9, 0.02), I(a, 1.9, 0.02)], '#a89a84'); } [-1.3, 1.3].forEach((y) => pl(c, [I(-L, y - 0.13, 0.12), I(L, y - 0.13, 0.12), I(L, y + 0.13, 0.12), I(-L, y + 0.13, 0.12)], '#7a8290')); pl(c, [I(-L, 3.8), I(L, 3.8), I(L, 4.6), I(-L, 4.6)], '#e8e2d4'); pl(c, [I(-L, -4.2), I(L, -4.2), I(L, -3.4), I(-L, -3.4)], '#e8e2d4');
  const tree = (x: number, y: number, k: number) => { B(x - 0.35, y - 0.35, 0, 0.7, 0.7, 2.4, '#8a5a3a'); const q = ['#5fb85a', '#ff9ac0', '#7ac85a', '#ffb84a'][((k % 4) + 4) % 4]; B(x - 1.5, y - 1.5, 2.4, 3, 3, 1.5, q); B(x - 1.1, y - 1.1, 3.9, 2.2, 2.2, 1.2, q); B(x - 0.5, y - 0.5, 5.1, 1, 1, 0.8, q); }; const back = Math.floor(t * 8); for (let i = -5; i < 6; i++) { const x = i * P4 - sc, id = i + back + 4000; if (id % 2) tree(x, -7, id % 4); else { B(x - 2, -9.4, 0, 4, 3.4, 4 + (id % 4), ['#f4b08a', '#a8c8e8', '#f4d88a', '#c8b0e0'][(id / 2) % 4 | 0]); for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) { const X = x - 1.5 + a * 1.2, Z = 0.9 + b * 1.3; pl(c, [I(X, -5.98, Z), I(X + 0.7, -5.98, Z), I(X + 0.7, -5.98, Z + 0.8), I(X, -5.98, Z + 0.8)], '#fff3c0'); } } }
  const bz = 0.08 * Math.abs(wave(t, 10)), car = (x0: number, n: number, q: string) => { [x0 + 1, x0 + n - 2.2].forEach((x) => { B(x, -1.5, 0.15, 1.2, 0.5, 0.9, '#3a4254'); }); B(x0, -2, 0.9 + bz, n, 4, 0.5, '#3a4254'); B(x0, -2, 1.4 + bz, n, 4, 0.4, '#d8b080'); for (let i = 0; i < 3; i++) { B(x0 + 1 + i * (n - 1.6) / 3, -1.6, 1.8 + bz, 0.9, 3.2, 0.8, '#b8804a'); B(x0 + 1 + i * (n - 1.6) / 3, -1.6, 2.6 + bz, 0.3, 3.2, 1.1, '#b8804a'); } for (let i = 0; i < 4; i++) { B(x0 + 0.1 + i * (n - 0.5) / 3, -2, 1.8 + bz, 0.3, 0.3, 4.2, '#fff6e4'); } B(x0, 1.7, 1.4 + bz, n, 0.35, 1.5, q); for (let i = 0; i < 6; i++) { const X = x0 + 0.5 + i * (n - 1) / 5.4; pl(c, [I(X, 2.06, 1.7 + bz), I(X + 0.5, 2.06, 1.7 + bz), I(X + 0.5, 2.06, 2.2 + bz), I(X, 2.06, 2.2 + bz)], i % 2 ? '#ffffff' : '#ffd84a'); } for (let i = 0; i < 4; i++) B(x0 + 0.1 + i * (n - 0.5) / 3, 1.72, 2.9 + bz, 0.3, 0.3, 3.1, '#fff6e4'); B(x0 + n - 0.35, -2, 1.4 + bz, 0.35, 4, 1.5, q); B(x0 - 0.3, -2.3, 6 + bz, n + 0.6, 4.6, 0.6, q); B(x0 + 0.6, -1.4, 6.6 + bz, n - 1.2, 2.8, 0.5, '#fff6e4'); const nF = 11; for (let i = 0; i < nF; i++) { const u = i / (nF - 1), X = x0 - 0.2 + u * (n + 0.3), sg = 0.5 * Math.sin(PI * ((u * 3) % 1)), w = 0.16 * wave(t, 3, i * 0.17), a = I(X, 2.34, 6 + bz - sg), b = I(X + 0.56, 2.34, 6 + bz - sg), d = I(X + 0.28 + w, 2.34, 4.9 + bz - sg); pl(c, [a, b, d], ['#ff6f7a', '#5fc8e0', '#ffd84a', '#ffffff', '#8ad06a'][i % 5]); } for (let i = 0; i < 9; i++) { const u = i / 8, p = I(x0 - 0.1 + u * (n + 0.2), 2.34, 6.9 + bz), on = (i + Math.floor(t * 20)) % 3 === 0; if (on) gl(c, p[0], p[1], 46, '#ffd84a', 0.9); B(x0 - 0.2 + u * n, 2.1, 6.6 + bz, 0.3, 0.3, 0.35, on ? '#fff6c0' : '#d89a3a'); } };
  c.save(); c.globalAlpha = 0.2; pl(c, [I(-11, -2.4), I(12.4, -2.4), I(12.4, 4.4), I(-11, 4.4)], '#2a3a5a'); c.restore(); car(-11, 10, '#e8584f'); B(-1, -0.5, 1, 1.2, 1, 0.4, '#3a4254'); car(0.2, 11, '#e8584f'); const hl = I(11.3, 0, 2.3 + bz); pl(c, [I(11.22, -0.5, 1.9 + bz), I(11.22, 0.5, 1.9 + bz), I(11.22, 0.5, 2.7 + bz), I(11.22, -0.5, 2.7 + bz)], '#fff6c0'); gl(c, hl[0], hl[1], 120, '#ffe89a', 0.6); const pa = I(5, 0, 7.1 + bz), pb = I(3.4, 0, 9.4), pd = I(5.4, 0, 11.2); ln(c, pa[0], pa[1], pb[0], pb[1], '#3a4254', 7); ln(c, pb[0], pb[1], pd[0], pd[1], '#3a4254', 7); const w0 = I(-L, 0, 11.3), w1 = I(L, 0, 11.3); ln(c, w0[0], w0[1], w1[0], w1[1], '#5a6478', 4);
  for (let i = -5; i < 6; i++) { const x = i * P4 - sc + 3, id = i + back + 4000; if (id % 2) { B(x - 0.15, 5.2, 0, 0.3, 0.3, 3.6, '#3a4254'); B(x - 0.5, 4.9, 3.6, 1, 1, 1, '#fff3b0'); const p = I(x, 5.4, 4.1); gl(c, p[0], p[1], 70, '#ffe08a', 0.35, false); } else { B(x - 1, 5, 0, 2.4, 1.6, 0.7, '#a8703f'); for (let k = 0; k < 3; k++) B(x - 0.8 + k * 0.75, 5.3, 0.7, 0.55, 0.9, 0.5 + 0.2 * (k % 2), ['#ff6f7a', '#ffd84a', '#ff9ac0'][k]); } } for (let i = 0; i < 24; i++) { const u = fr(t * 2 + i * 0.618), x = 200 + ((i * 271) % 1600) - u * 260, y = 120 + ((i * 97) % 400) + u * 420, k = Math.sin(PI * u); at(c, x, y, i + u * 8, [k, k * Math.cos(u * 20 + i)], () => rr(c, -11, -8, 22, 16, 1, ['#ff6f7a', '#ffd84a', '#5fc8e0', '#ffffff'][i % 4])); }
};
export const C0717FestoonTram: React.FC = stage(null, draw);
