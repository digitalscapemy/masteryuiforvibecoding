import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, pulse, useT} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const ss = (a: number, b: number, x: number) => { const k = clamp((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const mix = (a: string, b: string, k: number) => { const p = RGB(a), q = RGB(b), j = clamp(k); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * j).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${RGB(h).join(',')},${clamp(a)})`;
const stops = (g: any, s: any[]) => { s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const rad = (c: any, x: number, y: number, r: number, ...s: any[]) => stops(c.createRadialGradient(x, y, 0, x, y, r), s);
const fill = (c: any, f: any) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const paint = (c: any, f?: any, s?: any, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const line = (c: any, p: any[], s: any, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); paint(c, null, s, w); };
const circ = (c: any, x: number, y: number, r: number, f?: any, s?: any, w?: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); paint(c, f, s, w); };
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const rr = (c: any, x: number, y: number, w: number, h: number, r: number, f?: any, s?: any, lw?: number) => { c.beginPath(); c.roundRect(x, y, w, h, r); paint(c, f, s, lw); };
const at = (c: any, x: number, y: number, r: number, s: any, fn: () => void) => { c.save(); c.translate(x, y); if (r) c.rotate(r); if (Array.isArray(s)) c.scale(s[0], s[1]); else if (s !== 1) c.scale(s, s); fn(); c.restore(); };
const sh = (c: any, x: number, y: number, rx: number, ry: number, a = 0.35, h = '#000000') => at(c, x, y, 0, [1, ry / rx], () => { c.fillStyle = rad(c, 0, 0, rx, al(h, a), [0.5, al(h, a * 0.6)], al(h, 0)); c.fillRect(-rx, -rx, rx * 2, rx * 2); });
const smooth = (c: any, p: any[], f?: any, s?: any, w?: number, closed = true) => { const n = p.length, m = (i: number) => { const a = p[i % n], b = p[(i + 1) % n]; return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; }; c.beginPath(); if (closed) { c.moveTo(...m(0)); for (let i = 1; i <= n; i++) { const e = m(i); c.quadraticCurveTo(p[i % n][0], p[i % n][1], e[0], e[1]); } c.closePath(); } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) { const e = i === n - 2 ? p[n - 1] : m(i); c.quadraticCurveTo(p[i][0], p[i][1], e[0], e[1]); } } paint(c, f, s, w); };
const along = (p: any[], k: number) => { let L = 0; const s: number[] = []; for (let i = 1; i < p.length; i++) { L += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); s.push(L); } const d = clamp(k) * L; let i = s.findIndex((v) => v >= d); if (i < 0) i = s.length - 1; const a = p[i], b = p[i + 1], q = s[i] - (i ? s[i - 1] : 0), u = q ? (d - (i ? s[i - 1] : 0)) / q : 0; return [lerp(a[0], b[0], u), lerp(a[1], b[1], u), Math.atan2(b[1] - a[1], b[0] - a[0])]; };
const bez = (a: any, b: any, e: any, d: any, n = 40) => Array.from({length: n + 1}, (_, i) => { const u = i / n, v = 1 - u; return [0, 1].map((j) => v * v * v * a[j] + 3 * v * v * u * b[j] + 3 * v * u * u * e[j] + u * u * u * d[j]); });
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** peta dunia ilmu daripada jahitan; benang dijahit sepanjang laluan. Teknik: sulaman. */
const RG = [['#c8402f', 400, 330, 190], ['#2f7f5a', 850, 250, 170], ['#2f5fa0', 1330, 330, 210], ['#d99a2f', 620, 690, 180], ['#7a4a8a', 1180, 700, 200]] as any[];
const out = (i: number, a: number, k = 1) => { const [, x, y, R] = RG[i]; const r = R * k * (1 + 0.2 * Math.sin(a * 3 + i * 2) + 0.12 * Math.sin(a * 5 + i)); return [x + Math.cos(a) * r, y + Math.sin(a) * r * 0.82]; };
const st = (c: any, x: number, y: number, a: number, L: number, w: number, h: string) => { const dx = Math.cos(a) * L * 0.5, dy = Math.sin(a) * L * 0.5; line(c, [[x - dx + 1.5, y - dy + 3], [x + dx + 1.5, y + dy + 3]], 'rgba(70,50,30,0.35)', w); line(c, [[x - dx, y - dy], [x + dx, y + dy]], h, w); line(c, [[x - dx * 0.7, y - dy * 0.7 - w * 0.2], [x + dx * 0.7, y + dy * 0.7 - w * 0.2]], al('#ffffff', 0.3), w * 0.3); };
const BG = (c: any) => {
  fill(c, '#e9dfcb'); for (let x = 0; x < W; x += 6) line(c, [[x, 0], [x, H]], al('#8f7c5a', x % 12 ? 0.1 : 0.17), 2); for (let y = 0; y < H; y += 6) line(c, [[0, y], [W, y]], al('#ffffff', y % 12 ? 0.18 : 0.06), 2);
  RG.forEach(([h], i) => { const r = mulberry32(i + 3); for (let q = 0.1; q < 1; q += 0.085) { const n = Math.ceil(q * 62); for (let k = 0; k < n; k++) { const a = (k / n) * TAU + q * 9, p = out(i, a, q); st(c, p[0], p[1], 0.5 * i + 0.3 * Math.sin(p[0] * 0.02) + (r() - 0.5) * 0.2, 24, 6, mix(h, r() > 0.5 ? '#ffffff' : '#201020', r() * 0.24)); } } for (let k = 0; k < 74; k++) { const a = (k / 74) * TAU, p = out(i, a, 1.03), q = out(i, a + 0.05, 1.03); st(c, p[0], p[1], Math.atan2(q[1] - p[1], q[0] - p[0]), 15, 6, mix(h, '#201020', 0.3)); } });
  rr(c, 40, 40, W - 80, H - 80, 20, null, null); for (let i = 0; i < 94; i++) { st(c, 60 + i * 19.2, 46, 0.7, 20, 4, '#c8402f'); st(c, 60 + i * 19.2, H - 46, -0.7, 20, 4, '#2f5fa0'); } for (let i = 0; i < 50; i++) { st(c, 46, 60 + i * 19.6, 0.8, 20, 4, '#2f7f5a'); st(c, W - 46, 60 + i * 19.6, -0.8, 20, 4, '#d99a2f'); }
};
const DR = (c: any, t0: number) => {
  const t = fr(t0 + 0.55);
  const C5 = RG.map((g) => [g[1], g[2]]), E = [[0, 1], [1, 2], [2, 4], [4, 3], [3, 0]], path_: any[] = []; E.forEach(([a, b], k) => { const A = C5[a], B = C5[b], o = k % 2 ? 90 : -90; path_.push(...bez(A, [lerp(A[0], B[0], 0.3), lerp(A[1], B[1], 0.3) + o], [lerp(A[0], B[0], 0.7), lerp(A[1], B[1], 0.7) + o], B, 24).slice(k ? 1 : 0)); });
  const hd = ss(0.02, 0.8, t), tl = ss(0.86, 1, t), N = 128; for (let i = 0; i < N; i++) { const u = (i + 0.5) / N; if (u > hd || u < tl * 1.01) continue; const p = along(path_, u); st(c, p[0], p[1], p[2], 15, 8, i % 4 < 2 ? '#fff8e8' : '#26304f'); }
  C5.forEach((p, i) => { const g = pulse(hd, i / 5, 0.05) * ss(0, 0.03, t) * ss(0.86, 0.8, t), s = 1 + 0.5 * g; for (let k = 0; k < 8; k++) { const a = (k * TAU) / 8; st(c, p[0] + Math.cos(a) * 17 * s, p[1] + Math.sin(a) * 17 * s, a, 24 * s, 8, '#fff8e8'); } circ(c, p[0], p[1], 9 * s, '#f2c040', '#b07a10', 2); });
  // jarum + benang
  const q = along(path_, hd), up = 24 + 26 * Math.abs(Math.sin(hd * Math.PI * 32)), a = q[2] - 0.5, al_ = t < 0.84 ? 1 : 1 - ss(0.84, 0.88, t), ap = ss(0, 0.02, t) * al_; if (ap > 0.01) at(c, 0, 0, 0, 1, () => { c.globalAlpha = ap; const e = [q[0] + Math.cos(a) * 150, q[1] + Math.sin(a) * 150 - up], tp = [q[0] + Math.cos(a) * 8, q[1] + Math.sin(a) * 8 - up * 0.3]; sh(c, (e[0] + tp[0]) / 2 + 14, (e[1] + tp[1]) / 2 + up + 14, 90, 16, 0.3); smooth(c, [[q[0], q[1]], [q[0] - 40, q[1] - 90], [e[0] - 90, e[1] - 120], [e[0] + 10, e[1] - 40], e], null, '#fff8e8', 5, false); line(c, [tp, e], '#7a8088', 10); line(c, [tp, e], '#f2f5f8', 5); circ(c, e[0], e[1], 5, '#3a4048'); c.globalAlpha = 1; });
};
export const Z0445StitchedAtlas: React.FC = () => <Scene bg={BG} draw={DR} />;
