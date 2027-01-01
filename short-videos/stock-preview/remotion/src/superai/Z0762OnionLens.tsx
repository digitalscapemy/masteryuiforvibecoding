import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** lapisan kulit sfera dibuka satu demi satu menunjukkan inti | lapisan buka */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
/** 0 -> 1 antara a..b, kekal, 1 -> 0 antara c..d. */
const trap = (x: number, a: number, b: number, c: number, d: number) => ss(a, b, x) * (1 - ss(c, d, x));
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

const draw0 = (c: CanvasRenderingContext2D, t0: number) => {
  const t = (t0 + 0.25) % 1;
bgc(c, ['#fff3e6', '#ffe0cc', '#f7c3ab'], [680, 460, 1400]); c.save(); c.translate(690, 965); c.scale(1, 0.16); glc(c, 0, 0, 520, '#8a3f2a', 0.5); c.restore(); const SHL = [[350, '#2f6fd0', '#8fc0ff'], [286, '#ff7f5f', '#ffd0bd'], [226, '#2fb5b0', '#b5f0e8'], [168, '#ffb93f', '#ffe7b0']] as [number, string, string][], k: Cam = {ry: 0.5 + 0.35 * wave(t, 1), rx: 0.3, x: 680, y: 520, s: 1, d: 2000}, F: Fc[] = [];
SHL.forEach(([R0, o, n], i) => { const u = trap(t, 0.06 + i * 0.07, 0.3 + i * 0.07, 0.62 - i * 0.02 + 0.06, 0.94 - i * 0.05), gap = u * (250 - i * 44), rt = u * (0.9 - i * 0.14), th = 22; for (const s of [-1, 1]) for (let a = 0; a < 20; a++) for (let b = 0; b < 12; b++) { const P = (p: number, q: number, r: number) => { const ph = (q / 12) * Math.PI, el = (p / 20) * Math.PI - Math.PI / 2; let x = s * Math.cos(el) * Math.sin(ph) * r, y = Math.sin(el) * r, z = Math.cos(el) * Math.cos(ph) * r; const C = Math.cos(s * rt), S1 = Math.sin(s * rt); [x, z] = [x * C + z * S1, -x * S1 + z * C]; return [x + s * gap, y, z]; }; const q = [P(a, b, R0), P(a, b + 1, R0), P(a + 1, b + 1, R0), P(a + 1, b, R0)], m = [P(a, b, R0 - th), P(a, b + 1, R0 - th), P(a + 1, b + 1, R0 - th), P(a + 1, b, R0 - th)]; F.push({p: s < 0 ? q : q.slice().reverse(), c: o}, {p: s < 0 ? m.slice().reverse() : m, c: n}); if (b === 0) F.push({p: [q[0], q[3], m[3], m[0]], c: '#fffaf2', two: 1}); if (b === 11) F.push({p: [q[1], q[2], m[2], m[1]], c: '#fffaf2', two: 1}); } });
F.push({b: [0, 0, 0], r: 104, c: '#ff5f8a'}); D3(c, k, F, [-0.45, 0.7, 0.55]); const op = trap(t, 0.24, 0.4, 0.6, 0.75); glc(c, 680, 520, 330, '#ffb0c8', 0.55 * op); N(20).forEach((i) => { const u = mod(t * 3 + i / 20), a = i * 2.4; c.fillStyle = al('#ffffff', op * (1 - u)); c.beginPath(); c.arc(680 + Math.cos(a) * (110 + u * 180), 520 + Math.sin(a) * (110 + u * 180), 6 * (1 - u) + 1, 0, TAU); c.fill(); });
};

export const Z0762OnionLens: React.FC = () => {
  const t = useT();
  return <AbsoluteFill><Cv t={t} draw={draw0} /></AbsoluteFill>;
};
