import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** teras cahaya kekal tegak dalam gelang gimbal | gelang berputar */
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
/** Gelapkan (k<0) atau cerahkan (k>0) warna hex. */
const sh = (h: string, k: number) => '#' + rgb(h).map((v) => Math.round(Math.max(0, Math.min(255, k < 0 ? v * (1 + k) : v + (255 - v) * k))).toString(16).padStart(2, '0')).join('');
const al = (h: string, a: number) => `rgba(${rgb(h).join(',')},${Math.max(0, a).toFixed(3)})`;
const R = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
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
/** Bentuk larik: profil [jejari, y] diputar keliling Y. */
const lat = (x: number, z: number, pf: number[][], n: number, c: string | ((i: number, j: number) => string), o: any = {}): Fc[] => { const F: Fc[] = [], q = (i: number, j: number) => { const a = (j / n) * TAU + (o.tw ?? 0); return [x + Math.cos(a) * pf[i][0], pf[i][1], z + Math.sin(a) * pf[i][0]]; }; for (let i = 0; i < pf.length - 1; i++) for (let j = 0; j < n; j++) { const p = [q(i, j + 1), q(i, j), q(i + 1, j), q(i + 1, j + 1)]; if (pf[i][0] < 0.01) p.splice(0, 1); else if (pf[i + 1][0] < 0.01) p.pop(); F.push({p, c: typeof c === 'string' ? c : c(i, j), ...o}); } return F; };
const ln = (c: CanvasRenderingContext2D, p: number[][], col: string, w = 2, z = false) => { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); p.forEach((v, i) => (i ? c.lineTo(v[0], v[1]) : c.moveTo(v[0], v[1]))); if (z) c.closePath(); c.stroke(); };

const draw0 = (c: CanvasRenderingContext2D, t: number) => {
bgc(c, ['#1c2a4a', '#0e1730', '#060a18'], [1260, 540, 1200]); R(5, 120, (r) => [r() * W, r() * H, r() * 1.8 + 0.4, r()]).forEach((s) => { c.fillStyle = al('#cfe0ff', 0.25 + 0.25 * wave(t, 2, s[3])); c.beginPath(); c.arc(s[0], s[1], s[2], 0, TAU); c.fill(); }); glc(c, 1260, 540, 620, '#2fb8e0', 0.3);
const k: Cam = {ry: 0.5, rx: 0.3, x: 1260, y: 540, s: 1, d: 1900}, F: Fc[] = [], w = TAU * t, M = (p: number[], a: number, ax: number) => { const C = Math.cos(a), S1 = Math.sin(a), [x, y, z] = p; return ax === 0 ? [x, y * C - z * S1, y * S1 + z * C] : ax === 1 ? [x * C + z * S1, y, -x * S1 + z * C] : [x * C - y * S1, x * S1 + y * C, z]; };
const T3 = (p: number[], n: number) => { let q = p; if (n > 2) q = M(q, w * 2 + 0.9, 0); if (n > 1) q = M(q, w + 0.7, 0); q = M(q, w + 0.35, 1); return q; }, ring = (R0: number, th: number, wd: number, n: number, col: string) => { const N1 = 72; for (let i = 0; i < N1; i++) { const a = (i / N1) * TAU, b = ((i + 1) / N1) * TAU, p = (q: number, r: number, z: number) => T3([Math.cos(q) * r, Math.sin(q) * r, z], n), r0 = R0 - th, r1 = R0 + th, c1 = i % 6 ? col : sh(col, 0.35); F.push({p: [p(a, r0, wd), p(a, r1, wd), p(b, r1, wd), p(b, r0, wd)], c: c1}, {p: [p(b, r0, -wd), p(b, r1, -wd), p(a, r1, -wd), p(a, r0, -wd)], c: c1}, {p: [p(a, r1, wd), p(a, r1, -wd), p(b, r1, -wd), p(b, r1, wd)], c: col}, {p: [p(b, r0, wd), p(b, r0, -wd), p(a, r0, -wd), p(a, r0, wd)], c: sh(col, -0.15)}); } };
ring(400, 15, 22, 1, '#e0a93a'); ring(326, 13, 19, 2, '#f2c75c'); ring(254, 12, 17, 3, '#d98a3a'); [[363, 0, 1], [-363, 0, 1]].forEach(([x]) => F.push({b: T3([x, 0, 0], 1), r: 17, c: '#fff0c0'})); [[290, 1], [-290, 1]].forEach(([y]) => F.push({b: T3([0, y, 0], 2), r: 15, c: '#fff0c0'})); [212, -212].forEach((x) => F.push({b: T3([x, 0, 0], 3), r: 15, c: '#fff0c0'}));
F.push(...lat(0, 0, [[0.001, -118], [96, -60], [118, 0], [96, 60], [0.001, 118]], 10, (i) => ['#1fa8d8', '#4fd0f2', '#8fe8ff', '#c9f7ff'][i], {tw: w * 0.1 * 0 + 0.3}), ...lat(0, 0, [[150, -5], [158, 0], [150, 5]], 48, '#ffffff', {e: 1, two: 1})); D3(c, k, F, [-0.5, 0.65, 0.6]); glc(c, 1260, 540, 230 + 18 * wave(t, 3), '#9ff0ff', 0.55); ln(c, [[700, 540], [860, 540]], al('#9ff0ff', 0.35), 3); ln(c, [[1670, 540], [1830, 540]], al('#9ff0ff', 0.35), 3);
};

export const Z0751GimbalHeart: React.FC = () => {
  const t = useT();
  return <AbsoluteFill><Cv t={t} draw={draw0} /></AbsoluteFill>;
};
