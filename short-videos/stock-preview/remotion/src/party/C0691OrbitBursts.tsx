import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Letupan kecil pada permukaan planet berputar dilihat dari orbit. */
type C = CanvasRenderingContext2D;
const PI = Math.PI;
const fr = (x: number) => x - Math.floor(x);
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const rgb = (h: string) => { if (h[0] === 'r') return h.match(/[\d.]+/g)!.slice(0, 3).map(Number); const s = h.length < 6 ? h.replace(/[^#]/g, '$&$&') : h; const n = parseInt(s.slice(1, 7), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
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

const CX = 1330, CY = 640, R = 560;
const bg = (c: C) => { c.fillStyle = lg(c, 0, 0, W, H, '#03040a', '#060a18', '#020308'); c.fillRect(0, 0, W, H); const r = mulberry32(5); for (let i = 0; i < 420; i++) { const s = r() ** 4 * 2 + 0.4; el(c, r() * W, r() * H, s, s, al(['#ffffff', '#cfe0ff', '#ffe8c8'][i % 3], 0.2 + r() * 0.7)); } bl(c, 70, (c) => at(c, 400, 400, -0.6, 1, () => el(c, 0, 0, 700, 90, '#2a3a7a33'))); };
const LAND = (() => { const r = mulberry32(21), L: number[][] = []; for (let k = 0; k < 13; k++) { let lo = r() * TAU, la = (r() - 0.5) * 2; for (let i = 0; i < 70; i++) { lo += (r() - 0.5) * 0.2; la = cl(la + (r() - 0.5) * 0.17, -1.25, 1.25); L.push([lo, la, 0.055 + r() * 0.08, k]); } } return L; })();
const draw = (c: C, t: number) => {
  const P3 = (lo: number, la: number) => { const a = lo + TAU * t, x = Math.cos(la) * Math.sin(a), y = Math.sin(la), z = Math.cos(la) * Math.cos(a), T = 0.35; return [CX + R * (x * Math.cos(T) - y * Math.sin(T)), CY - R * (x * Math.sin(T) + y * Math.cos(T)), z]; };
  c.save(); c.shadowColor = '#3a8aff'; c.shadowBlur = 130; el(c, CX, CY, R, R, '#0a1e48'); c.restore(); el(c, CX, CY, R + 7, R + 7, null, '#6ab0ff66', 7); const g = c.createRadialGradient(CX - 260, CY - 300, 80, CX, CY, R); g.addColorStop(0, '#12366e'); g.addColorStop(0.6, '#08183c'); g.addColorStop(1, '#03081c'); el(c, CX, CY, R, R, g); c.save(); c.beginPath(); c.arc(CX, CY, R, 0, TAU); c.clip();
  LAND.forEach(([lo, la, s]) => { const [x, y, z] = P3(lo, la); if (z < 0) return; at(c, x, y, Math.atan2(y - CY, x - CX), 1, () => el(c, 0, 0, s * R * Math.max(0.12, z), s * R, '#142c4a')); }); LAND.forEach(([lo, la], i) => { if (i % 2) return; const r = mulberry32(i); for (let k = 0; k < 4; k++) { const [x, y, z] = P3(lo + (r() - 0.5) * 0.12, la + (r() - 0.5) * 0.12); if (z < 0.05) continue; gl(c, x, y, 9, '#ffb85a', 0.5 * z); el(c, x, y, 1.5, 1.5, al('#ffe0a0', z)); } });
  const Q = ['#ffd25a', '#ff6fa0', '#6fe8ff', '#b8ff8a', '#ffffff']; for (let i = 0; i < 74; i++) { const r = mulberry32(i + 300), L = LAND[Math.floor(r() * LAND.length)], lo = L[0] + (r() - 0.5) * 0.25, la = L[1] + (r() - 0.5) * 0.2, u = fr(t * (2 + Math.floor(r() * 2)) + r()) / 0.6; if (u > 1) continue; const [x, y, z] = P3(lo, la); if (z < 0.08) continue; const e = 1 - (1 - u) ** 3, fd = (1 - ss(0.45, 1, u)) * ss(0, 0.06, u), q = Q[i % 5], d = (26 + r() * 30) * e, an = Math.atan2(y - CY, x - CX); gl(c, x, y, 70, q, fd * 0.6 * z); at(c, x, y, an, [Math.max(0.3, z), 1], () => { for (let k = 0; k < 14; k++) { const a = k * TAU / 14; ln(c, Math.cos(a) * d * 0.55, Math.sin(a) * d * 0.55, Math.cos(a) * d, Math.sin(a) * d, al(q, fd), 2.2); el(c, Math.cos(a) * d, Math.sin(a) * d, 2, 2, al('#ffffff', fd)); } }); }
  for (let i = 0; i < 26; i++) { const r = mulberry32(i + 60), [x, y, z] = P3(r() * TAU, (r() - 0.5) * 2); if (z > 0) at(c, x, y, 0.3, [1, 0.35], () => gl(c, 0, 0, 120 * z + 20, '#a8c8f0', 0.16 * z, false)); } c.fillStyle = lg(c, CX - 200, CY - R, CX + 200, CY + R, '#7ac0ff3a', '#00000000', '#00000088'); c.fillRect(CX - R, CY - R, R * 2, R * 2); c.restore(); c.beginPath(); c.arc(CX, CY, R + 3, PI * 1.0, PI * 1.75); c.strokeStyle = '#a8d8ffaa'; c.lineWidth = 5; c.stroke(); gl(c, CX - 400, CY - 420, 300, '#4a9aff', 0.35);
  const sa = TAU * t + 2.2, sx = CX + Math.cos(sa) * 760, sy = CY - 60 + Math.sin(sa) * 250; if (Math.sin(sa) > 0 || Math.hypot(sx - CX, sy - CY) > R + 20) at(c, sx, sy, 0.4, 0.8, () => { rr(c, -14, -18, 28, 36, 4, '#d8dce8'); rr(c, -84, -12, 64, 24, 2, '#2a5ac8', '#a8c0ff', 2); rr(c, 20, -12, 64, 24, 2, '#2a5ac8', '#a8c0ff', 2); gl(c, 0, -20, 30, '#ff5a5a', 0.5 + 0.5 * wave(t, 10)); });
};
export const C0691OrbitBursts: React.FC = stage(bg, draw);
