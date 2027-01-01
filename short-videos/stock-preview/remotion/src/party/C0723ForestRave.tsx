import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Cendawan berdenyut warna seperti pesta rave kecil di hutan. */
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
/** Bayang sentuh lembut. */
const sd = (c: C, x: number, y: number, rx: number, ry: number, o = 0.4, col = '#000000') => { c.save(); c.translate(x, y); c.scale(rx, ry); c.fillStyle = rg(c, 0, 0, 1, al(col, o), al(col, o * 0.62), al(col, o * 0.2), al(col, 0)); c.fillRect(-1, -1, 2, 2); c.restore(); };
const vg = (c: C, o = 0.35, col = '#000000') => { const g = c.createRadialGradient(W / 2, H * 0.48, H * 0.42, W / 2, H / 2, W * 0.66); g.addColorStop(0, al(col, 0)); g.addColorStop(1, al(col, o)); c.fillStyle = g; c.fillRect(0, 0, W, H); };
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

const bg = (c: C) => { c.fillStyle = lg(c, 0, 0, 0, H, '#0c0620', '#1a0c3a', '#0e1030'); c.fillRect(0, 0, W, H); const r = mulberry32(7); for (let L = 0; L < 3; L++) { bl(c, 10 - L * 4, (c) => { for (let i = 0; i < 11; i++) { const x = r() * W, w = 40 + r() * 60 + L * 20; P(c, `M${x - w} 900Q${x - w * 0.4} 500 ${x - w * 0.5} -20H${x + w * 0.5}Q${x + w * 0.4} 500 ${x + w} 900Z`, ['#1f1248', '#170d38', '#0f0828'][L]); } }); } P(c, 'M0 820Q400 740 900 800T1920 790V1080H0Z', '#0c1428'); for (let i = 0; i < 400; i++) { const x = r() * W, y = 810 + r() * 270; el(c, x, y, 10 + r() * 22, 6 + r() * 12, mix('#0c1428', '#1f4a3a', r() * 0.8)); } };
const M: [number, number, number, number, string, string][] = [[420, 930, 1.15, 0, '#ff3fb4', '#ffc0ec'], [700, 990, 0.7, 0.25, '#3fffb0', '#d8ffe8'], [960, 900, 1.6, 0.5, '#8a5aff', '#dcd0ff'], [1230, 1000, 0.8, 0.75, '#ffe23f', '#fffbd0'], [1500, 930, 1.25, 0.1, '#3fc8ff', '#d0f4ff'], [1720, 1000, 0.65, 0.6, '#ff3fb4', '#ffc0ec'], [200, 1000, 0.6, 0.85, '#3fc8ff', '#d0f4ff'], [1060, 1020, 0.5, 0.35, '#3fffb0', '#d8ffe8']];
const draw = (c: C, t: number) => {
  const bt = (p: number) => { const u = fr(t * 10 + p * 2); return Math.exp(-3.5 * u) * ss(0, 0.15, u) * 1.3; }; c.globalCompositeOperation = 'lighter'; for (let i = 0; i < 7; i++) { const x = 180 + i * 260, a = 0.34 * wave(t, 1, i * 0.17), q = M[i][4]; pl(c, [[x - 10, 900], [x + 10, 900], [x + Math.sin(a + 0.1) * 1100, 900 - Math.cos(a) * 1000], [x + Math.sin(a - 0.1) * 1100, 900 - Math.cos(a) * 1000]], lg(c, x, 900, x + Math.sin(a) * 1000, 0, al(q, 0.2 + 0.14 * bt(i * 0.13)), al(q, 0))); } c.globalCompositeOperation = 'source-over';
  M.slice().sort((a, b) => a[1] - b[1]).forEach(([x, y, s, p, q, l]) => { const b = bt(p), hop = b * 12, sq = 1 + 0.05 * b, sw = 0.05 * wave(t, 5, p); gl(c, x, y - 260 * s, 430 * s, q, 0.32 + 0.4 * b); sd(c, x, y, 150 * s, 26 * s, 0.35 + 0.3 * b, q); at(c, x, y, sw, s, () => { P(c, `M-36 6C-20 -80 -26 -160 -22 ${-230 - hop}H22C26 -160 20 -80 40 6Q0 20 -36 6Z`, lg(c, -40, 0, 40, 0, mix(l, '#2a1a5a', 0.45), l, mix(l, '#2a1a5a', 0.35))); for (let i = -1; i < 2; i++) ln(c, i * 11, -10, i * 8, -220 - hop, al(q, 0.4), 3); P(c, `M-26 ${-170 - hop}Q0 ${-150 - hop} 26 ${-170 - hop}L36 ${-146 - hop}Q0 ${-122 - hop} -36 ${-146 - hop}Z`, al(l, 0.9)); at(c, 0, -236 - hop, 0, [sq, 2 - sq], () => { el(c, 0, 0, 150, 34, mix(q, '#1a0c3a', 0.45)); for (let i = -9; i <= 9; i++) ln(c, i * 2.4, 12, i * 15.4, 30 * Math.sqrt(1 - (i / 10) ** 2) - 2, al(l, 0.55 + 0.4 * b), 3); P(c, 'M-152 4C-150 -90 -80 -150 0 -150S150 -90 152 4C100 -24 -100 -24 -152 4Z', rg(c, -40, -96, 210, l, q, mix(q, '#1a0c3a', 0.35))); [[-84, -62, 21], [-22, -106, 25], [48, -74, 22], [104, -38, 15], [-38, -44, 13], [12, -36, 11]].forEach(([a, d, R]) => { el(c, a, d, R, R * 0.8, al('#ffffff', 0.55 + 0.45 * b)); gl(c, a, d, R * 2.6, '#ffffff', 0.5 * b); }); }); }); });
  for (let i = 0; i < 150; i++) { const r = mulberry32(i + 500), m = M[Math.floor(r() * 8)], u = fr(t * (1 + Math.floor(r() * 2)) + r()), x = m[0] + (r() - 0.5) * 300 * m[2] + 70 * Math.sin(u * 7 + r() * 6), y = m[1] - 250 * m[2] - u * 560, k = Math.sin(PI * u); gl(c, x, y, 7 + r() * 11, r() > 0.5 ? m[4] : m[5], k); el(c, x, y, 1.8, 1.8, al('#ffffff', k)); } for (let i = 0; i < 50; i++) { const r = mulberry32(i + 800), x = r() * W, h = 50 + r() * 110; P(c, `M${x - 5} 1090Q${x} ${1060 - h * 0.5} ${x + r() * 50 - 25 + 7 * wave(t, 2, r())} ${1060 - h}Q${x + 6} ${1060 - h * 0.4} ${x + 6} 1090Z`, '#08101c'); } vg(c, 0.45);
};
export const C0723ForestRave: React.FC = stage(bg, draw);
