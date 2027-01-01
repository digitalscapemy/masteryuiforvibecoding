import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** petak daerah bandar naik dan berputar tempat | jubin tukar */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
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

const DS = R(8, 9, (r, i) => ({k: i, v: N(36).map((j) => { const x = j % 6, z = Math.floor(j / 6), q = r(); const road = x === 2 || z === 3; if (i === 4) return q > 0.72 ? 2 : q > 0.5 ? 1 : 0; return road ? -1 : i % 3 === 0 ? 1 + Math.floor(q * 3) : i % 3 === 1 ? 3 + Math.floor(q * 6) : Math.floor(q * 4); })}));
const PAL = [['#ff9a8b', '#ffd6a5', '#fff1e0'], ['#8fc7f0', '#c9b6f2', '#e9f2fb'], ['#ffd166', '#f7a072', '#fff4d6']], RING = [0, 1, 2, 5, 8, 7, 6, 3];
const draw0 = (c: CanvasRenderingContext2D, t: number) => {
bgc(c, ['#e9fbef', '#cfeedd', '#a9dcc6']); const S0 = 38, D = 262, F: Fc[] = [], k: Cam = {ry: -0.62, rx: 0.68, x: 960, y: 570, s: 1.3, d: 3200};
c.save(); c.translate(960, 680); c.scale(1, 0.6); glc(c, 0, 0, 760, '#1f6a55', 0.5); c.restore();
const st = t * 4, n = Math.floor(st), u = ss(0.15, 0.85, st - n), lift = Math.sin(Math.PI * u) * 1;
DS.forEach((d) => { const ri = RING.indexOf(d.k), g = (q: number) => { const c0 = RING[mod(q, 8)]; return [(c0 % 3 - 1) * D, (Math.floor(c0 / 3) - 1) * D]; }; let px = 0, pz = 0, y = 0, a = 0; if (ri >= 0) { const A = g(ri + n * 2), B = g(ri + n * 2 + 2), m = g(ri + n * 2 + 1); const o = 1 - u; px = o * o * A[0] + 2 * o * u * m[0] * 1.1 + u * u * B[0]; pz = o * o * A[1] + 2 * o * u * m[1] * 1.1 + u * u * B[1]; y = lift * (30 + (ri % 2) * 110); a = u * Math.PI / 2 + n * Math.PI / 2; } else { y = -lift * 20; a = -(u + n) * Math.PI / 2; }
  const C = Math.cos(a), S1 = Math.sin(a), pf: Fc[] = []; pf.push(...bx3(0, -26, 0, S0 * 6 + 8, 24, S0 * 6 + 8, '#7fbf95')); d.v.forEach((h, j) => { const x = (j % 6 - 2.5) * S0, z = (Math.floor(j / 6) - 2.5) * S0; if (h < 0) { pf.push(...bx3(x, -2, z, S0, 2.5, S0, '#8a94a6')); return; } pf.push(...bx3(x, -2, z, S0, 3, S0, d.k === 4 ? '#8fdc9a' : '#b5e3b0')); if (!h) return; if (d.k === 4) { pf.push(...bx3(x, 1, z, 9, 16, 9, '#9a6b45'), ...bx3(x, 15, z, 28, 14 + h * 12, 28, h > 1 ? '#3fa86a' : '#57c27f')); } else { const P = PAL[d.k % 3], w = S0 - 7; for (let m = 0; m < h; m++) pf.push(...bx3(x, 1 + m * 21, z, w, 20, w, P[(m + j) % 2])); pf.push(...bx3(x, 1 + h * 21, z, w - 8, 6, w - 8, P[2])); } });
  pf.forEach((f: any) => { f.p = f.p.map((v: number[]) => [px + v[0] * C - v[2] * S1, v[1] + y, pz + v[0] * S1 + v[2] * C]); }); F.push(...pf); });
D3(c, k, F);
};

export const Z0670DistrictTiles: React.FC = () => {
  const t = useT();
  return <AbsoluteFill><Cv t={t} draw={draw0} /></AbsoluteFill>;
};
