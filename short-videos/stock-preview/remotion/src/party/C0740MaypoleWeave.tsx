import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Reben menganyam pada tiang maypole, seni rakyat Nordik. */
type C = CanvasRenderingContext2D;
const PI = Math.PI;
const fr = (x: number) => x - Math.floor(x);
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const rgb = (h: string) => { if (h[0] === 'r') return h.match(/[\d.]+/g)!.slice(0, 3).map(Number); const s = h.length < 6 ? h.replace(/[^#]/g, '$&$&') : h; const n = parseInt(s.slice(1, 7), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const mix = (a: string, b: string, k: number, o = 1) => { const p = rgb(a), q = rgb(b); k = cl(k); return `rgba(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join(',')},${o})`; };
const al = (a: string, o: number) => `rgba(${rgb(a).join(',')},${cl(o).toFixed(3)})`;
const lg = (c: C, x0: number, y0: number, x1: number, y1: number, ...s: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => g.addColorStop(i / (s.length - 1), v)); return g; };
type Ink = string | CanvasGradient | CanvasPattern | null;
const P = (c: C, d: string, f: Ink, s?: Ink, w = 3) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: Ink, s?: Ink, w = 3, a = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), a, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number, f: Ink, s?: Ink, lw = 3) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw; c.stroke(); } };
const pl = (c: C, pts: number[][], f: Ink, s?: Ink, w = 3, close = true) => { c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const at = (c: C, x: number, y: number, a: number, s: number | number[], f: () => void) => { c.save(); c.translate(x, y); if (a) c.rotate(a); if (typeof s === 'number') { if (s !== 1) c.scale(s, s); } else c.scale(s[0], s[1]); f(); c.restore(); };
const mk = (w: number, h: number) => { const e = document.createElement('canvas'); e.width = w; e.height = h; return [e, e.getContext('2d', {willReadFrequently: true})!] as const; };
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

const BL = '#1f4a7a', RD = '#d8453f', YE = '#f4b83a', GR = '#4a8a5a', CR = '#fff8ea';
const ros = (c: C, x: number, y: number, s: number, q: string, m: string, a = 0) => at(c, x, y, a, s, () => { for (let i = 0; i < 8; i++) at(c, 0, 0, i * TAU / 8, 1, () => { P(c, 'M0 -6C-15 -20 -13 -42 0 -48C13 -42 15 -20 0 -6Z', q); ln(c, 0, -16, 0, -34, CR, 3); }); el(c, 0, 0, 13, 13, m); el(c, 0, 0, 5, 5, CR); });
const bg = (c: C) => { c.fillStyle = '#e4f0f4'; c.fillRect(0, 0, W, H); nz(c, 0.07, 3, 3); P(c, 'M0 800Q480 700 960 780T1920 760V1080H0Z', '#a8cc8a'); P(c, 'M0 890Q480 820 960 870T1920 860V1080H0Z', '#7ab070'); const r = mulberry32(4); [[130, 780, 1], [320, 750, 0.8], [1620, 750, 0.85], [1810, 776, 1]].forEach(([x, y, s], i) => at(c, x, y, 0, s, () => { rr(c, -80, -110, 160, 120, 0, RD); rr(c, -84, -112, 10, 124, 0, CR); rr(c, 74, -112, 10, 124, 0, CR); pl(c, [[-100, -108], [0, -190], [100, -108]], BL); rr(c, -18, -56, 36, 66, 0, CR); [-56, 34].forEach((d) => { rr(c, d, -76, 26, 30, 0, CR); ln(c, d + 13, -76, d + 13, -46, BL, 3); }); void i; })); for (let i = 0; i < 64; i++) { const x = r() * W, y = 890 + r() * 170, s = 0.3 + (y - 880) / 380; if (Math.abs(x - 960) < 130) continue; ln(c, x, y, x, y + 46 * s, GR, 6 * s); ros(c, x, y, s, [RD, YE, CR, BL][i % 4], i % 4 === 1 ? RD : YE, r()); } for (const s of [-1, 1]) at(c, 960 + s * 800, 250, 0, [s, 1], () => { P(c, 'M90 250C60 120 40 20 -60 -60C-120 -110 -170 -60 -130 -20C-100 10 -60 -30 -90 -50', null, GR, 11); for (let i = 0; i < 6; i++) at(c, 66 - i * 22, 160 - i * 38, -0.7 - i * 0.16, 1, () => { P(c, 'M0 0C12 -34 52 -40 76 -22C58 10 24 14 0 0Z', i % 2 ? GR : '#8ab86a'); }); ros(c, -54, -74, 1.5, RD, YE); ros(c, 60, 60, 1, YE, RD); ros(c, 96, 220, 0.9, BL, YE); ros(c, -140, -10, 0.8, BL, YE); }); };
const draw = (c: C, t: number) => {
  const X = 960, Y0 = 130, Y1 = 970, N = 8, QR = [RD, YE, BL, '#ffffff', '#e88aa0', GR, '#f08a3a', '#8a6ab0'], R = 560, wd = 0.5 - 0.5 * Math.cos(TAU * t), wr = lp(0.06, 0.5, wd); el(c, X, Y1 + 6, 130, 22, '#3a6a3a66'); const wrY = Y0 + 60 + wr * (Y1 - Y0); const end = (i: number) => { const d = i % 2 ? 1 : -1, a = i * TAU / N + d * TAU * (wd * 1.5) + d * 0.3 * Math.sin(TAU * t) * 0, rr0 = R * lp(1, 0.84, wd) + 50 * Math.sin(a * 2 + i); return [X + Math.cos(a) * rr0, Y1 - 120 + Math.sin(a) * rr0 * 0.24, Math.sin(a), a] as number[]; };
  const rib = (i: number) => { const [ex, ey, z, a] = end(i), sx = X + Math.cos(a) * 13, sy = wrY, n = 20, A: number[][] = [], B: number[][] = []; for (let j = 0; j <= n; j++) { const u = j / n, x = lp(sx, ex, u), y = lp(sy, ey, u) + 110 * 4 * u * (1 - u) * 0.5 + 10 * Math.sin(u * 8 - TAU * 3 * t + i) * u, w = 11 + 5 * Math.sin(u * 7 - TAU * 2 * t + i * 2); A.push([x, y - w]); B.push([x, y + w]); } pl(c, [...A, ...B.reverse()], mix(QR[i], '#1a2a4a', z < 0 ? 0.16 : 0), al('#1a2a4a', 0.28), 2); const tl = 7 * wave(t, 4, i * 0.2); pl(c, [[ex - 4, ey - 12], [ex + Math.cos(a) * 46, ey - 18 + tl], [ex + Math.cos(a) * 30, ey + tl], [ex + Math.cos(a) * 46, ey + 20 + tl], [ex - 4, ey + 12]], QR[i], al('#1a2a4a', 0.28), 2); }; const ord = Array.from({length: N}, (_, i) => i).sort((a, b) => end(a)[2] - end(b)[2]); ord.filter((i) => end(i)[2] < 0).forEach(rib); rr(c, X - 17, Y0, 34, Y1 - Y0, 8, lg(c, X - 17, 0, X + 17, 0, '#e8dcc0', '#ffffff', '#d0bf9a')); const bnd = Math.max(1, Math.floor((wrY - Y0 - 40) / 22)); for (let j = 0; j < bnd; j++) { const y = Y0 + 46 + j * 22; for (let k = 0; k < 2; k++) { const q = QR[(j * 2 + k * 3) % N]; pl(c, k ? [[X - 21, y], [X + 21, y + 15], [X + 21, y + 30], [X - 21, y + 15]] : [[X + 21, y], [X - 21, y + 15], [X - 21, y + 30], [X + 21, y + 15]], q, al('#1a2a4a', 0.25), 1.5); } } ord.filter((i) => end(i)[2] >= 0).forEach(rib);
  at(c, X, Y0 + 20, 0.04 * wave(t, 2), 1, () => { el(c, 0, 0, 150, 42, null, GR, 30); for (let i = 0; i < 26; i++) { const a = i * TAU / 26; at(c, Math.cos(a) * 150, Math.sin(a) * 42, a + 0.15 * wave(t, 2, i * 0.1), 1, () => P(c, 'M0 0C10 -20 36 -22 48 0C36 14 10 14 0 0Z', i % 2 ? '#8ab86a' : GR)); } for (let i = 0; i < 13; i++) { const a = i * TAU / 13 + TAU / 13 * 0; ros(c, Math.cos(a) * 150, Math.sin(a) * 42, 0.56, [RD, YE, CR, BL][i % 4], i % 4 === 1 ? RD : YE, TAU / 8 * t * 2); } }); el(c, X, Y0 - 24, 24, 24, YE, RD, 6); const fx = Array.from({length: 10}, (_, j) => [X + j * 12, Y0 - 86 + Math.sin(j * 0.7 - TAU * 3 * t) * j]); void fx; for (let i = 0; i < 9; i++) { const u = fr(t + i * 0.618), x = 240 + ((i * 337) % 1440); ros(c, x + 46 * wave(t, 1, i * 0.3), 80 + u * 720, 0.34 * Math.sin(PI * u), [RD, YE, BL][i % 3], CR, u * 6); }
};
export const C0740MaypoleWeave: React.FC = stage(bg, draw);
