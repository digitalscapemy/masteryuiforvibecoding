import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const ss = (a: number, b: number, x: number) => { const k = clamp((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const al = (h: string, a: number) => `rgba(${RGB(h).join(',')},${clamp(a)})`;
const stops = (g: any, s: any[]) => { s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const rad = (c: any, x: number, y: number, r: number, ...s: any[]) => stops(c.createRadialGradient(x, y, 0, x, y, r), s);
const fill = (c: any, f: any) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const paint = (c: any, f?: any, s?: any, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const line = (c: any, p: any[], s: any, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); paint(c, null, s, w); };
const circ = (c: any, x: number, y: number, r: number, f?: any, s?: any, w?: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); paint(c, f, s, w); };
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const glow = (c: any, x: number, y: number, r: number, h: string, a = 1) => { c.fillStyle = rad(c, x, y, r, al(h, a), [0.25, al(h, a * 0.5)], [0.55, al(h, a * 0.14)], al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const R3 = (p: any, ry: number, rx = 0) => { const a = Math.cos(ry), b = Math.sin(ry), x = p[0] * a + p[2] * b, z = -p[0] * b + p[2] * a, e = Math.cos(rx), g = Math.sin(rx); return [x, p[1] * e - z * g, p[1] * g + z * e]; };
const V3 = (p: any, d: number, f: number, cx: number, cy: number) => { const k = f / Math.max(0.05, d + p[2]); return [cx + p[0] * k, cy - p[1] * k, k, p[2]]; };
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** awan titik makna berkelompok; awan berputar, kelompok berdenyut. Teknik: awan titik. */
const CL = [[-2.1, 0.8, 0.4, '#ff5f8f', 300], [1.7, 1.2, -0.9, '#ffc24b', 260], [0.5, -1.3, 1.3, '#4fd8c8', 320], [-1.1, -1.0, -1.5, '#7f7bff', 280], [2.2, -0.6, 0.9, '#7ee06a', 240], [-0.2, 0.3, 0, '#f2f4ff', 200]] as any[];
const BG = (c: any) => { fill(c, rad(c, 1060, 540, 1150, '#14162c', [0.6, '#0a0b18'], '#040409')); };
const DR = (c: any, t: number) => {
  const P: any[] = [], a = TAU * t, V = (p: any) => V3(R3(p, a, -0.32), 8, 1450, 1060, 540);
  for (let i = -5; i <= 5; i++) { line(c, [V([i * 0.7, -2.5, -3.5]), V([i * 0.7, -2.5, 3.5])], al('#6f78b8', 0.22), 1.5); line(c, [V([-3.5, -2.5, i * 0.7]), V([3.5, -2.5, i * 0.7])], al('#6f78b8', 0.22), 1.5); }
  CL.forEach(([x, y, z, h, n], k) => { const r = mulberry32(k * 7 + 2), b = 1 + 0.16 * wave(t, 2, k / 6); for (let i = 0; i < n; i++) { const u = r() * TAU, v = Math.acos(2 * r() - 1), d = (r() + r() + r()) / 3 * 1.15 * b; P.push([...V([x + d * Math.sin(v) * Math.cos(u), y + d * Math.cos(v) * 0.85, z + d * Math.sin(v) * Math.sin(u)]), h, 0.7 + r() * 0.9]); } });
  const r = mulberry32(77); for (let i = 0; i < 260; i++) P.push([...V([(r() - 0.5) * 7, (r() - 0.5) * 4.6, (r() - 0.5) * 7]), '#9aa4d8', 0.5]);
  // pertanyaan: garis dari satu titik ke jiran terdekat kelompok aktif
  const k = Math.floor(fr(t) * 5), u = fr(t * 5), C = CL[k], q = V([C[0] * 0.5, C[1] * 0.5 + 1.1, C[2] * 0.5]), pop = Math.sin(u * Math.PI); const rr2 = mulberry32(k * 7 + 2);
  P.sort((m, n) => n[3] - m[3]).forEach((p) => { const s = p[2] * 0.024 * p[5]; c.fillStyle = al(p[4], clamp(1.25 - p[3] * 0.18 - 0.1)); c.beginPath(); c.arc(p[0], p[1], s, 0, TAU); c.fill(); });
  CL.forEach((m) => { const p = V(m); glow(c, p[0], p[1], p[2] * 1.15, m[3], 0.16); });
  for (let i = 0; i < 9; i++) { const a1 = rr2() * TAU, v = rr2() * 2 - 1, e = V([C[0] + Math.cos(a1) * 0.4, C[1] + v * 0.35, C[2] + Math.sin(a1) * 0.4]); line(c, [q, [lerp(q[0], e[0], ss(0, 0.5, u)), lerp(q[1], e[1], ss(0, 0.5, u))]], al('#ffffff', 0.7 * pop), 2.5); circ(c, e[0], e[1], 9 * pop, null, '#ffffff', 2.5); } glow(c, q[0], q[1], 90 * pop, '#ffffff', 0.9); circ(c, q[0], q[1], 10 * pop, '#ffffff');
};
export const Z0418EmbeddingCloud: React.FC = () => <Scene bg={BG} draw={DR} />;
