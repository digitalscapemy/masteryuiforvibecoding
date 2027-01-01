import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kotak pindah rumah terbuka, barang timbul. */
type C = CanvasRenderingContext2D;
const PI = Math.PI;
const fr = (x: number) => x - Math.floor(x);
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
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
const SPR: Record<string, HTMLCanvasElement> = {};
/** Cahaya tambah (sprite gradien dicache). */
const gl = (c: C, x: number, y: number, r: number, col: string, o = 1, add = true) => {
  if (o <= 0.004 || r <= 0) return;
  let s = SPR[col];
  if (!s) { const [e, g] = mk(128, 128); g.fillStyle = rg(g, 64, 64, 64, al(col, 1), al(col, 0.42), al(col, 0.14), al(col, 0.03), al(col, 0)); g.fillRect(0, 0, 128, 128); s = SPR[col] = e; }
  const a = c.globalAlpha, m = c.globalCompositeOperation; c.globalAlpha = a * cl(o); if (add) c.globalCompositeOperation = 'lighter'; c.drawImage(s, x - r, y - r, r * 2, r * 2); c.globalAlpha = a; c.globalCompositeOperation = m;
};
/** Tekstur bintik pegun (kertas/kanvas/pasir). */
const nz = (c: C, o = 0.06, seed = 3, px = 2, x = 0, y = 0, w = W, h = H) => { const r = mulberry32(seed), [e, g] = mk(256, 256), d = g.createImageData(256, 256); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * r() * 255 * o; } g.putImageData(d, 0, 0); c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.scale(px / 2, px / 2); c.fillStyle = c.createPattern(e, 'repeat')!; c.fillRect(x * 2 / px, y * 2 / px, w * 2 / px, h * 2 / px); c.restore(); };
/** Lapisan kabur: dilukis pada 1/4 saiz, dikaburkan sekali, dibesarkan semula. Untuk lapisan pegun sahaja. */
const bl = (c: C, px: number, f: (c: C) => void) => { const [e, g] = mk(W / 2, H / 2), [e2, g2] = mk(W / 2, H / 2), m = c.getTransform(); g.setTransform(m.a / 4, m.b / 4, m.c / 4, m.d / 4, m.e / 4, m.f / 4); g.lineCap = g.lineJoin = 'round'; f(g); g2.filter = `blur(${px / 2}px)`; g2.drawImage(e, 0, 0); c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.imageSmoothingQuality = 'high'; c.drawImage(e2, 0, 0, W * 2, H * 2); c.restore(); };
const ln = (c: C, x0: number, y0: number, x1: number, y1: number, s: Ink, w = 3) => { c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.strokeStyle = s as string; c.lineWidth = w; c.stroke(); };
const star = (c: C, x: number, y: number, R: number, r: number, n: number, a: number, f: Ink, s?: Ink, w = 3) => pl(c, Array.from({length: n * 2}, (_, i) => { const q = a + (i * Math.PI) / n - Math.PI / 2, k = i % 2 ? r : R; return [x + Math.cos(q) * k, y + Math.sin(q) * k]; }), f, s, w);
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

