import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** kubus hitam membuka jadi bunga cahaya | panel terbuka */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
/** 0 -> 1 antara a..b, kekal, 1 -> 0 antara c..d. */
const trap = (x: number, a: number, b: number, c: number, d: number) => ss(a, b, x) * (1 - ss(c, d, x));
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
/** Gelapkan (k<0) atau cerahkan (k>0) warna hex. */
const sh = (h: string, k: number) => '#' + rgb(h).map((v) => Math.round(Math.max(0, Math.min(255, k < 0 ? v * (1 + k) : v + (255 - v) * k))).toString(16).padStart(2, '0')).join('');
const cm = (a: string, b: string, k: number) => { const p = rgb(a), q = rgb(b); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${rgb(h).join(',')},${Math.max(0, a).toFixed(3)})`;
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

const draw0 = (c: CanvasRenderingContext2D, t0: number) => {
  const t = (t0 + 0.3) % 1;
bgc(c, ['#2a2d3a', '#15171f', '#08090d'], [960, 560, 1200]); const o = trap(t, 0.06, 0.4, 0.68, 0.96), k: Cam = {ry: 0.62 + 0.45 * wave(t, 1), rx: 0.44, x: 960, y: 760, s: 1, d: 2300}, A = 150, F: Fc[] = [], f2: Fc[] = []; c.save(); c.translate(960, 780); c.scale(1, 0.4); glc(c, 0, 0, 720, '#ffd9f2', 0.35 * o + 0.06); c.restore();
const side = (q: number) => { const a = o * (Math.PI / 2) * ss(0, 0.9, Math.max(0, Math.min(1, o * 1.3 - q * 0.06))), C = Math.cos(q * TAU / 4), S1 = Math.sin(q * TAU / 4), rt = (p: number[]) => [p[0] * C + p[2] * S1, p[1], -p[0] * S1 + p[2] * C], H0 = (x: number, h: number, d: number) => rt([x, h * Math.cos(a) * 1 + d * Math.sin(a) * 1 + 1, A + h * Math.sin(a) - d * Math.cos(a)]), bk = (x0: number, x1: number, h0: number, h1: number, c1: string, c2: string, T: (x: number, h: number, d: number) => number[]) => { const P = (d: number) => [T(x0, h0, d), T(x1, h0, d), T(x1, h1, d), T(x0, h1, d)], p = P(0), i = P(12); F.push({p, c: c1, st: '#4a5060'}, {p: i.slice().reverse(), c: c2, st: '#fff', e: 0}); for (let j = 0; j < 4; j++) { const m = (j + 1) % 4; F.push({p: [p[j], i[j], i[m], p[m]], c: '#3a3f4e', two: 1}); } }; bk(-A, A, 0, A * 2, '#20232e', cm('#3a3f4e', ['#ff9ac4', '#ffd08a', '#9af0c8', '#9ac4ff'][q], o), H0); if (q === 2) { const b = o * Math.PI / 2 * ss(0.3, 1, o); bk(-A, A, 0, A * 2, '#262a36', cm('#3a3f4e', '#c9a8ff', o), (x, h, d) => { const B = a - Math.PI / 2 + b, hx = A * 2, y = hx * Math.cos(a) + h * Math.cos(B) + d * Math.sin(B), z = A + hx * Math.sin(a) + h * Math.sin(B) - d * Math.cos(B); return rt([x, y + 1, z]); }); } };
N(4).forEach(side); F.push({p: [[-A, 0, A], [A, 0, A], [A, 0, -A], [-A, 0, -A]], c: cm('#20232e', '#fff0fa', o), two: 1}); const g = ss(0.35, 1, o), CP = ['#ff8fc0', '#ffc27a', '#fff0a0', '#8fecc0', '#8fc0ff', '#c0a0ff'];
if (g > 0.01) for (let L = 0; L < 3; L++) for (let q = 0; q < 8; q++) { const a = (q + L * 0.5) / 8 * TAU + t * TAU / 8 * 0 + L * 0.2, op = mix(0.12, 1.15 - L * 0.36, g) + 0.05 * wave(t, 2, L * 0.2), ln0 = (400 - L * 80) * g, w0 = (96 - L * 15) * g, P = (u: number, e: number) => { const r = Math.sin(op) * ln0 * u + 6, y = 40 + Math.cos(op) * ln0 * u + 26 * g * Math.sin(u * Math.PI) + L * 14, w = Math.sin(Math.min(1, u * 1.02) * Math.PI) ** 0.7 * w0 * e; return [Math.cos(a) * r - Math.sin(a) * w, y - Math.abs(e) * 7, Math.sin(a) * r + Math.cos(a) * w]; }; for (let i = 0; i < 6; i++) for (const e of [-1, 0]) f2.push({p: [P(i / 6, e), P((i + 1) / 6, e), P((i + 1) / 6, e + 1), P(i / 6, e + 1)], c: cm(CP[(q + L * 2) % 6], '#ffffff', 0.25 + 0.4 * (1 - i / 6)), two: 1}); } F.push(...f2); if (g > 0.05) F.push({b: [0, 66 + 30 * g, 0], r: 30 * g, c: '#fff3c0'}); D3(c, k, F, [-0.4, 0.75, 0.5]);
const q = V3([0, 110, 0], k); glc(c, q[0], q[1], 420 * g + 1, '#ffe9f7', 0.55 * g); N(30).forEach((i) => { const u = mod(t * 3 + i / 30), a = i * 2.4, r = 30 + u * 260; glc(c, q[0] + Math.cos(a) * r, q[1] - u * 420 + 60, 12 + (i % 3) * 7, CP[i % 6], 0.9 * g * Math.sin(Math.PI * u)); }); if (o < 0.3) { const e = 1 - o / 0.3; const s0 = V3([0, 300, 0], k); glc(c, s0[0], s0[1], 200, '#ffffff', 0.12 * e); }
};

export const Z0784CubeUnfolds: React.FC = () => {
  const t = useT();
  return <AbsoluteFill><Cv t={t} draw={draw0} /></AbsoluteFill>;
};
