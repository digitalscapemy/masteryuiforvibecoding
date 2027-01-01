import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const mix = (a: string, b: string, k: number) => { const p = RGB(a), q = RGB(b), j = clamp(k); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * j).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${RGB(h).join(',')},${clamp(a)})`;
const stops = (g: any, s: any[]) => { s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const lin = (c: any, x0: number, y0: number, x1: number, y1: number, ...s: any[]) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
const fill = (c: any, f: any) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const paint = (c: any, f?: any, s?: any, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const poly = (c: any, p: any[], f?: any, s?: any, w?: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); paint(c, f, s, w); };
const circ = (c: any, x: number, y: number, r: number, f?: any, s?: any, w?: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); paint(c, f, s, w); };
const ell = (c: any, x: number, y: number, rx: number, ry: number, a = 0, f?: any, s?: any, w?: number) => { c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), a, 0, TAU); paint(c, f, s, w); };
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const rr = (c: any, x: number, y: number, w: number, h: number, r: number, f?: any, s?: any, lw?: number) => { c.beginPath(); c.roundRect(x, y, w, h, r); paint(c, f, s, lw); };
const path = (c: any, d: string, f?: any, s?: any, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const clip = (c: any, shape: () => void, fn: () => void) => { c.save(); shape(); c.clip(); fn(); c.restore(); };
const hills = (c: any, y: number, amp: number, n: number, ph: number, f: any, seed = 1, base = H) => { const r = mulberry32(seed), a = r() * 6, b = r() * 6; c.beginPath(); c.moveTo(0, base); for (let x = 0; x <= W; x += 12) c.lineTo(x, y + amp * (Math.sin((x / W) * TAU * n + a + ph) * 0.6 + Math.sin((x / W) * TAU * (n * 2 + 1) + b + ph * 2) * 0.4)); c.lineTo(W, base); c.closePath(); paint(c, f); };
const ball = (c: any, x: number, y: number, r: number, h: string, hi = 0.6) => circ(c, x, y, r, (() => { const g = c.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.05, x, y, r); g.addColorStop(0, mix(h, '#ffffff', hi)); g.addColorStop(0.45, h); g.addColorStop(1, mix(h, '#08061a', 0.5)); return g; })());
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** reben dianyam mengelilingi tiang oleh bola penari; bola berselang-seli, anyaman. Teknik: 3D canvas. */
const PC = ['#ff9ab0', '#ffc88a', '#fff09a', '#a8e8a8', '#9ad8ff', '#c8b0ff', '#ffb0e0', '#8ae0d0'];
const BG = (c: any) => { fill(c, lin(c, 0, 0, 0, H, '#bfe8ff', [0.5, '#e8f8ff'], '#ffffff')); for (let i = 0; i < 7; i++) { const r = mulberry32(i + 2), x = r() * W, y = 80 + r() * 260; for (let q = 0; q < 5; q++) circ(c, x + q * 46 - 92, y + Math.abs(q - 2) * 13, 44 - Math.abs(q - 2) * 8, al('#ffffff', 0.8)); } hills(c, 620, 50, 1.5, 1, '#b8e0a0', 4); hills(c, 690, 44, 2, 2, '#98d088', 7); fill2(c); };
const fill2 = (c: any) => { c.fillStyle = lin(c, 0, 730, 0, H, '#86c878', '#4f9a5a'); c.fillRect(0, 740, W, 340); for (let i = 0; i < 240; i++) { const r = mulberry32(i + 50), x = r() * W, y = 750 + r() * 330, s = 0.5 + (y - 750) / 330; i % 4 ? path(c, `M${x} ${y} q3 ${-10 * s} ${7 * s} ${-16 * s}`, null, al('#3f8a4a', 0.5), 3) : (circ(c, x, y, 4.5 * s, PC[i % 8]), circ(c, x, y, 1.8 * s, '#ffffff')); } };
const DR = (c: any, t0: number) => {
  const t = fr(t0 + .38);
  const X = 960, P = (r: number, a: number, h: number) => [X + Math.cos(a) * r, 860 + Math.sin(a) * r * 0.3 - h, Math.sin(a)] as number[], N = 8, lev = 0.5 - 0.5 * Math.cos(TAU * t), top = 720, by = top - 90 - 300 * lev; ell(c, X, 866, 560, 168, 0, al('#3f8a4a', 0.35)); ell(c, X, 862, 470, 141, 0, null, al('#ffffff', 0.5), 7);
  const B = Array.from({length: N}, (_, i) => { const s = i % 2 ? 1 : -1, tu = Math.sin(TAU * t - Math.PI / 2) * 0.5 + 0.5, a = (i / N) * TAU + s * tu * TAU * 1.5, r = 440 + s * 54 * Math.cos(tu * TAU * 6); return {a, r, i, s, h: 46 + 34 * Math.abs(Math.sin(tu * TAU * 12 + i))}; }); const drawB = (b: any) => { const p = P(b.r, b.a, b.h), q = P(b.r, b.a, 0), e = P(20, b.a, by), k = 1 + p[2] * 0.22, mid = [(p[0] + e[0]) / 2 - b.s * 26, (p[1] - 30 * k + e[1]) / 2 + 36]; path(c, `M${e[0]} ${e[1] - 9} Q${mid[0]} ${mid[1] - 10} ${p[0]} ${p[1] - 34 * k} L${p[0] + 10} ${p[1] - 24 * k} Q${mid[0]} ${mid[1] + 10} ${e[0]} ${e[1] + 9}Z`, PC[b.i], mix(PC[b.i], '#7a5a90', 0.22), 2.5); ell(c, q[0], q[1] + 5, 42 * k, 13 * k, 0, 'rgba(20,70,40,0.35)'); ball(c, p[0], p[1], 36 * k, PC[b.i]); c.beginPath(); c.ellipse(p[0], p[1], 36 * k, 11 * k, 0.1, 0, Math.PI); paint(c, null, al('#ffffff', 0.8), 5 * k); circ(c, p[0], p[1] - 36 * k, 7 * k, '#fff6d8'); }; B.filter((b) => Math.sin(b.a) < 0).sort((m, n) => Math.sin(m.a) - Math.sin(n.a)).forEach(drawB);
  // tiang + anyaman
  rr(c, X - 17, 860 - top, 34, top, 8, lin(c, X - 17, 0, X + 17, 0, '#e8d8c8', [0.35, '#ffffff'], '#b8a090')); c.save(); c.beginPath(); c.rect(X - 23, 860 - top + 10, 46, top - 10 - by + 0); c.clip(); for (let h = top; h > by - 24; h -= 15) { const k = Math.round((top - h) / 15); for (let m = 0; m < 2; m++) { const y = 860 - h; poly(c, m ? [[X - 23, y], [X + 2, y + 12], [X + 2, y + 27], [X - 23, y + 15]] : [[X + 23, y], [X - 2, y + 12], [X - 2, y + 27], [X + 23, y + 15]], mix(PC[(k * 2 + m * 3) % 8], '#8a6aa0', m ? 0 : 0.14), al('#ffffff', 0.5), 1.5); } } c.restore(); circ(c, X, 860 - top - 20, 32, '#ffd86a'); circ(c, X - 9, 860 - top - 29, 9, '#fffbe0'); for (let i = 0; i < 10; i++) { const a = (i / 10) * TAU + TAU * t, x = X + Math.cos(a) * 52, y = 860 - top + 20 + Math.sin(a) * 15; for (let q = 0; q < 5; q++) circ(c, x + Math.cos((q / 5) * TAU) * 7, y + Math.sin((q / 5) * TAU) * 7, 6.5, PC[i % 8]); circ(c, x, y, 5, '#fff6c0'); } B.filter((b) => Math.sin(b.a) >= 0).sort((m, n) => Math.sin(m.a) - Math.sin(n.a)).forEach(drawB);
};
export const Z0563MaypoleRibbons: React.FC = () => <Scene bg={BG} draw={DR} />;
