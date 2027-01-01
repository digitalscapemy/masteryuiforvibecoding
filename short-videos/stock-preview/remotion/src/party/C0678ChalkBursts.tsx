import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Bunga api kapur terlukis dan terpadam di papan hijau. */
type C = CanvasRenderingContext2D;
const PI = Math.PI;
const fr = (x: number) => x - Math.floor(x);
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const rgb = (h: string) => { if (h[0] === 'r') return h.match(/[\d.]+/g)!.slice(0, 3).map(Number); const s = h.length < 6 ? h.replace(/[^#]/g, '$&$&') : h; const n = parseInt(s.slice(1, 7), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const al = (a: string, o: number) => `rgba(${rgb(a).join(',')},${cl(o).toFixed(3)})`;
type Ink = string | CanvasGradient | CanvasPattern | null;
const P = (c: C, d: string, f: Ink, s?: Ink, w = 3) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: Ink, s?: Ink, w = 3, a = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), a, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number, f: Ink, s?: Ink, lw = 3) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw; c.stroke(); } };
/** Lengkung licin melalui titik. */
const cv = (c: C, p: number[][], s: Ink, w: number) => { c.beginPath(); c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < p.length - 1; i++) c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2); const e = p[p.length - 1]; c.lineTo(e[0], e[1]); c.strokeStyle = s as string; c.lineWidth = w; c.stroke(); };
const mk = (w: number, h: number) => { const e = document.createElement('canvas'); e.width = w; e.height = h; return [e, e.getContext('2d', {willReadFrequently: true})!] as const; };
/** Tekstur bintik pegun (kertas/kanvas/pasir). */
const nz = (c: C, o = 0.06, seed = 3, px = 2, x = 0, y = 0, w = W, h = H) => { const r = mulberry32(seed), [e, g] = mk(256, 256), d = g.createImageData(256, 256); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * r() * 255 * o; } g.putImageData(d, 0, 0); c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.scale(px / 2, px / 2); c.fillStyle = c.createPattern(e, 'repeat')!; c.fillRect(x * 2 / px, y * 2 / px, w * 2 / px, h * 2 / px); c.restore(); };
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

const bg = (c: C) => { c.fillStyle = '#2f5a46'; c.fillRect(0, 0, W, H); const r = mulberry32(7); bl(c, 22, (c) => { for (let i = 0; i < 26; i++) { const x = r() * W, y = r() * H; P(c, `M${x} ${y}q${200 - r() * 400} ${r() * 120 - 60} ${300 - r() * 600} ${r() * 200 - 100}`, null, '#ffffff12', 60 + r() * 90); } }); nz(c, 0.16, 3, 3); rr(c, 0, 0, W, H, 0, null, '#8a5a34', 62); rr(c, 32, 32, W - 64, H - 64, 0, null, '#5a3820', 6); for (let i = 0; i < 60; i++) ln(c, r() * W, r() > 0.5 ? r() * 26 : H - r() * 26, r() * W, r() > 0.5 ? 10 : H - 10, '#6a421f22', 2); rr(c, 660, 1028, 600, 30, 5, '#a8744a'); [['#ffffff', 720], ['#ffb0c0', 830], ['#ffe08a', 930], ['#a0d8ff', 1040]].forEach(([q, x]) => rr(c, x as number, 1014, 74, 18, 6, q as string)); rr(c, 1140, 996, 100, 34, 5, '#3a4a5a'); rr(c, 1140, 1018, 100, 12, 3, '#e8e0d0'); };
const draw = (c: C, t: number) => {
  const jt = Math.floor(t * 60) % 3; const chalk = (pts: number[][], q: string, w: number, u: number, o: number, sd1: number) => { if (u <= 0 || o <= 0.01) return; const r = mulberry32(sd1 + jt), n = pts.length - 1, m = u * n, P2: number[][] = []; for (let i = 0; i <= Math.ceil(m); i++) { const k = Math.min(i, m), a = pts[Math.min(n, Math.floor(k))], b = pts[Math.min(n, Math.floor(k) + 1)], f = k - Math.floor(k); P2.push([lp(a[0], b[0], f) + (r() - 0.5) * 2.4, lp(a[1], b[1], f) + (r() - 0.5) * 2.4]); } if (P2.length < 2) return; cv(c, P2, al(q, 0.28 * o), w * 1.5); cv(c, P2, al(q, 0.8 * o), w * 0.72); c.save(); c.setLineDash([2, 5, 1, 7]); cv(c, P2.map(([x, y]) => [x + 1.5, y + 2]), al('#2f5a46', 0.7 * o), w * 0.5); c.restore(); };
  const F: [number, number, number, number, string, string, number][] = [[330, 300, 190, 0, '#ffffff', '#ffe08a', 0], [1590, 290, 200, 0.2, '#ffb0c0', '#ffffff', 1], [960, 230, 140, 0.42, '#ffe08a', '#a0d8ff', 2], [1500, 760, 170, 0.6, '#a0d8ff', '#ffffff', 0], [400, 760, 170, 0.78, '#b0f0b0', '#ffb0c0', 1]];
  F.forEach(([x, y, R, o, a, b, kind], k) => { const u = fr(t - o) / 0.97; if (u > 1) return; const fd = 1 - ss(0.72, 1, u); const n = 14; for (let i = 0; i < n; i++) { const an = i * TAU / n + k, v = cl((u - 0.03 - i * 0.012) / 0.1), L = R * (i % 2 ? 1 : 0.72); chalk(Array.from({length: 7}, (_, j) => { const s = 0.25 + 0.75 * j / 6; return [x + Math.cos(an) * L * s + (kind === 1 ? Math.sin(s * 9) * 9 * -Math.sin(an) : 0), y + Math.sin(an) * L * s + (kind === 2 ? 46 * s * s : 0)]; }), i % 2 ? a : b, 9, v, fd, i + k * 30); const w = cl((u - 0.16 - i * 0.01) / 0.06); if (w > 0) { const X = x + Math.cos(an) * (L + 30), Y = y + Math.sin(an) * (L + 30) + (kind === 2 ? 46 : 0); if (kind === 0) chalk(Array.from({length: 11}, (_, j) => { const q = j * TAU * 2 / 10 * 1 - PI / 2; return [X + Math.cos(q * 1) * 13, Y + Math.sin(q * 1) * 13]; }).slice(0, 7), b, 6, w, fd, i); else { chalk([[X - 11, Y - 11], [X + 11, Y + 11]], b, 7, w, fd, i); chalk([[X + 11, Y - 11], [X - 11, Y + 11]], b, 7, w, fd, i + 5); } } } const g = cl((u - 0.3) / 0.12); chalk(Array.from({length: 26}, (_, j) => { const q = j * TAU / 25; return [x + Math.cos(q) * R * 0.17, y + Math.sin(q) * R * 0.17]; }), a, 8, g, fd, k); if (u > 0.72) for (let i = 0; i < 24; i++) { const v = (u - 0.72) / 0.28; el(c, x + Math.cos(i * 2.4) * R * fr(i * 0.618), y + Math.sin(i * 2.4) * R * fr(i * 0.618) + 90 * v, 3, 3, al('#ffffff', 0.5 * (1 - v))); } });
};
export const C0678ChalkBursts: React.FC = stage(bg, draw);
