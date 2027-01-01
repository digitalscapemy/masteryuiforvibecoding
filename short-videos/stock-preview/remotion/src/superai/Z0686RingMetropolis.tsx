import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** bandar gelang sepusat, setiap gelang berputar | gelang putar */
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
/** Gelapkan (k<0) atau cerahkan (k>0) warna hex. */
const sh = (h: string, k: number) => '#' + rgb(h).map((v) => Math.round(Math.max(0, Math.min(255, k < 0 ? v * (1 + k) : v + (255 - v) * k))).toString(16).padStart(2, '0')).join('');
const al = (h: string, a: number) => `rgba(${rgb(h).join(',')},${Math.max(0, a).toFixed(3)})`;
const R = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const Cv: React.FC<{t: number; draw: (c: CanvasRenderingContext2D, t: number) => void}> = ({t, draw}) => {
  const ref = React.useRef<HTMLCanvasElement>(null);
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round'; draw(c, t); }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', inset: 0, width: W, height: H}} />;
};
const bgc = (c: CanvasRenderingContext2D, cols: string[], r?: number[]) => { const g = r ? c.createRadialGradient(r[0], r[1], 0, r[0], r[1], r[2]) : c.createLinearGradient(0, 0, 0, H); cols.forEach((k, i) => g.addColorStop(i / (cols.length - 1), k)); c.fillStyle = g; c.fillRect(0, 0, W, H); };
const glc = (c: CanvasRenderingContext2D, x: number, y: number, r: number, col: string, a = 1) => { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, al(col, a)); g.addColorStop(0.35, al(col, a * 0.42)); g.addColorStop(0.7, al(col, a * 0.1)); g.addColorStop(1, al(col, 0)); c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); };
const bal = (c: CanvasRenderingContext2D, x: number, y: number, r: number, col: string) => { if (r < 0.3) return; const g = c.createRadialGradient(x - r * 0.32, y - r * 0.38, r * 0.05, x, y, r * 1.02); g.addColorStop(0, sh(col, 0.75)); g.addColorStop(0.3, sh(col, 0.16)); g.addColorStop(0.75, sh(col, -0.22)); g.addColorStop(1, sh(col, -0.55)); c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); };
/** Kamera 3D: putar Y, condong X, perspektif. Pulang [x, y, kedalaman, skala]. y ke atas. */
type Cam = {ry?: number; rx?: number; x?: number; y?: number; s?: number; d?: number};
const V3 = (p: number[], k: Cam) => { const a = k.ry ?? 0, b = k.rx ?? 0.4, x = p[0] * Math.cos(a) + p[2] * Math.sin(a), z0 = -p[0] * Math.sin(a) + p[2] * Math.cos(a), y = p[1] * Math.cos(b) - z0 * Math.sin(b), z = p[1] * Math.sin(b) + z0 * Math.cos(b), d = k.d ?? 1400, f = d / Math.max(80, d - z), s = (k.s ?? 1) * f; return [(k.x ?? W / 2) + x * s, (k.y ?? H / 2) - y * s, z, s]; };
/** Lukis muka dan bola 3D ikut kedalaman dengan pencahayaan rata. */
type Fc = {p: number[][]; c: string; e?: number; st?: string; two?: number} | {b: number[]; r: number; c: string};
const D3 = (c: CanvasRenderingContext2D, k: Cam, F: Fc[], L = [-0.45, 0.75, 0.5]) => {
  const o: any[] = [];
  for (const f of F) {
    if ('b' in f) { const q = V3(f.b, k); o.push([q[2], f, q]); continue; }
    const q = f.p.map((v) => V3(v, k)), ar = q.reduce((s, v, i) => { const w = q[(i + 1) % q.length]; return s + v[0] * w[1] - w[0] * v[1]; }, 0);
    if (ar > 0 && !f.two) continue;
    const [A, B, C] = f.p, u = B.map((v, i) => v - A[i]), w = C.map((v, i) => v - A[i]), n = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]], m = Math.hypot(...n) || 1;
    let l = (n[0] * L[0] + n[1] * L[1] + n[2] * L[2]) / m; if (ar > 0) l = -l;
    o.push([q.reduce((s, v) => s + v[2], 0) / q.length, f, q, l]);
  }
  o.sort((a, b) => a[0] - b[0]);
  for (const [, f, q, l] of o) {
    if (f.b) { bal(c, q[0], q[1], f.r * q[3], f.c); continue; }
    c.fillStyle = f.e ? f.c : sh(f.c, l > 0 ? l * 0.42 - 0.1 : l * 0.5 - 0.12); c.beginPath(); q.forEach((v: number[], i: number) => (i ? c.lineTo(v[0], v[1]) : c.moveTo(v[0], v[1]))); c.closePath(); c.fill();
    c.strokeStyle = f.st ?? c.fillStyle; c.lineWidth = f.st ? 1.6 : 0.8; c.stroke();
  }
};
/** Kotak 3D berpusat (x,z), tapak y. */
const bx3 = (x: number, y: number, z: number, w: number, h: number, d: number, c: string, o: any = {}): Fc[] => { const a = w / 2, b = d / 2, v = (i: number, j: number, k: number) => [x + i * a, y + j * h, z + k * b]; return [[v(-1, 0, 1), v(1, 0, 1), v(1, 1, 1), v(-1, 1, 1)], [v(1, 0, -1), v(-1, 0, -1), v(-1, 1, -1), v(1, 1, -1)], [v(1, 0, 1), v(1, 0, -1), v(1, 1, -1), v(1, 1, 1)], [v(-1, 0, -1), v(-1, 0, 1), v(-1, 1, 1), v(-1, 1, -1)], [v(-1, 1, 1), v(1, 1, 1), v(1, 1, -1), v(-1, 1, -1)], [v(-1, 0, -1), v(1, 0, -1), v(1, 0, 1), v(-1, 0, 1)]].map((p) => ({p, c, ...o})); };
/** Bentuk larik: profil [jejari, y] diputar keliling Y. */
const lat = (x: number, z: number, pf: number[][], n: number, c: string | ((i: number, j: number) => string), o: any = {}): Fc[] => { const F: Fc[] = [], q = (i: number, j: number) => { const a = (j / n) * TAU + (o.tw ?? 0); return [x + Math.cos(a) * pf[i][0], pf[i][1], z + Math.sin(a) * pf[i][0]]; }; for (let i = 0; i < pf.length - 1; i++) for (let j = 0; j < n; j++) { const p = [q(i, j + 1), q(i, j), q(i + 1, j), q(i + 1, j + 1)]; if (pf[i][0] < 0.01) p.splice(0, 1); else if (pf[i + 1][0] < 0.01) p.pop(); F.push({p, c: typeof c === 'string' ? c : c(i, j), ...o}); } return F; };

