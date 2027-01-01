import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, pulse, useT, wave} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = clamp((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const mix = (a: string, b: string, k: number) => { const p = RGB(a), q = RGB(b), j = clamp(k); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * j).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${RGB(h).join(',')},${clamp(a)})`;
const stops = (g: any, s: any[]) => { s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const lin = (c: any, x0: number, y0: number, x1: number, y1: number, ...s: any[]) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
const rad = (c: any, x: number, y: number, r: number, ...s: any[]) => stops(c.createRadialGradient(x, y, 0, x, y, r), s);
const fill = (c: any, f: any) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const paint = (c: any, f?: any, s?: any, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const line = (c: any, p: any[], s: any, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); paint(c, null, s, w); };
const circ = (c: any, x: number, y: number, r: number, f?: any, s?: any, w?: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); paint(c, f, s, w); };
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const path = (c: any, d: string, f?: any, s?: any, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const glow = (c: any, x: number, y: number, r: number, h: string, a = 1) => { c.fillStyle = rad(c, x, y, r, al(h, a), [0.25, al(h, a * 0.5)], [0.55, al(h, a * 0.14)], al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const smooth = (c: any, p: any[], f?: any, s?: any, w?: number, closed = true) => { const n = p.length, m = (i: number) => { const a = p[i % n], b = p[(i + 1) % n]; return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; }; c.beginPath(); if (closed) { c.moveTo(...m(0)); for (let i = 1; i <= n; i++) { const e = m(i); c.quadraticCurveTo(p[i % n][0], p[i % n][1], e[0], e[1]); } c.closePath(); } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) { const e = i === n - 2 ? p[n - 1] : m(i); c.quadraticCurveTo(p[i][0], p[i][1], e[0], e[1]); } } paint(c, f, s, w); };
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** ikan pisau elektrik dengan garis medan; sirip beralun, garis medan berdenyut. Teknik: line art bercahaya. */
const BG = (c: any) => { fill(c, rad(c, 1000, 520, 1200, '#0f2a22', [0.6, '#071612'], '#020706')); for (let i = 0; i < 26; i++) { const r = mulberry32(i), x = r() * W; path(c, `M${x} ${H} Q${x + r() * 80 - 40} ${H - 180} ${x + r() * 160 - 80} ${H - 200 - r() * 260}`, null, al('#1f4a38', 0.5), 4 + r() * 8); } };
const DR = (c: any, t: number) => {
  const X = 960, Y = 520 + 12 * wave(t, 1), Lx = 520, yb = (u: number) => Y + 16 * Math.sin(u * 3.4 - TAU * t * 2) * (0.3 + 0.7 * (1 - u)), px = (u: number) => X - Lx + u * 2 * Lx, Gd = '#e8d24a', pol = wave(t, 8);
  // garis medan dwikutub: dari ekor ke kepala, dilencong oleh objek
  const ob = [1210, Y - 300 + 30 * wave(t, 1, 0.3)]; for (let k = 1; k <= 11; k++) for (const s of [-1, 1]) { const A = k * 62 + 10 * Math.sin(TAU * (t * 8 - k / 11)), p: any[] = []; for (let i = 0; i <= 64; i++) { const u = i / 64, e = Math.sin(u * Math.PI); let x = X - Lx + 20 + u * (2 * Lx - 40) + (u - 0.5) * k * 46 * e * 2, y = Y + s * A * e ** 0.8; const d = Math.hypot(x - ob[0], y - ob[1]); const f = 84 * Math.exp(-((d / 120) ** 2)); x += ((x - ob[0]) / (d + 1)) * f; y += ((y - ob[1]) / (d + 1)) * f; p.push([x, y]); } const g = pulse(t * 8, fr(k / 11), 0.16); line(c, p, al(Gd, 0.09 + 0.1 * g), 9); line(c, p, al(mix(Gd, '#ffffff', g * 0.7), 0.35 + 0.6 * g - k * 0.018), 2.2); }
  circ(c, ob[0], ob[1], 46, '#0a1e18', '#5ae0b0', 3); circ(c, ob[0], ob[1], 30, null, al('#5ae0b0', 0.5), 2); for (let i = 0; i < 3; i++) { const u = fr(t * 4 + i / 3); circ(c, ob[0], ob[1], 46 + u * 50, null, al('#5ae0b0', 0.7 * (1 - u)), 2.5); }
  // badan: kontur bercahaya
  const th_ = (u: number) => 10 + 74 * Math.sin(Math.min(1, u * 0.98 + 0.02) ** 0.72 * Math.PI) ** 0.8 * (0.35 + 0.65 * ss(0, 0.5, u)), T: any[] = [], B: any[] = []; for (let i = 0; i <= 60; i++) { const u = i / 60; T.push([px(u), yb(u) - th_(u)]); B.push([px(u), yb(u) + th_(u) * 0.9]); } smooth(c, [...T, ...B.slice().reverse()], lin(c, 0, Y - 90, 0, Y + 90, '#1f4a3c', [0.5, '#0f2a24'], '#081814'), al('#9fe8c8', 0.2), 12); smooth(c, [...T, ...B.slice().reverse()], null, '#c8f4de', 3);
  for (let i = 8; i < 57; i++) { const u = i / 60, b = [px(u), yb(u) + th_(u) * 0.9], w = Math.sin(u * 34 - TAU * t * 6), L = 62 * Math.sin(((i - 8) / 49) * Math.PI) ** 0.5; line(c, [b, [b[0] - 16 + 16 * w, b[1] + L + 6 * w]], al('#5ae0b0', 0.9), 2.2); if (i < 56) { const u2 = (i + 1) / 60, w2 = Math.sin(u2 * 34 - TAU * t * 6), L2 = 62 * Math.sin(((i - 7) / 49) * Math.PI) ** 0.5; line(c, [[b[0] - 16 + 16 * w, b[1] + L + 6 * w], [px(u2) - 16 + 16 * w2, yb(u2) + th_(u2) * 0.9 + L2 + 6 * w2]], '#c8f4de', 2.6); } }
  for (let i = 4; i < 54; i += 2) { const u = i / 60, g = pulse(t * 8, fr(u * 2), 0.14); for (const q of [-0.3, 0.16]) circ(c, px(u), yb(u) + th_(u) * q, 3 + 3.5 * g, mix('#3f8a6a', '#fff6a8', g)); } line(c, T.slice(8, 54).map((p, i) => [p[0], yb((i + 8) / 60) - 2]), al('#9fe8c8', 0.35), 2); const e = [px(0.945), yb(0.945) - 18]; circ(c, e[0], e[1], 11, '#020706', '#fff6a8', 3.5); path(c, `M${px(0.91)} ${yb(0.91) - 30} q-20 30 -4 66`, null, '#c8f4de', 3); path(c, `M${px(0.88)} ${yb(0.88) + 12} q-46 ${14 + 16 * wave(t, 4)} -74 ${30 + 20 * wave(t, 4)} q40 6 78 -12`, al('#5ae0b0', 0.25), '#c8f4de', 2.5); glow(c, px(0.02), yb(0.02), 90, pol > 0 ? '#ffe86a' : '#6af0ff', 0.5 + 0.4 * Math.abs(pol)); glow(c, px(0.98), yb(0.98), 90, pol > 0 ? '#6af0ff' : '#ffe86a', 0.5 + 0.4 * Math.abs(pol));
  for (let i = 0; i < 40; i++) { const r = mulberry32(i + 5), u = fr(t + r()); circ(c, fr(r() - u) * W, r() * H + 14 * wave(t, 2, r()), 1 + r() * 2.5, al('#9fe8c8', 0.45)); }
};
export const Z0482KnifeFish: React.FC = () => <Scene bg={BG} draw={DR} />;
