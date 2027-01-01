import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

/** arca permukaan super berubah bentuk tanpa henti | morf, putar */
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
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
/** Kotak 3D berpusat (x,z), tapak y. */
const bx3 = (x: number, y: number, z: number, w: number, h: number, d: number, c: string, o: any = {}): Fc[] => { const a = w / 2, b = d / 2, v = (i: number, j: number, k: number) => [x + i * a, y + j * h, z + k * b]; return [[v(-1, 0, 1), v(1, 0, 1), v(1, 1, 1), v(-1, 1, 1)], [v(1, 0, -1), v(-1, 0, -1), v(-1, 1, -1), v(1, 1, -1)], [v(1, 0, 1), v(1, 0, -1), v(1, 1, -1), v(1, 1, 1)], [v(-1, 0, -1), v(-1, 0, 1), v(-1, 1, 1), v(-1, 1, -1)], [v(-1, 1, 1), v(1, 1, 1), v(1, 1, -1), v(-1, 1, -1)], [v(-1, 0, -1), v(1, 0, -1), v(1, 0, 1), v(-1, 0, 1)]].map((p) => ({p, c, ...o})); };
/** Permukaan parametrik f(u,v) -> [x,y,z]. */
const srf = (f: (u: number, v: number) => number[], nu: number, nv: number, c: (u: number, v: number) => string, o: any = {two: 1}): Fc[] => { const g = N(nu + 1).map((i) => N(nv + 1).map((j) => f(i / nu, j / nv))), F: Fc[] = []; for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) F.push({p: [g[i][j], g[i + 1][j], g[i + 1][j + 1], g[i][j + 1]], c: c((i + 0.5) / nu, (j + 0.5) / nv), ...o}); return F; };

const sf = (a: number, m: number, n1: number, n2: number) => (Math.abs(Math.cos(m * a / 4)) ** n2 + Math.abs(Math.sin(m * a / 4)) ** n2) ** (-1 / n1), KEY = [[3, 4, 7, 6, 4, 8], [7, 3, 5, 5, 6, 6], [5, 2.4, 3.4, 4, 3, 7], [8, 6, 9, 3, 5, 5]];
const draw0 = (c: CanvasRenderingContext2D, t: number) => {
bgc(c, ['#fbf3ea', '#eedccb', '#d4b8a2']); glc(c, 420, 260, 800, '#ffffff', 0.9); const g = c.createLinearGradient(0, 830, 0, H); g.addColorStop(0, '#dcc2ad'); g.addColorStop(1, '#c2a089'); c.fillStyle = g; c.fillRect(0, 850, W, 240);
const q = t * 4, i = Math.floor(q), u = ss(0.1, 0.9, q - i), A = KEY[i], B = KEY[(i + 1) % 4], nm = (p: number[]) => 1.12 / Math.max(...N(60).map((z) => sf(z / 60 * TAU, p[0], p[1], p[2]))) / Math.max(...N(60).map((z) => sf(z / 60 * TAU, p[3], p[4], p[5]))) ** 0.7, nA = nm(A), nB = nm(B), rr = (p: number[], a: number, b: number) => [sf(a, p[0], p[1], p[2]), sf(b, p[3], p[4], p[5])], k: Cam = {ry: TAU * t, rx: 0.24, x: 650, y: 535, s: 1, d: 1700};
c.save(); c.translate(690, 965); c.scale(1, 0.16); glc(c, 0, 0, 420, '#5a3420', 0.7); c.restore();
const F = srf((v, w) => { const a = v * TAU - Math.PI, b = w * Math.PI - Math.PI / 2, [p1, p2] = rr(A, a, b), [q1, q2] = rr(B, a, b), P = [p1 * Math.cos(a) * p2 * Math.cos(b), p2 * Math.sin(b), p1 * Math.sin(a) * p2 * Math.cos(b)], Q = [q1 * Math.cos(a) * q2 * Math.cos(b), q2 * Math.sin(b), q1 * Math.sin(a) * q2 * Math.cos(b)]; return P.map((z, j) => mix(z * nA, Q[j] * nB, u) * 300); }, 96, 48, (v, w) => cm('#c9532f', '#f2a06b', w), {two: 1});
D3(c, {...k, ry: 0.5, x: 650, y: 820}, bx3(0, -160, 0, 300, 190, 300, '#fffaf3'), [-0.5, 0.7, 0.45]); D3(c, k, F, [-0.55, 0.7, 0.45]);
};

export const Z0705SupershapeSculpt: React.FC = () => {
  const t = useT();
  return <AbsoluteFill><Cv t={t} draw={draw0} /></AbsoluteFill>;
};
