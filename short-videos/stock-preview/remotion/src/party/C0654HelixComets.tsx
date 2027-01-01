import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Dua komet berpilin naik membentuk heliks berkilauan. */
type C = CanvasRenderingContext2D;
const PI = Math.PI;
const fr = (x: number) => x - Math.floor(x);
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const rgb = (h: string) => { if (h[0] === 'r') return h.match(/[\d.]+/g)!.slice(0, 3).map(Number); const s = h.length < 6 ? h.replace(/[^#]/g, '$&$&') : h; const n = parseInt(s.slice(1, 7), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const al = (a: string, o: number) => `rgba(${rgb(a).join(',')},${cl(o).toFixed(3)})`;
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
/** Lapisan kabur: dilukis pada 1/4 saiz, dikaburkan sekali, dibesarkan semula. Untuk lapisan pegun sahaja. */
const bl = (c: C, px: number, f: (c: C) => void) => { const [e, g] = mk(W / 2, H / 2), [e2, g2] = mk(W / 2, H / 2), m = c.getTransform(); g.setTransform(m.a / 4, m.b / 4, m.c / 4, m.d / 4, m.e / 4, m.f / 4); g.lineCap = g.lineJoin = 'round'; f(g); g2.filter = `blur(${px / 2}px)`; g2.drawImage(e, 0, 0); c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.imageSmoothingQuality = 'high'; c.drawImage(e2, 0, 0, W * 2, H * 2); c.restore(); };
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

const bg = (c: C) => { c.fillStyle = rg(c, 1260, 540, 1300, '#232633', '#0f1119', '#050609'); c.fillRect(0, 0, W, H); bl(c, 60, (c) => at(c, 1260, 540, 0.2, 1, () => rr(c, -190, -760, 380, 1520, 190, '#4a4f6a2a'))); };
const draw = (c: C, t: number) => {
  const ps: [number, number, number, number, string][] = []; const A = 0.2, N = 420; const path = (s: number, k: number) => { const a = TAU * 2.5 * s + k * PI + TAU * 0 * t, R = 190 + 26 * Math.sin(TAU * s); return [Math.cos(a) * R, 720 - s * 1440, Math.sin(a)]; };
  for (let k = 0; k < 2; k++) for (let i = 0; i < N; i++) { const r = mulberry32(i * 2 + k), s = i / N, hd = fr(t * 2 + k * 0.5 * 0), age = fr(hd - s * 1 + 1), o = (1 - age) ** 1.7; if (o < 0.02) continue; const [x, y, z] = path(s, k), sp = age * 90, a = r() * TAU, X = x + Math.cos(a) * sp * r() + (r() - 0.5) * 10, Y = y + Math.sin(a) * sp * r() + age * age * 130 + (r() - 0.5) * 8, tw = 0.45 + 0.55 * Math.sin(TAU * 20 * t + r() * 40); ps.push([X, Y, z, o * tw, k ? '#ffd9a0' : '#cfe0ff']); if (i % 2) ps.push([x, y, z, o * 0.9, '#ffffff']); }
  ps.sort((a, b) => a[2] - b[2]); at(c, 1260, 540, A, 1, () => { ps.forEach(([x, y, z, o, q]) => { const s = 0.75 + 0.35 * z; gl(c, x, y, 17 * s, q, o * (0.6 + 0.3 * z)); el(c, x, y, 2.5 * s, 2.5 * s, al('#ffffff', o)); }); for (let k = 0; k < 2; k++) { const [x, y, z] = path(fr(t * 2), k), e = ss(0, 0.05, fr(t * 2)) * (1 - ss(0.95, 1, fr(t * 2))); gl(c, x, y, 170 * (0.85 + 0.2 * z), k ? '#ffc880' : '#a8c8ff', e); gl(c, x, y, 54, '#ffffff', e); } });
  for (let i = 0; i < 90; i++) { const u = fr(t + i * 0.618), k = 0.5 + 0.5 * wave(t, 4, i * 0.3); gl(c, 300 + ((i * 197) % 1600), 1100 - u * 1160, 5 + (i % 4) * 3, i % 2 ? '#ffe0b0' : '#d0e0ff', k * 0.5 * Math.sin(PI * u)); } vg(c, 0.45);
};
export const C0654HelixComets: React.FC = stage(bg, draw);
