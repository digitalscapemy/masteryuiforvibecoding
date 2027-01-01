import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** kain sutera jatuh menyelubungi bola | alun kain */
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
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

const draw0 = (c: CanvasRenderingContext2D, t: number) => {
bgc(c, ['#f3f0e9', '#e0dbcf', '#c2baa9'], [1050, 260, 1500]); c.save(); c.translate(1260, 905); c.scale(1, 0.24); glc(c, 0, 0, 620, '#2a2a20', 0.55); c.restore();
const k: Cam = {ry: 0.35 + 0.2 * wave(t, 1), rx: 0.34, x: 1260, y: 850, s: 1, d: 2300}, R0 = 250, CY = 330, lf = 0.5 + 0.5 * wave(t, 1, -0.25), w = TAU * t;
const f = (u: number, v: number) => { const X = (u - 0.5) * 2, Z = (v - 0.5) * 2, sq = Math.max(Math.abs(X), Math.abs(Z)), a = Math.atan2(Z, X), q = Math.hypot(X, Z), L = sq * (1 + 0.24 * Math.cos(4 * a - Math.PI) * 0.6) * 560, cap = R0 * 1.45; let r = 0, y = 0; if (L < cap) { const th = L / R0; r = Math.sin(th) * R0; y = CY + Math.cos(th) * R0; } else { const e = L - cap, th = cap / R0; r = Math.sin(th) * R0 + e * 0.16; y = CY + Math.cos(th) * R0 - e * 0.985; const fo = ss(0, 200, e); r += fo * (26 + 16 * lf) * (Math.sin(a * 9 + 0.5 * Math.sin(w + a)) + 0.45 * Math.sin(a * 17 - w)) * (1 + e / 300); } const ft = 9 * Math.sin(a * 3 + w * 2) * ss(0.3, 1, sq); y += ft; if (y < 4) { r += (4 - y) * 0.9; y = 4 + 5 * Math.sin(a * 9); } void q; return [Math.cos(a) * r, y, Math.sin(a) * r]; };
const nv = (p: number[]) => p; void nv; D3(c, k, srf(f, 110, 110, (u, v) => { const X = Math.abs(u - 0.5), Z = Math.abs(v - 0.5); return Math.max(X, Z) > 0.487 ? '#f2d28a' : cm('#0f8a62', '#18b07c', 0.5 + 0.5 * Math.sin(Math.atan2(v - 0.5, u - 0.5) * 9)); }, {two: 1}), [-0.55, 0.62, 0.56]);
glc(c, 1180, 400, 170, '#d9ffe9', 0.35);
};

export const Z0737ClothOnSphere: React.FC = () => {
  const t = useT();
  return <AbsoluteFill><Cv t={t} draw={draw0} /></AbsoluteFill>;
};
