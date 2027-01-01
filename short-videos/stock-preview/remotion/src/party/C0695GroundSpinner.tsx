import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Gasing api tanah dari atas, gelang percik hijau emas. */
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
/** Bayang sentuh lembut. */
const sd = (c: C, x: number, y: number, rx: number, ry: number, o = 0.4, col = '#000000') => { c.save(); c.translate(x, y); c.scale(rx, ry); c.fillStyle = rg(c, 0, 0, 1, al(col, o), al(col, o * 0.62), al(col, o * 0.2), al(col, 0)); c.fillRect(-1, -1, 2, 2); c.restore(); };
const vg = (c: C, o = 0.35, col = '#000000') => { const g = c.createRadialGradient(W / 2, H * 0.48, H * 0.42, W / 2, H / 2, W * 0.66); g.addColorStop(0, al(col, 0)); g.addColorStop(1, al(col, o)); c.fillStyle = g; c.fillRect(0, 0, W, H); };
/** Tekstur bintik pegun (kertas/kanvas/pasir). */
const nz = (c: C, o = 0.06, seed = 3, px = 2, x = 0, y = 0, w = W, h = H) => { const r = mulberry32(seed), [e, g] = mk(256, 256), d = g.createImageData(256, 256); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * r() * 255 * o; } g.putImageData(d, 0, 0); c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.scale(px / 2, px / 2); c.fillStyle = c.createPattern(e, 'repeat')!; c.fillRect(x * 2 / px, y * 2 / px, w * 2 / px, h * 2 / px); c.restore(); };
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

const bg = (c: C) => { c.fillStyle = lg(c, 0, 0, W, H, '#3a3c42', '#2a2b30', '#1f2024'); c.fillRect(0, 0, W, H); const r = mulberry32(5); for (let i = 0; i < 90; i++) el(c, r() * W, r() * H, 60 + r() * 180, 40 + r() * 120, r() > 0.5 ? '#ffffff07' : '#0000000e'); nz(c, 0.22, 4, 2); nz(c, 0.1, 9, 5); [[1180, 0, 1150, 1080]].forEach(([a, b, d, e]) => { ln(c, a, b, d, e, '#141518', 9); ln(c, a + 6, b, d + 6, e, '#55575e', 2); }); P(c, 'M0 300L160 340L240 300L420 420L460 560', null, '#15161a', 4); P(c, 'M1920 800L1700 760L1640 830L1480 800', null, '#15161a', 4); };
const draw = (c: C, t: number) => {
  const px = (s: number) => [680 + 90 * Math.cos(TAU * s * 2), 540 + 70 * Math.sin(TAU * s * 2)], [X, Y] = px(t); gl(c, X, Y, 820, '#8aff6a', 0.24 + 0.04 * wave(t, 11)); gl(c, X, Y, 460, '#ffd25a', 0.4);
  c.globalCompositeOperation = 'lighter'; for (let i = 0; i < 1100; i++) { const r = mulberry32(i), sp = 6 + Math.floor(r() * 7), u = fr(t * sp + r()), t0 = t - u / sp, [ox, oy] = px(t0), a0 = TAU * 30 * t0 + (i % 2) * PI + r() * 0.5, v = 200 + r() * 480, sw = a0 - PI / 2 - 0.25, d = v * (1 - (1 - u) ** 2), dr = (q: number) => { const e = v * (1 - (1 - q) ** 2); return [ox + Math.cos(a0) * 44 + Math.cos(sw + q * 0.5) * e, oy + Math.sin(a0) * 44 + Math.sin(sw + q * 0.5) * e]; }, A = dr(u), B = dr(Math.max(0, u - 0.045)); void d; ln(c, B[0], B[1], A[0], A[1], al(i % 3 === 0 ? '#ffffff' : i % 3 === 1 ? '#ffd25a' : '#7aff6a', (1 - u) ** 1.1 * ss(0, 0.04, u)), 1.4 + r() * 2.8); } for (let k = 0; k < 2; k++) for (let j = 0; j < 26; j++) { const a = TAU * 30 * t + k * PI - j * 0.07; c.beginPath(); c.arc(X, Y, 50 + j * 1.2, a - 0.09, a); c.strokeStyle = al('#fffbe0', 1 - j / 26); c.lineWidth = 15 * (1 - j / 26) + 1; c.stroke(); } c.globalCompositeOperation = 'source-over';
  sd(c, X + 8, Y + 12, 70, 66, 0.5); at(c, X, Y, TAU * 30 * t, 1, () => { for (let i = 0; i < 9; i++) { c.beginPath(); for (let j = 0; j <= 30; j++) { const q = j * 0.21 * 3, R = 6 + j * 1.3; j ? c.lineTo(Math.cos(q) * R, Math.sin(q) * R) : c.moveTo(R, 0); } c.strokeStyle = i ? '#c8402f' : '#7a1f18'; c.lineWidth = i ? 6 : 11; if (i < 2) c.stroke(); } el(c, 0, 0, 12, 12, '#ffe08a'); }); gl(c, X, Y, 130, '#fff6c8', 0.75); vg(c, 0.45);
};
export const C0695GroundSpinner: React.FC = stage(bg, draw);
