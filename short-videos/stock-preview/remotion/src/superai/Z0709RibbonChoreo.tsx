import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** reben menari dalam ruang, jejak koreografi | alun 3D */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
/** Gelapkan (k<0) atau cerahkan (k>0) warna hex. */
const sh = (h: string, k: number) => '#' + rgb(h).map((v) => Math.round(Math.max(0, Math.min(255, k < 0 ? v * (1 + k) : v + (255 - v) * k))).toString(16).padStart(2, '0')).join('');
const cm = (a: string, b: string, k: number) => { const p = rgb(a), q = rgb(b); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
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
/** Permukaan parametrik f(u,v) -> [x,y,z]. */
const srf = (f: (u: number, v: number) => number[], nu: number, nv: number, c: (u: number, v: number) => string, o: any = {two: 1}): Fc[] => { const g = N(nu + 1).map((i) => N(nv + 1).map((j) => f(i / nu, j / nv))), F: Fc[] = []; for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) F.push({p: [g[i][j], g[i + 1][j], g[i + 1][j + 1], g[i][j + 1]], c: c((i + 0.5) / nu, (j + 0.5) / nv), ...o}); return F; };

const draw0 = (c: CanvasRenderingContext2D, t: number) => {
bgc(c, ['#3a1440', '#1d0a2a', '#0a0512'], [1180, 480, 1300]); c.fillStyle = al('#ff6fa8', 0.06); c.beginPath(); c.moveTo(1080, 0); c.lineTo(700, 1000); c.lineTo(1720, 1000); c.lineTo(1300, 0); c.fill(); c.save(); c.translate(1200, 965); c.scale(1, 0.13); glc(c, 0, 0, 640, '#ff5a8a', 0.4); c.restore();
const w = TAU * t, ctr = (u: number) => { const a = u * TAU * 1.6; return [330 * Math.sin(a + w) * (0.55 + 0.45 * Math.cos(u * 3 - w)) + 60 * Math.sin(3 * a - w), 620 * (u - 0.5) + 60 * Math.sin(a * 1.5 + w * 2), 300 * Math.cos(a + w) * (0.6 + 0.4 * Math.sin(u * 4 + w))]; };
const mk = (o: number, hw: number, c1: string, c2: string, c3: string) => srf((u, v) => { const q = u, p = ctr(q), tw = q * 7 + w + o, e = (v - 0.5) * 2 * hw * Math.min(1, u * 9, (1 - u) * 9); return [p[0] + Math.cos(tw) * e + o * 40, p[1] + Math.sin(tw) * e * 0.9 + 20, p[2] + Math.sin(q * 5 + w + o) * e * 0.6]; }, 190, 7, (u, v) => cm(cm(c1, c2, 0.5 + 0.5 * Math.sin(u * 9 - w * 2)), c3, Math.abs(v - 0.5) > 0.38 ? 0.7 : 0), {two: 1});
D3(c, {ry: 0.35 * wave(t, 1), rx: 0.16, x: 1190, y: 520, s: 1.12, d: 1700}, [...mk(0, 62, '#ff3f6f', '#c22c8f', '#ffc9a0'), ...mk(1.3, 20, '#8f5bff', '#5f7bff', '#d8c8ff')], [-0.5, 0.6, 0.62]);
R(6, 60, (r) => [r(), r(), r()]).forEach((s) => { const u = mod(s[1] + t), x = 760 + s[0] * 880 + 30 * wave(t, 1, s[2]), y = 980 - u * 860; glc(c, x, y, 6 + s[2] * 12, '#ffc9d8', 0.5 * Math.sin(Math.PI * u)); });
};

export const Z0709RibbonChoreo: React.FC = () => {
  const t = useT();
  return <AbsoluteFill><Cv t={t} draw={draw0} /></AbsoluteFill>;
};
