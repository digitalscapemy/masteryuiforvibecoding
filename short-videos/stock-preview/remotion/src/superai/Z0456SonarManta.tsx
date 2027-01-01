import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, pulse, useT, wave} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const ss = (a: number, b: number, x: number) => { const k = clamp((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const mix = (a: string, b: string, k: number) => { const p = RGB(a), q = RGB(b), j = clamp(k); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * j).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${RGB(h).join(',')},${clamp(a)})`;
const stops = (g: any, s: any[]) => { s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const lin = (c: any, x0: number, y0: number, x1: number, y1: number, ...s: any[]) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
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
const smooth = (c: any, p: any[], f?: any, s?: any, w?: number, closed = true) => { const n = p.length, m = (i: number) => { const a = p[i % n], b = p[(i + 1) % n]; return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; }; c.beginPath(); if (closed) { c.moveTo(...m(0)); for (let i = 1; i <= n; i++) { const e = m(i); c.quadraticCurveTo(p[i % n][0], p[i % n][1], e[0], e[1]); } c.closePath(); } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) { const e = i === n - 2 ? p[n - 1] : m(i); c.quadraticCurveTo(p[i][0], p[i][1], e[0], e[1]); } } paint(c, f, s, w); };
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** pari robot memancar gelombang sonar; sayap mengepak, gelang gema. Teknik: gradient fantasi. */
const BG = (c: any) => { fill(c, rad(c, 1180, 200, 1500, '#1c7fa8', [0.4, '#0b3f6c'], '#031226')); for (let i = 0; i < 8; i++) poly(c, [[900 + i * 110, -20], [960 + i * 110, -20], [500 + i * 260, H], [320 + i * 250, H]], al('#9fe8ff', 0.045)); const r = mulberry32(4); for (let i = 0; i < 60; i++) { const x = r() * W, h = 40 + r() * 130; path(c, `M${x - 60} ${H} Q${x} ${H - h * 1.6} ${x + 80} ${H}Z`, al('#021022', 0.7)); } };
const DR = (c: any, t: number) => {
  const X = 1130, Y = 500 + 16 * wave(t, 2); for (let i = 0; i < 6; i++) { const u = fr(t * 2 + i / 6); c.beginPath(); c.ellipse(X - 150, Y + 60, 60 + u * 1300, 30 + u * 620, -0.35, 2.3, 4.5); paint(c, null, al('#5ff0ff', 0.75 * (1 - u) * ss(0, 0.1, u)), 9 * (1 - u) + 2); } for (let i = 0; i < 3; i++) { const u = fr(t * 2 + i / 3 + 0.2); c.beginPath(); c.ellipse(210, 760, 30 + u * 640, 20 + u * 330, -0.35, -0.9, 0.9); paint(c, null, al('#ffd88a', 0.5 * (1 - u)), 5); } for (let i = 0; i < 5; i++) { const a = -0.2 + i * 0.5; ell(c, 180 + Math.cos(a * 3) * 60, 800 + i * 22, 90 - i * 8, 26, 0.1, mix('#1a4a5a', '#0a2436', i / 5)); }
  const f = wave(t, 2), f2 = wave(t, 2, -0.12), rx = -0.35; at(c, X, Y, rx + 0.03 * wave(t, 2, 0.2), 1, () => {
    const wing = (s: number) => { const a = 250 + s * 0, tip = [40 + 60 * Math.abs(f2), s * (460 - 60 * Math.abs(f))], lift = f * 90 * 1, n = [[-150, s * 30], [-90, s * 150 + lift * 0.1], [-20, s * 300 + lift * 0.3], [tip[0], tip[1] + lift], [70, s * 300 + lift * 0.35], [120, s * 150 + lift * 0.12], [190, s * 30]]; void a; smooth(c, [[-160, 0], ...n, [200, 0]], lin(c, 0, 0, tip[0], tip[1], '#2f5f86', [0.5, '#1c4468'], '#0e2944')); for (let i = 1; i < 6; i++) { const u = i / 6; line(c, [[lerp(-120, 20, u * 0.7), lerp(s * 24, n[2][1], u)], [lerp(170, 60, u * 0.8), lerp(s * 24, n[4][1], u)]], al('#7fd8ff', 0.5), 2.5); const q = fr(t * 4 + i * 0.17); circ(c, lerp(lerp(-120, 20, u * 0.7), lerp(170, 60, u * 0.8), q), lerp(lerp(s * 24, n[2][1], u), lerp(s * 24, n[4][1], u), q), 5, '#aef4ff'); } line(c, [n[0], n[1], n[2]], al('#aef4ff', 0.35), 4); };
    line(c, Array.from({length: 24}, (_, i) => [180 + i * 17, Math.sin(i * 0.32 - TAU * t * 2) * i * 1.6]), '#163a5c', 9); line(c, Array.from({length: 24}, (_, i) => [180 + i * 17, Math.sin(i * 0.32 - TAU * t * 2) * i * 1.6]), '#3f7fa8', 4); wing(-1); wing(1);
    for (const s of [-1, 1]) path(c, `M-130 ${s * 40} Q-220 ${s * 46} -236 ${s * (18 + 5 * wave(t, 4))} Q-206 ${s * 18} -150 ${s * 12}Z`, '#1c4468', '#5ff0ff', 2); smooth(c, [[-170, 0], [-120, -62], [40, -66], [180, -18], [210, 0], [180, 18], [40, 66], [-120, 62]], lin(c, 0, -66, 0, 66, '#4f8fb8', '#2f5f86', '#1c4468')); for (const s of [-1, 1]) { circ(c, -112, s * 50, 15, '#0a1c30', '#5ff0ff', 4); circ(c, -114, s * 50, 5, '#e8fdff'); for (let i = 0; i < 4; i++) path(c, `M${-40 + i * 24} ${s * 20} q10 ${s * 14} 2 ${s * 28}`, null, '#0e2944', 5); } rr(c, 20, -16, 110, 32, 14, '#0e2944', '#5ff0ff', 2.5); for (let i = 0; i < 4; i++) circ(c, 42 + i * 22, 0, 6, mix('#16405c', '#5ff0ff', pulse(t * 4, i / 4, 0.14))); });
  for (let i = 0; i < 50; i++) { const r = mulberry32(i + 11), u = fr(t * (1 + (i % 2)) + r()); circ(c, r() * W + 40 * Math.sin(u * 7), H + 20 - u * 1150, 1.5 + r() * 5, al('#bdf2ff', 0.5 * Math.sin(u * Math.PI))); }
};
export const Z0456SonarManta: React.FC = () => <Scene bg={BG} draw={DR} />;
