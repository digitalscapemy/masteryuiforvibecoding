import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const ss = (a: number, b: number, x: number) => { const k = clamp((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const al = (h: string, a: number) => `rgba(${RGB(h).join(',')},${clamp(a)})`;
const stops = (g: any, s: any[]) => { s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const lin = (c: any, x0: number, y0: number, x1: number, y1: number, ...s: any[]) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
const rad = (c: any, x: number, y: number, r: number, ...s: any[]) => stops(c.createRadialGradient(x, y, 0, x, y, r), s);
const fill = (c: any, f: any) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const paint = (c: any, f?: any, s?: any, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const line = (c: any, p: any[], s: any, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); paint(c, null, s, w); };
const rr = (c: any, x: number, y: number, w: number, h: number, r: number, f?: any, s?: any, lw?: number) => { c.beginPath(); c.roundRect(x, y, w, h, r); paint(c, f, s, lw); };
const at = (c: any, x: number, y: number, r: number, s: any, fn: () => void) => { c.save(); c.translate(x, y); if (r) c.rotate(r); if (Array.isArray(s)) c.scale(s[0], s[1]); else if (s !== 1) c.scale(s, s); fn(); c.restore(); };
const sh = (c: any, x: number, y: number, rx: number, ry: number, a = 0.35, h = '#000000') => at(c, x, y, 0, [1, ry / rx], () => { c.fillStyle = rad(c, 0, 0, rx, al(h, a), [0.5, al(h, a * 0.6)], al(h, 0)); c.fillRect(-rx, -rx, rx * 2, rx * 2); });
const grain = (c: any, n: number, h: string, a: number, z = 1.4, seed = 7) => { const r = mulberry32(seed); for (let i = 0; i < n; i++) { c.fillStyle = al(h, a * r()); c.fillRect(r() * W, r() * H, z * (0.5 + r()), z * (0.5 + r())); } };
const drop = (c: any, a = 0.35, b = 18, x = 6, y = 10, h = '#000000') => { c.shadowColor = al(h, a); c.shadowBlur = b * 2; c.shadowOffsetX = x * 2; c.shadowOffsetY = y * 2; };
const undrop = (c: any) => { c.shadowColor = 'transparent'; c.shadowBlur = 0; c.shadowOffsetX = 0; c.shadowOffsetY = 0; };
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** magnet melukis bentuk dengan serbuk besi; magnet bergerak, duri serbuk bangun. Teknik: serbuk besi. */
const SHP = [(u: number) => { const a = u * TAU, r = 1 + 0.32 * Math.cos(5 * a); return [Math.cos(a) * r, Math.sin(a) * r]; }, (u: number) => { const a = u * TAU; return [1.25 * Math.sin(a), 0.9 * Math.sin(2 * a)]; }, (u: number) => { const a = u * TAU; return [Math.sin(a) ** 3 * 1.15, -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) / 15]; }];
const BG = (c: any) => { fill(c, lin(c, 0, 0, W, H, '#f7f7f5', '#dcdedd')); drop(c, 0.25, 30, 0, 14); rr(c, 90, 80, 1180, 920, 40, '#fdfdfb'); undrop(c); rr(c, 90, 80, 1180, 920, 40, null, '#c8403a', 16); rr(c, 112, 102, 1136, 876, 26, null, '#e9e4dd', 4); grain(c, 1600, '#3a3d42', 0.25, 2.4); };
const DR = (c: any, t0: number) => {
  const t = fr(t0 + 0.2);
  const X = 680, Y = 540, S = 270, k = Math.floor(fr(t) * 3), u = fr(t * 3), dr = ss(0.03, 0.72, u), er = ss(0.84, 0.99, u), f = SHP[k], M = f(dr), mx = X + M[0] * S, my = Y + M[1] * S;
  const N = 1500; for (let i = 0; i < N; i++) { const r = mulberry32(i + 5), q = r() * 1.0; if (q > dr) { if (i % 3) continue; } const p = f(q), sp = (r() + r() - 1) * 26, sq = (r() + r() - 1) * 26; let x = X + p[0] * S + sp, y = Y + p[1] * S + sq; const on = q <= dr; if (!on) { x = 140 + r() * 1080; y = 820 + r() * 140; if (r() > 0.4) continue; } y += er * er * (940 + r() * 30 - y) * (on ? 1 : 0); const a0 = on ? Math.atan2(f(q + 0.004)[1] - p[1], f(q + 0.004)[0] - p[0]) + (r() - 0.5) * 1.3 : r() * 3, d = Math.hypot(x - mx, y - my), nr = er > 0 || dr === 0 ? 0 : Math.exp(-d / 62), a = lerp(a0, Math.atan2(y - my, x - mx), nr), L = 7 + r() * 9 + nr * 16; line(c, [[x - Math.cos(a) * L * 0.5 + 2, y - Math.sin(a) * L * 0.5 + 3], [x + Math.cos(a) * L * 0.5 + 2, y + Math.sin(a) * L * 0.5 + 3]], 'rgba(60,64,70,0.22)', 2.6); line(c, [[x - Math.cos(a) * L * 0.5, y - Math.sin(a) * L * 0.5], [x + Math.cos(a) * L * 0.5, y + Math.sin(a) * L * 0.5]], i % 5 ? '#34373d' : '#7b828c', 2.4); }
  // pena magnet: datang dari kanan, pulang ke kanan
  const inn = ss(0, 0.03, u) * (1 - ss(0.74, 0.84, u)), px = lerp(1480, mx, inn), py = lerp(640, my, inn); sh(c, px + 40, py + 60, 130, 50, 0.25); at(c, px, py, -0.62, 1, () => { rr(c, 0, -30, 70, 60, 8, lin(c, 0, -30, 0, 30, '#f2f4f6', '#9aa1a9', '#5f666e')); rr(c, 62, -44, 420, 88, 30, lin(c, 0, -44, 0, 44, '#f0625a', '#c8403a', '#8a2422')); rr(c, 92, -28, 360, 14, 7, al('#ffffff', 0.35)); rr(c, 420, -44, 26, 88, 4, '#f4efe6'); });
};
export const Z0442FilingsSketch: React.FC = () => <Scene bg={BG} draw={DR} />;
