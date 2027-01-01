import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Cakera terbang melintas dan berpusing, gaya Memphis. */
type C = CanvasRenderingContext2D;
const fr = (x: number) => x - Math.floor(x);
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const rgb = (h: string) => { if (h[0] === 'r') return h.match(/[\d.]+/g)!.slice(0, 3).map(Number); const s = h.length < 6 ? h.replace(/[^#]/g, '$&$&') : h; const n = parseInt(s.slice(1, 7), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const mix = (a: string, b: string, k: number, o = 1) => { const p = rgb(a), q = rgb(b); k = cl(k); return `rgba(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join(',')},${o})`; };
type Ink = string | CanvasGradient | CanvasPattern | null;
const P = (c: C, d: string, f: Ink, s?: Ink, w = 3) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: Ink, s?: Ink, w = 3, a = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), a, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number, f: Ink, s?: Ink, lw = 3) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw; c.stroke(); } };
const pl = (c: C, pts: number[][], f: Ink, s?: Ink, w = 3, close = true) => { c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
/** Lengkung licin melalui titik. */
const cv = (c: C, p: number[][], s: Ink, w: number) => { c.beginPath(); c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < p.length - 1; i++) c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2); const e = p[p.length - 1]; c.lineTo(e[0], e[1]); c.strokeStyle = s as string; c.lineWidth = w; c.stroke(); };
const at = (c: C, x: number, y: number, a: number, s: number | number[], f: () => void) => { c.save(); c.translate(x, y); if (a) c.rotate(a); if (typeof s === 'number') { if (s !== 1) c.scale(s, s); } else c.scale(s[0], s[1]); f(); c.restore(); };
const mk = (w: number, h: number) => { const e = document.createElement('canvas'); e.width = w; e.height = h; return [e, e.getContext('2d', {willReadFrequently: true})!] as const; };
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

const K = '#1a1a3a';
const bg = (c: C) => { c.fillStyle = '#4ab8f0'; c.fillRect(0, 0, W, H); P(c, 'M0 780C300 620 560 700 820 800S1500 960 1920 760V1080H0Z', '#ffd83a'); P(c, 'M0 900C400 780 700 860 1000 940S1600 1020 1920 900V1080H0Z', '#ff8a3a'); el(c, 1640, 220, 190, 190, '#ff6f9a'); for (let y = 0; y < 9; y++) for (let x = 0; x < 9; x++) el(c, 90 + x * 34 + (y % 2) * 17, 90 + y * 30, 6, 6, '#ffffff'); for (let i = 0; i < 9; i++) ln(c, 1260 + i * 30, 900, 1390 + i * 30, 1060, K, 7); [[420, 640], [1180, 130], [1760, 560], [220, 480]].forEach(([x, y], i) => at(c, x, y, i, 1, () => P(c, 'M-70 0l28 -34l28 68l28 -68l28 68l28 -68', null, i % 2 ? '#ffffff' : K, 9))); [[700, 960, '#ffffff'], [1500, 840, '#4ab8f0'], [300, 980, '#ff6f9a']].forEach(([x, y, q], i) => at(c, x as number, y as number, i * 0.7, 1, () => { pl(c, [[-40, 34], [40, 34], [0, -38]], q as string, K, 7); })); };
const disc = (c: C, x: number, y: number, R: number, tl: number, roll: number, sp: number, a: string, b: string) => at(c, x, y, roll, [1, tl], () => { const h = R * 0.2 / Math.max(tl, 0.3); el(c, 0, h, R, R, mix(a, K, 0.45), K, 8); el(c, 0, 0, R, R, a, K, 8); el(c, 0, 0, R * 0.8, R * 0.8, null, mix(a, '#ffffff', 0.5), 7); at(c, 0, 0, sp, 1, () => { for (let i = 0; i < 6; i++) { const q = i * TAU / 6; c.beginPath(); c.moveTo(Math.cos(q) * R * 0.25, Math.sin(q) * R * 0.25); c.arc(0, 0, R * 0.68, q, q + TAU / 12); c.closePath(); c.fillStyle = b; c.fill(); } star(c, 0, 0, R * 0.3, R * 0.14, 5, 0, '#ffffff', K, 5); }); });
const draw = (c: C, t: number) => {
  const D: [number, number, number, number, number, string, string][] = [[0, 620, -330, 92, 1, '#ff5a5a', '#ffd83a'], [0.22, 300, 210, 74, -1, '#ffd83a', '#ff8a3a'], [0.42, 840, -240, 118, 1, '#8a5af0', '#4ae0d0'], [0.62, 480, -360, 66, -1, '#ffffff', '#ff6f9a'], [0.8, 160, 260, 100, 1, '#3fd08a', '#ffffff'], [0.33, 720, 120, 60, -1, '#ff8a3a', '#ffffff']]; for (let i = 0; i < 12; i++) { const x = 130 + i * 160, y = 130 + ((i * 271) % 820), a = TAU * t * (i % 2 ? 1 : -1) * 1; at(c, x, y, a + i, 1, () => (i % 3 === 0 ? ln(c, -24, 0, 24, 0, '#ffffff', 11) : i % 3 === 1 ? el(c, 0, 0, 15, 15, null, K, 7) : rr(c, -14, -14, 28, 28, 3, '#ff6f9a', K, 6))); }
  D.forEach(([o, y0, bend, R, d, a, b], k) => { const P2 = (u: number) => { const s = d > 0 ? u : 1 - u; return [-260 + s * 3060, y0 + bend * 4 * u * (1 - u) * 0.7]; }, u = fr(t * (k % 2 ? 1 : 1) + o), pts: number[][] = []; for (let i = 0; i <= 26; i++) pts.push(P2(u - 0.02 - i * 0.0085)); [-1, 0, 1].forEach((m, j) => { const q = [a, '#ffffff', b][j]; cv(c, pts.map(([x, y], i) => [x, y + m * R * 0.42 * (1 - i / 34)]), q, 15 - j * 2); }); const [x, y] = P2(u), q = P2(u + 0.01), sl = Math.atan2(q[1] - y, Math.abs(q[0] - x)) * d; disc(c, x, y, R, 0.42 + 0.12 * wave(t, 2, o), sl + 0.16 * d * wave(t, 2, o + 0.2), TAU * 9 * t * d + k, a, b); });
};
export const C0738FlyingDiscs: React.FC = stage(bg, draw);
