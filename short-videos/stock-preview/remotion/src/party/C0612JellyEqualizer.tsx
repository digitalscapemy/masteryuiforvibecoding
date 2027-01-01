import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Bar penyama bunyi daripada agar-agar yang melambung dan bergetar. */
type C = CanvasRenderingContext2D;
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
/** Lengkung licin melalui titik. */
const cv = (c: C, p: number[][], s: Ink, w: number) => { c.beginPath(); c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < p.length - 1; i++) c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2); const e = p[p.length - 1]; c.lineTo(e[0], e[1]); c.strokeStyle = s as string; c.lineWidth = w; c.stroke(); };
const at = (c: C, x: number, y: number, a: number, s: number | number[], f: () => void) => { c.save(); c.translate(x, y); if (a) c.rotate(a); if (typeof s === 'number') { if (s !== 1) c.scale(s, s); } else c.scale(s[0], s[1]); f(); c.restore(); };
const mk = (w: number, h: number) => { const e = document.createElement('canvas'); e.width = w; e.height = h; return [e, e.getContext('2d', {willReadFrequently: true})!] as const; };
/** Bayang sentuh lembut. */
const sd = (c: C, x: number, y: number, rx: number, ry: number, o = 0.4, col = '#000000') => { c.save(); c.translate(x, y); c.scale(rx, ry); c.fillStyle = rg(c, 0, 0, 1, al(col, o), al(col, o * 0.62), al(col, o * 0.2), al(col, 0)); c.fillRect(-1, -1, 2, 2); c.restore(); };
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

const COL = ['#ff5f7e', '#ff8c4f', '#ffc83d', '#a6d84a', '#3fcf9f', '#3cb8e6', '#7f86f2', '#c774ea', '#ff6fb5'];
const bg = (c: C) => { c.fillStyle = lg(c, 0, 0, 0, H, '#ffe4d6', '#ffd3c7', '#fbc2bb'); c.fillRect(0, 0, W, H); P(c, 'M0 800H1920V1080H0Z', lg(c, 0, 800, 0, H, '#d9f4e6', '#b4e3d0')); bl(c, 30, (c) => sd(c, 960, 960, 900, 80, 0.3, '#35776a')); rr(c, 170, 880, 1580, 76, 38, lg(c, 0, 880, 0, 956, '#ffffff', '#f1f5f4', '#c5dcd5')); rr(c, 200, 866, 1520, 40, 20, lg(c, 0, 866, 0, 906, '#e9f6f1', '#ffffff')); };
const draw = (c: C, t: number) => {
  COL.forEach((col, i) => {
    const x = 300 + i * 165, n = 5, u = fr(t * 10 + i * 0.37), hit = Math.exp(-4 * u), lv = 0.42 + 0.26 * wave(t, 2, i * 0.13) + 0.13 * wave(t, 5, i * 0.29) + 0.09 * hit * ss(0, 0.15, u), h = 560 * lv + 60, y = 888, w = 62 - (lv - 0.4) * 22, jg = 15 * Math.sin(u * 19) * Math.exp(-3 * u) * ss(0, 0.1, u) * 1.4, sh = (k: number) => jg * k * k + 5 * wave(t, 4, i * 0.2) * k;
    const L: number[][] = [], R: number[][] = []; for (let j = 0; j <= 16; j++) { const k = j / 16, ww = w * (1 + 0.1 * (1 - k) + 0.05 * Math.sin(k * 7 + u * 12) * hit), yy = y - h * k; L.push([x - ww + sh(k), yy]); R.push([x + ww + sh(k), yy]); }
    const path = () => { const r = 24, tl = L[16], tr = R[16]; c.beginPath(); c.moveTo(L[0][0] + 14, y); L.slice(1, 16).forEach((p) => c.lineTo(p[0], p[1])); c.quadraticCurveTo(tl[0], tl[1], tl[0] + r, tl[1]); c.lineTo(tr[0] - r, tr[1]); c.quadraticCurveTo(tr[0], tr[1], R[15][0], R[15][1] + 2); R.slice(1, 15).reverse().forEach((p) => c.lineTo(p[0], p[1])); c.lineTo(R[0][0] - 14, y); c.closePath(); };
    sd(c, x, y + 8, w * 1.5, 20, 0.5, col); path(); c.fillStyle = lg(c, x - w, 0, x + w, 0, al(mix2(col, '#40103a', 0.18), 0.9), al(col, 0.72), al(mix2(col, '#ffffff', 0.35), 0.62), al(col, 0.86)); c.fill(); c.save(); path(); c.clip();
    c.fillStyle = lg(c, 0, y - h, 0, y, '#ffffff66', '#ffffff00', '#ffffff00', al(mix2(col, '#ffffff', 0.5), 0.75)); c.fillRect(x - 110, y - h, 220, h); for (let j = 0; j < 7; j++) { const k = fr(j * 0.27 + i * 0.1) * 0.85 + 0.06; el(c, x + sh(k) + ((j * 41) % 70) - 35, y - h * k, 5 + (j % 3) * 3, 5 + (j % 3) * 3, '#ffffff40', '#ffffff88', 1.5); } c.restore(); path(); c.strokeStyle = al(mix2(col, '#ffffff', 0.55), 0.9); c.lineWidth = 3; c.stroke();
    cv(c, [0.14, 0.3, 0.5, 0.7, 0.9].map((k) => [x - w * 0.66 + sh(k), y - h * k]), '#ffffffb0', 12); el(c, x + sh(1), y - h + 15, w * 0.62, 6, '#ffffffaa'); const pk = y - 620 * (0.78 + 0.2 * wave(t, 1, i * 0.13)) - 20; void pk; void n;
    const ho = 60 + 90 * (1 - (2 * u - 1) ** 2); at(c, x + sh(1), y - h - ho, t * TAU * (i % 2 ? 2 : -2), 1, () => { rr(c, -19, -19, 38, 38, 11, al(col, 0.8), al(mix2(col, '#ffffff', 0.6), 1), 3); rr(c, -11, -12, 12, 8, 4, '#ffffffcc'); });
  });
};
const mix2 = (a: string, b: string, k: number) => '#' + rgb(a).map((v, i) => Math.round(v + (rgb(b)[i] - v) * k).toString(16).padStart(2, '0')).join('');
export const C0612JellyEqualizer: React.FC = stage(bg, draw);
