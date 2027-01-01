import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const ss = (a: number, b: number, x: number) => { const k = clamp((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const al = (h: string, a: number) => `rgba(${RGB(h).join(',')},${clamp(a)})`;
const stops = (g: any, s: any[]) => { s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const lin = (c: any, x0: number, y0: number, x1: number, y1: number, ...s: any[]) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
const fill = (c: any, f: any) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const paint = (c: any, f?: any, s?: any, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const poly = (c: any, p: any[], f?: any, s?: any, w?: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); paint(c, f, s, w); };
const line = (c: any, p: any[], s: any, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); paint(c, null, s, w); };
const circ = (c: any, x: number, y: number, r: number, f?: any, s?: any, w?: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); paint(c, f, s, w); };
const ell = (c: any, x: number, y: number, rx: number, ry: number, a = 0, f?: any, s?: any, w?: number) => { c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), a, 0, TAU); paint(c, f, s, w); };
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const rr = (c: any, x: number, y: number, w: number, h: number, r: number, f?: any, s?: any, lw?: number) => { c.beginPath(); c.roundRect(x, y, w, h, r); paint(c, f, s, lw); };
const path = (c: any, d: string, f?: any, s?: any, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const at = (c: any, x: number, y: number, r: number, s: any, fn: () => void) => { c.save(); c.translate(x, y); if (r) c.rotate(r); if (Array.isArray(s)) c.scale(s[0], s[1]); else if (s !== 1) c.scale(s, s); fn(); c.restore(); };
const clip = (c: any, shape: () => void, fn: () => void) => { c.save(); shape(); c.clip(); fn(); c.restore(); };
const smooth = (c: any, p: any[], f?: any, s?: any, w?: number, closed = true) => { const n = p.length, m = (i: number) => { const a = p[i % n], b = p[(i + 1) % n]; return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; }; c.beginPath(); if (closed) { c.moveTo(...m(0)); for (let i = 1; i <= n; i++) { const e = m(i); c.quadraticCurveTo(p[i % n][0], p[i % n][1], e[0], e[1]); } c.closePath(); } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) { const e = i === n - 2 ? p[n - 1] : m(i); c.quadraticCurveTo(p[i][0], p[i][1], e[0], e[1]); } } paint(c, f, s, w); };
const grain = (c: any, n: number, h: string, a: number, z = 1.4, seed = 7) => { const r = mulberry32(seed); for (let i = 0; i < n; i++) { c.fillStyle = al(h, a * r()); c.fillRect(r() * W, r() * H, z * (0.5 + r()), z * (0.5 + r())); } };
const blot = (c: any, x: number, y: number, rx: number, ry: number, h: string, a: number, seed: number) => { const r = mulberry32(seed); for (let k = 0; k < 7; k++) { const p = Array.from({length: 14}, (_, i) => { const u = (i / 14) * TAU, q = 0.78 + r() * 0.36; return [x + Math.cos(u) * rx * q, y + Math.sin(u) * ry * q]; }); smooth(c, p, al(h, a / 4)); } };
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** skrol panjang terbuka menjadi sungai; arus mengalir, bot hanyut. Teknik: cat air. */
const cy = (u: number) => 1130 - u * 710, cx = (u: number) => 1060 + 360 * Math.sin(u * 4.6 + 0.4) * (1 - u * 0.55), hw = (u: number) => 330 * (1 - u) ** 1.25 + 40;
const BG = (c: any) => {
  fill(c, lin(c, 0, 0, 0, H, '#fbf3e6', [0.4, '#fdf0df'], '#e4ead2')); const r = mulberry32(12); for (let i = 0; i < 12; i++) blot(c, r() * W, r() * 330, 260, 90, ['#bcd6e4', '#f6c9ae', '#dfe6ee'][i % 3], 0.14, i + 3); blot(c, 1480, 190, 84, 80, '#f19a6a', 0.9, 90);
  for (let i = 0; i < 16; i++) blot(c, i * 140 - 60, 440 + (i % 3) * 20, 230, 130 + r() * 60, ['#8fb0b8', '#a9c0b0', '#7c9aa8'][i % 3], 0.2, i + 20); for (let i = 0; i < 34; i++) { const y = 540 + i * 17; blot(c, i % 2 ? r() * 520 : W - r() * 480, y, 260, 90, ['#86a860', '#a8bd6e', '#5f8a5c', '#c3c97e'][i % 4], 0.3, i + 50); } grain(c, 12000, '#8a7a60', 0.13, 2);
};
const DR = (c: any, t: number) => {
  const N = 90, Lp: any[] = [], Rp: any[] = []; for (let i = 0; i <= N; i++) { const u = i / N; Lp.push([cx(u) - hw(u), cy(u)]); Rp.push([cx(u) + hw(u), cy(u)]); }
  const shp = [...Lp, ...Rp.slice().reverse()]; poly(c, shp.map((p) => [p[0] + 14, p[1] + 16]), al('#4a5a3a', 0.18)); poly(c, shp, '#fbf0d8', al('#9a7a4a', 0.5), 3);
  const row = (u: number, a: number, b: number) => { const p: any[] = []; for (let k = 0; k <= 14; k++) { const q = lerp(a, b, k / 14); p.push([cx(u) + q * hw(u), cy(u) + 7 * (1 - u) * Math.sin(k * 0.9 + TAU * t * 3 + u * 30)]); } return p; };
  clip(c, () => { c.beginPath(); shp.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.closePath(); }, () => {
    for (let m = 0; m < 80; m++) { const i = m % 16, r = mulberry32(i + 5), u = 1 - (m - 16 + fr(t) * 16) / 64, z = (1 - u) ** 1.2; if (u < 0 || u > 1) continue; const a = -0.82 + r() * 0.3, b = 0.2 + r() * 0.62; line(c, row(u, a, b), al(['#3f86a8', '#5aa6bd', '#2f6a92'][(i % 16) % 3], 0.6), 2 + 17 * z); if (i % 4 === 0) line(c, row(u, b + 0.05, 0.86), al('#f19a6a', 0.6), 2 + 17 * z); }
    poly(c, [...Lp, ...Lp.slice().reverse().map((p) => [p[0] + 26, p[1]])], al('#c9a566', 0.35)); poly(c, [...Rp, ...Rp.slice().reverse().map((p) => [p[0] - 26, p[1]])], al('#c9a566', 0.35));
  });
  // gulungan skrol di puncak
  const e = [cx(1), cy(1)]; at(c, e[0], e[1] - 14, 0, 1, () => { rr(c, -84, -26, 168, 46, 22, lin(c, 0, -26, 0, 20, '#fdf3dc', '#c9a566')); for (const s of [-1, 1]) { rr(c, s * 92 - 12, -12, 24, 18, 6, '#a0512f'); circ(c, s * 106, -3, 12, '#c96a3a'); } });
  for (let i = 0; i < 3; i++) { const u = 1 - fr(t + i / 3), z = (1 - u) ** 1.1 * 1.25 + 0.14, x = cx(u) + hw(u) * 0.25 * Math.sin(i * 2 + u * 5), y = cy(u) + ss(0.12, 0, u) * 260, q = Math.min(1, (1 - u) * 9); at(c, x, y, 0.06 * wave(t, 3, i / 3), z * q, () => { ell(c, 0, 34, 96, 14, 0, al('#2f6a92', 0.35)); poly(c, [[-90, 0], [90, 0], [54, 38], [-54, 38]], ['#c9503a', '#e8a34a', '#4f7f6a'][i]); poly(c, [[-90, 0], [0, -14], [90, 0], [0, 8]], al('#fff6e4', 0.9)); poly(c, [[2, -6], [2, -130], [70, -24]], '#fffaf0'); poly(c, [[-4, -8], [-4, -108], [-52, -24]], '#f6dcc0'); line(c, [[0, 2], [0, -138]], '#7a4a2e', 5); }); }
  for (let i = 0; i < 5; i++) { const u = fr(t + i * 0.2), x = -60 + u * 2040; path(c, `M${x} ${230 + i * 36} q18 ${-22 - 8 * wave(t, 6, i * 0.3)} 36 0 q18 ${-22 - 8 * wave(t, 6, i * 0.3)} 36 0`, null, al('#4a5a66', 0.7), 4); }
};
export const Z0424ScrollRiver: React.FC = () => <Scene bg={BG} draw={DR} />;
