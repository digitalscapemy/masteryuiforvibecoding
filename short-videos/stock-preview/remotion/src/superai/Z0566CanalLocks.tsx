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
const rad = (c: any, x: number, y: number, r: number, ...s: any[]) => stops(c.createRadialGradient(x, y, 0, x, y, r), s);
const fill = (c: any, f: any) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const paint = (c: any, f?: any, s?: any, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const poly = (c: any, p: any[], f?: any, s?: any, w?: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); paint(c, f, s, w); };
const line = (c: any, p: any[], s: any, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); paint(c, null, s, w); };
const circ = (c: any, x: number, y: number, r: number, f?: any, s?: any, w?: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); paint(c, f, s, w); };
const ell = (c: any, x: number, y: number, rx: number, ry: number, a = 0, f?: any, s?: any, w?: number) => { c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), a, 0, TAU); paint(c, f, s, w); };
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const rr = (c: any, x: number, y: number, w: number, h: number, r: number, f?: any, s?: any, lw?: number) => { c.beginPath(); c.roundRect(x, y, w, h, r); paint(c, f, s, lw); };
const glow = (c: any, x: number, y: number, r: number, h: string, a = 1) => { c.fillStyle = rad(c, x, y, r, al(h, a), [0.25, al(h, a * 0.5)], [0.55, al(h, a * 0.14)], al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const iso = (s: number, ox: number, oy: number) => (x: number, y: number, z = 0) => [ox + (x - y) * s * 0.866, oy + (x + y) * s * 0.5 - z * s];
const box = (c: any, I: any, x: number, y: number, z: number, w: number, d: number, h: number, k: string, e?: string) => { const a = x + w, b = y + d, t = z + h; poly(c, [I(x, b, z), I(a, b, z), I(a, b, t), I(x, b, t)], mix(k, '#0a0820', 0.2), e, 1); poly(c, [I(a, y, z), I(a, b, z), I(a, b, t), I(a, y, t)], mix(k, '#0a0820', 0.42), e, 1); poly(c, [I(x, y, t), I(a, y, t), I(a, b, t), I(x, b, t)], mix(k, '#ffffff', 0.12), e, 1); };
const kf = (t: number, k: number[][]) => { const x = fr(t); let i = k.length - 1; for (let j = 0; j < k.length; j++) if (x >= k[j][0]) i = j; if (x < k[0][0]) i = k.length - 1; const a = k[i], b = k[(i + 1) % k.length], s = fr(b[0] - a[0]) || 1, u = fr(x - a[0]) / s; return a[1] + (b[1] - a[1]) * u * u * (3 - 2 * u); };
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** pintu air berperingkat bekerjasama menaikkan bot; air naik turun, pintu terbuka. Teknik: isometrik. */
const BG = (c: any) => { fill(c, lin(c, 0, 0, W, H, '#e8f4f8', '#b4d4e0')); };
const DR = (c: any, t: number) => {
  const I0 = iso(86, 830, 560), I = (x: number, y: number, z: number) => I0(-x, y, z), st = '#cdbda4', wt = '#3f9ad0';
  const L1 = kf(t, [[0, 0], [0.12, 0], [0.3, 1.5], [0.5, 1.5], [0.72, 0], [1, 0]]), L2 = kf(t, [[0, 3], [0.12, 3], [0.3, 1.5], [0.5, 1.5], [0.72, 3], [1, 3]]); const q = (a: number[][], k: string, s?: string, w?: number) => poly(c, a.map((p) => I(p[0], p[1], p[2])), k, s, w); const bx = (x: number, y: number, z: number, w: number, d: number, h: number, k: string) => box(c, I0, -x - w, y, z, w, d, h, k);
  const bot = (x: number, z: number, K: string, a: number) => { if (a < 0.01) return; c.globalAlpha = a; const hull = (zz: number, s: number) => [[x - 1.2 * s, 1 - 0.44 * s, zz], [x + 0.7, 1 - 0.44 * s, zz], [x + 1.4 * s, 1, zz], [x + 0.7, 1 + 0.44 * s, zz], [x - 1.2 * s, 1 + 0.44 * s, zz]]; const A = hull(z - 0.02, 0.9), B = hull(z + 0.42, 1); q([A[4], A[3], B[3], B[4]], mix(K, '#000000', 0.25)); q([A[3], A[2], B[2], B[3]], mix(K, '#000000', 0.1)); q([A[0], A[4], B[4], B[0]], mix(K, '#000000', 0.4)); q(B, '#f4e4c8', '#ffffff', 4); bx(x - 0.95, 0.74, z + 0.42, 1.1, 0.52, 0.46, '#ffffff'); bx(x - 1, 0.7, z + 0.88, 1.2, 0.6, 0.08, K); bx(x - 0.7, 0.88, z + 0.96, 0.22, 0.22, 0.36, '#3a4a58'); const s = I(x - 0.6, 0.98, z + 1.4); for (let m = 0; m < 3; m++) { const u = fr(t * 6 + m / 3); circ(c, s[0] + u * 40, s[1] - u * 60, 8 + u * 19, al('#ffffff', 0.75 * (1 - u))); } c.globalAlpha = 1; };
  const gate = (x: number, h: number, o: number, K: string) => { const a = o * 1.35, w = 0.72; for (const s of [0, 1]) { const y0 = s ? 1.7 : 0.3, d = s ? -1 : 1, x1 = x + Math.sin(a) * w, y1 = y0 + d * Math.cos(a) * w; q([[x, y0, 0], [x1, y1, 0], [x1, y1, h], [x, y0, h]], s ? K : mix(K, '#2a0a0a', 0.25), '#fff0d8', 4); for (const f of [0.35, 0.7]) q([[x, y0, h * f], [x1, y1, h * f], [x1, y1, h * f + 0.13], [x, y0, h * f + 0.13]], '#fff0d8'); } };
  const secs = [[3, 11, 3, 3.5], [-1, 4, L2, 3.5], [-5, 4, L1, 2], [-16, 11, 0, 0.5]] as any[]; const g1 = kf(t, [[0, 1], [0.06, 1], [0.12, 0], [0.74, 0], [0.84, 1], [1, 1]]), g2 = kf(t, [[0, 0], [0.3, 0], [0.34, 1], [0.48, 1], [0.52, 0], [1, 0]]), g3 = kf(t, [[0, 1], [0.08, 1], [0.12, 0], [0.72, 0], [0.8, 1], [1, 1]]); const ax = kf(t, [[0, -3], [0.36, -3], [0.47, 1], [0.76, 1], [0.98, 13], [1, 13]]), az = t < 0.415 ? L1 : t < 0.78 ? L2 : 3, cx2 = kf(t, [[0, -15], [0.74, -15], [0.98, -3], [1, -3]]);
  secs.forEach(([x, w, , h], i) => { bx(x, -9, -1, w, 9, h + 1, '#8ab86a'); bx(x, 0, -1, w, 0.3, h + 1.02, st); for (let m = 0; m < w; m++) for (let n = 0; n * 0.5 < h; n++) { const X = x + m + (n % 2) * 0.5; line(c, [I(X, 0.3, n * 0.5), I(X, 0.3, Math.min(h, n * 0.5 + 0.5))], al('#8a7860', 0.4), 3); } for (let n = 0; n * 0.5 < h; n++) line(c, [I(x, 0.3, n * 0.5), I(x + w, 0.3, n * 0.5)], al('#8a7860', 0.4), 3); bx(x, 0.3, -1, w, 1.9, 1, '#b8a890'); const r = mulberry32(i + 4); for (let m = 0; m < w * 1.3; m++) { const X = x + 0.5 + r() * (w - 1), Y = -1.2 - r() * 5.5, p = I(X, Y, h), s = 0.8 + r() * 0.5; if (m % 4 === 3) { bx(X - 0.5, Y, h, 1.1, 0.8, 0.7, '#f4e8d4'); bx(X - 0.58, Y - 0.06, h + 0.7, 1.26, 0.94, 0.16, '#c8402f'); } else { ell(c, p[0] + 10, p[1] + 2, 38 * s, 15 * s, 0, 'rgba(30,70,40,0.3)'); rr(c, p[0] - 5, p[1] - 34 * s, 10, 36 * s, 3, '#7a5234'); circ(c, p[0], p[1] - 62 * s, 35 * s, '#4f9048'); circ(c, p[0] - 11, p[1] - 73 * s, 20 * s, '#6fb060'); } } });
  secs.forEach(([x, w, z]) => { q([[x, 0.3, z], [x + w, 0.3, z], [x + w, 1.7, z], [x, 1.7, z]], wt); for (let m = 0; m < w; m++) { const u = fr(t * 2 + m * 0.37), X = x + 0.2 + ((m * 0.77) % 1) * 0.6 + m * ((w - 1) / w) + u * 0.4, Y = 0.5 + ((m * 0.43) % 1); line(c, [I(X, Y, z), I(X + 0.45, Y, z)], al('#d8f4ff', 0.85 * Math.sin(u * Math.PI)), 5); } });
  const items = [[-5, () => gate(-5, 2.1, g1, '#c8402f')], [-1, () => gate(-1, 3.6, g2, '#c8402f')], [3, () => gate(3, 3.6, g3, '#c8402f')], [ax, () => bot(ax, az, '#d8483a', 1)], [cx2, () => bot(cx2, 0, '#d8483a', 1)]] as any[]; items.sort((m, n) => n[0] - m[0]).forEach((m) => m[1]()); secs.forEach(([x, w, z]) => { q([[x, 1.7, 0], [x + w, 1.7, 0], [x + w, 1.7, z], [x, 1.7, z]], al('#2f86c8', 0.72)); line(c, [I(x, 1.7, z), I(x + w, 1.7, z)], '#d8f4ff', 5); for (let m = 0; m < w; m++) { const u = fr(t * 3 + m * 0.31), Z = u * z, p = I(x + 0.5 + m * ((w - 0.6) / w), 1.7, Z); if (z > 0.3) circ(c, p[0], p[1], 6, null, al('#ffffff', 0.7 * Math.sin(u * Math.PI)), 2.5); } });
  for (const [x, h] of [[3, 3.5], [-1, 3.5], [-5, 2]]) { bx(x - 0.22, -0.1, h, 0.44, 0.38, 0.55, '#8a9aa4'); const p = I(x, 0.1, h + 0.75); glow(c, p[0], p[1], 60, '#ffd86a', 0.5 + 0.4 * wave(t, 4, x * 0.1)); circ(c, p[0], p[1], 14, '#ffd86a'); }
};
export const Z0566CanalLocks: React.FC = () => <Scene bg={BG} draw={DR} />;
