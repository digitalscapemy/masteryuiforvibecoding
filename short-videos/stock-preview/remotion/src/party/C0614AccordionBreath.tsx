import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

/** Akordion bernafas: belos mengembang dan menguncup di jalan batu. */
type C = CanvasRenderingContext2D;
const PI = Math.PI;
const fr = (x: number) => x - Math.floor(x);
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const rgb = (h: string) => { if (h[0] === 'r') return h.match(/[\d.]+/g)!.slice(0, 3).map(Number); const s = h.length < 6 ? h.replace(/[^#]/g, '$&$&') : h; const n = parseInt(s.slice(1, 7), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const al = (a: string, o: number) => `rgba(${rgb(a).join(',')},${cl(o).toFixed(3)})`;
const lg = (c: C, x0: number, y0: number, x1: number, y1: number, ...s: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => g.addColorStop(i / (s.length - 1), v)); return g; };
const rg = (c: C, x: number, y: number, r: number, ...s: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => g.addColorStop(i / (s.length - 1), v)); return g; };
type Ink = string | CanvasGradient | CanvasPattern | null;
const P = (c: C, d: string, f: Ink, s?: Ink, w = 3) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: Ink, s?: Ink, w = 3, a = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), a, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number, f: Ink, s?: Ink, lw = 3) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw; c.stroke(); } };
const pl = (c: C, pts: number[][], f: Ink, s?: Ink, w = 3, close = true) => { c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const at = (c: C, x: number, y: number, a: number, s: number | number[], f: () => void) => { c.save(); c.translate(x, y); if (a) c.rotate(a); if (typeof s === 'number') { if (s !== 1) c.scale(s, s); } else c.scale(s[0], s[1]); f(); c.restore(); };
const mk = (w: number, h: number) => { const e = document.createElement('canvas'); e.width = w; e.height = h; return [e, e.getContext('2d', {willReadFrequently: true})!] as const; };
/** Bayang sentuh lembut. */
const sd = (c: C, x: number, y: number, rx: number, ry: number, o = 0.4, col = '#000000') => { c.save(); c.translate(x, y); c.scale(rx, ry); c.fillStyle = rg(c, 0, 0, 1, al(col, o), al(col, o * 0.62), al(col, o * 0.2), al(col, 0)); c.fillRect(-1, -1, 2, 2); c.restore(); };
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

const bg = (c: C) => {
  c.fillStyle = lg(c, 0, 0, 0, 760, '#f6dcb4', '#f2b892', '#d98d7e'); c.fillRect(0, 0, W, H); const r = mulberry32(6);
  for (let i = 0; i < 9; i++) { const s = i < 5 ? 1 : -1, k = i < 5 ? i : i - 5, x = s > 0 ? -60 + k * 130 : 1980 - k * 150 - 190, h = 560 - k * 70, w = 190, col = ['#a86f6c', '#bd8575', '#c99a82', '#d5a98b', '#deb795'][k]; rr(c, x, 800 - h, w, h, 0, col); P(c, `M${x - 8} ${800 - h}L${x + 20} ${740 - h}H${x + w - 20}L${x + w + 8} ${800 - h}Z`, '#5d5570'); for (let a = 0; a < 3; a++) for (let b = 0; b < 6; b++) if (b * 84 < h - 130) { const on = r() > 0.55; rr(c, x + 20 + a * 56, 830 - h + b * 84, 32, 54, 3, on ? '#ffe3a0' : '#6d5468'); rr(c, x + 12 + a * 56, 830 - h + b * 84, 7, 54, 0, '#7f8f96'); rr(c, x + 53 + a * 56, 830 - h + b * 84, 7, 54, 0, '#7f8f96'); } }
  P(c, 'M0 790H1920V1080H0Z', '#8d7a80'); for (let y = 0; y < 9; y++) { const Y = 796 + y * y * 3.6, h = 9 + y * 7; for (let x = -1; x < 46 - y * 2.6; x++) { const w = W / (44 - y * 2.6); rr(c, x * w + (y % 2) * w * 0.5 + 2, Y, w - 5, h - 3, h * 0.35, ['#a8939a', '#9a868f', '#b8a4a4', '#867480'][Math.floor(r() * 4)]); } } nz(c, 0.14, 9, 3); sd(c, 960, 985, 700, 46, 0.55, '#3a2233');
};
const draw = (c: C, t: number) => {
  const o = 0.5 + 0.5 * wave(t, 2), half = 150 + 260 * o, y0 = 520, y1 = 960, n = 15, bend = 46 * o;
  const top = (u: number) => -bend * Math.sin(PI * u), L = 960 - half, R = 960 + half;
  for (let i = 0; i < n; i++) { const a = i / n, b = (i + 1) / n, m = (a + b) / 2, xa = lp(L, R, a), xb = lp(L, R, b), xm = lp(L, R, m), d = 22; pl(c, [[xa, y0 + 24 + top(a)], [xm, y0 + 24 - d + top(m)], [xm, y1 - 24 + d * 0.6 + top(m) * 0.3], [xa, y1 - 24 + top(a) * 0.3]], '#a8242d'); pl(c, [[xm, y0 + 24 - d + top(m)], [xb, y0 + 24 + top(b)], [xb, y1 - 24 + top(b) * 0.3], [xm, y1 - 24 + d * 0.6 + top(m) * 0.3]], '#d8433f'); ln(c, xm, y0 + 24 - d + top(m), xm, y1 - 24 + d * 0.6 + top(m) * 0.3, '#f6d9a8', 5); for (let k = 0; k < 4; k++) { const yy = lp(y0 + 60, y1 - 60, k / 3) + top(m) * 0.6; pl(c, [[xm, yy - 16], [xm + (xb - xm) * 0.8, yy], [xm, yy + 16], [xm - (xm - xa) * 0.8, yy]], '#f6c95a'); } }
  const a = 0.05 * o; at(c, L, 740, -a, 1, () => { rr(c, -220, -232, 224, 464, 34, '#7a1822'); rr(c, -214, -238, 214, 464, 34, '#c5333a'); P(c, 'M-190 -210H-60Q-40 -210 -46 -190L-70 -110Q-76 -90 -100 -90H-190Z', '#f6d9a8'); for (let i = 0; i < 12; i++) { const p = pulse(t, fr(i * 0.618), 0.03); rr(c, -258 + p * 8, -200 + i * 33, 92, 30, 5, i % 2 ? '#fff6e2' : '#f4e6cc'); } for (let i = 0; i < 11; i++) if (i % 7 !== 2 && i % 7 !== 6) rr(c, -258, -178 + i * 33, 56, 18, 4, '#3a1d2a'); for (let i = 0; i < 3; i++) el(c, -66, -20 + i * 62, 20, 20, '#f6c95a', '#7a1822', 4); rr(c, -150, 150, 120, 14, 7, '#f6c95a'); });
  at(c, R, 740, a, 1, () => { rr(c, 2, -232, 208, 464, 34, '#7a1822'); rr(c, -4, -238, 208, 464, 34, '#c5333a'); rr(c, 22, -206, 156, 400, 20, '#a8242d'); for (let i = 0; i < 9; i++) for (let j = 0; j < 4; j++) { const p = pulse(t, fr((i * 4 + j) * 0.618), 0.02); el(c, 46 + j * 36 + (i % 2) * 5, -178 + i * 42, 12 - p * 3, 12 - p * 3, p > 0.4 ? '#ffe9a8' : '#fff6e2'); } });
  for (let i = 0; i < 20; i++) { const u = fr(t * 2 + i * 0.618), x = 960 + Math.sin(i * 2.4) * (half + 60) + 30 * wave(t, 2, i * 0.3), y = 470 - u * 330, k = Math.sin(PI * u); c.globalAlpha = k * 0.9; at(c, x, y, 0.3 * wave(t, 2, i * 0.2), 0.7 + 0.3 * k, () => { const q = ['#fff3d8', '#c5333a', '#5d5570'][i % 3]; el(c, -8, 18, 13, 9, q, null, 0, -0.4); ln(c, 4, 14, 4, -32, q, 5); P(c, 'M4 -32Q26 -22 22 2', null, q, 5); }); } c.globalAlpha = 1;
};
export const C0614AccordionBreath: React.FC = stage(bg, draw);
