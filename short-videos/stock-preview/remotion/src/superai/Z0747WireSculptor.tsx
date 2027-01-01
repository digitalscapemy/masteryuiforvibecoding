import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** dawai membengkok jadi kuda berlari | dawai putar */
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
/** Gelapkan (k<0) atau cerahkan (k>0) warna hex. */
const sh = (h: string, k: number) => '#' + rgb(h).map((v) => Math.round(Math.max(0, Math.min(255, k < 0 ? v * (1 + k) : v + (255 - v) * k))).toString(16).padStart(2, '0')).join('');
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
/** Bentuk larik: profil [jejari, y] diputar keliling Y. */
const lat = (x: number, z: number, pf: number[][], n: number, c: string | ((i: number, j: number) => string), o: any = {}): Fc[] => { const F: Fc[] = [], q = (i: number, j: number) => { const a = (j / n) * TAU + (o.tw ?? 0); return [x + Math.cos(a) * pf[i][0], pf[i][1], z + Math.sin(a) * pf[i][0]]; }; for (let i = 0; i < pf.length - 1; i++) for (let j = 0; j < n; j++) { const p = [q(i, j + 1), q(i, j), q(i + 1, j), q(i + 1, j + 1)]; if (pf[i][0] < 0.01) p.splice(0, 1); else if (pf[i + 1][0] < 0.01) p.pop(); F.push({p, c: typeof c === 'string' ? c : c(i, j), ...o}); } return F; };
const ln = (c: CanvasRenderingContext2D, p: number[][], col: string, w = 2, z = false) => { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); p.forEach((v, i) => (i ? c.lineTo(v[0], v[1]) : c.moveTo(v[0], v[1]))); if (z) c.closePath(); c.stroke(); };

const draw0 = (c: CanvasRenderingContext2D, t: number) => {
bgc(c, ['#fbf4e8', '#efe0c8', '#d9c09a']); glc(c, 520, 300, 820, '#ffffff', 0.85); const w = TAU * t * 4, k: Cam = {ry: 0.55 * wave(t, 1), rx: 0.16, x: 690, y: 640, s: 1.06, d: 1900};
c.save(); c.translate(700, 950); c.scale(1, 0.15); glc(c, 0, 0, 460, '#5a3a14', 0.6); c.restore(); D3(c, {...k, ry: TAU * t / 8 + k.ry!}, lat(0, 0, [[250, -320], [260, -310], [260, -270], [250, -262], [0.001, -262]], 8 * 6, (i, j) => (i < 2 ? (j % 6 ? '#5a3a24' : '#6f4a30') : '#8a5f3e')), [-0.5, 0.7, 0.5]);
const bb = 16 * Math.sin(w), W3 = (p: number[][], r: number, col: string, n = 12) => { const P: number[][] = []; for (let i = 0; i < p.length - 1; i++) { const g = (j: number) => p[Math.max(0, Math.min(p.length - 1, j))], a = g(i - 1), b = g(i), d = g(i + 1), e = g(i + 2); for (let j = 0; j < n; j++) { const u = j / n; P.push([0, 1, 2].map((q) => 0.5 * (2 * b[q] + (d[q] - a[q]) * u + (2 * a[q] - 5 * b[q] + 4 * d[q] - e[q]) * u * u + (3 * b[q] - a[q] - 3 * d[q] + e[q]) * u ** 3))); } } P.push(p[p.length - 1]); return {P, r, col}; };
const leg = (x: number, y: number, z: number, ph: number, f: number) => { const s = Math.sin(w + ph), q = Math.cos(w + ph), kx = x + f * 20 + s * 78, ky = y - 96 + Math.max(0, q) * 34, fx = kx + s * 46 - Math.max(0, q) * 74 * (f > 0 ? 1 : 0.9), fy = ky - 92 + Math.max(0, q) * 54; return [[x - 24, y + 26, z], [kx, ky, z * 1.1], [fx, fy, z], [fx + 24, fy - 8, z], [fx + 10, fy + 6, z * 0.9], [kx + 16, ky + 8, z * 0.9], [x + 28, y + 30, z * 0.8]]; };
const B = bb, L = [W3([[300, 240 + B * 1.2, 0], [352, 210 + B * 1.2, 0], [340, 184 + B, 0], [276, 210 + B, 0], [226, 176 + B, 0], [206, 90 + B, 20], [180, 30 + B, 30], [60, -10 + B, 40], [-60, -4 + B, 34], [-170, 30 + B, 24], [-226, 90 + B, 0], [-176, 140 + B, -10], [-40, 120 + B, -20], [90, 126 + B, -14], [160, 190 + B, 0], [214, 268 + B * 1.2, 0], [258, 290 + B * 1.2, 0], [268, 320 + B, 8], [282, 286 + B * 1.2, 4], [300, 240 + B * 1.2, 0]], 8, '#c8692f'), W3(leg(170, 30 + B, 46, 0, 1), 7, '#d97f3f'), W3(leg(150, 30 + B, -46, 0.8, 1), 7, '#a8501f'), W3(leg(-170, 50 + B, 46, 2.6, -1), 7, '#d97f3f'), W3(leg(-190, 50 + B, -46, 3.4, -1), 7, '#a8501f'), W3(N(8).map((i) => [-226 - i * 27, 96 + B + 40 * Math.sin(i * 0.5 - w) * (i / 7) + i * 5, 12 * Math.sin(i - w)]), 7, '#c8692f'), ...N(6).map((i) => W3([[240 - i * 22, 286 - i * 26 + B, 0], [200 - i * 26 + 10 * Math.sin(w - i * 0.5), 300 - i * 26 + B + 12 * Math.sin(w - i * 0.6), 10], [160 - i * 24, 268 - i * 24 + B + 18 * Math.sin(w - i * 0.6), 16]], 5, '#e39a5a')), ...N(5).map((i) => W3([[-140 + i * 66, 130 + B - Math.abs(i - 2) * 3, -14], [-130 + i * 66, 70 + B, 62], [-136 + i * 66, 6 + B - (i % 4 ? 12 : 0), 30]], 4.5, '#b55c28')), W3([[0, -262, 0], [-4, -150, 0], [0, -8 + B, 20]], 6, '#7a5a3a')];
const sg: any[] = []; L.forEach((l) => { const Q = l.P.map((p) => V3([p[0], p[1] + 20, p[2]], k)); for (let i = 0; i < Q.length - 1; i++) sg.push([(Q[i][2] + Q[i + 1][2]) / 2, Q[i], Q[i + 1], l]); }); sg.sort((a, b) => a[0] - b[0]); for (const [, a, b, l] of sg) { ln(c, [a, b], sh(l.col, -0.45), l.r * 2); ln(c, [[a[0] - 1, a[1] - 1.5], [b[0] - 1, b[1] - 1.5]], l.col, l.r * 1.4); ln(c, [[a[0] - 2, a[1] - 3], [b[0] - 2, b[1] - 3]], sh(l.col, 0.6), l.r * 0.4); } const ey = V3([292, 262 + B * 1.2, 6], k); bal(c, ey[0], ey[1], 8, '#5a2a10');
};

export const Z0747WireSculptor: React.FC = () => {
  const t = useT();
  return <AbsoluteFill><Cv t={t} draw={draw0} /></AbsoluteFill>;
};
