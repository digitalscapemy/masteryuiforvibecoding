import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, useT, wave} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const al = (h: string, a: number) => `rgba(${RGB(h).join(',')},${clamp(a)})`;
const stops = (g: any, s: any[]) => { s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const rad = (c: any, x: number, y: number, r: number, ...s: any[]) => stops(c.createRadialGradient(x, y, 0, x, y, r), s);
const fill = (c: any, f: any) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const paint = (c: any, f?: any, s?: any, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const poly = (c: any, p: any[], f?: any, s?: any, w?: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); paint(c, f, s, w); };
const line = (c: any, p: any[], s: any, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); paint(c, null, s, w); };
const circ = (c: any, x: number, y: number, r: number, f?: any, s?: any, w?: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); paint(c, f, s, w); };
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const at = (c: any, x: number, y: number, r: number, s: any, fn: () => void) => { c.save(); c.translate(x, y); if (r) c.rotate(r); if (Array.isArray(s)) c.scale(s[0], s[1]); else if (s !== 1) c.scale(s, s); fn(); c.restore(); };
const sh = (c: any, x: number, y: number, rx: number, ry: number, a = 0.35, h = '#000000') => at(c, x, y, 0, [1, ry / rx], () => { c.fillStyle = rad(c, 0, 0, rx, al(h, a), [0.5, al(h, a * 0.6)], al(h, 0)); c.fillRect(-rx, -rx, rx * 2, rx * 2); });
const R3 = (p: any, ry: number, rx = 0) => { const a = Math.cos(ry), b = Math.sin(ry), x = p[0] * a + p[2] * b, z = -p[0] * b + p[2] * a, e = Math.cos(rx), g = Math.sin(rx); return [x, p[1] * e - z * g, p[1] * g + z * e]; };
const V3 = (p: any, d: number, f: number, cx: number, cy: number) => { const k = f / Math.max(0.05, d + p[2]); return [cx + p[0] * k, cy - p[1] * k, k, p[2]]; };
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** gajah poligon diwarna ikut arah permukaan; gajah berputar. Teknik: low-poly. */
type S3 = {v: number[][]; f: number[][]}; const sph = (cx: number, cy: number, cz: number, rx: number, ry: number, rz: number, n = 10, m = 7): S3 => { const v: number[][] = [], f: number[][] = []; for (let j = 0; j <= m; j++) for (let i = 0; i < n; i++) { const a = (i / n) * TAU + (j % 2) * 0.3, b = (j / m) * Math.PI; v.push([cx + rx * Math.sin(b) * Math.cos(a), cy + ry * Math.cos(b), cz + rz * Math.sin(b) * Math.sin(a)]); } for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) { const a = j * n + i, b = j * n + ((i + 1) % n); f.push([a, b, a + n]); f.push([b, b + n, a + n]); } return {v, f}; };
const tube = (p: number[][], r: number[], n = 8): S3 => { const v: number[][] = [], f: number[][] = []; p.forEach((q, k) => { const d = k < p.length - 1 ? p[k + 1].map((x, i) => x - q[i]) : q.map((x, i) => x - p[k - 1][i]), L = Math.hypot(d[0], d[1]) || 1, u = [-d[1] / L, d[0] / L, 0]; for (let i = 0; i < n; i++) { const a = (i / n) * TAU; v.push([q[0] + u[0] * Math.cos(a) * r[k], q[1] + u[1] * Math.cos(a) * r[k], q[2] + Math.sin(a) * r[k]]); } }); for (let k = 0; k < p.length - 1; k++) for (let i = 0; i < n; i++) { const a = k * n + i, b = k * n + ((i + 1) % n); f.push([a, b, a + n]); f.push([b, b + n, a + n]); } return {v, f}; };
const BG = (c: any) => { fill(c, rad(c, 1120, 480, 1300, '#3a3458', [0.6, '#211d38'], '#100e1e')); sh(c, 1120, 930, 560, 90, 0.6); };
const DR = (c: any, t: number) => {
  const ry = TAU * t, tr = 0.3 * wave(t, 2), ef = 0.28 * wave(t, 2, 0.2), P: S3[] = [sph(-0.25, 0.25, 0, 1.25, 0.92, 0.82, 12, 8), sph(1.1, 0.72, 0, 0.62, 0.64, 0.54, 10, 7)]; for (const [x, z] of [[-0.95, 0.42], [-0.95, -0.42], [0.5, 0.42], [0.5, -0.42]]) P.push(tube([[x, 0.1, z], [x, -0.6, z], [x, -1.25, z], [x, -1.38, z], [x, -1.4, z]], [0.34, 0.27, 0.25, 0.31, 0.02])); P.push(tube([[1.55, 0.7, 0], [1.9, 0.4, 0], [2.02, -0.05, 0], [2.06 + tr * 0.5, -0.5, 0], [2.22 + tr, -0.82, 0], [2.5 + tr * 1.2, -0.86 + tr * 0.3, 0]], [0.34, 0.27, 0.22, 0.18, 0.15, 0.1])); P.push(tube([[-1.4, 0.5, 0], [-1.62, 0.15, 0.1 * wave(t, 2)], [-1.68, -0.4, 0.22 * wave(t, 2, -0.1)]], [0.08, 0.05, 0.09], 5)); for (const s of [-1, 1]) { P.push(tube([[1.5, 0.45, s * 0.26], [1.85, 0.2, s * 0.34], [2.15, 0.28, s * 0.34]], [0.09, 0.07, 0.01], 6)); const e = sph(0, 0, 0, 0.56, 0.68, 0.07, 9, 6), a = s * (0.65 + ef); e.v = e.v.map(([x, y, z]) => [0.95 - (0.5 - x) * Math.cos(a) * 1 + z * Math.sin(a), 0.72 + y - 0.05, s * 0.42 + (0.5 - x) * Math.sin(Math.abs(a)) * s + z]); P.push(e); }
  const F: any[] = []; for (const m of P) { const w = m.v.map((q) => R3(q, ry, -0.16)); const cen = w.reduce((s, q) => [s[0] + q[0] / w.length, s[1] + q[1] / w.length, s[2] + q[2] / w.length], [0, 0, 0]); for (const [a, b, d] of m.f) { const A = w[a], B = w[b], D = w[d], u = B.map((x, i) => x - A[i]), v = D.map((x, i) => x - A[i]); let n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]; const L = Math.hypot(n[0], n[1], n[2]); if (L < 1e-6) continue; n = n.map((x) => x / L); const mid = A.map((x, i) => (x + B[i] + D[i]) / 3); if (n[2] > 0) n = n.map((x) => -x); void cen; F.push([mid[2], [A, B, D].map((q) => V3(q, 8.5, 2020, 1090, 560)), n]); } }
  F.sort((a, b) => b[0] - a[0]).forEach(([, p, n]) => { const k = `rgb(${Math.round(128 + n[0] * 118)},${Math.round(128 + n[1] * 118)},${Math.round(150 - n[2] * 105)})`; poly(c, p, k, k, 1.2); });
  for (const [k, e] of [['#ff6a7a', [1, 0, 0]], ['#7aff9a', [0, 1, 0]], ['#7a9aff', [0, 0, 1]]] as any[]) { const q = R3(e, ry, -0.4), o = [250, 830]; line(c, [o, [o[0] + q[0] * 110, o[1] - q[1] * 110]], k, 8); circ(c, o[0] + q[0] * 110, o[1] - q[1] * 110, 13, k); } circ(c, 250, 830, 11, '#ffffff');
};
export const Z0498NormalMapElephant: React.FC = () => <Scene bg={BG} draw={DR} />;
