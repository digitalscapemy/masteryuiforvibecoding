import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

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
const grain = (c: any, n: number, h: string, a: number, z = 1.4, seed = 7) => { const r = mulberry32(seed); for (let i = 0; i < n; i++) { c.fillStyle = al(h, a * r()); c.fillRect(r() * W, r() * H, z * (0.5 + r()), z * (0.5 + r())); } };
const bez = (a: any, b: any, e: any, d: any, n = 40) => Array.from({length: n + 1}, (_, i) => { const u = i / n, v = 1 - u; return [0, 1].map((j) => v * v * v * a[j] + 3 * v * v * u * b[j] + 3 * v * u * u * e[j] + u * u * u * d[j]); });
const star = (x: number, y: number, n: number, R: number, q: number, a = 0) => Array.from({length: n * 2}, (_, i) => { const r = i % 2 ? q : R, u = a + (i * Math.PI) / n; return [x + Math.cos(u) * r, y + Math.sin(u) * r]; });
const ngon = (x: number, y: number, n: number, R: number, a = 0) => Array.from({length: n}, (_, i) => [x + Math.cos(a + (i * TAU) / n) * R, y + Math.sin(a + (i * TAU) / n) * R]);
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** dandelion menerbangkan benih simbol; benih lepas dan hanyut. Teknik: line art botani. */
const K = '#2c3a24', GL = '#c9952f';
const sy = (c: any, k: number, s: number) => { if (k === 0) circ(c, 0, 0, s, null, GL, 3); else if (k === 1) poly(c, ngon(0, 0, 3, s * 1.2, -Math.PI / 2), null, GL, 3); else if (k === 2) poly(c, ngon(0, 0, 4, s * 1.2, 0), null, GL, 3); else if (k === 3) { line(c, [[-s, 0], [s, 0]], GL, 3); line(c, [[0, -s], [0, s]], GL, 3); circ(c, 0, 0, s * 0.45, null, GL, 2); } else poly(c, star(0, 0, 5, s * 1.2, s * 0.55), null, GL, 3); };
const seed = (c: any, k: number, a = 1) => { line(c, [[0, 0], [0, -74]], al(K, a), 2.2); for (let i = 0; i < 13; i++) { const q = -Math.PI / 2 + (i - 6) * 0.2, e = [Math.cos(q) * 52, -74 + Math.sin(q) * 46]; path(c, `M0 -74 Q${e[0] * 0.4} ${-74 + (e[1] + 74) * 0.9} ${e[0]} ${e[1]}`, null, al(K, 0.75 * a), 1.3); circ(c, e[0], e[1], 2, al(K, a)); } at(c, 0, 12, 0, 1, () => sy(c, k, 11)); };
const BG = (c: any) => { fill(c, rad(c, 620, 420, 1400, '#fdf8ec', '#efe3c6')); grain(c, 7000, '#8a7a50', 0.14, 2); for (let i = 0; i < 44; i++) { const r = mulberry32(i + 2), x = r() * W, h = 60 + r() * 190; path(c, `M${x} ${H} Q${x + 10} ${H - h * 0.6} ${x + (r() - 0.5) * 120} ${H - h}`, null, al(K, 0.3 + r() * 0.4), 1.5 + r() * 2.5); } };
const DR = (c: any, t: number) => {
  const sw = 16 * wave(t, 1), hx = 560 + sw, hy = 390;
  const St = bez([470, H + 10], [480, 860], [hx - 50, 680], [hx, hy], 40); line(c, St.map((p) => [p[0] - 5, p[1]]), K, 3); line(c, St.map((p) => [p[0] + 5, p[1]]), K, 3); for (let i = 3; i < 40; i += 2) line(c, [[St[i][0] + 4, St[i][1]], [St[i][0] - 1, St[i][1] + 14]], al(K, 0.5), 1.3);
  for (const [s, y, L, a] of [[1, 930, 360, -0.34], [-1, 960, 330, -0.5], [1, 1010, 300, 0.0]]) at(c, 474, y, (a as number) * (s as number) + 0.02 * wave(t, 1, y / 900), [s as number, 1], () => { let d = 'M0 0'; for (let i = 0; i < 6; i++) { const x = ((i + 1) * (L as number)) / 6; d += ` L${x - 34} -${44 - i * 5} L${x} -${22 - i * 3.5}`; } d += ` L${(L as number) + 24} 4`; for (let i = 5; i >= 0; i--) { const x = ((i + 1) * (L as number)) / 6; d += ` L${x} ${20 - i * 2} L${x - 34} ${44 - i * 5}`; } path(c, d + 'Z', al('#a9b87a', 0.3), K, 2.6); line(c, [[0, 0], [(L as number) + 18, 3]], K, 2); });
  // kepala: 60 benih, sebahagian lepas bergilir
  const N = 62; for (let i = 0; i < N; i++) { const r = mulberry32(i + 11), y = 1 - (2 * (i + 0.5)) / N, q = Math.sqrt(1 - y * y), a = i * 2.39996, ax = Math.cos(a) * q, go = i % 4 === 0 && ax > -0.3, dir = Math.atan2(-y * 1, ax) + Math.PI / 2; const depth = Math.sin(a) * q; if (go) continue; at(c, hx, hy, dir, [1, 0.55 + 0.45 * Math.hypot(ax, y)], () => { line(c, [[0, 0], [0, -62]], al(K, 0.25), 1); c.translate(0, -56); seed(c, i % 5, 0.5 + 0.5 * (depth * 0.5 + 0.5)); }); }
  circ(c, hx, hy, 30, '#8a6a34', K, 3); for (let i = 0; i < 16; i++) circ(c, hx + Math.cos(i * 2.4) * i * 1.6, hy + Math.sin(i * 2.4) * i * 1.6, 2.2, K);
  for (let i = 0; i < 18; i++) { const r = mulberry32(i + 200), u = fr(t + i / 18), g = ss(0.02, 0.16, u), a0 = -1.9 + r() * 2.6, x0 = hx + Math.cos(a0) * 60, y0 = hy + Math.sin(a0) * 60, x = lerp(x0, x0 + 1500, u * u * 0.3 + u * 0.7) * g + x0 * (1 - g), y = y0 - 150 * Math.sin(u * 2.4) * (r() + 0.2) + (r() - 0.35) * 520 * u + 24 * Math.sin(TAU * u * 3 + i); at(c, x, y, lerp(a0 + Math.PI / 2, 0.35 + 0.35 * Math.sin(TAU * u * 3 + i), ss(0, 0.2, u)), (0.9 + 0.35 * r()) * ss(0, 0.05, u) * ss(1, 0.93, u), () => seed(c, i % 5)); }
};
export const Z0433DandelionSymbols: React.FC = () => <Scene bg={BG} draw={DR} />;
