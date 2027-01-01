import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** voxel terbang bercantum jadi arnab | pasang, lerai */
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
/** Kotak 3D berpusat (x,z), tapak y. */
const bx3 = (x: number, y: number, z: number, w: number, h: number, d: number, c: string, o: any = {}): Fc[] => { const a = w / 2, b = d / 2, v = (i: number, j: number, k: number) => [x + i * a, y + j * h, z + k * b]; return [[v(-1, 0, 1), v(1, 0, 1), v(1, 1, 1), v(-1, 1, 1)], [v(1, 0, -1), v(-1, 0, -1), v(-1, 1, -1), v(1, 1, -1)], [v(1, 0, 1), v(1, 0, -1), v(1, 1, -1), v(1, 1, 1)], [v(-1, 0, -1), v(-1, 0, 1), v(-1, 1, 1), v(-1, 1, -1)], [v(-1, 1, 1), v(1, 1, 1), v(1, 1, -1), v(-1, 1, -1)], [v(-1, 0, -1), v(1, 0, -1), v(1, 0, 1), v(-1, 0, 1)]].map((p) => ({p, c, ...o})); };
/** Bentuk larik: profil [jejari, y] diputar keliling Y. */
const lat = (x: number, z: number, pf: number[][], n: number, c: string | ((i: number, j: number) => string), o: any = {}): Fc[] => { const F: Fc[] = [], q = (i: number, j: number) => { const a = (j / n) * TAU + (o.tw ?? 0); return [x + Math.cos(a) * pf[i][0], pf[i][1], z + Math.sin(a) * pf[i][0]]; }; for (let i = 0; i < pf.length - 1; i++) for (let j = 0; j < n; j++) { const p = [q(i, j + 1), q(i, j), q(i + 1, j), q(i + 1, j + 1)]; if (pf[i][0] < 0.01) p.splice(0, 1); else if (pf[i + 1][0] < 0.01) p.pop(); F.push({p, c: typeof c === 'string' ? c : c(i, j), ...o}); } return F; };

const IN = (x: number, y: number, z: number) => { const e = (a: number, b: number, d: number, X: number, Y: number, Z: number) => ((x - X) / a) ** 2 + ((y - Y) / b) ** 2 + ((z - Z) / d) ** 2 < 1; if (e(4.4, 4.6, 5.0, 0, 4.2, -1)) return 1; if (e(3.6, 3.3, 3.5, 0, 9.8, 1.6)) return 1; if (e(1.25, 4.4, 1.15, -2, 15.2, 1)) return 2; if (e(1.25, 4.4, 1.15, 2, 15.2, 1)) return 3; if (e(1.9, 1.9, 1.9, 0, 3.6, -6.2)) return 4; if (e(1.5, 1.2, 2.5, -2.8, 0.7, 2.8) || e(1.5, 1.2, 2.5, 2.8, 0.7, 2.8)) return 1; return 0; };
const VX = (() => { const o: any[] = [], r = mulberry32(3); for (let y = 0; y < 21; y++) for (let x = -5; x <= 5; x++) for (let z = -8; z <= 6; z++) { const k = IN(x, y, z); if (!k) continue; const ex = [[0, 0, 1], [0, 0, -1], [1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0]].map(([a, b, c]) => !IN(x + a, y + b, z + c)); if (!ex.some(Boolean)) continue; const fr = !IN(x, y, z + 1); let c = (x + y + z) % 2 ? '#fffafc' : '#f6e6ee'; if ((k === 2 || k === 3) && fr && y > 12 && y < 18) c = '#ff9fc0'; if (fr && y === 10 && Math.abs(x) === 2) c = '#3a2a44'; if (fr && y === 9 && x === 0) c = '#ff7fa8'; if (fr && y === 8 && Math.abs(x) === 3) c = '#ffc3d6'; if (k === 1 && fr && y > 2 && y < 7 && Math.abs(x) < 3 && z > 1) c = '#ffffff'; o.push({x, y, z, k, c, ex, o: y / 21 * 0.16 + r() * 0.05, s: [r() - 0.5, r(), r() - 0.5]}); } return o; })();
const draw0 = (c: CanvasRenderingContext2D, t0: number) => {
  const t = (t0 + 0.45) % 1;
bgc(c, ['#ffdbe8', '#ffc2d8', '#f0a3c4']); glc(c, 1260, 420, 800, '#ffffff', 0.7); c.save(); c.translate(1270, 950); c.scale(1, 0.24); glc(c, 0, 0, 430, '#a63f74', 0.6); c.restore();
const k: Cam = {ry: -0.5 + 0.38 * wave(t, 1), rx: 0.26, x: 1270, y: 880, s: 1.02, d: 2200}, U = 38, F: Fc[] = [];
D3(c, k, lat(0, 0, [[300, -50], [300, 0], [0.001, 0.5]], 40, '#fff3f7'));
VX.forEach((v) => { const u = mod(t - v.o), e = 1 - ss(0.0, 0.26, u) + ss(0.62, 0.8, u), w = (v.k === 2 || v.k === 3) ? Math.max(0, v.y - 11) ** 1.5 * 0.05 * wave(t, 6, v.k * 0.25) * (1 - e) : 0, s = U * 0.96 * (1 - 0.7 * e), hop = 0; if (e > 0.995) return; const X = (v.x + w + v.s[0] * 34 * e) * U, Y = (v.y + v.s[1] * 26 * e * e + hop) * U, Z = (v.z + v.s[2] * 34 * e) * U, B = bx3(X, Y, Z, s, s, s, v.c, {st: '#f2c9da'}); const ix = [0, 1, 2, 3, 4, 5]; ix.forEach((i) => { if (e > 0.02 || v.ex[i]) F.push(B[i]); }); });
D3(c, k, F, [-0.45, 0.7, 0.55]);
};

export const Z0719VoxelRabbit: React.FC = () => {
  const t = useT();
  return <AbsoluteFill><Cv t={t} draw={draw0} /></AbsoluteFill>;
};
