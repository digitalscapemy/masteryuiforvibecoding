import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, TAU, useT, W, wave} from '../lib';

/** permata kasar diasah faset | putar, kilat */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
/** 0 -> 1 antara a..b, kekal, 1 -> 0 antara c..d. */
const trap = (x: number, a: number, b: number, c: number, d: number) => ss(a, b, x) * (1 - ss(c, d, x));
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
/** Bentuk larik: profil [jejari, y] diputar keliling Y. */
const lat = (x: number, z: number, pf: number[][], n: number, c: string | ((i: number, j: number) => string), o: any = {}): Fc[] => { const F: Fc[] = [], q = (i: number, j: number) => { const a = (j / n) * TAU + (o.tw ?? 0); return [x + Math.cos(a) * pf[i][0], pf[i][1], z + Math.sin(a) * pf[i][0]]; }; for (let i = 0; i < pf.length - 1; i++) for (let j = 0; j < n; j++) { const p = [q(i, j + 1), q(i, j), q(i + 1, j), q(i + 1, j + 1)]; if (pf[i][0] < 0.01) p.splice(0, 1); else if (pf[i + 1][0] < 0.01) p.pop(); F.push({p, c: typeof c === 'string' ? c : c(i, j), ...o}); } return F; };
const ln = (c: CanvasRenderingContext2D, p: number[][], col: string, w = 2, z = false) => { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); p.forEach((v, i) => (i ? c.lineTo(v[0], v[1]) : c.moveTo(v[0], v[1]))); if (z) c.closePath(); c.stroke(); };

const H3 = (i: number) => mod(Math.sin(i * 91.7) * 4375.5) - 0.5;
const draw0 = (c: CanvasRenderingContext2D, t0: number) => {
  const t = (t0 + 0.45) % 1;
bgc(c, ['#2a1420', '#170b14', '#0a0509'], [1260, 430, 1200]); glc(c, 1260, 420, 640, '#ff2f5a', 0.35); const k: Cam = {ry: 0.3, rx: 0.42, x: 1260, y: 860, s: 1, d: 1900};
c.save(); c.translate(1260, 915); c.scale(1, 0.3); glc(c, 0, 0, 560, '#000000', 0.8); c.restore(); D3(c, k, lat(0, 0, [[330, -60], [340, -40], [340, -6], [325, 2], [0.001, 2.1]], 64, (i, j) => (i === 3 ? (Math.floor(j / 4) % 2 ? '#5c6670' : '#6c7782') : '#8f9aa4'), {tw: -TAU * t * 6}));
N(5).forEach((i) => { const q = N(61).map((j) => V3([Math.cos((j / 60) * TAU) * (70 + i * 58), 4, Math.sin((j / 60) * TAU) * (70 + i * 58)], k)); ln(c, q, al('#ffffff', 0.13), 2); });
const cut = trap(t, 0.06, 0.46, 0.74, 0.97), n = 16, lv = [[0, 150, 1], [1, 138, 1], [2, 60, 2], [3, -4, 2], [4, -170, 1]], prf = [[0.001, 152], [118, 152], [205, 78], [222, 52], [0.001, -190]] as number[][], ry = TAU * t * 2; void lv;
const pt = (i: number, j: number) => { const a = ((j + (i === 2 ? 0.5 : 0)) / n) * TAU, J = mod(j, n), r = prf[i][0], ru = (1 - cut) * (i === 0 || i === 4 ? 60 : 110), q = i * 31 + (i === 0 || i === 4 ? 0 : J); const R1 = r + ru * H3(q + 1) + (1 - cut) * (i === 1 ? 46 : i === 4 ? 0 : -30), Y = prf[i][1] + ru * H3(q + 7) * 0.9; return [Math.cos(a) * R1, Y + 330 + 9 * wave(t, 2), Math.sin(a) * R1]; };
const F: Fc[] = [], cl = (i: number, j: number) => cm(cm('#8a1f3a', '#6a2436', H3(i * 7 + j) + 0.5), ['#ff3f68', '#d8123f', '#ff7f9a', '#b30a34'][(i + j) % 4], cut); for (let i = 0; i < 4; i++) for (let j = 0; j < n; j++) { const A = pt(i, j), B = pt(i, j + 1), C = pt(i + 1, j), D = pt(i + 1, j + 1); if (i === 0) F.push({p: [A, D, C], c: cm(cl(0, 0), '#ff8fa8', 0.5 * cut), st: cl(0, 0)}); else if (i === 3) F.push({p: [B, D, A], c: cl(i, j)}); else { F.push({p: [B, D, A], c: cl(i, j)}, {p: [D, C, A], c: cl(i + 1, j)}); } }
D3(c, {...k, ry: k.ry! + ry}, F, [-0.45, 0.7, 0.55]); const gl2 = (x: number, y: number, s: number, a: number) => { if (a <= 0.02) return; glc(c, x, y, s, '#ffffff', 0.7 * a); ln(c, [[x - s, y], [x + s, y]], al('#ffffff', a), 3); ln(c, [[x, y - s], [x, y + s]], al('#ffffff', a), 3); }; [[1170, 420, 0.1], [1350, 400, 0.45], [1240, 560, 0.75], [1400, 520, 0.9]].forEach(([x, y, p], i) => gl2(x, y, 70 - i * 9, cut * pulse(mod(t * 4 + p), 0.5, 0.09)));
const wk = trap(t, 0.02, 0.08, 0.44, 0.5); N(46).forEach((i) => { const u = mod(t * 12 + i / 46), a = H3(i) * 1.3 - 0.2, s = 260 + H3(i + 50) * 220; const x = 1270 + Math.cos(a) * s * u * 1.6, y = 742 + Math.sin(a) * 90 * u - 170 * u + 330 * u * u; ln(c, [[x, y], [x - 16, y + 7 - 12 * u]], al(i % 3 ? '#ffd28a' : '#ff8fa0', wk * (1 - u)), 3); }); glc(c, 1262, 735, 120, '#ffd9a0', wk * (0.6 + 0.3 * wave(t, 30)));
};

export const Z0738GemCutter: React.FC = () => {
  const t = useT();
  return <AbsoluteFill><Cv t={t} draw={draw0} /></AbsoluteFill>;
};
