import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Krincing kayu bergoncang dengan manik pastel. */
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
const el = (c: C, x: number, y: number, rx: number, ry: number, f: Ink, s?: Ink, w = 3, a = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), a, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number, f: Ink, s?: Ink, lw = 3) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw; c.stroke(); } };
const at = (c: C, x: number, y: number, a: number, s: number | number[], f: () => void) => { c.save(); c.translate(x, y); if (a) c.rotate(a); if (typeof s === 'number') { if (s !== 1) c.scale(s, s); } else c.scale(s[0], s[1]); f(); c.restore(); };
const mk = (w: number, h: number) => { const e = document.createElement('canvas'); e.width = w; e.height = h; return [e, e.getContext('2d', {willReadFrequently: true})!] as const; };
const vg = (c: C, o = 0.35, col = '#000000') => { const g = c.createRadialGradient(W / 2, H * 0.48, H * 0.42, W / 2, H / 2, W * 0.66); g.addColorStop(0, al(col, 0)); g.addColorStop(1, al(col, o)); c.fillStyle = g; c.fillRect(0, 0, W, H); };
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

const bg = (c: C) => { c.fillStyle = lg(c, 0, 0, W, H, '#f6ecdd', '#eadcc6', '#d8c4a8'); c.fillRect(0, 0, W, H); for (let i = 0; i < 480; i++) ln(c, i * 4, 0, i * 4, H, i % 2 ? '#ffffff22' : '#a88a6418', 2); for (let i = 0; i < 270; i++) ln(c, 0, i * 4, W, i * 4, i % 2 ? '#ffffff22' : '#a88a6418', 2); nz(c, 0.12, 5, 3); bl(c, 26, (c) => { P(c, 'M-40 900C400 760 700 1000 1200 860S1800 700 1960 780', null, '#a88a6455', 44); P(c, 'M-40 860C400 720 700 960 1200 820S1800 660 1960 740', null, '#ffffff99', 36); P(c, 'M-40 240C300 130 500 260 800 130S1200 40 1400 -40', null, '#a88a6440', 38); P(c, 'M-40 210C300 100 500 230 800 100S1200 10 1400 -70', null, '#ffffff88', 30); }); };
const wd = (c: C, x0: number, y0: number, x1: number, y1: number) => lg(c, x0, y0, x1, y1, '#f4d4a4', '#e4b47c', '#c48e58', '#a87040');
const draw = (c: C, t: number) => {
  const sh = wave(t, 10) * (0.55 + 0.45 * wave(t, 1, -0.25)), a = 0.62 + 0.11 * sh, X = 1230, Y = 520 + 6 * wave(t, 20) * 0.4; const body = (shd: boolean) => { if (shd) { c.globalAlpha = 0.22; rr(c, -32, 130, 64, 470, 30, '#5a3a1a'); el(c, 0, -60, 250, 250, null, '#5a3a1a', 54); el(c, 0, 610, 62, 50, '#5a3a1a'); c.globalAlpha = 1; } }; c.save(); c.translate(36, 52); at(c, X, Y, a, 1, () => body(true)); c.restore(); at(c, X, Y, a, 1, () => {
    rr(c, -30, 160, 60, 430, 28, wd(c, -30, 0, 34, 0)); for (let i = 0; i < 5; i++) P(c, `M${-20 + i * 9} 190C${-24 + i * 10} 320 ${-14 + i * 8} 440 ${-20 + i * 9} 560`, null, '#9a643433', 3); rr(c, -42, 196, 84, 34, 17, lg(c, -42, 0, 42, 0, '#c8e4d8', '#8cc4b0', '#5f9a86')); rr(c, -40, 242, 80, 24, 12, lg(c, -40, 0, 40, 0, '#fcd8d0', '#f0a89c', '#c87e74')); el(c, 0, 606, 58, 52, rg(c, -18, 588, 84, '#ffe8c8', '#e4b47c', '#a87040'));
    c.beginPath(); c.arc(0, -60, 250, 0, TAU); c.strokeStyle = '#8a5a2c'; c.lineWidth = 62; c.stroke(); c.strokeStyle = lg(c, -250, -300, 250, 190, '#ffe4bc', '#e8bc84', '#c89058', '#b47c48'); c.lineWidth = 56; c.stroke(); c.beginPath(); c.arc(-4, -64, 262, PI * 1.02, PI * 1.55); c.strokeStyle = '#ffffff88'; c.lineWidth = 9; c.stroke(); for (let k = 0; k < 4; k++) { c.beginPath(); c.arc(0, -60, 232 + k * 11, 0.3 + k, 2.2 + k); c.strokeStyle = '#9a643433'; c.lineWidth = 3; c.stroke(); }
    const bar = (y: number, n: number, q: string[], ph: number) => { ln(c, -232, y + 5, 232, y + 5, '#8a5a2c', 15); ln(c, -232, y, 232, y, '#e8c090', 13); ln(c, -232, y - 3, 232, y - 3, '#fff0d4', 3); const w = 54, room = 440 - n * w, sl = sh * 0.5 + 0.5, sx = -220 + room * sl; for (let i = 0; i < n; i++) { const gap = (i - (n - 1) / 2) * 3 * Math.abs(wave(t, 10, 0.25)), x = sx + w / 2 + i * w + gap, c0 = q[i % q.length], ry = i % 2 === ph ? 44 : 34; el(c, x + 5, y + 7, w / 2, ry, '#5a3a1a22'); el(c, x, y, w / 2, ry, rg(c, x - 9, y - ry * 0.4, ry * 1.5, mix(c0, '#ffffff', 0.72), c0, mix(c0, '#5a3a3a', 0.34))); const sp = TAU * (sl * 1.2); for (let k = 0; k < 3; k++) { const z = Math.cos(sp + k * TAU / 3), yy = y + Math.sin(sp + k * TAU / 3) * ry * 0.8; if (z > 0) el(c, x, yy, w / 2 * 0.82, 3.4 * z, al('#ffffff', 0.5)); } el(c, x - 8, y - ry * 0.5, 7, 6, '#ffffffcc'); } }; bar(-150, 4, ['#f4b4a8', '#fff0d8', '#f4c88a'], 0); bar(-40, 5, ['#a4d4c0', '#fff0d8', '#c4b4e4', '#f4b4a8'], 1); bar(70, 3, ['#a8cce8', '#f4d48a', '#a4d4c0'], 0); });
  [[240, 880, 46, '#f4b4a8'], [360, 950, 34, '#a4d4c0'], [1740, 180, 40, '#a8cce8'], [1660, 110, 28, '#f4d48a']].forEach(([x, y, r, q], i) => { const X1 = (x as number) + 12 * wave(t, 1, i * 0.25), R = r as number; el(c, X1 + 16, (y as number) + 22, R, R * 0.9, '#5a3a1a30'); el(c, X1, y as number, R, R, rg(c, X1 - R * 0.35, (y as number) - R * 0.4, R * 1.5, '#ffffff', q as string, mix(q as string, '#5a3a3a', 0.3))); }); for (let i = 0; i < 3; i++) { const u = fr(t * 5 + i / 3); [-1, 1].forEach((d) => { c.beginPath(); c.arc(X + 30, Y - 60, 340 + u * 120, d > 0 ? -1.15 : PI - 0.5, d > 0 ? -0.5 : PI + 0.15); c.strokeStyle = al('#c48e58', 0.34 * Math.sin(PI * u) * Math.abs(0.55 + 0.45 * wave(t, 1, -0.25))); c.lineWidth = 7; c.stroke(); }); } vg(c, 0.16);
};
export const C0756WoodRattle: React.FC = stage(bg, draw);
