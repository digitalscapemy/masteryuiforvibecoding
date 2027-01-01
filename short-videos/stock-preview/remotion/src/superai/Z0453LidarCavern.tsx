import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = clamp((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const mix = (a: string, b: string, k: number) => { const p = RGB(a), q = RGB(b), j = clamp(k); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * j).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${RGB(h).join(',')},${clamp(a)})`;
const stops = (g: any, s: any[]) => { s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const rad = (c: any, x: number, y: number, r: number, ...s: any[]) => stops(c.createRadialGradient(x, y, 0, x, y, r), s);
const fill = (c: any, f: any) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const paint = (c: any, f?: any, s?: any, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const line = (c: any, p: any[], s: any, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); paint(c, null, s, w); };
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** gua stalaktit sebagai awan titik; satah imbasan menyapu, kamera beralun. Teknik: awan titik. */
const BG = (c: any) => fill(c, rad(c, 960, 520, 1200, '#0b0f1c', '#020205'));
const DR = (c: any, t: number) => {
  const sw = fr(t * 1) * 1.0, yaw = 0.16 * wave(t, 1), bob = 0.12 * wave(t, 1, 0.25), N = 15000, P: any[] = []; const pal = (h: number) => h < 0.5 ? mix('#9a6aff', '#2fd8e0', h * 2) : mix('#2fd8e0', '#b8ff6a', h * 2 - 1);
  const r = mulberry32(5); for (let i = 0; i < N; i++) { const a = r() * TAU, z = 1.2 + r() ** 0.8 * 15, q = r(); let x, y; const cv = 1.1 * Math.sin(z * 0.42), rad_ = 1.75 + 0.3 * Math.sin(a * 3 + z * 0.9) + 0.35 * Math.sin(a * 7 - z * 1.7) + 0.5 * Math.sin(z * 1.3); x = cv + Math.cos(a) * rad_ * 1.35; y = Math.sin(a) * rad_ * 0.8; let zz = z; if (q < 0.34) { const s = Math.floor(r() * 34), m = mulberry32(s + 60), sz = 2 + m() * 12, sx = 1.1 * Math.sin(sz * 0.42) + (m() - 0.5) * 3.6, up = m() > 0.35, L = 0.8 + m() * 1.5, u = r(), w = 0.3 * (1 - u) * (0.7 + m()); x = sx + Math.cos(a) * w; zz = sz + Math.sin(a) * w; y = up ? 1.5 - u * L * 0.8 : -1.5 + u * L * 0.6; } P.push([x, y, zz]); }
  const ys = Math.sin(yaw), yc = Math.cos(yaw); for (let i = 0; i < N; i++) { const p = P[i], x = p[0] * yc - (p[2] - 6) * ys, z = (p[2] - 6) * yc + p[0] * ys + 6; if (z < 0.5) continue; const k = 820 / z, X = 960 + x * k, Y = 520 - (p[1] + bob) * k; if (X < -5 || X > W + 5 || Y < -5 || Y > H + 5) continue; const d = fr(sw - p[2] / 17), g = Math.exp(-d * 9) + Math.exp(-(1 - d) * 90), a = clamp(0.72 + g * 0.9) * clamp(1.7 - z / 15), s = clamp(k * 0.02, 2.2, 7) * (1 + g * 0.5); c.fillStyle = al(mix(pal(clamp((p[1] + 2.4) / 4.8)), '#ffffff', g * 0.75), a); c.fillRect(X - s / 2, Y - s / 2, s, s); }
  const zs = sw * 17; if (zs > 1.1 && zs < 16) { const q: any[] = [], k = 820 / zs; for (let i = 0; i <= 70; i++) { const a = (i / 70) * TAU, rd = 1.75 + 0.3 * Math.sin(a * 3 + zs * 0.9) + 0.35 * Math.sin(a * 7 - zs * 1.7) + 0.5 * Math.sin(zs * 1.3), x = 1.1 * Math.sin(zs * 0.42) + Math.cos(a) * rd * 1.35; q.push([960 + (x * yc - (zs - 6) * ys) * k, 520 - (Math.sin(a) * rd * 0.8 + bob) * k]); } line(c, q, al('#a8ffea', 0.5 * ss(1.1, 2.4, zs) * ss(16, 13, zs)), 2.5); }
};
export const Z0453LidarCavern: React.FC = () => <Scene bg={BG} draw={DR} />;
