import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const mix = (a: string, b: string, k: number) => { const p = RGB(a), q = RGB(b), j = clamp(k); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * j).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${RGB(h).join(',')},${clamp(a)})`;
const stops = (g: any, s: any[]) => { s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const rad = (c: any, x: number, y: number, r: number, ...s: any[]) => stops(c.createRadialGradient(x, y, 0, x, y, r), s);
const fill = (c: any, f: any) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const paint = (c: any, f?: any, s?: any, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const circ = (c: any, x: number, y: number, r: number, f?: any, s?: any, w?: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); paint(c, f, s, w); };
const ell = (c: any, x: number, y: number, rx: number, ry: number, a = 0, f?: any, s?: any, w?: number) => { c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), a, 0, TAU); paint(c, f, s, w); };
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const rr = (c: any, x: number, y: number, w: number, h: number, r: number, f?: any, s?: any, lw?: number) => { c.beginPath(); c.roundRect(x, y, w, h, r); paint(c, f, s, lw); };
const path = (c: any, d: string, f?: any, s?: any, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const at = (c: any, x: number, y: number, r: number, s: any, fn: () => void) => { c.save(); c.translate(x, y); if (r) c.rotate(r); if (Array.isArray(s)) c.scale(s[0], s[1]); else if (s !== 1) c.scale(s, s); fn(); c.restore(); };
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** robot ular mengikat simpulan bersama; badan meluncur dalam jalinan. Teknik: claymation. */
const KN = (u: number, o: number) => { const a = u * TAU, x = Math.sin(a) + 2 * Math.sin(2 * a), y = Math.cos(a) - 2 * Math.cos(2 * a), z = -Math.sin(3 * a); void o; return [x * 148, y * 140, z]; };
const BG = (c: any) => { fill(c, rad(c, 860, 440, 1300, '#8ad8e8', '#4aa8c8')); for (let i = 0; i < 46; i++) { const r = mulberry32(i); ell(c, r() * W, r() * H, 60 + r() * 120, 30 + r() * 60, r() * 3, al(i % 2 ? '#ffffff' : '#2a88aa', 0.06)); } for (let i = 0; i < 34; i++) { const r = mulberry32(i + 70), x = r() * W, y = r() * H; circ(c, x + 3, y + 5, 11, 'rgba(10,60,90,0.25)'); circ(c, x, y, 11, ['#ffd84a', '#ff8ab0', '#ffffff'][i % 3]); ell(c, x - 3, y - 4, 4, 2.5, -0.5, al('#ffffff', 0.7)); } };
const DR = (c: any, t: number) => {
  // tiga ular mengejar dalam simpulan trefoil; gerak 1/3 * warna berlainan -> satu pusingan penuh
  const KS = [['#4ac86a', '#2a9a4e', '#ffe04a'], ['#ff7aa8', '#d84a80', '#ffffff'], ['#ffcf3a', '#e0982a', '#ff7aa8']], X = 960, Y = 560, N = 64, seg: any[] = []; for (let s = 0; s < 3; s++) { const L = 0.31; for (let i = 0; i < N; i++) { const v = i / (N - 1), u = fr(t + s / 3 - v * L + 1), p = KN(u, 0), q = KN(u + 0.004, 0), a = Math.atan2(q[1] - p[1], q[0] - p[0]), R = 47 * (v < 0.06 ? 0.9 + v * 1.6 : v > 0.6 ? Math.max(0.16, 1 - ((v - 0.6) / 0.4) ** 1.5 * 0.9) : 1) * (1 + 0.035 * Math.sin(v * 46 - TAU * t * 6)); seg.push({x: X + p[0], y: Y + p[1], z: p[2], R, a, v, s, i}); } } seg.forEach((g) => ell(c, g.x + 14 + g.z * 7, g.y + 24 + g.z * 10, g.R * 1.02, g.R * 0.95, 0, 'rgba(10,60,90,0.13)')); for (const ly of [0, 1]) { const D = seg.filter((g) => (g.z > 0 ? 1 : 0) === ly).sort((m, n) => n.i - m.i); D.forEach((g) => { if (ly && Math.abs(g.z) < 0.22) return; ly && circ(c, g.x + 5, g.y + 12, g.R, al('#0a3c5a', 0.06)); circ(c, g.x, g.y, g.R, KS[g.s][1]); }); D.forEach((g) => circ(c, g.x - g.R * 0.08, g.y - g.R * 0.11, g.R * 0.85, KS[g.s][0])); D.forEach((g) => circ(c, g.x - g.R * 0.25, g.y - g.R * 0.36, g.R * 0.3, mix(KS[g.s][0], '#ffffff', 0.28))); D.forEach((g) => { const K = KS[g.s]; if (g.i % 6 === 3 && g.v < 0.9) { circ(c, g.x, g.y, g.R * 0.42, K[2]); circ(c, g.x - 3, g.y - 4, g.R * 0.24, al('#ffffff', 0.4)); } if (g.i === 0) at(c, g.x, g.y, g.a, 1, () => { const tg = Math.max(0, wave(t, 6, g.s / 3)); path(c, `M50 0 L${62 + 30 * tg} 0 M${62 + 30 * tg} 0 l14 -9 M${62 + 30 * tg} 0 l14 9`, null, '#e8304a', 6); ell(c, 10, 0, 60, 49, 0, mix(K[1], K[0], 0.25)); ell(c, 8, -3, 53, 42, 0, K[0]); for (const q of [-1, 1]) { circ(c, 22, q * 27, 17, '#ffffff'); circ(c, 27, q * 27, 9, '#2a2030'); circ(c, 30, q * 27 - 3, 3, '#ffffff'); circ(c, 54, q * 9, 3, K[1]); } rr(c, -24, -9, 26, 18, 6, '#8a98a8'); circ(c, -11, 0, 5, mix('#4af0a0', '#ffffff', 0.5 + 0.5 * wave(t, 6, g.s / 3))); }); }); }
};
export const Z0593SnakeKnotters: React.FC = () => <Scene bg={BG} draw={DR} />;
