import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** bandar pejal di atas, kembar digital rangka dawai di bawah | putar perlahan, imbas */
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
const ln = (c: CanvasRenderingContext2D, p: number[][], col: string, w = 2, z = false) => { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); p.forEach((v, i) => (i ? c.lineTo(v[0], v[1]) : c.moveTo(v[0], v[1]))); if (z) c.closePath(); c.stroke(); };

const BL = R(31, 90, (r, i) => { const a = i % 10 - 4.5, b = Math.floor(i / 10) - 4; const d = Math.hypot(a, b); return {x: a * 92 + (r() - 0.5) * 12, z: b * 92 + (r() - 0.5) * 12, w: 34 + r() * 24, h: 60 + Math.max(0, 1 - d / 6.4) * 330 * (0.45 + r() * 0.75), k: r()}; });
const draw0 = (c: CanvasRenderingContext2D, t: number) => {
bgc(c, ['#dff1fa', '#8fc4de', '#0e2e4a', '#061424']);
const k: Cam = {ry: TAU * t * 0.25 * 0 + 0.55 + 0.35 * wave(t, 1), rx: 0.15, x: 960, y: 600, s: 1.5, d: 1900}, sc = mod(t * 2) * 1300 - 650;
const gr = (q: number) => N(13).forEach((i) => { const a = (i - 6) * 84; ln(c, [V3([-504, q, a], k), V3([504, q, a], k)], al('#57e6ff', 0.25), 1.6); ln(c, [V3([a, q, -504], k), V3([a, q, 504], k)], al('#57e6ff', 0.25), 1.6); });
c.fillStyle = al('#0a2740', 0.92); const P = [[-520, 0, -520], [520, 0, -520], [520, 0, 520], [-520, 0, 520]].map((v) => V3(v, k)); c.beginPath(); P.forEach((v, i) => (i ? c.lineTo(v[0], v[1]) : c.moveTo(v[0], v[1]))); c.fill(); gr(0);
BL.forEach((b) => { const h = -b.h, w = b.w / 2, v = [[-w, -w], [w, -w], [w, w], [-w, w]], lit = Math.exp(-((b.x - sc) ** 2) / 9000), col = al(cm('#35c9ee', '#ffffff', lit), 0.34 + 0.6 * lit), T = v.map((q) => V3([b.x + q[0], h, b.z + q[1]], k)), S0 = v.map((q) => V3([b.x + q[0], 0, b.z + q[1]], k)); ln(c, T, col, 2, true); T.forEach((q, i) => ln(c, [q, S0[i]], col, 1.8)); for (let y = 40; y < b.h; y += 40) ln(c, v.map((q) => V3([b.x + q[0], -y, b.z + q[1]], k)), al('#35c9ee', 0.16 + 0.4 * lit), 1.2, true); });
const F: Fc[] = []; BL.forEach((b) => { F.push(...bx3(b.x, 0, b.z, b.w, b.h, b.w, ['#5f9cc4', '#f0a765', '#8fb7d2', '#3f6f9c'][Math.floor(b.k * 4)])); if (b.h > 170) F.push(...bx3(b.x, b.h, b.z, b.w * 0.5, 26, b.w * 0.5, '#e9f2f7')); });
D3(c, k, F, [-0.5, 0.7, 0.55]);
BL.slice().sort((p, q) => V3([p.x, 0, p.z], k)[2] - V3([q.x, 0, q.z], k)[2]).slice(-26).forEach((b) => { for (let y = 16; y < b.h - 12; y += 22) for (let j = -1; j <= 1; j++) { const p = V3([b.x + j * b.w * 0.28, y, b.z + b.w / 2 + 1], k), q = V3([b.x + b.w / 2 + 1, y, b.z + j * b.w * 0.28], k); c.fillStyle = al('#fff3cf', 0.75); c.fillRect(p[0] - 3.5 * p[3], p[1] - 9 * p[3], 7 * p[3], 11 * p[3]); void q; } });
const a = V3([sc, 0, 560], k), b = V3([sc, 0, -560], k); if (Math.abs(sc) < 560) { const f = 1 - Math.abs(sc) / 560; ln(c, [a, b], al('#eaffff', 0.9 * f), 4); c.fillStyle = al('#7af3ff', 0.16 * f); c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.lineTo(b[0], b[1] + 420); c.lineTo(a[0], a[1] + 420); c.fill(); }
};

export const Z0669MirrorCity: React.FC = () => {
  const t = useT();
  return <AbsoluteFill><Cv t={t} draw={draw0} /></AbsoluteFill>;
};
