import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** konvoi trak jarak rapat di lebuh raya | jalan mengalir */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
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
/** Bentuk larik: profil [jejari, y] diputar keliling Y. */
const lat = (x: number, z: number, pf: number[][], n: number, c: string | ((i: number, j: number) => string), o: any = {}): Fc[] => { const F: Fc[] = [], q = (i: number, j: number) => { const a = (j / n) * TAU + (o.tw ?? 0); return [x + Math.cos(a) * pf[i][0], pf[i][1], z + Math.sin(a) * pf[i][0]]; }; for (let i = 0; i < pf.length - 1; i++) for (let j = 0; j < n; j++) { const p = [q(i, j + 1), q(i, j), q(i + 1, j), q(i + 1, j + 1)]; if (pf[i][0] < 0.01) p.splice(0, 1); else if (pf[i + 1][0] < 0.01) p.pop(); F.push({p, c: typeof c === 'string' ? c : c(i, j), ...o}); } return F; };

const draw0 = (c: CanvasRenderingContext2D, t: number) => {
bgc(c, ['#4b2d7a', '#b4488a', '#ff8c5a', '#ffd08a', '#ffd08a', '#6a3a6a', '#3a2350']);
glc(c, 620, 300, 420, '#fff0b8', 0.9); c.fillStyle = '#ffe9a8'; c.beginPath(); c.arc(620, 300, 78, 0, TAU); c.fill();
const k: Cam = {ry: -0.62, rx: 0.24, x: 1020, y: 600, s: 1, d: 1500}, F: Fc[] = [], L = 480, off = t * L * 6, r = mulberry32(77);
const hz = V3([0, 0, -5200], k); void hz;
const MT = N(16).map((i) => [i * 150 - 200, 130 + r() * 200, 130 + r() * 90]); MT.forEach((m, i) => { c.fillStyle = i % 2 ? '#7d3f7c' : '#69356f'; c.beginPath(); c.moveTo(m[0] - m[2], 660); c.lineTo(m[0], 660 - m[1]); c.lineTo(m[0] + m[2], 660); c.fill(); c.fillStyle = al('#ffb08a', 0.45); c.beginPath(); c.moveTo(m[0], 660 - m[1]); c.lineTo(m[0] + m[2], 660); c.lineTo(m[0] + m[2] * 0.25, 660); c.fill(); });
const q4 = (x0: number, x1: number, z0: number, z1: number, y: number, col: string) => { const P = [[x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1]].map((v) => V3(v, k)); c.fillStyle = col; c.beginPath(); P.forEach((v, i) => (i ? c.lineTo(v[0], v[1]) : c.moveTo(v[0], v[1]))); c.fill(); };
for (let i = 16; i >= -4; i--) { const z = -i * 240 + mod(off, 480); for (let j = -12; j < 12; j++) { const w = 260, a = mod(Math.sin((i - Math.floor(off / 480) * 0) * 0) + ((i % 2 + 2) % 2) * 0.5 + j * 0.37); q4(j * w, j * w + w + 2, z - 120, z + 122, 0, cm('#8a4a63', '#a85c62', a)); } }
q4(-230, 230, -5000, 900, 1, '#3b3350'); q4(-216, -206, -5000, 900, 2, '#ffe2b8'); q4(206, 216, -5000, 900, 2, '#ffe2b8'); N(24).forEach((i) => { const z = -i * 240 + mod(off, 240) + 720; q4(-5, 5, z - 60, z + 40, 2, '#fff4dc'); });
N(24).forEach((i) => [-1, 1].forEach((s) => { const z = -i * 240 + mod(off, 480) + 720, x = s * (330 + ((i % 2) * 160)); if (z > 620) return; F.push(...bx3(x, 0, z, 16, 40, 16, '#5a3348'), ...lat(x, z, [[62, 34], [34, 92], [44, 92], [0, 176]], 5, i % 2 ? '#3f7a6a' : '#56957a')); }));
const tr = (z: number, col: string, j: number) => { const b = 2 * wave(t, 12, j * 0.3), X = -104; F.push(...bx3(X, 42 + b, z + 90, 150, 176, 330, '#f3eef6'), ...bx3(X, 60 + b, z + 90, 153, 16, 332, col), ...bx3(X, 30 + b, z + 90, 130, 14, 330, '#2a2338'), ...bx3(X, 34 + b, z - 150, 146, 120, 110, col), ...bx3(X, 152 + b, z - 138, 130, 34, 84, sh(col, 0.15)), ...bx3(X, 92 + b, z - 207, 128, 50, 4, '#241d33')); [-64, 64].forEach((w) => [-150, 130, 210].forEach((zz) => { const pts = N(10).map((i) => [Math.cos((i / 10) * TAU) * 32, Math.sin((i / 10) * TAU) * 32]), xs = X + w + (w > 0 ? 14 : -14); F.push({p: (w > 0 ? pts.slice().reverse() : pts).map((p) => [xs, 32 + p[1], z + zz + p[0]]), c: '#1d1828', two: 1}, {p: pts.map((p) => [xs + (w > 0 ? 1 : -1), 32 + p[1] * 0.45, z + zz + p[0] * 0.45]), c: '#d9cfe6', two: 1}); })); };
const br = 14 * wave(t, 1); tr(310 + br, '#ff7a4a', 0); tr(-190, '#38b6a6', 1); tr(-690 - br, '#ffc24a', 2);
D3(c, k, F, [0.5, 0.6, 0.35]);
[[310 + br, 0], [-190, 1], [-690 - br, 2]].forEach(([z], i) => { if (i < 2) { const a = V3([-104, 250, z - 150], k), b = V3([-104, 250, z - 330], k); N(3).forEach((j) => { const u = mod(t * 6 + j / 3), m = [mix(a[0], b[0], u), mix(a[1], b[1], u)]; c.strokeStyle = al('#aef7ff', Math.sin(Math.PI * u)); c.lineWidth = 5; c.beginPath(); c.arc(m[0], m[1], 15, -2.4, 0.4); c.stroke(); }); } });
};

export const Z0676PlatoonHighway: React.FC = () => {
  const t = useT();
  return <AbsoluteFill><Cv t={t} draw={draw0} /></AbsoluteFill>;
};
