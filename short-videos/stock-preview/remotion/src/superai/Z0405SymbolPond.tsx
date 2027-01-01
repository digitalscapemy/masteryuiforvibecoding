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
const smooth = (c: any, p: any[], f?: any, s?: any, w?: number, closed = true) => { const n = p.length, m = (i: number) => { const a = p[i % n], b = p[(i + 1) % n]; return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; }; c.beginPath(); if (closed) { c.moveTo(...m(0)); for (let i = 1; i <= n; i++) { const e = m(i); c.quadraticCurveTo(p[i % n][0], p[i % n][1], e[0], e[1]); } c.closePath(); } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) { const e = i === n - 2 ? p[n - 1] : m(i); c.quadraticCurveTo(p[i][0], p[i][1], e[0], e[1]); } } paint(c, f, s, w); };
const grain = (c: any, n: number, h: string, a: number, z = 1.4, seed = 7) => { const r = mulberry32(seed); for (let i = 0; i < n; i++) { c.fillStyle = al(h, a * r()); c.fillRect(r() * W, r() * H, z * (0.5 + r()), z * (0.5 + r())); } };
const hills = (c: any, y: number, amp: number, n: number, ph: number, f: any, seed = 1, base = H) => { const r = mulberry32(seed), a = r() * 6, b = r() * 6; c.beginPath(); c.moveTo(0, base); for (let x = 0; x <= W; x += 12) c.lineTo(x, y + amp * (Math.sin((x / W) * TAU * n + a + ph) * 0.6 + Math.sin((x / W) * TAU * (n * 2 + 1) + b + ph * 2) * 0.4)); c.lineTo(W, base); c.closePath(); paint(c, f); };
const ngon = (x: number, y: number, n: number, R: number, a = 0) => Array.from({length: n}, (_, i) => [x + Math.cos(a + (i * TAU) / n) * R, y + Math.sin(a + (i * TAU) / n) * R]);
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** simbol abstrak menitis ke kolam jadi riak; titisan jatuh, riak berkembang. Teknik: dakwat ink wash. */
const G = (c: any, k: number, s: number, a: number) => { const h = al('#1a1c20', a), w = s * 0.22; if (k === 0) { arc(c, 0, 0, s, 0.5, 5.6, h, w); circ(c, 0, 0, s * 0.24, h); } else if (k === 1) { line(c, [[-s, -s * 0.4], [0, s * 0.5], [s, -s * 0.4]], h, w); circ(c, 0, -s * 0.7, s * 0.2, h); } else if (k === 2) { line(c, [[-s, 0], [s, 0]], h, w); arc(c, 0, 0, s * 0.7, Math.PI, 0, h, w); circ(c, 0, s * 0.6, s * 0.18, h); } else if (k === 3) { poly(c, ngon(0, 0, 4, s, 0), null, h, w); circ(c, 0, 0, s * 0.25, h); } else { smooth(c, [[-s, s * 0.6], [-s * 0.5, -s], [0, s * 0.3], [s * 0.5, -s], [s, s * 0.6]], null, h, w, false); } };
const BG = (c: any) => {
  fill(c, lin(c, 0, 0, 0, H, '#f1efe9', [0.45, '#dedcd6'], '#a9aaa8')); grain(c, 9000, '#6b6a66', 0.12, 2);
  [[300, 0.1, 5], [380, 0.16, 11], [450, 0.28, 23]].forEach(([y, a, s]) => { hills(c, y, 90, 1.3, s, lin(c, 0, y - 80, 0, y + 170, al('#33363c', a * 1.6), al('#33363c', 0)), s, y + 180); });
  c.fillStyle = lin(c, 0, 470, 0, 640, al('#f4f2ee', 0), al('#f4f2ee', 0.9), al('#f4f2ee', 0)); c.fillRect(0, 470, W, 170);
  // buluh dakwat kiri
  for (let i = 0; i < 4; i++) { const x = 90 + i * 74, w = 30 - i * 5, a = 0.85 - i * 0.18; for (let j = 0; j < 7; j++) rr(c, x + j * 3 - w / 2, 1000 - j * 168 - 150, w, 160, 7, lin(c, x - w / 2, 0, x + w / 2, 0, al('#1a1c20', a), al('#1a1c20', a * 0.35), al('#1a1c20', a * 0.8))); }
  rr(c, 1745, 905, 74, 74, 8, '#b6372c'); circ(c, 1782, 942, 20, null, '#f1efe9', 6); circ(c, 1782, 942, 6, '#f1efe9');
};
const DR = (c: any, t: number) => {
  for (let i = 0; i < 9; i++) { const r = mulberry32(i * 13 + 3), x = 480 + ((i * 397) % 1180), y = 690 + ((i * 181) % 300), z = 0.5 + (y - 620) / 420, u = fr(t * 2 + i / 9 * 1), k = i % 5;
    const fall = clamp(u / 0.38), g = clamp((u - 0.36) / 0.64);
    if (u < 0.38) { const yy = lerp(-90, y, fall * fall); at(c, x, yy, (1 - fall) * (r() - 0.5) * 2, z, () => G(c, k, 34, 0.9 * ss(0, 0.15, fall))); at(c, x, 2 * y - yy, 0, [z, -z * 0.5], () => G(c, k, 34, 0.18 * fall)); }
    if (g > 0) { for (let q = 0; q < 4; q++) { const R = (g * 250 - q * 42) * z; if (R > 2) ell(c, x, y, R, R * 0.3, 0, null, al('#1a1c20', (1 - g) * (0.75 - q * 0.15)), (7 - q * 1.4) * z * (1 - g * 0.5)); } ell(c, x, y, 60 * z * (1 + g), 18 * z * (1 + g), 0, al('#1a1c20', 0.35 * (1 - g) ** 2)); for (let q = 0; q < 5; q++) { const a = -0.5 - q * 0.53, h = Math.sin(clamp(g * 3) * Math.PI); if (g < 0.33) circ(c, x + Math.cos(a) * 130 * z * g * 3, y - h * (50 + 34 * (q % 3)) * z, 6 * z, al('#1a1c20', 0.8)); } } }
  for (let i = 0; i < 8; i++) { const r = mulberry32(i + 40), x = 190 + r() * 210, y = 120 + i * 70, a = -0.4 + r() * 1.5 + 0.1 * wave(t, 2, r()); at(c, x - 60, y, a, 1, () => path(c, 'M0 0 Q70 -24 170 6 Q80 20 0 0Z', al('#1a1c20', 0.35 + r() * 0.5))); }
  for (let i = 0; i < 3; i++) { const u = fr(t + i / 3); ell(c, -500 + u * 2900, 600 + i * 26, 480, 30, 0, al('#f4f2ee', 0.35 * Math.sin(u * Math.PI))); }
};
export const Z0405SymbolPond: React.FC = () => <Scene bg={BG} draw={DR} />;
