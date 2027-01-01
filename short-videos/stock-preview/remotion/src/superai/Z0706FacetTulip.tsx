import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** faset segi tiga terbang bercantum jadi tulip | pasang, lerai */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
/** Gelapkan (k<0) atau cerahkan (k>0) warna hex. */
const sh = (h: string, k: number) => '#' + rgb(h).map((v) => Math.round(Math.max(0, Math.min(255, k < 0 ? v * (1 + k) : v + (255 - v) * k))).toString(16).padStart(2, '0')).join('');
const al = (h: string, a: number) => `rgba(${rgb(h).join(',')},${Math.max(0, a).toFixed(3)})`;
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

const TF: {p: number[][]; c: string; s: number[]; o: number}[] = (() => { const o: any[] = [], r = mulberry32(5), add = (p: number[][], c: string) => o.push({p, c: sh(c, (r() - 0.5) * 0.28), s: [r() - 0.5, r() - 0.5, r() - 0.5], o: r()}); const quad = (a: number[], b: number[], d: number[], e: number[], c: string) => { add([a, b, d], c); add([a, d, e], c); };
  for (let L = 0; L < 2; L++) for (let k = 0; k < 3; k++) { const a0 = (k / 3) * TAU + L * TAU / 6, f = (u: number, v: number) => { const y = v * 300, w = Math.sin(Math.min(1, v * 1.15) * Math.PI * 0.86 + 0.16) ** 0.8 * 0.98 * (1 - v ** 6 * 0.8), R0 = (L ? 96 : 112) * (0.35 + 1.0 * Math.sin(Math.min(1, v * 1.25) * Math.PI / 2) - 0.34 * v ** 2), a = a0 + (u - 0.5) * 2 * w * 1.15; return [Math.sin(a) * R0, y, Math.cos(a) * R0]; }; for (let i = 0; i < 4; i++) for (let j = 0; j < 6; j++) quad(f(i / 4, j / 6), f((i + 1) / 4, j / 6), f((i + 1) / 4, (j + 1) / 6), f(i / 4, (j + 1) / 6), L ? '#e0417f' : '#ff6fa3'); }
  for (let j = 0; j < 9; j++) for (let i = 0; i < 5; i++) { const q = (a: number, y: number) => [Math.cos(a / 5 * TAU) * 15 + 14 * Math.sin(y / 120), y - 430, Math.sin(a / 5 * TAU) * 15]; quad(q(i + 1, j * 48), q(i, j * 48), q(i, j * 48 + 48), q(i + 1, j * 48 + 48), '#4f9a52'); }
  for (const s of [-1, 1]) for (let j = 0; j < 7; j++) { const g = (v: number, e: number) => { const w = Math.sin(v * Math.PI) ** 0.7 * 46; return [s * (16 + v * 210 * (0.5 + v * 0.35)), -420 + v * 330 - v * v * 60, e * w + s * 20 * v]; }; quad(g(j / 7, -1), g(j / 7, 0), g((j + 1) / 7, 0), g((j + 1) / 7, -1), '#5fae57'); quad(g(j / 7, 0), g(j / 7, 1), g((j + 1) / 7, 1), g((j + 1) / 7, 0), '#3f8a48'); }
  return o; })();
const draw0 = (c: CanvasRenderingContext2D, t0: number) => {
  const t = (t0 + 0.5) % 1;
bgc(c, ['#fbe9f1', '#f3d3e2', '#dfe9d6']); glc(c, 1280, 420, 760, '#ffffff', 0.85); c.save(); c.translate(1290, 1005); c.scale(1, 0.14); glc(c, 0, 0, 360, '#6a3a52', 0.55); c.restore();
const k: Cam = {ry: TAU * t, rx: 0.2, x: 1290, y: 560, s: 1.06, d: 1800}, F: Fc[] = TF.map((f) => { const u = mod(t - f.o * 0.14 - 0.08), e = 1 - ss(0, 0.3, u) + ss(0.56, 0.86, u), m = f.p.reduce((a, v) => a.map((q, i) => q + v[i] / 3), [0, 0, 0]), a = e * (f.o * 9 + 3), C = Math.cos(a), S1 = Math.sin(a), D = e * 620; return {p: f.p.map((v) => { const d = v.map((q, i) => (q - m[i]) * (1 - e * 0.25)); return [m[0] + f.s[0] * D * 1.5 + d[0] * C - d[1] * S1, m[1] + f.s[1] * D * 1.1 + d[0] * S1 + d[1] * C, m[2] + f.s[2] * D + d[2]]; }), c: f.c, two: 1}; });
D3(c, k, F, [-0.5, 0.65, 0.5]);
};

export const Z0706FacetTulip: React.FC = () => {
  const t = useT();
  return <AbsoluteFill><Cv t={t} draw={draw0} /></AbsoluteFill>;
};
