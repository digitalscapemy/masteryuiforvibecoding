import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, useT} from '../lib';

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
const poly = (c: any, p: any[], f?: any, s?: any, w?: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); paint(c, f, s, w); };
const line = (c: any, p: any[], s: any, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); paint(c, null, s, w); };
const circ = (c: any, x: number, y: number, r: number, f?: any, s?: any, w?: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); paint(c, f, s, w); };
const ell = (c: any, x: number, y: number, rx: number, ry: number, a = 0, f?: any, s?: any, w?: number) => { c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), a, 0, TAU); paint(c, f, s, w); };
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const rr = (c: any, x: number, y: number, w: number, h: number, r: number, f?: any, s?: any, lw?: number) => { c.beginPath(); c.roundRect(x, y, w, h, r); paint(c, f, s, lw); };
const path = (c: any, d: string, f?: any, s?: any, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const at = (c: any, x: number, y: number, r: number, s: any, fn: () => void) => { c.save(); c.translate(x, y); if (r) c.rotate(r); if (Array.isArray(s)) c.scale(s[0], s[1]); else if (s !== 1) c.scale(s, s); fn(); c.restore(); };
const sh = (c: any, x: number, y: number, rx: number, ry: number, a = 0.35, h = '#000000') => at(c, x, y, 0, [1, ry / rx], () => { c.fillStyle = rad(c, 0, 0, rx, al(h, a), [0.5, al(h, a * 0.6)], al(h, 0)); c.fillRect(-rx, -rx, rx * 2, rx * 2); });
const kf = (t: number, k: number[][]) => { const x = fr(t); let i = k.length - 1; for (let j = 0; j < k.length; j++) if (x >= k[j][0]) i = j; if (x < k[0][0]) i = k.length - 1; const a = k[i], b = k[(i + 1) % k.length], s = fr(b[0] - a[0]) || 1, u = fr(x - a[0]) / s; return a[1] + (b[1] - a[1]) * u * u * (3 - 2 * u); };
const star = (x: number, y: number, n: number, R: number, q: number, a = 0) => Array.from({length: n * 2}, (_, i) => { const r = i % 2 ? q : R, u = a + (i * Math.PI) / n; return [x + Math.cos(u) * r, y + Math.sin(u) * r]; });
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** kepingan jigsaw berkaki berjalan dan bercantum; kepingan melangkah. Teknik: komik. */
const JP = (c: any, s: number, e: number[], f: string, k: string, lw: number) => { const h = s / 2, b = s * 0.17; c.beginPath(); c.moveTo(-h, -h); const side = (x0: number, y0: number, x1: number, y1: number, d: number) => { const mx = (x0 + x1) / 2, my = (y0 + y1) / 2, ux = (x1 - x0) / s, uy = (y1 - y0) / s, nx = uy, ny = -ux; if (d) { c.lineTo(mx - ux * b * 0.6, my - uy * b * 0.6); c.bezierCurveTo(mx - ux * b * 1.7 + nx * d * b * 2, my - uy * b * 1.7 + ny * d * b * 2, mx + ux * b * 1.7 + nx * d * b * 2, my + uy * b * 1.7 + ny * d * b * 2, mx + ux * b * 0.6, my + uy * b * 0.6); } c.lineTo(x1, y1); }; side(-h, -h, h, -h, e[0]); side(h, -h, h, h, e[1]); side(h, h, -h, h, e[2]); side(-h, h, -h, -h, e[3]); c.closePath(); c.lineJoin = 'round'; paint(c, f, k, lw); };
const BG = (c: any) => { fill(c, '#ffd23a'); for (let y = 0; y < 30; y++) for (let x = 0; x < 50; x++) { const r = 3 + 11 * Math.max(0, (y - 12) / 18); circ(c, x * 40 + (y % 2) * 20, y * 36 + 10, r, '#ffb81a'); } for (let i = 0; i < 20; i++) { const a = (i / 20) * TAU, b = a + 0.09; poly(c, [[960 + Math.cos(a) * 560, 420 + Math.sin(a) * 560], [960 + Math.cos(a) * 1500, 420 + Math.sin(a) * 1500], [960 + Math.cos(b) * 1500, 420 + Math.sin(b) * 1500]], al('#fff2a8', 0.7)); } rr(c, -10, 860, W + 20, 240, 0, '#3a9ae8', '#14141e', 9); for (let i = 0; i < 26; i++) line(c, [[i * 80, 900 + (i % 3) * 40], [i * 80 + 46, 900 + (i % 3) * 40]], '#1a6ab8', 7); };
const DR = (c: any, t0: number) => {
  const t = fr(t0 + .47);
  const S = 210, IK = '#14141e', K = ['#e8402f', '#3a7ae8', '#ffffff', '#2fb86a'], X = [645, 855, 1065, 1275], jn = ss(0.3, 0.42, t) * (1 - ss(0.86, 0.9, t)), E = [[0, 1, 0, 0], [1, 1, 0, -1], [0, -1, 0, -1], [0, 0, 0, 1]];
  // masuk 0..0.38, bersama melompat 0.4..0.62, keluar kanan 0.64..1, kumpulan berikut masuk kiri semasa keluar
  const grp = (sh: number) => { const u = fr(t + sh); void u; }; void grp; const pos = (i: number) => { const a = kf(t, [[0, -1400 - 0], [0.06, -1250 + 0], [0.38, 0], [0.66, 0], [1, 1500]]); return X[i] + a + (1 - ss(0.28, 0.4, t)) * (i - 3) * 60; }; const hop = t > 0.42 && t < 0.64 ? Math.abs(Math.sin(((t - 0.42) / 0.22) * Math.PI * 3)) * 90 : 0, walk = t < 0.38 || t > 0.66 ? 1 : 0; for (let i = 0; i < 4; i++) { const x = pos(i); if (x < -250 || x > W + 250) continue; const ph = x / 130, bob = walk * 14 * Math.abs(Math.sin(ph * Math.PI)), y = 670 - bob - hop, tl_ = walk * (1 - jn) * 0.08 * Math.sin(ph * Math.PI); ell(c, x, 900, 110 - hop * 0.4, 17, 0, '#1a6ab8'); for (const s of [0, 1]) { const q = ph * Math.PI + s * Math.PI, fx = x - 42 + s * 84 + walk * 44 * Math.cos(q), fy = 892 - walk * Math.max(0, Math.sin(q)) * 42 - hop * 0.95, hx_ = x - 42 + s * 84, hy = y + S / 2 - 4, kx = (fx + hx_) / 2 + 20, ky = (fy + hy) / 2; path(c, `M${hx_} ${hy} Q${kx} ${ky} ${fx} ${fy}`, null, IK, 13); path(c, `M${fx - 20} ${fy + 8} Q${fx - 18} ${fy - 20} ${fx + 8} ${fy - 18} Q${fx + 42} ${fy - 14} ${fx + 42} ${fy + 8}Z`, '#ffffff', IK, 6); } at(c, x, y, tl_, 1, () => { at(c, 9, 11, 0, 1, () => JP(c, S, E[i], IK, IK, 8)); JP(c, S, E[i], K[i], IK, 8); path(c, `M${-S / 2 + 20} ${-S / 2 + 46} L${-S / 2 + 20} ${-S / 2 + 20} L${-S / 2 + 58} ${-S / 2 + 20}`, null, K[i] === '#ffffff' ? '#c8d4e8' : mix(K[i], '#ffffff', 0.6), 11); for (let m = 0; m < 9; m++) circ(c, -70 + (m % 5) * 18 + (m > 4 ? 9 : 0), 64 + (m > 4 ? 16 : 0), 5, al(IK, 0.25)); }); }
  const b = Math.sin(clamp((t - 0.36) / 0.12) * Math.PI); if (b > 0) for (let i = 0; i < 3; i++) { const x = (X[i] + X[i + 1]) / 2; poly(c, star(x, 530, 9, 74 * b, 36 * b, t * 20), '#ffffff', IK, 7); poly(c, star(x, 530, 9, 40 * b, 20 * b, t * 20), '#e8402f'); } if (hop > 20) for (let i = 0; i < 6; i++) { const a = -Math.PI / 2 + (i - 2.5) * 0.42; line(c, [[960 + Math.cos(a) * 470, 560 + Math.sin(a) * 250], [960 + Math.cos(a) * (510 + hop * 0.7), 560 + Math.sin(a) * (280 + hop * 0.6)]], IK, 10); } if (walk) for (let i = 0; i < 4; i++) { const x = pos(0) - 190 - (i % 2) * 50; line(c, [[x - 90, 590 + i * 54], [x, 590 + i * 54]], al(IK, 0.8 * ss(0, 0.05, t) * (1 - ss(0.95, 1, t))), 9); }
};
export const Z0580PuzzleWalkers: React.FC = () => <Scene bg={BG} draw={DR} />;
