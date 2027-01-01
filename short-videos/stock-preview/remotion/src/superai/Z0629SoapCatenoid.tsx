import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** selaput sabun antara dua gelang meregang | regang, warna interferens */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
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
/** Permukaan parametrik f(u,v) -> [x,y,z]. */
const srf = (f: (u: number, v: number) => number[], nu: number, nv: number, c: (u: number, v: number) => string, o: any = {two: 1}): Fc[] => { const g = N(nu + 1).map((i) => N(nv + 1).map((j) => f(i / nu, j / nv))), F: Fc[] = []; for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) F.push({p: [g[i][j], g[i + 1][j], g[i + 1][j + 1], g[i][j + 1]], c: c((i + 0.5) / nu, (j + 0.5) / nv), ...o}); return F; };
const ln = (c: CanvasRenderingContext2D, p: number[][], col: string, w = 2, z = false) => { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); p.forEach((v, i) => (i ? c.lineTo(v[0], v[1]) : c.moveTo(v[0], v[1]))); if (z) c.closePath(); c.stroke(); };

const draw0 = (c: CanvasRenderingContext2D, t: number) => {
bgc(c, ['#fdf7ff', '#e9e6fb', '#c9d3f3']); glc(c, 560, 260, 800, '#ffffff', 0.9);
const h = 235 + 62 * wave(t, 2), a0 = 0.52 - 0.1 * wave(t, 2), Rr = 300, kk = Math.cosh(h * 2 / (Rr * (1.55 + a0))), sg = (v: number) => { const y = (v - 0.5) * 2, r = Rr * (1 - (1 - y * y) * (0.34 + 0.2 * (h - 173) / 124 + 0.0 * kk)); return [r, y * h]; };
const HU = ['#ff8fc4', '#ffd48a', '#9bf0c0', '#7fd0ff', '#b79bff'], hue = (u: number, v: number) => { const q = mod(v * 2.2 + 0.12 * Math.sin(u * TAU * 3) + 0.1 * Math.sin(u * TAU * 2 - TAU * t) - t * 2) * 5, i = Math.floor(q); return cm(HU[i % 5], HU[(i + 1) % 5], q - i); };
const k: Cam = {ry: TAU * t * 0.5 * 0 + 0.3 * wave(t, 1), rx: 0.42, x: 1270, y: 540, s: 1.1, d: 1700};
c.fillStyle = al('#6c6fb0', 0.22); c.beginPath(); c.ellipse(1270, 960, 380, 50, 0, 0, TAU); c.fill();
const tor = (y: number, col: string) => srf((u, v) => { const a = u * TAU, b = v * TAU, r = Rr + Math.cos(b) * 13; return [Math.cos(a) * r, y + Math.sin(b) * 13, Math.sin(a) * r]; }, 60, 8, () => col, {});
D3(c, k, [...srf((u, v) => { const [r, y] = sg(v), a = u * TAU, w = 1 + 0.012 * Math.sin(a * 4 + TAU * t * 2); return [Math.cos(a) * r * w, y, Math.sin(a) * r * w]; }, 72, 34, hue), ...tor(h + 2, '#8f99c4'), ...tor(-h - 2, '#8f99c4')]);
const q = V3([0, h, 0], k), rt = V3([Rr, h, 0], k), rb = V3([Rr, -h, 0], k); ln(c, [[rt[0] + 10, rt[1]], [1760, rt[1]], [1760, 1100]], '#7f89b5', 14); ln(c, [[rb[0] + 10, rb[1]], [1760, rb[1]]], '#7f89b5', 14); c.fillStyle = '#5c6696'; [rt[1], rb[1]].forEach((y) => { c.beginPath(); c.roundRect(1732, y - 28, 56, 56, 12); c.fill(); });
c.strokeStyle = al('#ffffff', 0.75); c.lineWidth = 10; c.beginPath(); c.moveTo(1270 - 190, 540 - h * 0.62); c.quadraticCurveTo(1270 - 120, 540, 1270 - 180, 540 + h * 0.6); c.stroke();
};

export const Z0629SoapCatenoid: React.FC = () => {
  const t = useT();
  return <AbsoluteFill><Cv t={t} draw={draw0} /></AbsoluteFill>;
};
