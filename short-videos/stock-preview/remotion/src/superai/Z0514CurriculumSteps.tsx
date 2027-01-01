import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, useT, wave} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const ss = (a: number, b: number, x: number) => { const k = clamp((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const mix = (a: string, b: string, k: number) => { const p = RGB(a), q = RGB(b), j = clamp(k); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * j).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${RGB(h).join(',')},${clamp(a)})`;
const stops = (g: any, s: any[]) => { s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const lin = (c: any, x0: number, y0: number, x1: number, y1: number, ...s: any[]) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
const rad = (c: any, x: number, y: number, r: number, ...s: any[]) => stops(c.createRadialGradient(x, y, 0, x, y, r), s);
const fill = (c: any, f: any) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const paint = (c: any, f?: any, s?: any, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const poly = (c: any, p: any[], f?: any, s?: any, w?: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); paint(c, f, s, w); };
const line = (c: any, p: any[], s: any, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); paint(c, null, s, w); };
const circ = (c: any, x: number, y: number, r: number, f?: any, s?: any, w?: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); paint(c, f, s, w); };
const ell = (c: any, x: number, y: number, rx: number, ry: number, a = 0, f?: any, s?: any, w?: number) => { c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), a, 0, TAU); paint(c, f, s, w); };
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const at = (c: any, x: number, y: number, r: number, s: any, fn: () => void) => { c.save(); c.translate(x, y); if (r) c.rotate(r); if (Array.isArray(s)) c.scale(s[0], s[1]); else if (s !== 1) c.scale(s, s); fn(); c.restore(); };
const sh = (c: any, x: number, y: number, rx: number, ry: number, a = 0.35, h = '#000000') => at(c, x, y, 0, [1, ry / rx], () => { c.fillStyle = rad(c, 0, 0, rx, al(h, a), [0.5, al(h, a * 0.6)], al(h, 0)); c.fillRect(-rx, -rx, rx * 2, rx * 2); });
const ball = (c: any, x: number, y: number, r: number, h: string, hi = 0.6) => circ(c, x, y, r, (() => { const g = c.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.05, x, y, r); g.addColorStop(0, mix(h, '#ffffff', hi)); g.addColorStop(0.45, h); g.addColorStop(1, mix(h, '#08061a', 0.5)); return g; })());
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** tangga yang makin tinggi, bola melompat naik; bola melantun, anak tangga bergerak. Teknik: isometrik. */
const BG = (c: any) => { fill(c, lin(c, 0, 0, W, H, '#ffe2cf', '#c8dcf0')); };
const DR = (c: any, t: number) => {
  // tangga bergerak: bola sentiasa di tengah, 6 langkah setiap gelung; tinggi langkah bertambah kemudian turun semula
  const N = 6, q = fr(t) * N, k = Math.floor(q), u = q - k, hS = [0.55, 0.8, 1.05, 1.3, 1.05, 0.8], cum = (i: number) => { let s = 0; const T = hS.reduce((a, b) => a + b, 0), w = Math.floor(i / N); for (let j = 0; j < ((i % N) + N) % N; j++) s += hS[j]; return s + w * T; }; const e = ss(0.12, 0.92, u), cz = lerp(cum(k), cum(k + 1), ss(0.05, 0.95, u)), cx = k + ss(0.05, 0.95, u), SC = 118; const I = (x: number, y: number, z: number) => [1010 + (x * 1.5 - y) * SC * 0.866 - cx * 0 * 0, 560 + (x * 1.5 + y) * SC * 0.5 - z * SC] as number[]; const S = (i: number) => i - cx; const PC = ['#f4a88a', '#f8c8a8', '#a8c4e4', '#8fb0dc', '#f0b8c4', '#c8b8e8'];
  for (let i = k + 9; i >= k - 7; i--) { const x0 = S(i) * 1.0, z = cum(i) - cz, id = ((i % N) + N) % N, y0 = -1.5, w = 1.5, h = 9; const mid = Math.abs(S(i)); const b = (X: number, Y: number, Z: number) => { const p = [1010 + (-X * 1.5 - Y) * 0, 0]; void p; return [1000 + (X * 1.55 + Y * 0.9) * SC * 0.8, 590 + (-X * 0.62 + Y * 0.5) * SC * 0.8 - Z * SC * 0.92]; }; void I; const A = (X: number, Y: number, Z: number) => b(X, Y, Z); const k0 = PC[id], fog = clamp((mid - 3) / 5); poly(c, [A(x0, y0 + 3, z), A(x0 + 1, y0 + 3, z), A(x0 + 1, y0 + 3, z - h), A(x0, y0 + 3, z - h)], mix(mix(k0, '#6a4a7a', 0.3), '#e4dff0', fog)); poly(c, [A(x0, y0, z), A(x0, y0 + 3, z), A(x0, y0 + 3, z - hS[((i - 1) % N + N) % N]), A(x0, y0, z - hS[((i - 1) % N + N) % N])], mix(mix(k0, '#6a4a7a', 0.12), '#e4dff0', fog)); poly(c, [A(x0, y0, z), A(x0 + 1, y0, z), A(x0 + 1, y0 + 3, z), A(x0, y0 + 3, z)], mix(mix(k0, '#ffffff', 0.42), '#f0ecf4', fog)); void w; if (id === 3) { const f = A(x0 + 0.5, y0 + 0.5, z); line(c, [f, [f[0], f[1] - 120]], '#8a7a9a', 7); poly(c, [[f[0], f[1] - 120], [f[0] + 70 + 5 * wave(t, 6), f[1] - 98], [f[0], f[1] - 74]], '#f0705a'); } 
    if (i === k || i === k + 1) { const c0 = b(x0 + 0.5, y0 + 1.6, z), d = i === k ? u : 1 - u, a = i === k ? (1 - ss(0.1, 0.5, u)) : ss(0.6, 0.95, u); sh(c, c0[0], c0[1] + 6, 78, 30, 0.45 * a, '#3a2a5a'); void d; }
    if (i === k) { const P0 = b(S(k) + 0.5, y0 + 1.6, cum(k) - cz), P1 = b(S(k + 1) + 0.5, y0 + 1.6, cum(k + 1) - cz), hp = hS[k] + 0.7, px = lerp(P0[0], P1[0], e), py = lerp(P0[1], P1[1], e) - Math.sin(e * Math.PI) * hp * 90, sq = 1 - 0.28 * Math.exp(-(((u - 0.02) / 0.07) ** 2)) - 0.28 * Math.exp(-(((u - 1.0) / 0.05) ** 2)) + 0.12 * Math.sin(e * Math.PI); at(c, px, py, 0, [2 - sq, sq], () => { ball(c, 0, -62, 60, '#f0604a', 0.75); ell(c, -20, -88, 14, 9, -0.5, al('#ffffff', 0.8)); }); } }
};
export const Z0514CurriculumSteps: React.FC = () => <Scene bg={BG} draw={DR} />;
