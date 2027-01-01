import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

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
const line = (c: any, p: any[], s: any, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); paint(c, null, s, w); };
const circ = (c: any, x: number, y: number, r: number, f?: any, s?: any, w?: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); paint(c, f, s, w); };
const ell = (c: any, x: number, y: number, rx: number, ry: number, a = 0, f?: any, s?: any, w?: number) => { c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), a, 0, TAU); paint(c, f, s, w); };
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const rr = (c: any, x: number, y: number, w: number, h: number, r: number, f?: any, s?: any, lw?: number) => { c.beginPath(); c.roundRect(x, y, w, h, r); paint(c, f, s, lw); };
const at = (c: any, x: number, y: number, r: number, s: any, fn: () => void) => { c.save(); c.translate(x, y); if (r) c.rotate(r); if (Array.isArray(s)) c.scale(s[0], s[1]); else if (s !== 1) c.scale(s, s); fn(); c.restore(); };
const smooth = (c: any, p: any[], f?: any, s?: any, w?: number, closed = true) => { const n = p.length, m = (i: number) => { const a = p[i % n], b = p[(i + 1) % n]; return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; }; c.beginPath(); if (closed) { c.moveTo(...m(0)); for (let i = 1; i <= n; i++) { const e = m(i); c.quadraticCurveTo(p[i % n][0], p[i % n][1], e[0], e[1]); } c.closePath(); } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) { const e = i === n - 2 ? p[n - 1] : m(i); c.quadraticCurveTo(p[i][0], p[i][1], e[0], e[1]); } } paint(c, f, s, w); };
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** musang dilihat kamera terma di salji; musang berjalan, haba berdenyut. Teknik: peta terma. */
const TH = ['#12062e', '#3a0f6e', '#7a1a8a', '#c8305f', '#f0702a', '#ffc23a', '#fffbd0'], th = (v: number) => { const q = clamp(v) * 5.999, k = Math.floor(q); return mix(TH[k], TH[k + 1], q - k); };
const BG = (c: any) => { fill(c, lin(c, 0, 0, 0, H, th(0.02), [0.6, th(0.13)], th(0.2))); };
const DR = (c: any, t: number) => {
  for (let l = 0; l < 3; l++) { const P = [480, 640, 960][l], o = (t * P * [1, 1, 1][l]) % P, y = 700 + l * 20; for (let i = -1; i < 5; i++) for (let k = 0; k < 2; k++) { const r = mulberry32(k + l * 9 + 3), x = i * P - o + k * P * 0.5 + r() * 60, h = 320 + r() * 260 - l * 30; const col = th(0.1 + l * 0.045); for (let q = 0; q < 4; q++) poly(c, [[x - 30 - q * 22, y - h + q * h * 0.22 + h * 0.3], [x, y - h + q * h * 0.2], [x + 30 + q * 22, y - h + q * h * 0.22 + h * 0.3]], col); c.fillStyle = col; c.fillRect(x - 8, y - 60, 16, 80); } }
  c.fillStyle = lin(c, 0, 700, 0, H, th(0.22), th(0.08)); c.beginPath(); c.moveTo(0, H); for (let x = 0; x <= W; x += 16) c.lineTo(x, 716 + 12 * Math.sin(((x + t * W) / W) * TAU * 3)); c.lineTo(W, H); c.fill();
  // jejak haba
  for (let i = 0; i < 12; i++) { const x = 820 - i * 92 - ((t * 8) % 1) * 92 + 0, a = clamp(1 - (i + (t * 8) % 1) / 11); ell(c, x, 842 + (i % 2) * 10, 26, 8, 0, al(th(0.3 + 0.35 * a), a)); }
  const X = 960, Y = 640 + 7 * wave(t, 8), ph = t * 4; const layer = (s: number, f: (v: number) => string, k: number) => {
    const leg = (x: number, p: number) => { const q = TAU * (ph + p), a = 0.55 * Math.sin(q), b = a + 0.5 * Math.max(0, Math.cos(q)) + 0.1, kx = x + Math.sin(a) * 92, ky = Y + 62 + Math.cos(a) * 92, fx = kx - Math.sin(b - a * 1.5) * 84 * 0.9, fy = Math.min(846, ky + Math.cos(b - a) * 92); line(c, [[x, Y + 40], [kx, ky]], f(k - 0.08), 44 * s); line(c, [[kx, ky], [fx, fy]], f(k - 0.22), 26 * s); line(c, [[fx, fy], [fx + 20, fy]], f(k - 0.3), 20 * s); }; leg(X - 128, 0.5); leg(X + 150, 0); 
    const tl = 30 * wave(t, 4); smooth(c, [[X - 190, Y - 10 * s - 14], [X - 320, Y - 40 - 26 * s + tl * 0.4], [X - 460, Y - 10 - 40 * s + tl], [X - 560, Y + 30 + tl], [X - 450, Y + 30 + 34 * s + tl], [X - 300, Y + 34 * s + tl * 0.4], [X - 190, Y + 26 * s]], f(k - 0.16)); smooth(c, [[X - 230, Y - 30 * s], [X - 60, Y - 72 * s], [X + 130, Y - 76 * s], [X + 230, Y - 40 * s], [X + 210, Y + 62 * s], [X + 60, Y + 76 * s], [X - 120, Y + 64 * s], [X - 230, Y + 40 * s]], f(k)); leg(X - 90, 0.25); leg(X + 186, 0.75);
    at(c, X + 270, Y - 96 + 5 * wave(t, 8, 0.2), 0.05 * wave(t, 2), 1, () => { smooth(c, [[-90, 60], [-70, -20 * s - 30], [0, -66 * s], [70 * s, -40 * s], [90, 0], [168 + 10 * (s - 1), 30], [160, 30 + 16 * s], [70, 52 * s], [0, 70 * s]], f(k + 0.02)); for (const [x, a] of [[-26, -0.22], [34, 0.12]]) at(c, x, -52, a, s, () => poly(c, [[-28, 14], [0, -78], [30, 14]], f(k - 0.03))); }); };
  layer(1.5, () => al(th(0.34), 0.25), 0); layer(1.22, () => al(th(0.45), 0.5), 0); layer(1, (v) => th(v), 0.72 + 0.03 * wave(t, 4)); layer(0.6, (v) => th(v + 0.2), 0.74 + 0.05 * wave(t, 4, 0.2));
  at(c, X + 270, Y - 96 + 5 * wave(t, 8, 0.2), 0, 1, () => { circ(c, 36, -6, 15, th(1)); circ(c, 166, 32, 11, th(0.3)); poly(c, [[-30, -50], [-26, -102], [-10, -50]], th(0.95)); poly(c, [[30, -52], [37, -104], [50, -50]], th(0.95)); }); for (let i = 0; i < 4; i++) { const u = fr(t * 4 + i / 4); circ(c, X + 450 + u * 90, Y - 70 - u * 60, 10 + u * 34, al(th(0.55 - u * 0.25), 0.4 * (1 - u))); }
  for (let i = 0; i < 90; i++) { const r = mulberry32(i + 8), u = fr(t * 2 + r()); circ(c, fr(r() - u * 0.5 + 1) * W, u * H, 2 + r() * 4, al(th(0.28), 0.8)); }
  // skala + bidik
  c.fillStyle = lin(c, 0, 900, 0, 180, ...[0, 1, 2, 3, 4, 5, 6].map((i) => TH[i])); c.fillRect(1800, 180, 34, 720); rr(c, 1800, 180, 34, 720, 0, null, '#fffbd0', 3); const my = 300 + 20 * wave(t, 4); poly(c, [[1790, my], [1766, my - 13], [1766, my + 13]], '#fffbd0'); const bx = X + 300, by = Y - 110; for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) line(c, [[bx + a * 170, by + b * 130 - b * 36], [bx + a * 170, by + b * 130], [bx + a * 170 - a * 36, by + b * 130]], '#fffbd0', 5);
};
export const Z0459ThermalFox: React.FC = () => <Scene bg={BG} draw={DR} />;
