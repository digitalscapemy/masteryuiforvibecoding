import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Awan dakwat merah jambu dan biru dalam air. */
type C = CanvasRenderingContext2D;
const PI = Math.PI;
const fr = (x: number) => x - Math.floor(x);
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const rgb = (h: string) => { if (h[0] === 'r') return h.match(/[\d.]+/g)!.slice(0, 3).map(Number); const s = h.length < 6 ? h.replace(/[^#]/g, '$&$&') : h; const n = parseInt(s.slice(1, 7), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const al = (a: string, o: number) => `rgba(${rgb(a).join(',')},${cl(o).toFixed(3)})`;
const lg = (c: C, x0: number, y0: number, x1: number, y1: number, ...s: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => g.addColorStop(i / (s.length - 1), v)); return g; };
const rg = (c: C, x: number, y: number, r: number, ...s: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => g.addColorStop(i / (s.length - 1), v)); return g; };
type Ink = string | CanvasGradient | CanvasPattern | null;
const P = (c: C, d: string, f: Ink, s?: Ink, w = 3) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: Ink, s?: Ink, w = 3, a = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), a, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
/** Lengkung licin melalui titik. */
const cv = (c: C, p: number[][], s: Ink, w: number) => { c.beginPath(); c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < p.length - 1; i++) c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2); const e = p[p.length - 1]; c.lineTo(e[0], e[1]); c.strokeStyle = s as string; c.lineWidth = w; c.stroke(); };
const mk = (w: number, h: number) => { const e = document.createElement('canvas'); e.width = w; e.height = h; return [e, e.getContext('2d', {willReadFrequently: true})!] as const; };
/** Bayang sentuh lembut. */
const sd = (c: C, x: number, y: number, rx: number, ry: number, o = 0.4, col = '#000000') => { c.save(); c.translate(x, y); c.scale(rx, ry); c.fillStyle = rg(c, 0, 0, 1, al(col, o), al(col, o * 0.62), al(col, o * 0.2), al(col, 0)); c.fillRect(-1, -1, 2, 2); c.restore(); };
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

const DK = Array.from({length: 560}, (_, i) => { const r = mulberry32(i * 5 + 2); return [r(), r(), r(), r(), r(), r()]; });
const bg = (c: C) => { c.fillStyle = lg(c, 0, 0, 0, H, '#ffffff', '#fbfbfe', '#eff1f8'); c.fillRect(0, 0, W, H); };
const draw = (c: C, t: number) => {
  c.globalCompositeOperation = 'multiply'; DK.forEach(([a, b, d, e, f, g], i) => { const s = i % 2, u = fr(t + a), sd = s ? 1 : -1, k = Math.sin(PI * u), e1 = 1 - Math.pow(1 - u, 2.1), lane = (b - 0.5), X0 = s ? W + 60 : -60, px = X0 - sd * e1 * (620 + 620 * d), py = 800 + lane * (150 + 520 * e1) - 190 * e1 * (0.5 + e * 0.7) + 60 * u * u, th = 2.2 * u + e * 6 + TAU * t * (i % 3 ? 1 : 0), tw = 34 + 110 * u * f, x = px + Math.cos(th) * tw + 60 * Math.sin(py * 0.006 + TAU * t + s * 2), y = py + Math.sin(th) * tw * 0.8 + 46 * Math.sin(px * 0.005 - TAU * t + s), rad = (26 + 130 * g) * (0.3 + 1.15 * e1), o = (0.05 + 0.2 * (1 - g)) * Math.min(1, k * 2.4) * (1 - 0.5 * u), q = s ? ['#3f9cf0', '#6ab8f8', '#2f7ce0', '#8a94f0'][i % 8 >> 1] : ['#ff5c96', '#ff8cb4', '#f43f80', '#e88af0'][i % 8 >> 1]; c.fillStyle = rg(c, x - rad * 0.2, y - rad * 0.24, rad, al(q, o * 1.25), al(q, o * 0.9), al(q, o * 0.34), al(q, 0)); c.beginPath(); c.arc(x, y, rad * 1.25, 0, TAU); c.fill(); }); for (let j = 0; j < 46; j++) { const r = mulberry32(j + 70), s = j % 2, sd = s ? 1 : -1, ph = r(), ln0 = r() - 0.5, am = 30 + r() * 70, n = 1 + Math.floor(r() * 2), q = s ? '#3f8ce8' : '#f0508c', p = Array.from({length: 26}, (_, i) => { const u = i / 25, X0 = s ? W + 40 : -40; return [X0 - sd * u * (760 + 420 * r2(j)), 800 + ln0 * (120 + 560 * u) - 190 * u + am * u * Math.sin(u * 7 - TAU * n * t + ph * 6) + 30 * Math.sin(u * 15 - TAU * n * t + ph * 9) * u]; }); c.globalAlpha = 0.035 + 0.05 * r(); cv(c, p, q, 14 + r() * 34); c.globalAlpha = 1; } c.globalCompositeOperation = 'source-over'; for (let j = 0; j < 30; j++) { const r = mulberry32(j + 170), s = j % 2, sd = s ? 1 : -1, ph = r(), ln0 = r() - 0.5, n = 1 + Math.floor(r() * 2), p = Array.from({length: 26}, (_, i) => { const u = i / 25, X0 = s ? W + 40 : -40; return [X0 - sd * u * (720 + 380 * r2(j + 9)), 790 + ln0 * (110 + 480 * u) - 190 * u + 60 * u * Math.sin(u * 8 - TAU * n * t + ph * 6)]; }); c.globalAlpha = 0.07; cv(c, p, '#ffffff', 10 + r() * 22); c.globalAlpha = 1; } for (let i = 0; i < 36; i++) { const r = mulberry32(i + 400), u = fr(t * (1 + i % 2) + r()), R = 3 + r() * 9; const x = r() * W + 20 * Math.sin(u * 9 + i), y = 1100 - u * 1160; el(c, x, y, R, R, al('#ffffff', 0.4), al('#9aa8c8', 0.45 * Math.sin(PI * u)), 1.8); el(c, x - R * 0.3, y - R * 0.3, R * 0.25, R * 0.25, '#ffffff'); }
};
const r2 = (i: number) => mulberry32(i + 999)();
export const C0779InkReveal: React.FC = stage(bg, draw);
