// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const hx = (h: string) => (h[0] === '#' ? [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)) : h.match(/[\d.]+/g)!.map(Number));
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
/** Putar y (a) kemudian x (b). */
const R3 = (p: number[], a: number, b: number) => { const x = p[0] * Math.cos(a) + p[2] * Math.sin(a), z = p[2] * Math.cos(a) - p[0] * Math.sin(a); return [x, p[1] * Math.cos(b) - z * Math.sin(b), p[1] * Math.sin(b) + z * Math.cos(b)]; };
const hs = (x: number, y: number) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const glow = (c: CanvasRenderingContext2D, x: number, y: number, r: number, k: string, a = 1) => { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${k},${a})`); g.addColorStop(0.35, `rgba(${k},${a * 0.35})`); g.addColorStop(1, `rgba(${k},0)`); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); };
const pth = (c: CanvasRenderingContext2D, P: number[][], z = true) => { c.beginPath(); P.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); if (z) c.closePath(); };
const lgr = (c: CanvasRenderingContext2D, x0: number, y0: number, x1: number, y1: number, s: any[][]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((q) => g.addColorStop(q[0], q[1])); return g; };
const rgr = (c: CanvasRenderingContext2D, x: number, y: number, r0: number, r1: number, s: any[][], X = x, Y = y) => { const g = c.createRadialGradient(X, Y, r0, x, y, r1); s.forEach((q) => g.addColorStop(q[0], q[1])); return g; };
const PA = [['#d42a4a', '#2456c8', '#f0a52a', '#1f9a78', '#8a3fc4', '#e8642c'], ['#2f7ae0', '#e03a5c', '#35b894', '#f7c247', '#5a3fd0', '#ef7f34'], ['#ffd35c', '#ff7a5c', '#6fe0d0', '#ff9ac0', '#a98aff', '#fff0b0']];
const draw = (c: CanvasRenderingContext2D, t: number) => {
  c.fillStyle = lgr(c, 0, 0, 0, 800, [[0, '#2b2350'], [0.55, '#a5527a'], [1, '#ffb27a']]); c.fillRect(0, 0, W, 800); c.fillStyle = lgr(c, 0, 760, 0, H, [[0, '#d98a5c'], [1, '#7a3f3c']]); c.beginPath(); c.moveTo(0, 790); c.bezierCurveTo(400, 720, 760, 830, 1160, 780); c.bezierCurveTo(1500, 740, 1700, 800, W, 760); c.lineTo(W, H); c.lineTo(0, H); c.fill();
  for (let i = 0; i < 16; i++) { c.strokeStyle = 'rgba(255,214,170,.16)'; c.lineWidth = 3; c.beginPath(); const y = 810 + i * 18 + i * i * 0.5; c.moveTo(0, y); c.bezierCurveTo(500, y - 24, 900, y + 26, W, y - 10); c.stroke(); }
  for (let i = 0; i < 40; i++) { c.fillStyle = `rgba(255,240,220,${0.3 + 0.4 * Math.sin(TAU * (t * (1 + i % 3) + hs(i, 1))) ** 2})`; c.beginPath(); c.arc(hs(i, 2) * W, hs(i, 3) * 380, 1 + 1.6 * hs(i, 4), 0, TAU); c.fill(); }
  const CX = 1270, BY = 850, SZ = [[300, 620, 0], [205, 424, 0], [118, 244, 0]], Q = [];
  const pj = (p) => { const q = R3(p, 0, 0.26), f = 2200 / (2200 - q[2]); return [CX + q[0] * f, BY + q[1] * f, q[2]]; };
  c.save(); c.beginPath(); c.rect(0, 800, W, 280); c.clip(); c.globalCompositeOperation = 'lighter'; SZ.forEach(([R, h], n) => { const a = (n % 2 ? -1 : 1) * TAU * t * (n === 2 ? 2 : 1) + n * 0.5; for (let k = 0; k < 4; k++) { const b = a + k * Math.PI / 2, p = R3([R * 1.5, 0, 0], b, 0), q = R3([R * 1.5, 0, 0], b + Math.PI / 2, 0), m = pj([p[0], 0, p[2]]), w = pj([q[0], 0, q[2]]), ex = [CX + (m[0] + w[0] - 2 * CX) * 0.9 + 110, BY + (m[1] + w[1] - 2 * BY) * 0.95 + 34]; const col = hx(PA[n][k]).join(','); c.fillStyle = rgr(c, ex[0], ex[1], 4, R * 0.9, [[0, `rgba(${col},.4)`], [1, `rgba(${col},0)`]]); c.save(); c.translate(0, ex[1]); c.scale(1, 0.3); c.translate(0, -ex[1]); c.fillRect(ex[0] - R, ex[1] - R, 2 * R, 2 * R); c.restore(); } }); c.restore();
  SZ.forEach(([R, h], n) => { const a = (n % 2 ? -1 : 1) * TAU * t * (n === 2 ? 2 : 1) + n * 0.5, B = rg(4, (k) => { const b = a + k * Math.PI / 2; return [R * 1.414 * Math.cos(b), -n * 18, R * 1.414 * Math.sin(b)]; }), ap = [0, -h - n * 18, 0], LV = n === 2 ? 3 : 5;
    for (let k = 0; k < 4; k++) { const A = B[k], D = B[(k + 1) % 4], at = (u, v) => [0, 1, 2].map((i) => lp(lp(A[i], D[i], u), ap[i], v)), md = [(A[0] + D[0]) / 2, (A[2] + D[2]) / 2], rot = R3([md[0], 0, md[1]], 0, 0.26), fz = rot[2] / R;
      for (let v = 0; v < LV; v++) { const m = LV - v; for (let u = 0; u < m; u++) { const v0 = v / LV, v1 = (v + 1) / LV, w0 = 1, tri = [at(u / m, v0), at((u + 1) / m, v0), v1 === 1 ? ap : at(m === 1 ? 0.5 : u / (m - 1 || 1), v1)]; Q.push([fz * 1000 + (2 - n) * (fz > 0 ? 300 : -300), tri, PA[n][(k * 2 + v * 3 + u * 5) % 6], fz, n]); if (u < m - 1) Q.push([fz * 1000 + (2 - n) * (fz > 0 ? 300 : -300), [at((u + 1) / m, v0), at((u + 1) / (m - 1), v1), at(u / (m - 1), v1)], PA[n][(k * 2 + v * 3 + u * 5 + 2) % 6], fz, n]); } } } });
  Q.sort((p, q) => p[0] - q[0]); let core = false; c.lineJoin = 'round';
  for (const [z, T, col, fz, n] of Q) { if (!core && z > 0) { core = true; const g = pj([0, -120, 0]); glow(c, g[0], g[1], 360, '255,226,150', 0.85); c.fillStyle = '#fffbe6'; c.beginPath(); c.arc(g[0], g[1], 26 + 3 * Math.sin(TAU * 3 * t), 0, TAU); c.fill(); } const P = T.map(pj); pth(c, P); const q = hx(col), l = cl(0.75 + 0.35 * fz); c.fillStyle = `rgba(${q.map((v) => Math.round(v * l + 30 * (1 - l))).join(',')},${fz > 0 ? 0.5 : 0.72})`; c.fill(); c.strokeStyle = fz > 0 ? 'rgba(24,16,30,.95)' : 'rgba(24,16,30,.6)'; c.lineWidth = [6, 5, 3.5][n] * (fz > 0 ? 1 : 0.8); c.stroke(); c.strokeStyle = 'rgba(255,230,200,.28)'; c.lineWidth = 1.5; c.stroke(); }
};

/** piramid kaca warna bersarang berputar: piramid berputar lawan arah. */
export const Z0865GlassPyramidNest: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.save(); draw(c, t); c.restore(); }, [t]);
  return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
