import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** dua tali berlainan warna menyimpul dan mengetat | tali bergerak */
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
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
const ln = (c: CanvasRenderingContext2D, p: number[][], col: string, w = 2, z = false) => { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); p.forEach((v, i) => (i ? c.lineTo(v[0], v[1]) : c.moveTo(v[0], v[1]))); if (z) c.closePath(); c.stroke(); };

const RP = (s: number, k: number, n = 200) => N(n + 1).map((i) => { const lp = mix(1.3, 1, k), P = [[-1150, 30, 0], [-560, 74, 10], [-262, 60, 46], [0, 104, -46], [176, 150, 10], [264, 64, 46], [264, -64, -46], [176, -150, -10], [0, -104, 46], [-262, -60, -46], [-470, -104, -10], [-660, -230, 0]], q = (i / n) * (P.length - 1), j = Math.min(P.length - 2, Math.floor(q)), f = q - j, g = (m: number) => P[Math.max(0, Math.min(P.length - 1, m))], a = g(j - 1), b = g(j), c = g(j + 1), d = g(j + 2), v = [0, 1, 2].map((z) => 0.5 * (2 * b[z] + (c[z] - a[z]) * f + (2 * a[z] - 5 * b[z] + 4 * c[z] - d[z]) * f * f + (3 * b[z] - a[z] - 3 * c[z] + d[z]) * f ** 3)); return [s * v[0] * lp, v[1] * lp, v[2]]; });
const draw0 = (c: CanvasRenderingContext2D, t: number) => {
bgc(c, ['#ffffff', '#f1f3f7', '#d7dde7'], [960, 430, 1300]); c.save(); c.translate(960, 820); c.scale(1, 0.13); glc(c, 0, 0, 1000, '#4a5670', 0.45); c.restore(); const k = 0.5 + 0.5 * wave(t, 1), Y = 600, X = 960, pull = 26 * (k - 0.5), RD = mix(43, 46, k), A = RP(1, k), B = RP(-1, k), L: any[] = [];
const CH = 5, pt = (p: number[], s: number) => [X + p[0] - s * pull, Y - p[1]]; [[A, '#2f7fe0', 1], [B, '#f2803a', -1]].forEach(([P, col, s]: any) => { for (let i = 0; i + CH < P.length; i += CH) { const q = P.slice(i, i + CH + 1); L.push({z: q[2][2] * s, p: q.map((v: number[]) => pt(v, s)), e: P.slice(Math.max(0, i - 1), i + CH + 2).map((v: number[]) => pt(v, s)), col, i}); } }); L.sort((p, q) => p.z - q.z);
const of = (P: number[][], o: number) => P.map((p, i) => { const a = P[Math.max(0, i - 1)], b = P[Math.min(P.length - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], D = Math.hypot(dx, dy) || 1; const f = dx >= 0 ? 1 : -1; return [p[0] + dy / D * o * f, p[1] - dx / D * o * f]; }), st = (P: number[][], k: string, w: number) => { c.lineCap = 'butt'; c.lineJoin = 'round'; c.strokeStyle = k; c.lineWidth = w; c.beginPath(); P.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.stroke(); };
L.forEach((q) => { st(q.p.map((p: number[]) => [p[0] + 8, p[1] + 15]), al('#1a2238', 0.16), RD * 2); st(q.p, sh(q.col, -0.5), RD * 2 + 5); [[0, 2, -0.3], [0.1, 1.7, -0.12], [0.2, 1.3, 0.04], [0.32, 0.8, 0.18], [0.42, 0.34, 0.36]].forEach(([o, w, l]) => st(of(q.e, o * RD), sh(q.col, l), RD * w)); for (let m = 0; m < CH; m += 1) { const a = q.p[m], b = q.p[m + 1], dx = b[0] - a[0], dy = b[1] - a[1], D = Math.hypot(dx, dy) || 1, ux = dx / D, uy = dy / D, p = (u: number, v: number) => [a[0] + ux * u - uy * v, a[1] + uy * u + ux * v], s0 = p(-13, -RD * 0.94), e0 = p(13, RD * 0.94), m1 = p(12, -RD * 0.5), m2 = p(-12, RD * 0.5); c.strokeStyle = al(sh(q.col, -0.6), 0.5); c.lineWidth = 3.6; c.lineCap = 'round'; c.beginPath(); c.moveTo(s0[0], s0[1]); c.bezierCurveTo(m1[0], m1[1], m2[0], m2[1], e0[0], e0[1]); c.stroke(); } }); c.lineCap = 'round';  [[A, '#2f7fe0', 1], [B, '#f2803a', -1]].forEach(([P, col, s]: any) => { const e = P[P.length - 1]; bal(c, X + e[0] - s * pull, Y - e[1], RD * 1.16, sh(col, 0.1)); }); const f = ss(0.75, 1, k); N(14).forEach((i) => { const a = i / 14 * TAU; ln(c, [[960 + Math.cos(a) * 300, 600 + Math.sin(a) * 250], [960 + Math.cos(a) * (300 + 46 * f), 600 + Math.sin(a) * (250 + 40 * f)]], al('#ffb54a', f * 0.9), 9); });
};

export const Z0774TwoRopeKnot: React.FC = () => {
  const t = useT();
  return <AbsoluteFill><Cv t={t} draw={draw0} /></AbsoluteFill>;
};
