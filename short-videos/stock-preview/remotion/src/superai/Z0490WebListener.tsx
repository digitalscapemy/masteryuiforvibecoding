import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, pulse, useT, wave} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
const mix = (a: string, b: string, k: number) => { const p = RGB(a), q = RGB(b), j = clamp(k); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * j).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${RGB(h).join(',')},${clamp(a)})`;
const stops = (g: any, s: any[]) => { s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const lin = (c: any, x0: number, y0: number, x1: number, y1: number, ...s: any[]) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
const fill = (c: any, f: any) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const paint = (c: any, f?: any, s?: any, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const line = (c: any, p: any[], s: any, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); paint(c, null, s, w); };
const circ = (c: any, x: number, y: number, r: number, f?: any, s?: any, w?: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); paint(c, f, s, w); };
const ell = (c: any, x: number, y: number, rx: number, ry: number, a = 0, f?: any, s?: any, w?: number) => { c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), a, 0, TAU); paint(c, f, s, w); };
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const path = (c: any, d: string, f?: any, s?: any, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const at = (c: any, x: number, y: number, r: number, s: any, fn: () => void) => { c.save(); c.translate(x, y); if (r) c.rotate(r); if (Array.isArray(s)) c.scale(s[0], s[1]); else if (s !== 1) c.scale(s, s); fn(); c.restore(); };
const smooth = (c: any, p: any[], f?: any, s?: any, w?: number, closed = true) => { const n = p.length, m = (i: number) => { const a = p[i % n], b = p[(i + 1) % n]; return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; }; c.beginPath(); if (closed) { c.moveTo(...m(0)); for (let i = 1; i <= n; i++) { const e = m(i); c.quadraticCurveTo(p[i % n][0], p[i % n][1], e[0], e[1]); } c.closePath(); } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) { const e = i === n - 2 ? p[n - 1] : m(i); c.quadraticCurveTo(p[i][0], p[i][1], e[0], e[1]); } } paint(c, f, s, w); };
const blot = (c: any, x: number, y: number, rx: number, ry: number, h: string, a: number, seed: number) => { const r = mulberry32(seed); for (let k = 0; k < 7; k++) { const p = Array.from({length: 14}, (_, i) => { const u = (i / 14) * TAU, q = 0.78 + r() * 0.36; return [x + Math.cos(u) * rx * q, y + Math.sin(u) * ry * q]; }); smooth(c, p, al(h, a / 4)); } };
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** labah-labah robot merasa getaran jaring berembun; getaran merambat, embun berkilau. Teknik: dakwat ink wash. */
const CX = 800, CY = 500, NS = 18, NR = 15;
const nd = (i: number, k: number, t: number) => { const r = mulberry32(i * 3 + 1), a = (i / NS) * TAU + (r() - 0.5) * 0.12, R = (44 + k * 36) * (1 + 0.16 * Math.sin(i * 2.3)), vb = 7 * Math.sin(TAU * (t * 6 - k / 7)) * Math.exp(-(Math.min(fr(t * 2 - k / 30), 1) * 4)) * Math.exp(-(((a - 0.5 + Math.PI) % TAU - Math.PI) ** 2) * 0.35); return [CX + Math.cos(a) * R - Math.sin(a) * vb, CY + Math.sin(a) * R * 0.94 + Math.cos(a) * vb]; };
const BG = (c: any) => {
  fill(c, lin(c, 0, 0, 0, H, '#dfe6ec', [0.5, '#b9c6d2'], '#8496a8')); for (let i = 0; i < 18; i++) { const r = mulberry32(i + 2); blot(c, r() * W, 300 + r() * 600, 360, 160, ['#f0f2f4', '#8a9cae', '#6a7e92'][i % 3], 0.16, i + 8); } for (let i = 0; i < 7; i++) { const r = mulberry32(i + 40), x = 1380 + i * 90; path(c, `M${x} ${H} Q${x - 30} 760 ${x + 20 + r() * 60} ${420 + r() * 200}`, null, al('#4a5c70', 0.16 + i * 0.03), 20 + r() * 20); } circ(c, 1560, 250, 84, al('#ffffff', 0.55));
  path(c, 'M60 -20 Q150 300 110 620 Q90 860 130 1100 L40 1100 Q20 800 40 560 Q60 260 -10 -20Z', al('#1c242e', 0.92)); path(c, 'M-20 90 Q420 20 820 -40 L900 -40 Q440 70 -20 150Z', al('#1c242e', 0.9)); path(c, 'M110 980 Q560 1010 1180 1100 L900 1100 Q500 1050 100 1050Z', al('#1c242e', 0.85)); path(c, `M1330 ${H} Q1420 700 1360 300 Q1340 120 1420 -20 L1462 -20 Q1400 140 1410 300 Q1470 700 1400 ${H}Z`, al('#2a3644', 0.9)); for (const [x, y, a] of [[130, 300, 0.5], [120, 700, -0.2], [1380, 480, 2.6], [500, 62, 1.2]]) at(c, x, y, a, 1, () => path(c, 'M0 0 Q70 -44 170 -10 Q80 34 0 0Z', al('#1c242e', 0.7)));
};
const DR = (c: any, t: number) => {
  for (let i = 0; i < NS; i++) { const a = (i / NS) * TAU, e = nd(i, NR + 1, t), o = [CX + Math.cos(a) * 760, CY + Math.sin(a) * 620]; line(c, [[CX, CY], ...Array.from({length: NR + 2}, (_, k) => nd(i, k, t)), i % 3 === 0 ? o : e], al('#ffffff', 0.85), 2.6); }
  for (let k = 0; k <= NR; k++) for (let i = 0; i < NS; i++) { const p = nd(i, k, t), q = nd(i + 1 === NS ? 0 : i + 1, k, t), m = [(p[0] + q[0]) / 2 * 0.985 + CX * 0.015, (p[1] + q[1]) / 2 * 0.985 + CY * 0.015 + 2]; path(c, `M${p[0]} ${p[1]} Q${m[0]} ${m[1]} ${q[0]} ${q[1]}`, null, al('#ffffff', 0.75), 1.9); const n = 1 + (k > 6 ? 1 : 0); for (let d = 0; d < n; d++) { const u = (d + 0.5) / n, x = lerp(lerp(p[0], m[0], u), lerp(m[0], q[0], u), u), y = lerp(lerp(p[1], m[1], u), lerp(m[1], q[1], u), u), r = mulberry32(i * 31 + k * 7 + d), s = 2.2 + r() * 4.2, g = Math.max(0, wave(t, 1 + (i % 2), r())) ** 6; circ(c, x, y + s * 0.5, s, al('#4a5c70', 0.5)); circ(c, x - 0.4, y + s * 0.4, s * 0.8, al('#eaf2f8', 0.9)); if (g > 0.3) { line(c, [[x - 13 * g, y], [x + 13 * g, y]], al('#ffffff', g), 2); line(c, [[x, y - 13 * g], [x, y + 13 * g]], al('#ffffff', g), 2); } } }
  // gelombang getaran dari daun yang tersangkut
  const lf = nd(1, 11, t); at(c, lf[0], lf[1], 0.6 + 0.16 * wave(t, 6), 1, () => { path(c, 'M-50 0 Q0 -36 60 0 Q0 36 -50 0Z', al('#8a2f24', 0.9)); line(c, [[-64, 0], [54, 0]], '#4a1410', 3); }); for (let i = 0; i < 3; i++) { const u = fr(t * 2 + i / 3); ell(c, CX, CY, 560 * (1 - u) + 50, 520 * (1 - u) + 46, 0, null, al('#3f8fd0', 0.4 * Math.sin(u * Math.PI)), 4); }
  // labah-labah robot di pusat
  const K = '#141a22'; for (let i = 0; i < 8; i++) { const a = [-2.7, -2.15, -1.0, -0.45, 0.45, 1.0, 2.15, 2.7][i], f = nd(Math.round(((a + TAU) % TAU) / TAU * NS) % NS, 3, t), k = [CX + Math.cos(a) * 78, CY + Math.sin(a) * 78 - 34]; line(c, [[CX + Math.cos(a) * 20, CY + Math.sin(a) * 20], k, f], K, 8); circ(c, k[0], k[1], 7, '#9ab0c4'); const g = pulse(t * 2, 0.5, 0.14); circ(c, f[0], f[1], 6 + 4 * g, mix('#9ab0c4', '#5ac8ff', g)); } ell(c, CX, CY + 30, 34, 44, 0, K); ell(c, CX, CY - 20, 24, 24, 0, K); circ(c, CX, CY + 30, 16, null, mix('#3f6a8a', '#8fe0ff', pulse(t * 2, 0.5, 0.16)), 5); for (const s of [-9, 9]) circ(c, CX + s, CY - 28, 5, '#8fe0ff');
};
export const Z0490WebListener: React.FC = () => <Scene bg={BG} draw={DR} />;
