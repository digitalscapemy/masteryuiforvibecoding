import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT} from '../lib';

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
const poly = (c: any, p: any[], f?: any, s?: any, w?: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); paint(c, f, s, w); };
const line = (c: any, p: any[], s: any, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); paint(c, null, s, w); };
const circ = (c: any, x: number, y: number, r: number, f?: any, s?: any, w?: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); paint(c, f, s, w); };
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const rr = (c: any, x: number, y: number, w: number, h: number, r: number, f?: any, s?: any, lw?: number) => { c.beginPath(); c.roundRect(x, y, w, h, r); paint(c, f, s, lw); };
const at = (c: any, x: number, y: number, r: number, s: any, fn: () => void) => { c.save(); c.translate(x, y); if (r) c.rotate(r); if (Array.isArray(s)) c.scale(s[0], s[1]); else if (s !== 1) c.scale(s, s); fn(); c.restore(); };
const glow = (c: any, x: number, y: number, r: number, h: string, a = 1) => { c.fillStyle = rad(c, x, y, r, al(h, a), [0.25, al(h, a * 0.5)], [0.55, al(h, a * 0.14)], al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const sh = (c: any, x: number, y: number, rx: number, ry: number, a = 0.35, h = '#000000') => at(c, x, y, 0, [1, ry / rx], () => { c.fillStyle = rad(c, 0, 0, rx, al(h, a), [0.5, al(h, a * 0.6)], al(h, 0)); c.fillRect(-rx, -rx, rx * 2, rx * 2); });
const bez = (a: any, b: any, e: any, d: any, n = 40) => Array.from({length: n + 1}, (_, i) => { const u = i / n, v = 1 - u; return [0, 1].map((j) => v * v * v * a[j] + 3 * v * v * u * b[j] + 3 * v * u * u * e[j] + u * u * u * d[j]); });
const star = (x: number, y: number, n: number, R: number, q: number, a = 0) => Array.from({length: n * 2}, (_, i) => { const r = i % 2 ? q : R, u = a + (i * Math.PI) / n; return [x + Math.cos(u) * r, y + Math.sin(u) * r]; });
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** reben penanda mengalir dari buku gergasi; reben beralun. Teknik: sutera gradient. */
const BG = (c: any) => { fill(c, rad(c, 1350, 620, 1500, '#5b1730', [0.5, '#3a0d22'], '#170510')); };
const rib = (c: any, pts: any[], w: number, a: string, b: string, tw: (u: number) => number) => { const n = pts.length; for (let i = 0; i < n - 1; i++) { const u = i / n, p = pts[i], q = pts[i + 1], an = Math.atan2(q[1] - p[1], q[0] - p[0]) + Math.PI / 2, s = tw(u), s2 = tw((i + 1) / n), A = w * s, D = w * s2, L = 0.5 + 0.5 * s, sp = Math.exp(-(((s - 0.45) / 0.2) ** 2)); const k = mix(mix(s < 0 ? b : a, '#12030a', 0.55 * (1 - Math.abs(L))), '#fff0dc', sp * 0.42); poly(c, [[p[0] + Math.cos(an) * A, p[1] + Math.sin(an) * A], [q[0] + Math.cos(an) * D, q[1] + Math.sin(an) * D], [q[0] - Math.cos(an) * D, q[1] - Math.sin(an) * D], [p[0] - Math.cos(an) * A, p[1] - Math.sin(an) * A]], k, k, 1.5); } };
const DR = (c: any, t: number) => {
  const Y = 850, X = 1330, R3_ = [['#c9304f', '#7a1530', -0.9, 0], ['#e0a94a', '#8f5f18', -0.45, 0.3], ['#e88a9a', '#a04458', 0.0, 0.55], ['#9c1f3e', '#5a0f22', 0.4, 0.8]] as any[];
  glow(c, X, 720, 640, '#ff9a7a', 0.28);
  R3_.forEach(([a, b, o, ph]) => { const q = (o + 0.9) / 1.3, B0 = bez([X + o * 150, 704], [X + o * 190 + 60, 330 - q * 130], [X - 420 + q * 120, 760 - q * 620], [-140, 330 + (1 - q) * 380 - q * 210], 130), p = B0.map((m, i) => { const u = i / 130, k = ss(0, 0.45, u); return [m[0] + 34 * k * Math.sin(u * 6 - TAU * t + ph * 6), m[1] + 62 * k * Math.sin(u * 9 - TAU * t * 2 + ph * 6)]; }); rib(c, p, 54, a, b, (u) => 0.62 + 0.38 * Math.cos(u * 15 - TAU * (t * 2 + ph))); });
  // buku besar tertutup, tepi halaman emas
  sh(c, X, Y + 120, 620, 70, 0.7); poly(c, [[X - 430, Y - 130], [X + 400, Y - 130], [X + 500, Y + 20], [X - 520, Y + 20]], lin(c, 0, Y - 130, 0, Y + 20, '#8f2440', '#5f1229')); poly(c, [[X - 360, Y - 112], [X + 330, Y - 112], [X + 404, Y + 2], [X - 424, Y + 2]], null, '#d9a548', 4); at(c, X - 10, Y - 58, 0, [1, 0.45], () => { poly(c, star(0, 0, 8, 84, 46), null, '#d9a548', 5); circ(c, 0, 0, 30, null, '#d9a548', 5); }); rr(c, X - 520, Y + 20, 1020, 14, 4, '#7a1a34'); c.fillStyle = lin(c, 0, Y + 34, 0, Y + 110, '#f6dfa8', '#c9963f'); c.fillRect(X - 500, Y + 34, 984, 76); for (let i = 0; i < 12; i++) line(c, [[X - 500, Y + 40 + i * 6], [X + 484, Y + 40 + i * 6]], al('#8a5a18', 0.35), 1.5); rr(c, X - 520, Y + 110, 1020, 18, 4, '#5f1229'); rr(c, X - 528, Y + 18, 40, 112, 14, lin(c, X - 528, 0, X - 488, 0, '#5f1229', '#a83250', '#5f1229'));
  R3_.forEach(([a, , o]) => { rr(c, X + o * 150 - 40, Y - 148, 80, 22, 10, mix(a, '#12030a', 0.35)); });
  for (let i = 0; i < 34; i++) { const r = mulberry32(i + 8), u = fr(t + r()), x = X + (r() - 0.6) * 1500, y = 760 - u * 720; circ(c, x + 20 * Math.sin(u * 9 + i), y, 1.5 + r() * 3, al('#ffd99a', 0.8 * Math.sin(u * Math.PI))); }
};
export const Z0440BookmarkRibbons: React.FC = () => <Scene bg={BG} draw={DR} />;
