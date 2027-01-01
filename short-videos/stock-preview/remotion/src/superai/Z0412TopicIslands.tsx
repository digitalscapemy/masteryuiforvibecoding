import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, pulse, useT, wave} from '../lib';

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
const poly = (c: any, p: any[], f?: any, s?: any, w?: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); paint(c, f, s, w); };
const line = (c: any, p: any[], s: any, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); paint(c, null, s, w); };
const circ = (c: any, x: number, y: number, r: number, f?: any, s?: any, w?: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); paint(c, f, s, w); };
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const path = (c: any, d: string, f?: any, s?: any, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const at = (c: any, x: number, y: number, r: number, s: any, fn: () => void) => { c.save(); c.translate(x, y); if (r) c.rotate(r); if (Array.isArray(s)) c.scale(s[0], s[1]); else if (s !== 1) c.scale(s, s); fn(); c.restore(); };
const sh = (c: any, x: number, y: number, rx: number, ry: number, a = 0.35, h = '#000000') => at(c, x, y, 0, [1, ry / rx], () => { c.fillStyle = rad(c, 0, 0, rx, al(h, a), [0.5, al(h, a * 0.6)], al(h, 0)); c.fillRect(-rx, -rx, rx * 2, rx * 2); });
const along = (p: any[], k: number) => { let L = 0; const s: number[] = []; for (let i = 1; i < p.length; i++) { L += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); s.push(L); } const d = clamp(k) * L; let i = s.findIndex((v) => v >= d); if (i < 0) i = s.length - 1; const a = p[i], b = p[i + 1], q = s[i] - (i ? s[i - 1] : 0), u = q ? (d - (i ? s[i - 1] : 0)) / q : 0; return [lerp(a[0], b[0], u), lerp(a[1], b[1], u), Math.atan2(b[1] - a[1], b[0] - a[0])]; };
const bez = (a: any, b: any, e: any, d: any, n = 40) => Array.from({length: n + 1}, (_, i) => { const u = i / n, v = 1 - u; return [0, 1].map((j) => v * v * v * a[j] + 3 * v * v * u * b[j] + 3 * v * u * u * e[j] + u * u * u * d[j]); });
const star = (x: number, y: number, n: number, R: number, q: number, a = 0) => Array.from({length: n * 2}, (_, i) => { const r = i % 2 ? q : R, u = a + (i * Math.PI) / n; return [x + Math.cos(u) * r, y + Math.sin(u) * r]; });
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** kepulauan topik sebagai peta kontur; kontur bernafas, laluan bot bergerak. Teknik: peta topografi. */
const NX = 97, NY = 55, IS = [[640, 330, 250, 1], [1120, 300, 200, 0.9], [1480, 560, 260, 1.05], [960, 690, 220, 0.95], [1500, 240, 130, 0.6], [560, 620, 120, 0.55]];
const LV = [0.14, 0.24, 0.34, 0.45, 0.57, 0.7, 0.83, 0.95], LC = ['#f0e6bf', '#dfe2a6', '#bcd38c', '#93bd78', '#6ca36c', '#4d8764', '#e3cfa2', '#fbf6e6'];
const BG = (c: any) => { fill(c, rad(c, 1000, 480, 1300, '#8fcfd6', '#3f93b0')); for (let i = 1; i < 16; i++) line(c, [[i * 120, 0], [i * 120, H]], al('#ffffff', 0.14), 1.5); for (let i = 1; i < 9; i++) line(c, [[0, i * 120], [W, i * 120]], al('#ffffff', 0.14), 1.5); };
const DR = (c: any, t: number) => {
  const F = (x: number, y: number) => { let s = 0; IS.forEach(([a, b, r, h], k) => { const q = mulberry32(k + 9), d = Math.hypot(x - a, y - b) / (r * 0.74 * (1 + 0.16 * Math.sin(3 * Math.atan2(y - b, x - a) + k) + 0.09 * Math.sin(5 * Math.atan2(y - b, x - a) + k * 2) + 0.035 * wave(t, 1, q()))); s += h * Math.exp(-d * d * 1.5); }); return s; };
  const G = new Float32Array(NX * NY); for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) G[j * NX + i] = F(i * 20, j * 20);
  const band = (lv: number, f: any, s?: any, w?: number) => { c.beginPath(); for (let j = 0; j < NY - 1; j++) for (let i = 0; i < NX - 1; i++) { const v = [G[j * NX + i], G[j * NX + i + 1], G[(j + 1) * NX + i + 1], G[(j + 1) * NX + i]], X = i * 20, Y = j * 20, P = [[X, Y], [X + 20, Y], [X + 20, Y + 20], [X, Y + 20]], on = v.map((q) => q > lv); if (!on.some((q) => q)) continue; const e: any[] = [], cut: any[] = []; for (let k = 0; k < 4; k++) { const n = (k + 1) % 4; if (on[k]) e.push(P[k]); if (on[k] !== on[n]) { const u = (lv - v[k]) / (v[n] - v[k]), z = [lerp(P[k][0], P[n][0], u), lerp(P[k][1], P[n][1], u)]; e.push(z); cut.push(z); } } if (f) { e.forEach((q, m) => (m ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); } else if (cut.length >= 2) { c.moveTo(cut[0][0], cut[0][1]); c.lineTo(cut[1][0], cut[1][1]); } } paint(c, f, s ?? f, w ?? 1); };
  for (let k = 0; k < 3; k++) band(0.045 + k * 0.03, null, al('#eafcff', 0.25 + 0.3 * pulse(t * 2, k / 3, 0.25)), 3);
  LV.forEach((l, i) => { at(c, -5, -7, 0, 1, () => 0); band(l, LC[i]); band(l, null, al('#2e5a48', 0.55), i % 2 ? 1.6 : 2.8); });
  const pin = IS.slice(0, 4).map(([a, b]) => [a, b]), E = [[0, 1], [1, 2], [2, 3], [3, 0], [1, 3]]; E.forEach(([a, b], k) => { const A = pin[a], B = pin[b], m = [(A[0] + B[0]) / 2 + (A[1] - B[1]) * 0.25, (A[1] + B[1]) / 2 + (B[0] - A[0]) * 0.25], p = bez(A, m, m, B, 50); c.setLineDash([14, 14]); c.lineDashOffset = -t * 280; line(c, p, '#d4483b', 4); c.setLineDash([]); const u = fr(t + k * 0.21), q = along(p, u); at(c, q[0], q[1], q[2], ss(0, 0.06, u) * ss(1, 0.94, u) * 1.5, () => { path(c, 'M-20 -10 L10 -10 Q24 0 10 10 L-20 10Z', '#fffdf4', '#2e5a48', 2); poly(c, [[-8, -5], [6, 0], [-8, 5]], '#d4483b'); }); });
  pin.forEach((p, k) => { const s = 1 + 0.14 * wave(t, 2, k / 4); sh(c, p[0], p[1] + 2, 26, 10, 0.5); at(c, p[0], p[1], 0, s, () => { path(c, 'M0 0 Q-30 -34 -30 -58 A30 30 0 1 1 30 -58 Q30 -34 0 0Z', ['#d4483b', '#f0a832', '#3c4fa0', '#8a4a9a'][k], '#ffffff', 3); circ(c, 0, -58, 12, '#ffffff'); }); });
  at(c, 220, 860, 0.12 * wave(t, 1), 1, () => { circ(c, 0, 0, 92, al('#ffffff', 0.25), al('#ffffff', 0.7), 3); poly(c, star(0, 0, 4, 84, 18), '#fffdf4'); poly(c, [[0, -84], [14, -14], [-14, -14]], '#d4483b'); });
};
export const Z0412TopicIslands: React.FC = () => <Scene bg={BG} draw={DR} />;
