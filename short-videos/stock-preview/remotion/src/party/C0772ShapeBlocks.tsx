import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Blok kayu berbentuk menyusun sendiri. */
type C = CanvasRenderingContext2D;
const PI = Math.PI;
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
const rr = (c: C, x: number, y: number, w: number, h: number, r: number, f: Ink, s?: Ink, lw = 3) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw; c.stroke(); } };
const pl = (c: C, pts: number[][], f: Ink, s?: Ink, w = 3, close = true) => { c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const at = (c: C, x: number, y: number, a: number, s: number | number[], f: () => void) => { c.save(); c.translate(x, y); if (a) c.rotate(a); if (typeof s === 'number') { if (s !== 1) c.scale(s, s); } else c.scale(s[0], s[1]); f(); c.restore(); };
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

const bg = (c: C) => { c.fillStyle = lg(c, 0, 0, 0, 720, '#f4ece0', '#fbf5ea'); c.fillRect(0, 0, W, 720); rr(c, 0, 690, W, 40, 0, '#ffffff'); c.fillStyle = lg(c, 0, 730, 0, H, '#dcb488', '#ecc89c'); c.fillRect(0, 730, W, 350); for (let i = 0; i < 14; i++) { const x = 960 + (i - 7) * 180; ln(c, x, 730, 960 + (x - 960) * 1.9, H, '#b8875844', 4); } bl(c, 30, (c) => { pl(c, [[1100, 0], [1420, 0], [900, 1080], [420, 1080]], '#ffffff77'); pl(c, [[1480, 0], [1620, 0], [1160, 1080], [960, 1080]], '#ffffff55'); el(c, 700, 940, 400, 34, '#7a4a2088'); }); nz(c, 0.07, 4, 4); };
const gr = (c: C, x: number, y: number, w: number, h: number, q: string, s: number) => { const r = mulberry32(s); for (let i = 0; i < 7; i++) { const yy = y + (i + r()) * h / 7; P(c, `M${x} ${yy}C${x + w * 0.3} ${yy + r() * 10 - 5} ${x + w * 0.7} ${yy + r() * 10 - 5} ${x + w} ${yy}`, null, al(mix(q, '#5a3010', 0.5), 0.2), 2.4); } };
const draw = (c: C, t: number) => {
  const shp = (k: string, w: number, h: number, q: string, s: number) => { const d = 20, lt = mix(q, '#ffffff', 0.34), dk = mix(q, '#5a3010', 0.3); const paths: Record<string, string> = {r: `M${-w / 2} ${-h}H${w / 2}V0H${-w / 2}Z`, t: `M${-w / 2} 0L0 ${-h}L${w / 2} 0Z`, a: `M${-w / 2} ${-h}H${w / 2}V0H${w * 0.27}A${w * 0.27} ${w * 0.27} 0 0 0 ${-w * 0.27} 0H${-w / 2}Z`, h: `M${-w / 2} 0A${w / 2} ${w / 2} 0 0 1 ${w / 2} 0Z`, c: `M${-w / 2} ${-h}H${w / 2}V0H${-w / 2}Z`}; c.save(); c.translate(d, -d * 0.7); P(c, paths[k], dk); c.restore(); if (k === 'r' || k === 'a' || k === 'c') { pl(c, [[-w / 2, -h], [w / 2, -h], [w / 2 + d, -h - d * 0.7], [-w / 2 + d, -h - d * 0.7]], lt); pl(c, [[w / 2, -h], [w / 2 + d, -h - d * 0.7], [w / 2 + d, -d * 0.7], [w / 2, 0]], dk); } if (k === 't') pl(c, [[0, -h], [w / 2, 0], [w / 2 + d, -d * 0.7], [d, -h - d * 0.7]], dk); P(c, paths[k], k === 'c' ? lg(c, -w / 2, 0, w / 2, 0, dk, lt, q, dk) : lg(c, -w / 2, -h, w / 2, 0, lt, q, mix(q, '#5a3010', 0.14))); c.save(); c.clip(new Path2D(paths[k])); gr(c, -w / 2, -h, w, h, q, s); c.restore(); P(c, paths[k], null, al('#ffffff', 0.4), 3); };
  const BK: [string, number, number, string, number, number, number, number, number][] = [['r', 130, 130, '#d8a468', 520, 0, 90, 940, 0.3], ['r', 130, 130, '#d86a5a', 880, 0, 1250, 960, -0.2], ['a', 490, 150, '#6a9ab8', 700, 130, 1500, 900, 0], ['c', 90, 170, '#e8b84a', 540, 280, 300, 1000, 1.57], ['c', 90, 170, '#e8b84a', 860, 280, 1060, 1010, -1.57], ['r', 470, 60, '#e4b884', 700, 450, 1420, 1030, 0], ['r', 150, 100, '#7aaa7a', 700, 510, 180, 1010, -0.1], ['t', 220, 130, '#d86a5a', 700, 610, 1700, 1010, 0.2], ['t', 120, 90, '#6a9ab8', 510, 510, 420, 1040, -0.1], ['t', 120, 90, '#6a9ab8', 890, 510, 1180, 1050, 0.1]]; const Y0 = 930; BK.forEach(([k, w, h, q, x, z, fx, fy, fa], i) => { const s = 0.04 + i * 0.045, e = 0.93 - (BK.length - 1 - i) * 0.036, u = ss(s, s + 0.085, t) * (1 - ss(e - 0.075, e, t)), up = 4 * u * (1 - u), v = ss(0.3, 1, u), X = lp(fx, x, ss(0, 0.75, u)), Y = lp(fy, Y0 - z, v) - up * (150 + z * 0.3) * (1 - v * 0.5), ld = cl((t - s - 0.085) / 0.05), b = ld > 0 && ld < 1 ? 0.05 * Math.sin(ld * PI * 2) * (1 - ld) : 0; if (u < 0.6) el(c, X + 14, fy + 4, w * 0.56, 13, al('#6a3a14', 0.34 * (1 - u / 0.6))); at(c, X, Y, fa * (1 - u) + 0.5 * up * (i % 2 ? 1 : -1) * 0.5, [1 + b, 1 - b], () => shp(k, w, h, q, i + 3)); }); at(c, 1560, 560 + 0, 0, 1, () => {});
  const bx = 1660 + 70 * wave(t, 1), br = 52; el(c, bx + 10, 872, 46, 9, '#6a3a1455'); el(c, bx, 822, br, br, rg(c, bx - 16, 800, 90, '#fff0d8', '#e0b078', '#a8703c')); at(c, bx, 822, 70 * wave(t, 1) / br, 1, () => { c.beginPath(); c.ellipse(0, 0, br - 2, 16, 0.3, 0, TAU); c.strokeStyle = '#d86a5a'; c.lineWidth = 9; c.stroke(); }); for (let i = 0; i < 24; i++) { const r = mulberry32(i), u = fr(t + r()); el(c, r() * W + 30 * Math.sin(u * 6 + i), 860 - u * 760, 3.4, 3.4, al('#fffbe8', 0.9 * Math.sin(PI * u))); }
};
export const C0772ShapeBlocks: React.FC = stage(bg, draw);
