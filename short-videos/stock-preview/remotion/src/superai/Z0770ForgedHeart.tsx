import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

/** jantung geometri dibina litar, denyut lembut | denyut, litar mengalir */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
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
const ln = (c: CanvasRenderingContext2D, p: number[][], col: string, w = 2, z = false) => { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); p.forEach((v, i) => (i ? c.lineTo(v[0], v[1]) : c.moveTo(v[0], v[1]))); if (z) c.closePath(); c.stroke(); };

const HF = (u: number, v: number) => { const a = u * TAU, r = Math.sin(v * Math.PI), x = 16 * Math.sin(a) ** 3, y = 13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a); return [x * r * 18.5, y * r * 18.5 + 30, Math.cos(v * Math.PI) * 150 * (0.7 + 0.3 * r)]; };
const HV2 = (() => { const r = mulberry32(8), NU = 22, NV = 9, G = N(NU).map((i) => N(NV + 1).map((j) => { const q = HF((i + (j % 2) * 0.5) / NU, 0.03 + 0.94 * j / NV), k = j && j < NV ? 15 : 0; return [q[0] + (r() - 0.5) * k, q[1] + (r() - 0.5) * k, q[2] + (r() - 0.5) * k]; })), F: {p: number[][]; c: string}[] = []; for (let i = 0; i < NU; i++) for (let j = 0; j < NV; j++) { const a = G[i][j], b = G[(i + 1) % NU][j], c = G[i][j + 1], d = G[(i + 1) % NU][j + 1]; const C = () => ['#d8203f', '#f03a52', '#b8142f', '#ff5a68'][Math.floor(r() * 4)]; if (j % 2) F.push({p: [a, c, d], c: C()}, {p: [a, d, b], c: C()}); else F.push({p: [a, c, b], c: C()}, {p: [b, c, d], c: C()}); } return F; })();
const draw0 = (c: CanvasRenderingContext2D, t: number) => {
bgc(c, ['#3a0f22', '#1f0816', '#0a0308'], [1260, 520, 1200]); const bt = mod(t * 8), b = pulse(bt, 0.15, 0.07) + 0.55 * pulse(bt, 0.38, 0.07), s = 1 + 0.055 * b; glc(c, 1260, 520, 620 + 50 * b, '#ff2f55', 0.35 + 0.2 * b); N(3).forEach((i) => { const u = mod(t * 4 + i / 3); c.strokeStyle = al('#ff8f9f', 0.3 * (1 - u) * Math.min(1, u * 6)); c.lineWidth = 4; c.beginPath(); c.arc(1260, 520, 330 + u * 330, 0, TAU); c.stroke(); });
const k: Cam = {ry: 0.5 * wave(t, 1), rx: 0.08, x: 1260, y: 540, s: s * 1.06, d: 1900}; D3(c, k, HV2.map((f) => ({...f, two: 0 as any})), [-0.45, 0.65, 0.6]);
const VN = [[[0, 190], [0, 90], [0, 20], [0, -90], [0, -190]], [[0, 90], [-60, 120], [-130, 120], [-190, 160]], [[0, 90], [60, 120], [130, 120], [190, 160]], [[0, 20], [-70, 20], [-120, -30], [-180, 30]], [[0, 20], [70, 20], [120, -30], [180, 30]], [[0, -90], [-50, -60], [-100, -90]], [[0, -90], [50, -60], [100, -90]], [[-130, 120], [-150, 70], [-230, 90]], [[130, 120], [150, 70], [230, 90]]]; const dp = (p: number[]) => { const q = Math.max(0, 1 - ((p[0] / 300) ** 2 + ((p[1] - 10) / 290) ** 2)); return V3([p[0], p[1], 60 + 112 * Math.sqrt(q)], k); }; const tot = 460;
VN.forEach((L, n) => { const P: number[][] = []; for (let i = 0; i < L.length - 1; i++) for (let j = 0; j < 8; j++) P.push(dp([mix(L[i][0], L[i + 1][0], j / 8), mix(L[i][1], L[i + 1][1], j / 8)])); const e = dp(L[L.length - 1]); P.push(e); ln(c, P, al('#5a0616', 0.8), 13); ln(c, P, al('#ffcf6a', 0.45 + 0.35 * b), 6); ln(c, P, al('#fff6d8', 0.5 + 0.5 * b), 2.2); bal(c, e[0], e[1], 11, '#ffcf6a'); N(2).forEach((q) => { const u = mod(t * 4 + q / 2 + n * 0.06), p = P[Math.floor(u * (P.length - 1))]; glc(c, p[0], p[1], 36, '#fff0b8', 0.9 * Math.sin(Math.PI * u)); }); }); void tot; const c0 = dp([0, 20]); glc(c, c0[0], c0[1], 110 + 60 * b, '#ffe9a8', 0.55 + 0.35 * b); bal(c, c0[0], c0[1], 23, '#ffe08a');
};

export const Z0770ForgedHeart: React.FC = () => {
  const t = useT();
  return <AbsoluteFill><Cv t={t} draw={draw0} /></AbsoluteFill>;
};