const clay = (c: C, d: string, q: string, x: number, y: number, r: number) => { c.save(); c.translate(6, 10); P(c, d, '#3a2a1a2c'); c.restore(); P(c, d, rg(c, x - r * 0.35, y - r * 0.5, r * 1.9, mix(q, '#ffffff', 0.42), q, mix(q, '#4a2a1a', 0.3))); };
const bg = (c: C) => { c.fillStyle = lg(c, 0, 0, 0, 760, '#c4dcc0', '#dcecd4'); c.fillRect(0, 0, W, 780); rr(c, 1330, 110, 380, 420, 18, '#fffaf0'); rr(c, 1356, 136, 328, 368, 10, lg(c, 0, 136, 0, 504, '#a8dcf0', '#e4f6fa')); el(c, 1600, 210, 36, 36, '#fff4b8'); P(c, 'M1356 440Q1500 360 1684 430V504H1356Z', '#9acc8a'); rr(c, 1510, 130, 20, 380, 6, '#fffaf0'); rr(c, 1350, 310, 340, 20, 6, '#fffaf0'); rr(c, 1310, 520, 420, 34, 15, '#fffaf0'); rr(c, 0, 740, W, 44, 0, '#fffaf0'); rr(c, 0, 780, W, 300, 0, lg(c, 0, 780, 0, H, '#d8a474', '#e8bc8c')); for (let i = 0; i < 5; i++) ln(c, 0, 800 + i * 66, W, 800 + i * 66, '#b8845644', 6); bl(c, 22, (c) => { pl(c, [[1000, 800], [1330, 800], [1100, 1070], [680, 1070]], '#fff4d088'); [[420, 960, 250], [960, 1000, 280], [1480, 970, 250]].forEach(([x, y, r]) => el(c, x, y, r, 36, '#6a3a1a77')); }); nz(c, 0.13, 7, 5); };
const draw = (c: C, t: number) => {
  const B = (x: number, y: number, w: number, h: number, p: number, q: string, f: (u: number) => void) => { const ph = fr(t + p), o = ss(0.04, 0.16, ph) * (1 - ss(0.74, 0.88, ph)), sq = 1 + 0.05 * Math.sin(ph * 60) * Math.exp(-((ph - 0.12) ** 2) * 260) + 0.05 * Math.sin(ph * 60) * Math.exp(-((ph - 0.86) ** 2) * 260); at(c, x, y, 0, [2 - sq, sq], () => { const D = mix(q, '#4a2a1a', 0.45), top = -h; pl(c, [[-w, top], [-w + 40, top - 50], [w - 40, top - 50], [w, top]], D); if (o > 0.02) at(c, 0, top - 50, 0, 1, () => pl(c, [[-w + 40, 0], [w - 40, 0], [w - 24, -86 * o], [-w + 24, -86 * o]], mix(q, '#4a2a1a', 0.16))); c.save(); c.beginPath(); c.rect(-w * 2.4, top - 1200, w * 4.8, 1200 + 6); c.clip(); f(o + 0.05 * o * Math.sin(ph * 40) * Math.exp(-ph * 9 + 1)); c.restore(); clay(c, `M${-w} ${top}H${w}L${w - 8} -8Q${w - 10} 0 ${w - 22} 0H${-w + 22}Q${-w + 10} 0 ${-w + 8} -8Z`, q, 0, -h / 2, w); rr(c, -30, top, 60, h * 0.3, 2, '#fff0d0aa'); [-1, 1].forEach((d) => { const e = o * 1.9; pl(c, [[d * w, top], [d * w * (1 - Math.cos(e) * 0.98) + d * 0, top], [d * (w - Math.cos(e) * w * 0.98), top - Math.sin(e) * 90 + 10 * (1 - o)], [d * (w - Math.cos(e) * w * 0.9), top - Math.sin(e) * 90 + 14]], mix(q, '#ffffff', 0.1)); pl(c, [[d * w, top + 4], [d * (w - Math.cos(e) * w * 0.98), top - Math.sin(e) * 90 + 6], [d * (w - Math.cos(e) * w * 0.98), top - Math.sin(e) * 90 + 30], [d * w, top + 34]], mix(q, '#ffffff', 0.18), mix(q, '#4a2a1a', 0.2), 3); }); at(c, w * 0.5, -h * 0.3, 0, 1, () => { P(c, 'M-26 20V-8L0 -30L26 -8V20Z', null, '#8a5a34', 6); }); }); };
  const sw = (k: number) => 0.06 * wave(t, 2, k); B(430, 950, 210, 250, 0, '#d8a066', (u) => { at(c, -50, -250 + 330 * (1 - u), sw(0), 1, () => { rr(c, -8, -250, 16, 280, 6, '#e8c050'); clay(c, 'M-100 -240L-56 -370Q0 -384 56 -370L100 -240Q0 -222 -100 -240Z', '#ffdc7a', 0, -300, 90); gl(c, 0, -220, 210, '#fff0a0', 0.5 * u); }); at(c, 90, -250 + 250 * (1 - u), sw(0.3) + 0.12, 1, () => [['#5a9a8a', 46], ['#e8806a', 40], ['#f4f0e0', 34]].forEach(([q, w], i) => clay(c, `M${-46 + i * 42} ${-150 - (w as number)}h36q6 0 6 6v220h-48v-220q0 -6 6 -6Z`, q as string, -28 + i * 42, -130, 60))); });
  B(1480, 960, 205, 230, 0.66, '#cc9258', (u) => { at(c, -60, -230 + 300 * (1 - u), sw(0.5) - 0.06, 1, () => { clay(c, 'M-76 -150A76 76 0 1 1 76 -150A76 76 0 1 1 -76 -150Z', '#fff4e4', 0, -150, 80); el(c, 0, -150, 58, 58, '#ffffff'); for (let i = 0; i < 12; i++) ln(c, Math.cos(i * TAU / 12) * 46, -150 + Math.sin(i * TAU / 12) * 46, Math.cos(i * TAU / 12) * 53, -150 + Math.sin(i * TAU / 12) * 53, '#5a7a6a', 5); ln(c, 0, -150, Math.sin(TAU * t) * 42, -150 - Math.cos(TAU * t) * 42, '#e8806a', 7); ln(c, 0, -150, 22, -168, '#5a7a6a', 9); rr(c, -20, -76, 40, 100, 6, '#e8d8c0'); }); at(c, 84, -230 + 280 * (1 - u), sw(0.1) + 0.1, 1, () => { clay(c, 'M-52 -210H52V-70H-52Z', '#5a9a8a', 0, -140, 70); rr(c, -36, -194, 72, 108, 4, '#fdf4e0'); P(c, 'M-36 -110L-6 -150L14 -126L26 -140L36 -124V-86H-36Z', '#8ac08a'); el(c, 16, -170, 10, 10, '#ffc04a'); rr(c, -12, -70, 24, 90, 2, '#4a8070'); }); });
  B(960, 1000, 250, 280, 0.33, '#e0aa70', (u) => { at(c, 0, -280 + 400 * (1 - u), sw(0.2) * 0.6, 1, () => { for (let i = 0; i < 11; i++) { const a = -PI / 2 + (i - 5) * 0.26 + 0.05 * wave(t, 3, i * 0.11), L = 250 - Math.abs(i - 5) * 20; at(c, 0, -50, a, 1, () => { c.save(); c.translate(0, 0); clay(c, `M0 -8C${L * 0.3} -50 ${L * 0.8} -46 ${L} 0C${L * 0.8} 42 ${L * 0.3} 40 0 8Z`, ['#5aa868', '#7cc47c', '#4a9460'][i % 3], L * 0.5, 0, 90); c.restore(); ln(c, 14, 0, L - 20, 0, '#2f6a3c55', 4); }); } clay(c, 'M-80 -70H80L62 60H-62Z', '#ee8a70', 0, 0, 90); rr(c, -90, -88, 180, 32, 14, '#f8a48c'); }); });
  for (let i = 0; i < 36; i++) { const k = i % 3, ph = fr(t + [0, 0.33, 0.66][k]), u = cl((ph - 0.07) / 0.32), x0 = [430, 960, 1480][k], y0 = [680, 690, 710][k], r = mulberry32(i), a = -PI / 2 + (r() - 0.5) * 2.1; if (u > 0 && u < 1) { const D = (1 - Math.exp(-3 * u)) * (240 + r() * 200), q = ['#ffc04a', '#ee8a70', '#5a9a8a', '#fffaf0'][i % 4]; at(c, x0 + Math.cos(a) * D, y0 + Math.sin(a) * D + 300 * u * u, i + u * 6, (1 - ss(0.6, 1, u)) * ss(0, 0.06, u), () => i % 2 ? el(c, 0, 0, 13, 13, q) : star(c, 0, 0, 19, 8, 5, 0, q)); } }
};
export const C0766MovingBoxes: React.FC = stage(bg, draw);
