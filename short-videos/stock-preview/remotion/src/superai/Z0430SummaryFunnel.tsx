import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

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
const glow = (c: any, x: number, y: number, r: number, h: string, a = 1) => { c.fillStyle = rad(c, x, y, r, al(h, a), [0.25, al(h, a * 0.5)], [0.55, al(h, a * 0.14)], al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const sh = (c: any, x: number, y: number, rx: number, ry: number, a = 0.35, h = '#000000') => at(c, x, y, 0, [1, ry / rx], () => { c.fillStyle = rad(c, 0, 0, rx, al(h, a), [0.5, al(h, a * 0.6)], al(h, 0)); c.fillRect(-rx, -rx, rx * 2, rx * 2); });
const star = (x: number, y: number, n: number, R: number, q: number, a = 0) => Array.from({length: n * 2}, (_, i) => { const r = i % 2 ? q : R, u = a + (i * Math.PI) / n; return [x + Math.cos(u) * r, y + Math.sin(u) * r]; });
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** ratusan helaian masuk corong jadi satu kad bercahaya; helaian berpusar, kad keluar. Teknik: claymation. */
const clay = (c: any, d: string, k: string, x0: number, x1: number) => { path(c, d, lin(c, x0, 0, x1, 0, mix(k, '#ffffff', 0.25), [0.35, k], mix(k, '#3a1a5a', 0.35))); };
const BG = (c: any) => { fill(c, rad(c, 720, 420, 1400, '#e3d4f7', '#b79fdd')); c.fillStyle = lin(c, 0, 860, 0, H, '#c9b3ea', '#a58bd0'); c.fillRect(0, 860, W, 220); c.fillStyle = lin(c, 0, 800, 0, 900, al('#c9b3ea', 0), '#c9b3ea'); c.fillRect(0, 800, W, 100); sh(c, 720, 930, 560, 80, 0.35, '#3a1a5a'); };
const DR = (c: any, t: number) => {
  const X = 720, N = 70, pg = (u: number, i: number) => { const r = mulberry32(i + 3), a = i * 2.4 + u * TAU * 3, R = lerp(620, 40, ss(0, 0.85, u)) * (0.75 + 0.35 * r()), y = lerp(-60 + r() * 160, 470, u ** 1.3); at(c, X + Math.cos(a) * R, y + Math.sin(a) * R * 0.22, a + u * 9, (1 - u * 0.55) * Math.min(1, u * 9, (1 - u) * 9), () => { rr(c, -26, -32, 58, 74, 9, al('#4a2a6a', 0.18)); rr(c, -30, -38, 60, 76, 9, lin(c, -30, -38, 30, 38, '#ffffff', i % 5 === 0 ? '#ffd86b' : '#e9def8')); for (let k = 0; k < 4; k++) rr(c, -19, -24 + k * 14, 38 - (k % 3) * 9, 6, 3, '#b79fdd'); }); };
  for (const s of [-1, 1]) { sh(c, X + s * 330, 944, 70, 16, 0.4, '#3a1a5a'); line(c, [[X + s * 262, 520], [X + s * 330, 930]], '#d98f2a', 34); line(c, [[X + s * 256, 520], [X + s * 324, 926]], '#f2ab2a', 20); circ(c, X + s * 330, 930, 28, '#f2ab2a'); }
  const L = Array.from({length: N}, (_, i) => [fr(t * 2 + mulberry32(i + 90)()), i]); L.filter(([u, i]) => Math.sin(i * 2.4 + u * TAU * 3) < 0).forEach(([u, i]) => pg(u, i));
  ell(c, X, 430, 330, 74, 0, '#5b3a8a'); ell(c, X, 444, 296, 58, 0, '#43276e');
  L.filter(([u, i]) => Math.sin(i * 2.4 + u * TAU * 3) >= 0).forEach(([u, i]) => pg(u, i));
  const wb = 5 * wave(t, 6); clay(c, `M${X - 330} 430 Q${X - 330} 504 ${X} 504 Q${X + 330} 504 ${X + 330} 430 Q${X + 322} 560 ${X + 84 + wb} 690 L${X + 84 + wb} 800 L${X - 84 - wb} 800 L${X - 84 - wb} 690 Q${X - 322} 560 ${X - 330} 430Z`, '#ffc93f', X - 330, X + 330); c.beginPath(); c.ellipse(X, 430, 338, 80, 0, 0, TAU); paint(c, null, '#ffe08a', 24); ell(c, X - 200, 540, 26, 52, 0.7, al('#ffffff', 0.5)); rr(c, X - 104, 786, 208, 40, 20, '#f2ab2a');
  // kad bercahaya keluar
  for (let i = 0; i < 2; i++) { const u = fr(t * 2 + i / 2), d = ss(0, 0.25, u), m = ss(0.25, 0.95, u), x = X + m * 900, y = lerp(800, 900, d) - 60 * Math.sin(m * Math.PI), s = Math.min(1, u * 8, (1 - u) * 10); glow(c, x, y, 190 * s, '#fff2a8', 0.95); sh(c, x, 950, 110 * s, 20, 0.3, '#3a1a5a'); at(c, x, y, 0.1 * Math.sin(m * 7), s, () => { rr(c, -84, -56, 168, 112, 22, lin(c, -84, -56, 84, 56, '#ffffff', '#ffeaa0')); rr(c, -56, -26, 112, 16, 8, '#8f5fd0'); rr(c, -56, 6, 74, 16, 8, '#c9a8f0'); poly(c, star(56, 14, 5, 20, 9, -Math.PI / 2), '#ffb52a'); }); }
};
export const Z0430SummaryFunnel: React.FC = () => <Scene bg={BG} draw={DR} />;
