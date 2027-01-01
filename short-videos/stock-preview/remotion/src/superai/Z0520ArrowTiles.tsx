import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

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
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const path = (c: any, d: string, f?: any, s?: any, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const at = (c: any, x: number, y: number, r: number, s: any, fn: () => void) => { c.save(); c.translate(x, y); if (r) c.rotate(r); if (Array.isArray(s)) c.scale(s[0], s[1]); else if (s !== 1) c.scale(s, s); fn(); c.restore(); };
const sh = (c: any, x: number, y: number, rx: number, ry: number, a = 0.35, h = '#000000') => at(c, x, y, 0, [1, ry / rx], () => { c.fillStyle = rad(c, 0, 0, rx, al(h, a), [0.5, al(h, a * 0.6)], al(h, 0)); c.fillRect(-rx, -rx, rx * 2, rx * 2); });
const iso = (s: number, ox: number, oy: number) => (x: number, y: number, z = 0) => [ox + (x - y) * s * 0.866, oy + (x + y) * s * 0.5 - z * s];
const box = (c: any, I: any, x: number, y: number, z: number, w: number, d: number, h: number, k: string, e?: string) => { const a = x + w, b = y + d, t = z + h; poly(c, [I(x, b, z), I(a, b, z), I(a, b, t), I(x, b, t)], mix(k, '#0a0820', 0.2), e, 1); poly(c, [I(a, y, z), I(a, b, z), I(a, b, t), I(a, y, t)], mix(k, '#0a0820', 0.42), e, 1); poly(c, [I(x, y, t), I(a, y, t), I(a, b, t), I(x, b, t)], mix(k, '#ffffff', 0.12), e, 1); };
const ball = (c: any, x: number, y: number, r: number, h: string, hi = 0.6) => circ(c, x, y, r, (() => { const g = c.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.05, x, y, r); g.addColorStop(0, mix(h, '#ffffff', hi)); g.addColorStop(0.45, h); g.addColorStop(1, mix(h, '#08061a', 0.5)); return g; })());
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** dunia grid dengan anak panah menuju matlamat; anak panah berpusing, pion bergerak. Teknik: minimal 3D. */
const NX = 9, NY = 7, GL = [7, 1], WL = [[3, 1], [3, 2], [3, 3], [5, 4], [5, 5], [6, 4]];
const isW = (x: number, y: number) => WL.some(([a, b]) => a === x && b === y);
const DS = (() => { const d: any = {}, q = [GL]; d[GL.join()] = 0; while (q.length) { const [x, y] = q.shift()!; for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const X = x + a, Y = y + b; if (X < 0 || Y < 0 || X >= NX || Y >= NY || isW(X, Y) || d[[X, Y].join()] !== undefined) continue; d[[X, Y].join()] = d[[x, y].join()] + 1; q.push([X, Y]); } } return d; })();
const best = (x: number, y: number) => { let m = 99, r = 0; [[1, 0], [0, 1], [-1, 0], [0, -1]].forEach(([a, b], i) => { const v = DS[[x + a, y + b].join()]; if (v !== undefined && v < m) { m = v; r = i; } }); return r; };
const PTH = (() => { const p = [[0, 5]]; while (DS[p[p.length - 1].join()] > 0) { const [x, y] = p[p.length - 1], [a, b] = [[1, 0], [0, 1], [-1, 0], [0, -1]][best(x, y)]; p.push([x + a, y + b]); } return p; })();
const BG = (c: any) => { fill(c, lin(c, 0, 0, W, H, '#fbfbfc', '#e0e2e8')); };
const DR = (c: any, t0: number) => {
  const t = fr(t0 + .64);
  const I = iso(86, 800, 210), ln = ss(0.02, 0.42, t) * (1 - ss(0.92, 0.99, t)), run = clamp((t - 0.44) / 0.42), q = run * (PTH.length - 1), k = Math.min(PTH.length - 2, Math.floor(q)), e = ss(0.1, 0.9, q - k), A = PTH[k], B = PTH[k + 1]; sh(c, 870, 800, 900, 260, 0.25, '#2a2e3a'); for (let s = 0; s < NX + NY; s++) for (let x = 0; x < NX; x++) { const y = s - x; if (y < 0 || y >= NY) continue; if (isW(x, y)) { box(c, I, x + 0.03, y + 0.03, 0, 0.94, 0.94, 0.95, '#3a3e48'); continue; } const d = DS[[x, y].join()], wv = ss(d * 0.055, d * 0.055 + 0.25, ln * 1.0), gl = d === 0, tr = t > 0.44 && PTH.slice(0, k + 1).some(([a, b]) => a === x && b === y) ? 1 - ss(0.9, 0.98, t) : 0, h = 0.16 + 0.1 * Math.sin(wv * Math.PI); box(c, I, x + 0.03, y + 0.03, 0, 0.94, 0.94, h, gl ? '#ff6a55' : mix(mix('#f4f5f8', '#ffc8bc', wv * (1 - d / 13) * 0.9), '#ff9a88', tr * 0.8)); if (!gl) { const r = mulberry32(x * 13 + y * 5), a0 = r() * TAU + TAU * (t * 2) * (1 - wv) , a1 = best(x, y) * Math.PI / 2, a = lerp(a1 + (((a0 - a1) % TAU) + TAU) % TAU * (1 - wv), a1, wv), P = (u: number, v: number) => I(x + 0.5 + Math.cos(a) * u - Math.sin(a) * v, y + 0.5 + Math.sin(a) * u + Math.cos(a) * v, h + 0.005); poly(c, [P(0.32, 0), P(0.02, 0.22), P(0.02, 0.08), P(-0.3, 0.08), P(-0.3, -0.08), P(0.02, -0.08), P(0.02, -0.22)], mix('#b8bcc8', '#2a2e3a', wv)); } else { for (let m = 0; m < 2; m++) { const u = fr(t * 3 + m / 2), p = Array.from({length: 24}, (_, i) => I(x + 0.5 + Math.cos((i / 24) * TAU) * (0.3 + u * 0.7), y + 0.5 + Math.sin((i / 24) * TAU) * (0.3 + u * 0.7), h + u * 0.5)); poly(c, p, null, al('#ff6a55', 1 - u), 5); } const f = I(x + 0.5, y + 0.5, h); line(c, [f, [f[0], f[1] - 120]], '#3a3e48', 8); poly(c, [[f[0], f[1] - 120], [f[0] + 80, f[1] - 96 + 5 * wave(t, 5)], [f[0], f[1] - 70]], '#ff6a55'); }
    const px = Math.round(lerp(A[0], B[0], e)), py = Math.round(lerp(A[1], B[1], e)); if (px === x && py === y && t > 0.4 && t < 0.95) { const g = ss(0.4, 0.44, t) * (1 - ss(0.9, 0.95, t)), p = I(lerp(A[0], B[0], e) + 0.5, lerp(A[1], B[1], e) + 0.5, 0.18), hp = Math.sin(e * Math.PI) * 22 * (run < 1 ? 1 : 0); sh(c, p[0], p[1] + 2, 40 * g, 18 * g, 0.4); at(c, p[0], p[1] - hp, 0, g, () => { path(c, 'M-28 0 Q-30 -16 -14 -24 L-10 -62 L10 -62 L14 -24 Q30 -16 28 0 Q0 14 -28 0Z', lin(c, -28, 0, 28, 0, '#5a606e', '#1c1f28')); ball(c, 0, -80, 27, '#3a3f4c', 0.7); }); } }
};
export const Z0520ArrowTiles: React.FC = () => <Scene bg={BG} draw={DR} />;
