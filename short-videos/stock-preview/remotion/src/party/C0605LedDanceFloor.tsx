import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Lantai tarian petak menyala dengan gelombang warna. */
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
/** Lapisan kabur: dilukis pada 1/4 saiz, dikaburkan sekali, dibesarkan semula. Untuk lapisan pegun sahaja. */
const bl = (c: C, px: number, f: (c: C) => void) => { const [e, g] = mk(W / 2, H / 2), [e2, g2] = mk(W / 2, H / 2), m = c.getTransform(); g.setTransform(m.a / 4, m.b / 4, m.c / 4, m.d / 4, m.e / 4, m.f / 4); g.lineCap = g.lineJoin = 'round'; f(g); g2.filter = `blur(${px / 2}px)`; g2.drawImage(e, 0, 0); c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.imageSmoothingQuality = 'high'; c.drawImage(e2, 0, 0, W * 2, H * 2); c.restore(); };
/** Kamera perspektif: yaw, pitch, jarak, fokus, pusat skrin. y ke atas. */
const cam = (ya: number, pi: number, d: number, f: number, cx = W / 2, cy = H / 2) => { const a = Math.cos(ya), b = Math.sin(ya), e = Math.cos(pi), g = Math.sin(pi); return (x: number, y: number, z: number) => { const X = x * a - z * b, Z = x * b + z * a, Y = y * e + Z * g, D = Math.max(1, d - y * g + Z * e), k = f / D; return [cx + X * k, cy - Y * k, D, k]; }; };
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

const V = cam(0.42, 0.5, 1500, 1350, 960, 560), N = 15, S = 130, COL = ['#ff3fa4', '#ffb52e', '#2fe6c8', '#4a7bff', '#b14bff'];
const bg = (c: C) => { c.fillStyle = lg(c, 0, 0, 0, 560, '#0f0620', '#2a0f4c', '#4a1a6e'); c.fillRect(0, 0, W, H); for (let i = 0; i < 22; i++) { const x = i * 92 - 20; c.fillStyle = lg(c, x, 0, x + 92, 0, '#ffffff00', '#d58bff14', '#00000040'); c.fillRect(x, 0, 92, 470); } bl(c, 40, (c) => { for (let i = 0; i < 5; i++) el(c, 200 + i * 380, 420, 130, 60, COL[i] + '66'); }); P(c, 'M0 400H1920V1080H0Z', lg(c, 0, 400, 0, H, '#2a0f45', '#0c0418')); };
const draw = (c: C, t: number) => {
  const H2 = N / 2; const ps: [number, number, number][] = []; for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) ps.push([i, j, V((i - H2) * S, -120, (j - H2) * S)[2]]); ps.sort((a, b) => b[2] - a[2]);
  for (const [i, j] of ps) {
    const x = i - H2 + 0.5, z = j - H2 + 0.5, d = Math.hypot(x, z), ring = 0.5 + 0.5 * Math.cos(TAU * (d / 5 - 5 * t)), dg = 0.5 + 0.5 * Math.cos(TAU * ((i + j) / 8 - 3 * t)), ck = (i + j) % 2, bu = fr(20 * t + ck * 0.5), bt = Math.exp(-4 * bu) * ss(0, 0.2, bu) * 1.5, m = 0.5 + 0.5 * wave(t, 1), v = cl(Math.pow(lp(ring, dg, m), 2) * 0.85 + bt * 0.22);
    const h = fr(d / 9 + Math.atan2(z, x) / TAU - t * 2 + 2) * 5, a = COL[Math.floor(h) % 5], b = COL[(Math.floor(h) + 1) % 5], col = mix(a, b, h % 1), g = 7, X = (i - H2) * S, Z = (j - H2) * S, q = [[X + g, Z + g], [X + S - g, Z + g], [X + S - g, Z + S - g], [X + g, Z + S - g]].map(([e, f]) => V(e, -120, f));
    pl(c, [[X, Z], [X + S, Z], [X + S, Z + S], [X, Z + S]].map(([e, f]) => V(e, -120, f)), '#120722'); const k = V(X + S / 2, -120, Z + S / 2);
    c.globalAlpha = 0.22 + 0.78 * v; pl(c, q, col); c.globalAlpha = 1; pl(c, q, null, `rgba(255,255,255,${0.12 + v * 0.35})`, 2); if (v > 0.25) gl(c, k[0], k[1], 120 * k[3] * 1.1, mixHex(a, b, h % 1), v * 0.42);
  }
  for (let i = 0; i < 6; i++) { const s = i % 2 ? 1 : -1, a = s * (0.25 + 0.28 * wave(t, 1, i * 0.17)), x = 160 + i * 320; at(c, x, -20, a, 1, () => { c.globalCompositeOperation = 'lighter'; pl(c, [[-8, 0], [8, 0], [120, 760], [-120, 760]], lg(c, 0, 0, 0, 760, al(COL[i % 5], 0.4), al(COL[i % 5], 0.1), al(COL[i % 5], 0))); }); }
  vg(c, 0.5, '#08020f');
};
const mixHex = (a: string, b: string, k: number) => (k < 0.5 ? a : b);
export const C0605LedDanceFloor: React.FC = stage(bg, draw);
