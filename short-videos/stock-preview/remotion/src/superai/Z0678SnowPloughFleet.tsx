import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

/** armada jentolak salji berderet membersih jalan | gerak formasi */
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

const TS = R(6, 50, (r, i) => ({x: (r() > 0.5 ? 1 : -1) * (480 + r() * 620), z: (i / 50) * 2400 - 1200, s: 0.7 + r() * 0.7, k: r()})), SN = R(7, 240, (r) => [r(), r(), r(), 1.5 + r() * 4]);
const draw0 = (c: CanvasRenderingContext2D, t: number) => {
bgc(c, ['#dbe9f5', '#eef5fb', '#ffffff']); const k: Cam = {ry: 0.62, rx: 0.86, x: 1110, y: 560, s: 1, d: 2600}, LL = 2400, off = t * LL, F: Fc[] = [];
const q4 = (p: number[][], col: string) => { const P = p.map((v) => V3([v[0], 0, v[1]], k)); c.fillStyle = col; c.beginPath(); P.forEach((v, i) => (i ? c.lineTo(v[0], v[1]) : c.moveTo(v[0], v[1]))); c.fill(); };
for (let i = -12; i < 12; i++) for (let j = -9; j < 9; j++) { const z = mod(i * 200 + off, LL) - LL / 2, a = mod(Math.sin(i * 12.9 + j * 78.2) * 43758.5), b = mod(Math.sin(i * 39.3 + j * 11.1) * 24634.6); q4([[j * 200, z], [j * 200 + 201, z], [j * 200 + 201, z + 201]], cm('#e3eef8', '#ffffff', a)); q4([[j * 200, z], [j * 200 + 201, z + 201], [j * 200, z + 201]], cm('#dbe8f4', '#f8fcff', b)); }
q4([[-330, -1300], [330, -1300], [330, 1300], [-330, 1300]], '#cfdeeb'); const PX = [-225, -75, 75, 225], PZ = [-260, -100, 60, 220].map((z, i) => z + 12 * wave(t, 2, i * 0.2)); PX.forEach((x, i) => { q4([[x - 80, PZ[i]], [x + 78, PZ[i]], [x + 78, 1300], [x - 80, 1300]], '#4d5a68'); });
N(13).forEach((i) => { const z = mod(i * 200 + off, LL + 200) - 1200; [-150, 0, 150].forEach((x, j) => { if (z > PZ[Math.min(3, j + 1)] + 30) q4([[x - 5, z], [x + 5, z], [x + 5, z + 90], [x - 5, z + 90]], '#f4f8fb'); }); });
TS.forEach((q) => { const z = mod(q.z + off, LL) - LL / 2; F.push(...lat(q.x, z, [[9 * q.s, 0], [9 * q.s, 34 * q.s]], 5, '#7a5b46'), ...lat(q.x, z, [[58 * q.s, 30 * q.s], [30 * q.s, 84 * q.s]], 6, '#3f7f7a', {tw: q.k}), ...lat(q.x, z, [[46 * q.s, 78 * q.s], [0, 168 * q.s]], 6, '#eaf4fb', {tw: q.k})); });
PX.forEach((x, i) => { const z = PZ[i], b = 1.6 * wave(t, 16, i * 0.3); F.push(...bx3(x, 18 + b, z + 110, 88, 20, 190, '#2f3a46'), ...bx3(x, 38 + b, z + 140, 94, 66, 122, '#ff8a2b'), ...bx3(x, 38 + b, z + 46, 88, 84, 62, '#ffa24d'), ...bx3(x, 84 + b, z + 13, 76, 30, 5, '#24384a'), ...bx3(x, 122 + b, z + 46, 30, 10, 14, pulse(mod(t * 10 + i * 0.25), 0.5, 0.2) > 0.4 ? '#fff6a8' : '#e0a21c', {e: 1})); [-40, 40].forEach((w) => [40, 130, 180].forEach((zz) => F.push(...bx3(x + w, 0, z + zz, 20, 40, 40, '#1d252e')))); const P = [[-84, 0, 10], [84, 0, -34], [84, 62, -42], [-84, 62, 2]].map((v) => [x + v[0], v[1], z + v[2]]); F.push({p: P, c: '#ffd23f', two: 1}, {p: P.map((v) => [v[0], v[1] * 0.25 + 1, v[2] - 3]), c: '#35424f', two: 1}); N(12).forEach((j) => { const u = mod(t * 10 + j / 12 + i * 0.1), s = 7 + (j % 4) * 5; F.push({b: [x + 76 + u * 90 + (j % 3) * 8, 14 + Math.sin(u * Math.PI) * (36 + (j % 5) * 9), z - 30 + u * 60 + (j % 4) * 7], r: s * (1 - u * 0.6), c: '#ffffff'}); }); });
D3(c, k, F, [-0.5, 0.8, 0.3]);
SN.forEach((s) => { const y = mod(s[1] + t * (1 + Math.round(s[2]))), x = mod(s[0] + 0.03 * wave(t, 1, s[2])); c.fillStyle = al('#ffffff', 0.9); c.beginPath(); c.arc(x * W, y * 1120 - 20, s[3], 0, TAU); c.fill(); c.strokeStyle = al('#9fb9cf', 0.3); c.lineWidth = 1; c.stroke(); });
};

export const Z0678SnowPloughFleet: React.FC = () => {
  const t = useT();
  return <AbsoluteFill><Cv t={t} draw={draw0} /></AbsoluteFill>;
};
