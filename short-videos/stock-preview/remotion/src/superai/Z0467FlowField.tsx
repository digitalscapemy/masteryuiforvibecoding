import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, useT, wave} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = clamp((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const mix = (a: string, b: string, k: number) => { const p = RGB(a), q = RGB(b), j = clamp(k); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * j).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${RGB(h).join(',')},${clamp(a)})`;
const stops = (g: any, s: any[]) => { s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const rad = (c: any, x: number, y: number, r: number, ...s: any[]) => stops(c.createRadialGradient(x, y, 0, x, y, r), s);
const fill = (c: any, f: any) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const paint = (c: any, f?: any, s?: any, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const poly = (c: any, p: any[], f?: any, s?: any, w?: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); paint(c, f, s, w); };
const line = (c: any, p: any[], s: any, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); paint(c, null, s, w); };
const path = (c: any, d: string, f?: any, s?: any, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const at = (c: any, x: number, y: number, r: number, s: any, fn: () => void) => { c.save(); c.translate(x, y); if (r) c.rotate(r); if (Array.isArray(s)) c.scale(s[0], s[1]); else if (s !== 1) c.scale(s, s); fn(); c.restore(); };
const sh = (c: any, x: number, y: number, rx: number, ry: number, a = 0.35, h = '#000000') => at(c, x, y, 0, [1, ry / rx], () => { c.fillStyle = rad(c, 0, 0, rx, al(h, a), [0.5, al(h, a * 0.6)], al(h, 0)); c.fillRect(-rx, -rx, rx * 2, rx * 2); });
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** medan anak panah aliran optik mengikuti daun berpusar; anak panah berpusing, daun hanyut. Teknik: medan vektor. */
const V = (x: number, y: number, t: number) => { let u = 0.55, v = 0; for (const [a, b, s, k] of [[620, 420, 1, 0], [1330, 660, -1, 0.3], [1040, 180, -0.55, 0.6]]) { const cx = a + 70 * wave(t, 1, k), cy = b + 50 * wave(t, 1, k + 0.25), dx = x - cx, dy = y - cy, d = Math.hypot(dx, dy) + 1, f = (s * 1.9 * Math.exp(-d / 330) * d) / (d + 80); u += (-dy / d) * f; v += (dx / d) * f; } return [u, v]; };
const BG = (c: any) => { fill(c, '#f7f0df'); for (let i = 0; i <= 32; i++) line(c, [[i * 60, 0], [i * 60, H]], al('#1f6a6a', 0.06), 1.5); for (let i = 0; i <= 18; i++) line(c, [[0, i * 60], [W, i * 60]], al('#1f6a6a', 0.06), 1.5); };
const DR = (c: any, t: number) => {
  for (let j = 0; j < 18; j++) for (let i = 0; i < 32; i++) { const x = 30 + i * 60, y = 30 + j * 60, [u, v] = V(x, y, t), m = Math.hypot(u, v), a = Math.atan2(v, u), L = 15 + Math.min(1.6, m) * 17, k = mix(mix('#a8cfc8', '#1f8a86', m * 0.8), '#c9502a', ss(1.0, 1.75, m)); at(c, x, y, a, 1, () => { line(c, [[-L * 0.6, 0], [L * 0.42, 0]], k, 3 + m * 2.2); poly(c, [[L * 0.8, 0], [L * 0.28, -7 - m * 3], [L * 0.28, 7 + m * 3]], k); }); }
  const LF = [[620, 420, 150, 1, 0], [620, 420, 235, 1, 0.42], [620, 420, 90, 2, 0.7], [1330, 660, 130, -1, 0.1], [1330, 660, 215, -1, 0.55], [1330, 660, 75, -2, 0.3], [1040, 180, 100, -1, 0.8]] as any[]; LF.forEach(([a, b, R, s, p], i) => { const P = (q: number) => { const T = t - q, e = TAU * (T * s + p), cx = a + 70 * wave(T, 1, [0, 0, 0, 0.3, 0.3, 0.3, 0.6][i]), cy = b + 50 * wave(T, 1, [0, 0, 0, 0.3, 0.3, 0.3, 0.6][i] + 0.25), rr_ = R * (1 + 0.12 * Math.sin(e * 2)); return [cx + Math.cos(e) * rr_, cy + Math.sin(e) * rr_]; }; for (let q = 14; q > 0; q--) line(c, [P(q * 0.009), P((q - 1) * 0.009)], al('#c9502a', 0.5 * (1 - q / 14)), 7 * (1 - q / 15)); const m = P(0), n = P(0.004), an = Math.atan2(m[1] - n[1], m[0] - n[0]) + 0.5 * wave(t, 3, p); sh(c, m[0] + 8, m[1] + 16, 52, 24, 0.25); at(c, m[0], m[1], an, [1, 0.72 + 0.28 * wave(t, 4, p)], () => { path(c, 'M-44 0 Q-20 -34 24 -22 Q44 -14 62 0 Q44 14 24 22 Q-20 34 -44 0Z', ['#d9642a', '#e8a53a', '#b8402a', '#e0862f'][i % 4]); line(c, [[-60, 0], [54, 0]], '#7a2f1a', 3.5); for (let q = -1; q < 3; q++) { line(c, [[q * 16 - 6, 0], [q * 16 + 8, -15]], al('#7a2f1a', 0.7), 2); line(c, [[q * 16 - 6, 0], [q * 16 + 8, 15]], al('#7a2f1a', 0.7), 2); } }); });
};
export const Z0467FlowField: React.FC = () => <Scene bg={BG} draw={DR} />;
