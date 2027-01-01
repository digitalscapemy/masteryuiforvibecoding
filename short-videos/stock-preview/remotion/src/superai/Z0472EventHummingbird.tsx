import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
const al = (h: string, a: number) => `rgba(${RGB(h).join(',')},${clamp(a)})`;
const stops = (g: any, s: any[]) => { s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const rad = (c: any, x: number, y: number, r: number, ...s: any[]) => stops(c.createRadialGradient(x, y, 0, x, y, r), s);
const fill = (c: any, f: any) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const paint = (c: any, f?: any, s?: any, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const circ = (c: any, x: number, y: number, r: number, f?: any, s?: any, w?: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); paint(c, f, s, w); };
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const along = (p: any[], k: number) => { let L = 0; const s: number[] = []; for (let i = 1; i < p.length; i++) { L += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); s.push(L); } const d = clamp(k) * L; let i = s.findIndex((v) => v >= d); if (i < 0) i = s.length - 1; const a = p[i], b = p[i + 1], q = s[i] - (i ? s[i - 1] : 0), u = q ? (d - (i ? s[i - 1] : 0)) / q : 0; return [lerp(a[0], b[0], u), lerp(a[1], b[1], u), Math.atan2(b[1] - a[1], b[0] - a[0])]; };
const bez = (a: any, b: any, e: any, d: any, n = 40) => Array.from({length: n + 1}, (_, i) => { const u = i / n, v = 1 - u; return [0, 1].map((j) => v * v * v * a[j] + 3 * v * v * u * b[j] + 3 * v * u * u * e[j] + u * u * u * d[j]); });
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** burung kelip-kelip dilihat kamera peristiwa; titik perubahan di sayap sahaja. Teknik: pointillisme. */
const BG = (c: any) => fill(c, rad(c, 1180, 480, 1200, '#0d0f18', '#020205'));
const inP = (p: any[], x: number, y: number) => { let k = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) if (p[i][1] > y !== p[j][1] > y && x < ((p[j][0] - p[i][0]) * (y - p[i][1])) / (p[j][1] - p[i][1]) + p[i][0]) k = !k; return k; };
const DR = (c: any, t: number) => {
  const X = 1120, Y = 470 + 20 * wave(t, 2), R_ = '#ff3a4a', B = '#3a8aff', ed = (p: any[], n: number, h: string, a: number, sd: number, jit = 5, cl = true) => { const r = mulberry32(sd + Math.floor(t * 120) * 0), q = cl ? [...p, p[0]] : p; for (let i = 0; i < n; i++) { const u = r(), m = along(q, u), f = fr(r() + t * (6 + Math.floor(r() * 9))); if (f > 0.75) continue; circ(c, m[0] + (r() - 0.5) * jit * 2, m[1] + (r() - 0.5) * jit * 2, 1.4 + r() * 2.6, al(r() > 0.35 ? h : '#ffffff', a * (1 - f))); } };
  // badan: kontur halus
  const bd = [[X + 190, Y - 86], [X + 150, Y - 130], [X + 90, Y - 124], [X + 40, Y - 60], [X - 40, Y + 10], [X - 120, Y + 110], [X - 220, Y + 250], [X - 180, Y + 260], [X - 110, Y + 200], [X - 60, Y + 170], [X + 50, Y + 120], [X + 130, Y + 20], [X + 176, Y - 50]]; ed(bd, 900, '#e8ecff', 0.95, 3, 4); ed([[X + 188, Y - 80], [X + 300, Y - 100], [X + 430, Y - 128]], 260, '#ffffff', 1, 9, 2.5, false); circ(c, X + 140, Y - 94, 8, '#ffffff'); { const r = mulberry32(21); for (let i = 0; i < 900; i++) { const x = X - 220 + r() * 420, y = Y - 130 + r() * 390; if (inP(bd, x, y)) circ(c, x, y, 1.2 + r() * 1.7, al(y < Y + 10 ? '#ff6a8a' : '#4ae0b0', 0.25 + 0.4 * r())); } }
  // sayap: peristiwa terang di depan/belakang arah gerakan, 16 kepakan
  for (let g = 0; g < 6; g++) { const a = 1.15 * Math.sin(TAU * (t * 16) - g * 0.26), v = Math.cos(TAU * (t * 16) - g * 0.26), al_ = 1 - g / 6; for (const s of [0, 1]) { const L = s ? 330 : 380, a0 = -1.9 + a * (s ? 0.8 : 1) + s * 0.25, o = [X + 40, Y - 20], P: any[] = []; for (let i = 0; i <= 10; i++) { const u = i / 10, w = Math.sin(u * Math.PI * 0.92 + 0.12) * 70; P.push([o[0] + Math.cos(a0) * L * u - Math.sin(a0) * w * (v > 0 ? 1 : 1) * 0.4, o[1] + Math.sin(a0) * L * u + Math.cos(a0) * w * 0.4]); } const Q: any[] = []; for (let i = 10; i >= 0; i--) { const u = i / 10, w = Math.sin(u * Math.PI * 0.92 + 0.12) * 100; Q.push([o[0] + Math.cos(a0) * L * u + Math.sin(a0) * w * 0.8, o[1] + Math.sin(a0) * L * u - Math.cos(a0) * w * 0.8]); } ed(P, 300, v > 0 ? R_ : B, al_, 40 + g * 3 + s, 7, false); ed(Q, 340, v > 0 ? B : R_, al_, 70 + g * 3 + s, 9, false); } }
  // bunga
  for (let k = 0; k < 6; k++) { const a = k * 1.05 + 0.06 * wave(t, 1), e = [X + 560, Y * 0 + 330]; ed([[e[0], e[1]], [e[0] + Math.cos(a - 0.3) * 90, e[1] + Math.sin(a - 0.3) * 90], [e[0] + Math.cos(a) * 130, e[1] + Math.sin(a) * 130], [e[0] + Math.cos(a + 0.3) * 90, e[1] + Math.sin(a + 0.3) * 90]], 170, '#b070ff', 0.8, 130 + k, 3); } ed(bez([X + 560, 340], [X + 620, 560], [X + 600, 800], [X + 660, H], 20), 320, '#4ae0b0', 0.7, 160, 4, false); const r = mulberry32(77); for (let i = 0; i < 160; i++) { const f = fr(r() + t * (3 + (i % 5))); circ(c, r() * W, r() * H, 1 + r() * 1.6, al(i % 2 ? R_ : B, 0.5 * (1 - f))); }
};
export const Z0472EventHummingbird: React.FC = () => <Scene bg={BG} draw={DR} />;
