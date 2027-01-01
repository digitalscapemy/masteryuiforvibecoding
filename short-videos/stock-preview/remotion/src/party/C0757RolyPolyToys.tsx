import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Mainan tonggeng haiwan bergoyang di rak. */
type C = CanvasRenderingContext2D;
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const rgb = (h: string) => { if (h[0] === 'r') return h.match(/[\d.]+/g)!.slice(0, 3).map(Number); const s = h.length < 6 ? h.replace(/[^#]/g, '$&$&') : h; const n = parseInt(s.slice(1, 7), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const mix = (a: string, b: string, k: number, o = 1) => { const p = rgb(a), q = rgb(b); k = cl(k); return `rgba(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join(',')},${o})`; };
const lg = (c: C, x0: number, y0: number, x1: number, y1: number, ...s: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => g.addColorStop(i / (s.length - 1), v)); return g; };
const rg = (c: C, x: number, y: number, r: number, ...s: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => g.addColorStop(i / (s.length - 1), v)); return g; };
type Ink = string | CanvasGradient | CanvasPattern | null;
const P = (c: C, d: string, f: Ink, s?: Ink, w = 3) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: Ink, s?: Ink, w = 3, a = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), a, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number, f: Ink, s?: Ink, lw = 3) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw; c.stroke(); } };
const pl = (c: C, pts: number[][], f: Ink, s?: Ink, w = 3, close = true) => { c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const at = (c: C, x: number, y: number, a: number, s: number | number[], f: () => void) => { c.save(); c.translate(x, y); if (a) c.rotate(a); if (typeof s === 'number') { if (s !== 1) c.scale(s, s); } else c.scale(s[0], s[1]); f(); c.restore(); };
const mk = (w: number, h: number) => { const e = document.createElement('canvas'); e.width = w; e.height = h; return [e, e.getContext('2d', {willReadFrequently: true})!] as const; };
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

const bg = (c: C) => { c.fillStyle = lg(c, 0, 0, 0, 830, '#ffe2d0', '#ffd0b8'); c.fillRect(0, 0, W, H); for (let i = 0; i < 16; i++) rr(c, i * 130 - 20, 0, 60, 830, 0, '#ffffff26'); bl(c, 34, (c) => { pl(c, [[1100, -20], [1700, -20], [1200, 840], [500, 840]], '#fff6e899'); }); rr(c, 0, 826, W, 46, 0, lg(c, 0, 826, 0, 872, '#fffaf2', '#f4e0cc')); rr(c, 0, 872, W, 210, 0, lg(c, 0, 872, 0, H, '#c8907a', '#e8b49c', '#f0c0a8')); bl(c, 12, (c) => { c.fillStyle = '#8a4a3a66'; c.fillRect(0, 876, W, 22); }); };
const sph = (c: C, x: number, y: number, rx: number, ry: number, q: string) => el(c, x, y, rx, ry, rg(c, x - rx * 0.36, y - ry * 0.46, rx * 1.75, mix(q, '#ffffff', 0.66), mix(q, '#ffffff', 0.12), q, mix(q, '#4a2a4a', 0.34)));
const draw = (c: C, t: number) => {
  const T = [{x: 300, s: 0.86, n: 3, p: 0, q: '#f4a884', k: 0}, {x: 690, s: 1.06, n: 2, p: 0.3, q: '#7cc8b8', k: 1}, {x: 1110, s: 0.92, n: 3, p: 0.55, q: '#ffd06a', k: 2}, {x: 1540, s: 1.1, n: 2, p: 0.8, q: '#5a9aa8', k: 3}]; T.forEach(({x, s, n, p, q, k}) => { const env = 0.62 + 0.38 * wave(t, 1, p), a = 0.34 * env * wave(t, n * 2, p), R = 150 * s, X = x + a * R, Y = 836 - R; el(c, x + a * R, 842, R * 0.8, 11, '#8a4a3a44'); at(c, X, Y, a, s, () => {
    const CRM = '#fff4e4', DK = '#3a2a3a'; if (k === 1) [-1, 1].forEach((d) => at(c, d * 44, -236, d * 0.14 + 0.1 * wave(t, n * 2, p + 0.1), 1, () => { sph(c, 0, -74, 30, 92, q); el(c, 0, -66, 14, 64, '#f8c0b8'); })); if (k === 0) [-1, 1].forEach((d) => { sph(c, d * 84, -254, 38, 38, q); el(c, d * 84, -250, 20, 20, '#ffd8c4'); }); sph(c, 0, 0, 150, 150, q); el(c, 0, 24, 96, 102, lg(c, 0, -80, 0, 130, '#fffdf6', CRM, '#ecd4bc')); [-1, 1].forEach((d) => at(c, d * 132, -28, d * -0.5, 1, () => sph(c, 0, 0, 30, 54, q))); sph(c, 0, -176, 112, 104, q);
    if (k === 3) { P(c, 'M0 -214C-30 -256 -96 -232 -92 -170C-88 -116 -40 -92 0 -92C40 -92 88 -116 92 -170C96 -232 30 -256 0 -214Z', CRM); } [-1, 1].forEach((d) => { const bk = Math.max(0, wave(t, 1, p + 0.25)) ** 60; el(c, d * 42, -184, 12, 14 * (1 - bk * 0.9), DK); el(c, d * 42 - 4, -189, 4, 4 * (1 - bk), '#ffffff'); el(c, d * 66, -154, 17, 11, '#ff9a9a88'); }); if (k < 2) { el(c, 0, -146, 34, 26, CRM); el(c, 0, -156, 11, 8, DK); P(c, 'M-12 -140Q-6 -130 0 -140Q6 -130 12 -140', null, DK, 4.4); } else { pl(c, [[-19, -166], [19, -166], [0, -138]], '#ff8a3a'); pl(c, [[-19, -166], [19, -166], [0, -156]], '#ffb06a'); } if (k === 2) P(c, 'M-4 -276C-16 -310 8 -324 6 -298C18 -322 34 -306 8 -274Z', '#ff9a3a');
    rr(c, -96, -98, 192, 24, 12, lg(c, 0, -98, 0, -74, '#ff8a8a', '#d85a6a')); at(c, 0, -72, -a * 1.1, 1, () => { el(c, 0, 14, 21, 21, rg(c, -7, 6, 32, '#fffbe0', '#f8c84a', '#b8802a')); ln(c, -12, 18, 12, 18, '#8a5a1a', 4); el(c, 0, 24, 4, 4, '#8a5a1a'); }); [[-34, 46], [34, 46], [0, 84]].forEach(([x1, y1], i) => { if (k % 2) star(c, x1, y1, 15, 7, 5, 0, i === 2 ? '#ffb86a' : q); else { el(c, x1, y1, 11, 11, i === 2 ? '#7cc8b8' : q); } }); at(c, -56, -222, 0.7, 1, () => el(c, 0, 0, 13, 27, '#ffffffbb')); at(c, -92, -60, 0.35, 1, () => el(c, 0, 0, 11, 44, '#ffffff99')); P(c, 'M60 124Q124 84 134 22', null, '#ffffff44', 9); }); }); [[110, 30, '#7cc8b8'], [1800, 38, '#f4a884']].forEach(([x, r, q], i) => { const X = (x as number) + 30 * wave(t, 1, i * 0.4), R = r as number; el(c, X, 842, R * 0.8, 6, '#8a4a3a44'); sph(c, X, 834 - R, R, R, q as string); at(c, X, 834 - R, 30 * wave(t, 1, i * 0.4) / R, 1, () => { c.beginPath(); c.ellipse(0, 0, R, R * 0.3, 0.3, 0, TAU); c.strokeStyle = '#ffffff99'; c.lineWidth = 5; c.stroke(); }); });
};
export const C0757RolyPolyToys: React.FC = stage(bg, draw);