const BD = [200, 330, 470, 620].flatMap((R0, j) => R(40 + j, Math.round(R0 / 9.5), (r, i, n = Math.round(R0 / 9.5)) => ({j, R0, a: (i / n) * TAU, h: 24 + r() ** 2 * (190 - j * 32), w: 22 + r() * 12, d: 34 + r() * 30, k: r()})).filter((b) => b.k > 0.1));
const draw0 = (c: CanvasRenderingContext2D, t: number) => {
bgc(c, ['#16315e', '#0a1838', '#040a1c'], [960, 560, 1200]); R(3, 170, (r) => [r() * W, r() * H, r() * 1.8, r()]).forEach((s) => { c.fillStyle = al('#fff', 0.35 + 0.35 * wave(t, 2, s[3])); c.beginPath(); c.arc(s[0], s[1], s[2] + 0.4, 0, TAU); c.fill(); });
const k: Cam = {ry: 0.2, rx: 0.62, x: 960, y: 560, s: 1.08, d: 2300}, F: Fc[] = [], sp = [3, -2, 1, -1].map((n, j) => TAU * t * n / [3, 2, 1, 1][j] * 1); glc(c, 960, 560, 700, '#ffb84a', 0.28);
[200, 330, 470, 620].forEach((R0, j) => { const w = 48, n = 60; for (let i = 0; i < n; i++) { const p = (a: number, r: number, y: number) => [Math.cos(a) * r, y, Math.sin(a) * r], a = (i / n) * TAU + sp[j], b = ((i + 1) / n) * TAU + sp[j], cl = i % 5 ? '#33508c' : '#4a6cb0'; F.push({p: [p(a, R0 + w, 0), p(a, R0 - w, 0), p(b, R0 - w, 0), p(b, R0 + w, 0)], c: cl}, {p: [p(a, R0 + w, -26), p(a, R0 + w, 0), p(b, R0 + w, 0), p(b, R0 + w, -26)], c: i % 3 ? '#1d3266' : '#ffcf6b', e: i % 3 ? 0 : 1}, {p: [p(b, R0 - w, -26), p(b, R0 - w, 0), p(a, R0 - w, 0), p(a, R0 - w, -26)], c: '#1d3266'}); } });
BD.forEach((b) => { const a = b.a + sp[b.j], x = Math.cos(a) * b.R0, z = Math.sin(a) * b.R0, C = Math.cos(-a), S1 = Math.sin(-a), col = b.k > 0.72 ? '#8fd0ff' : b.k > 0.45 ? '#ffe3a8' : '#f0b04a'; const f = bx3(0, 0, 0, b.d, b.h, b.w, col); if (b.h > 90) f.push(...bx3(0, b.h, 0, b.d * 0.5, 20, b.w * 0.5, '#fff3d0')); f.forEach((q: any) => { q.p = q.p.map((v: number[]) => [x + v[0] * C - v[2] * -S1 * 1, v[1], z + v[0] * -S1 + v[2] * C]); F.push(q); }); });
N(3).forEach((i) => F.push(...lat(0, 0, [[86 - i * 22, i * 64], [70 - i * 22, i * 64 + 60], [0.001, i * 64 + 64]], 12, ['#ffcf6b', '#ffe3a8', '#fff6df'][i], {tw: -TAU * t * (i + 1)})));
D3(c, k, F, [-0.5, 0.75, 0.45]); const q = V3([0, 210, 0], k); glc(c, q[0], q[1], 260 + 30 * wave(t, 3), '#ffe9a8', 0.8);
N(16).forEach((i) => { const a = (i / 16) * TAU - TAU * t * (i % 2 ? 1 : 2), r = [265, 400, 545][i % 3], p = V3([Math.cos(a) * r, 40 + 16 * Math.sin(a * 3), Math.sin(a) * r], k); glc(c, p[0], p[1], 22, '#9fe8ff', 0.9); });
};

export const Z0686RingMetropolis: React.FC = () => {
  const t = useT();
  return <AbsoluteFill><Cv t={t} draw={draw0} /></AbsoluteFill>;
};
