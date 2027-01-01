import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Letupan bergelang seperti planet. */
type C = CanvasRenderingContext2D;
const fr = (x: number) => x - Math.floor(x);
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const rgb = (h: string) => { if (h[0] === 'r') return h.match(/[\d.]+/g)!.slice(0, 3).map(Number); const s = h.length < 6 ? h.replace(/[^#]/g, '$&$&') : h; const n = parseInt(s.slice(1, 7), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const al = (a: string, o: number) => `rgba(${rgb(a).join(',')},${cl(o).toFixed(3)})`;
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

const bg = (c: C) => { c.fillStyle = rg(c, 700, 480, 1300, '#35176a', '#1c0d44', '#0b0520'); c.fillRect(0, 0, W, H); const r = mulberry32(5); for (let i = 0; i < 200; i++) el(c, r() * W, r() * H, r() * 1.6 + 0.4, r() * 1.6 + 0.4, al('#ffffff', r() * 0.6)); bl(c, 60, (c) => { el(c, 300, 800, 420, 160, '#6a2aa844'); el(c, 1500, 200, 400, 160, '#2a5ac844'); }); };
const draw = (c: C, t: number) => {
  const F: [number, number, number, number, string, string, number][] = [[620, 480, 330, 0, '#ffc84a', '#3fe8ff', -0.35], [1250, 300, 220, 0.34, '#ff6fc0', '#ffe08a', 0.4], [260, 790, 180, 0.62, '#8affd0', '#c08aff', 0.25], [1060, 800, 200, 0.8, '#6fa8ff', '#ff9a6a', -0.5]];
  F.forEach(([x, y, R, o, a, b, tl], k) => { const u = fr(t - o) / 0.92; if (u > 1) return; const e = 1 - Math.exp(-4.2 * u), fd = (1 - ss(0.55, 1, u)) * ss(0, 0.03, u), dr = 90 * u * u * R / 330; gl(c, x, y, R * 1.8, a, 0.4 * fd); if (u < 0.1) gl(c, x, y, R, '#ffffff', (1 - u / 0.1) * ss(0, 0.02, u)); const P3: [number, number, number, string, number][] = []; const ry = TAU * t * 2 + k; for (let i = 0; i < 240; i++) { const z = 1 - 2 * (i + 0.5) / 240, q = Math.sqrt(1 - z * z), an = i * 2.39996 + ry; P3.push([Math.cos(an) * q * R * 0.56 * e, z * R * 0.56 * e, Math.sin(an) * q, a, 1]); } for (let w = 0; w < 2; w++) for (let i = 0; i < 90; i++) { const an = i * TAU / 90 - ry * (w ? 1 : 1), rr0 = R * (w ? 1.06 : 0.92) * e, X = Math.cos(an) * rr0, Z = Math.sin(an); P3.push([X * Math.cos(tl) - Z * rr0 * 0.24 * Math.sin(tl), X * Math.sin(tl) + Z * rr0 * 0.24 * Math.cos(tl), Z * 1.4, b, w ? 0.7 : 1]); } P3.sort((p, q) => p[2] - q[2]); P3.forEach(([X, Y, Z, q, s], i) => { const d = 0.55 + 0.45 * cl((Z + 1) / 2), tw = 0.7 + 0.3 * Math.sin(u * 60 + i * 3); gl(c, x + X, y + Y + dr, 15 * s * d, q, fd * d * tw); el(c, x + X, y + Y + dr, 3.2 * s * d, 3.2 * s * d, al('#ffffff', fd * d * tw)); c.globalAlpha = fd * 0.3 * d; ln(c, x + X, y + Y + dr, x + X * 0.94, y + Y * 0.94 + dr * 0.9, q, 2.4); c.globalAlpha = 1; }); }); vg(c, 0.4);
};
export const C0669SaturnRings: React.FC = stage(bg, draw);
