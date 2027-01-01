import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** telur terampai selamat di tengah kiub spring | spring anjal */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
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
const ln = (c: CanvasRenderingContext2D, p: number[][], col: string, w = 2, z = false) => { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); p.forEach((v, i) => (i ? c.lineTo(v[0], v[1]) : c.moveTo(v[0], v[1]))); if (z) c.closePath(); c.stroke(); };

const draw0 = (c: CanvasRenderingContext2D, t: number) => {
bgc(c, ['#ffe9dc', '#ffcfba', '#f5a890'], [1260, 480, 1300]); c.save(); c.translate(1270, 930); c.scale(1, 0.16); glc(c, 0, 0, 560, '#8a3a30', 0.55); c.restore();
const K: Cam = {ry: 0.34 + 0.1 * wave(t, 1), rx: 0.3, x: 1270, y: 560, s: 1, d: 2400}, S0 = 250, sh0 = [20 * wave(t, 2) * 1, 16 * wave(t, 3, 0.2), 0], off = [-34 * wave(t, 2, -0.08), -34 * wave(t, 3, 0.13), 22 * wave(t, 2, 0.3)], CR = N(8).map((i) => [(i & 1 ? 1 : -1) * S0 + sh0[0], (i & 2 ? 1 : -1) * S0 + sh0[1], (i & 4 ? 1 : -1) * S0]), E = [sh0[0] + off[0], sh0[1] + off[1], off[2]];
const pr = (p: number[]) => V3(p, K), bar = (a: number[], b: number[]) => { const A = pr(a), B = pr(b); ln(c, [[A[0], A[1]], [B[0], B[1]]], '#8f2f2a', 30); ln(c, [[A[0], A[1]], [B[0], B[1]]], '#d9483f', 24); ln(c, [[A[0] - 4, A[1] - 5], [B[0] - 4, B[1] - 5]], '#ff9a8a', 7); }, ED = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]], dep = (i: number) => pr(CR[i])[2];
const far = CR.map((_, i) => i).sort((a, b) => dep(a) - dep(b)), nf = far[0], back = (new Set([far[0]])), sgn = pr([0, 0, 100])[2] - pr([0, 0, -100])[2]; void sgn; void nf; void back;
const mz = (e: number[]) => (dep(e[0]) + dep(e[1])) / 2, es = ED.slice().sort((a, b) => mz(a) - mz(b)), zE = pr(E)[2], fz = dep(far[7]) > dep(far[0]) ? 1 : -1; void fz; const spr = (i: number) => { const A = CR[i], D = [E[0] - A[0], E[1] - A[1], E[2] - A[2]], L = Math.hypot(D[0], D[1], D[2]), n = D.map((v) => v / L), en = L - 104, up = Math.abs(n[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0], U = [n[1] * up[2] - n[2] * up[1], n[2] * up[0] - n[0] * up[2], n[0] * up[1] - n[1] * up[0]], ul = Math.hypot(U[0], U[1], U[2]), u = U.map((v) => v / ul), v = [n[1] * u[2] - n[2] * u[1], n[2] * u[0] - n[0] * u[2], n[0] * u[1] - n[1] * u[0]], P = N(181).map((j) => { const q = j / 180, r = 21 * Math.min(1, q * 12, (1 - q) * 12), a = q * TAU * 11; const s = 18 + q * (en - 18); return pr([0, 1, 2].map((w) => A[w] + n[w] * s + r * (u[w] * Math.cos(a) + v[w] * Math.sin(a)))); }), Q = P.map((p) => [p[0], p[1]]); ln(c, Q, '#5f6877', 9); ln(c, Q.map((p) => [p[0] - 1.5, p[1] - 2]), '#dfe6ee', 4); };
const cz = es.map(mz), md = (cz[0] + cz[11]) / 2, near = (z: number) => Math.abs(z - cz[0]) ; void near; void zE; const A0 = es.filter((e) => mz(e) <= md), A1 = es.filter((e) => mz(e) > md), c0 = far.slice(0, 4), c1 = far.slice(4);
A0.forEach((e) => bar(CR[e[0]], CR[e[1]])); c0.forEach((i) => { const p = pr(CR[i]); bal(c, p[0], p[1], 25, '#d9483f'); spr(i); });
const eg = pr(E); c.save(); c.translate(eg[0], eg[1]); c.rotate(0.08 * wave(t, 2, 0.1)); const g = c.createRadialGradient(-34, -56, 8, 0, 0, 168); g.addColorStop(0, '#ffffff'); g.addColorStop(0.45, '#fff0e2'); g.addColorStop(0.85, '#e8bfa4'); g.addColorStop(1, '#c9937a'); c.fillStyle = g; c.beginPath(); c.moveTo(0, -152); c.bezierCurveTo(74, -152, 116, -40, 116, 24); c.bezierCurveTo(116, 92, 62, 134, 0, 134); c.bezierCurveTo(-62, 134, -116, 92, -116, 24); c.bezierCurveTo(-116, -40, -74, -152, 0, -152); c.fill(); N(16).forEach((i) => { c.fillStyle = al('#b9785a', 0.3); c.beginPath(); c.arc((mod(i * 0.618) - 0.5) * 150, (mod(i * i * 0.377) - 0.45) * 190, 2.5 + i % 3, 0, TAU); c.fill(); }); c.clip(); ln(c, [[-130, -14], [0, 8], [130, -14]], '#8f2f2a', 15); ln(c, [[-130, -17], [0, 5], [130, -17]], '#d9483f', 9); c.restore();
c1.forEach((i) => spr(i)); A1.forEach((e) => bar(CR[e[0]], CR[e[1]])); c1.forEach((i) => { const p = pr(CR[i]); bal(c, p[0], p[1], 27, '#e8584d'); });
[[-1, 0], [1, 0]].forEach(([d], i) => N(3).forEach((j) => { const q = Math.max(0, wave(t, 2, i * 0.5)); c.strokeStyle = al('#c9483f', 0.65 * q); c.lineWidth = 8; c.beginPath(); c.arc(1270 + d * (400 + j * 30), 560, 60 + j * 26, d > 0 ? -0.6 : Math.PI - 0.6, d > 0 ? 0.6 : Math.PI + 0.6); c.stroke(); }));
};

export const Z0798EggInSprings: React.FC = () => {
  const t = useT();
  return <AbsoluteFill><Cv t={t} draw={draw0} /></AbsoluteFill>;
};
