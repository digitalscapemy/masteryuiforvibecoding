import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, pulse, useT} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
const al = (h: string, a: number) => `rgba(${RGB(h).join(',')},${clamp(a)})`;
const stops = (g: any, s: any[]) => { s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const lin = (c: any, x0: number, y0: number, x1: number, y1: number, ...s: any[]) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
const fill = (c: any, f: any) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const paint = (c: any, f?: any, s?: any, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const line = (c: any, p: any[], s: any, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); paint(c, null, s, w); };
const ell = (c: any, x: number, y: number, rx: number, ry: number, a = 0, f?: any, s?: any, w?: number) => { c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), a, 0, TAU); paint(c, f, s, w); };
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const path = (c: any, d: string, f?: any, s?: any, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const smooth = (c: any, p: any[], f?: any, s?: any, w?: number, closed = true) => { const n = p.length, m = (i: number) => { const a = p[i % n], b = p[(i + 1) % n]; return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; }; c.beginPath(); if (closed) { c.moveTo(...m(0)); for (let i = 1; i <= n; i++) { const e = m(i); c.quadraticCurveTo(p[i % n][0], p[i % n][1], e[0], e[1]); } c.closePath(); } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) { const e = i === n - 2 ? p[n - 1] : m(i); c.quadraticCurveTo(p[i][0], p[i][1], e[0], e[1]); } } paint(c, f, s, w); };
const grain = (c: any, n: number, h: string, a: number, z = 1.4, seed = 7) => { const r = mulberry32(seed); for (let i = 0; i < n; i++) { c.fillStyle = al(h, a * r()); c.fillRect(r() * W, r() * H, z * (0.5 + r()), z * (0.5 + r())); } };
const along = (p: any[], k: number) => { let L = 0; const s: number[] = []; for (let i = 1; i < p.length; i++) { L += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); s.push(L); } const d = clamp(k) * L; let i = s.findIndex((v) => v >= d); if (i < 0) i = s.length - 1; const a = p[i], b = p[i + 1], q = s[i] - (i ? s[i - 1] : 0), u = q ? (d - (i ? s[i - 1] : 0)) / q : 0; return [lerp(a[0], b[0], u), lerp(a[1], b[1], u), Math.atan2(b[1] - a[1], b[0] - a[0])]; };
const ngon = (x: number, y: number, n: number, R: number, a = 0) => Array.from({length: n}, (_, i) => [x + Math.cos(a + (i * TAU) / n) * R, y + Math.sin(a + (i * TAU) / n) * R]);
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** sungai mempelajari saluran ke laut; aliran bercabang, warna bergerak. Teknik: udara abstrak. */
const BR: any[] = []; (() => { const go = (x: number, y: number, a: number, w: number, L: number, d: number, s: number, u0: number) => { const r = mulberry32(s), p: any[] = [[x, y]], n = 14; let an = a; const c1 = (r() - 0.5) * 0.9, c2 = (r() - 0.5) * 0.9; for (let i = 0; i < n; i++) { an += Math.sin((i / n) * TAU) * c1 * 0.2 + c2 * 0.03; x += (Math.cos(an) * L) / n; y += (Math.sin(an) * L) / n; p.push([x, y]); } BR.push({p, w, d, u0, u1: u0 + L, s}); if (d < 6 && x > -60) for (const q of [-1, 1]) go(x, y, lerp(an, Math.PI * 0.88, 0.35) + q * (0.3 + r() * 0.3), w * (0.66 + r() * 0.12), L * (0.7 + r() * 0.26), d + 1, s * 2 + (q > 0 ? 1 : 0) + 3, u0 + L); }; go(2000, 90, Math.PI * 0.86, 92, 430, 0, 5, 0); })();
const BG = (c: any) => { fill(c, lin(c, W, 0, 0, H, '#7a8a4a', [0.45, '#a89a5a'], [0.72, '#c8b078'], '#2f8a9a')); const r = mulberry32(9); for (let i = 0; i < 420; i++) { const x = r() * W, y = r() * H, sea = (W - x) * 0.9 + y * 0.6; smooth(c, ngon(x, y, 8, 30 + r() * 130, r()).map((p) => [p[0] + (r() - 0.5) * 50, p[1] + (r() - 0.5) * 50]), al(sea < 1500 ? ['#5f7a3a', '#8a9a4f', '#4a6a34', '#b0a05a'][i % 4] : ['#d8c490', '#b89a60', '#9ab08a'][i % 3], 0.24)); } path(c, `M-20 ${H + 20} L-20 120 Q150 330 210 560 Q330 800 640 ${H + 20}Z`, '#2a8ea0'); path(c, `M-20 ${H + 20} L-20 300 Q90 470 130 680 Q230 900 470 ${H + 20}Z`, '#1f7088'); path(c, `M-20 ${H + 20} L-20 520 Q50 640 70 800 Q150 980 300 ${H + 20}Z`, '#155068'); grain(c, 14000, '#3a3a1a', 0.2, 2.2); };
const DR = (c: any, t: number) => {
  for (const [k, dw] of [['#d8c898', 20], ['#5fa08a', 9], ['#2f9aa8', 0]] as any[]) BR.forEach((b) => { const w = Math.max(2.5, b.w * (1 - 0.0)) + dw * (0.5 + b.w / 110) ; for (let i = 0; i < b.p.length - 1; i++) line(c, [b.p[i], b.p[i + 1]], k, w * (1 - 0.28 * (i / b.p.length))); });
  BR.forEach((b) => { const n = Math.max(1, Math.round(b.w / 9)), L = b.u1 - b.u0; for (let k = 0; k < n; k++) for (let q = 0; q < 3; q++) { const r = mulberry32(b.s + k * 7 + q), u = fr(t * 2 + r()), o = (k - (n - 1) / 2) * 8, m = along(b.p, u), m2 = along(b.p, Math.max(0, u - 34 / L)), nx = -Math.sin(m[2]), ny = Math.cos(m[2]), f = 1 - 0.28 * u; line(c, [[m2[0] + nx * o * f, m2[1] + ny * o * f], [m[0] + nx * o * f, m[1] + ny * o * f]], al(['#9fe8dc', '#ffffff', '#7ad0d8'][(k + q) % 3], 0.75 * Math.sin(u * Math.PI)), Math.min(5, 1.4 + b.w * 0.05)); } });
  // denyut "belajar": gelombang keemasan mengalir ikut jarak
  const mx = 1900; BR.forEach((b) => { for (let i = 0; i < b.p.length - 1; i++) { const u = lerp(b.u0, b.u1, i / (b.p.length - 1)), g = pulse(t * 2, fr(u / mx), 0.05); if (g > 0.05) line(c, [b.p[i], b.p[i + 1]], al('#ffe49a', g * 0.75), Math.max(3, b.w * 0.5)); } }); for (let i = 0; i < 9; i++) { const u = fr(t + i / 9), x = 430 - 420 * u + 40 * Math.sin(i * 3), y = 560 + 420 * u * (0.4 + (i % 3) * 0.4); c.beginPath(); c.arc(160, 760, 120 + u * 420, -1.4, 0.3); void x; void y; paint(c, null, al('#bff0e8', 0.17 * Math.sin(u * Math.PI)), 7); } for (let i = 0; i < 3; i++) { const u = fr(t + i / 3); ell(c, W + 400 - u * (W + 900), 200 + i * 330 - u * 60, 330, 84, -0.2, al('#ffffff', 0.15)); }
};
export const Z0535RiverDelta: React.FC = () => <Scene bg={BG} draw={DR} />;
