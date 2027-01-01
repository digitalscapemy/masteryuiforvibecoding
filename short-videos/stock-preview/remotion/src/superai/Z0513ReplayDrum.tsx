import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, useT, wave} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mix = (a: string, b: string, k: number) => { const p = RGB(a), q = RGB(b), j = clamp(k); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * j).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${RGB(h).join(',')},${clamp(a)})`;
const stops = (g: any, s: any[]) => { s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const lin = (c: any, x0: number, y0: number, x1: number, y1: number, ...s: any[]) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
const rad = (c: any, x: number, y: number, r: number, ...s: any[]) => stops(c.createRadialGradient(x, y, 0, x, y, r), s);
const fill = (c: any, f: any) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const paint = (c: any, f?: any, s?: any, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const poly = (c: any, p: any[], f?: any, s?: any, w?: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); paint(c, f, s, w); };
const line = (c: any, p: any[], s: any, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); paint(c, null, s, w); };
const ell = (c: any, x: number, y: number, rx: number, ry: number, a = 0, f?: any, s?: any, w?: number) => { c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), a, 0, TAU); paint(c, f, s, w); };
const rr = (c: any, x: number, y: number, w: number, h: number, r: number, f?: any, s?: any, lw?: number) => { c.beginPath(); c.roundRect(x, y, w, h, r); paint(c, f, s, lw); };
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

/** dram ingatan memaparkan babak bergerak; dram berputar. Teknik: vintaj sepia. */
const SP = ['#3a2616', '#6a4a2c', '#a87c4a', '#d8b47c', '#f4e2ba'], RD = '#a83222';
const BG = (c: any) => { fill(c, rad(c, 960, 420, 1250, '#dcb878', [0.6, '#a87c4a'], '#4a3018')); for (let i = 0; i < 14; i++) { const x = i * 150 - 20; path(c, `M${x} 0 Q${x + 40} 400 ${x - 10} 880 L${x + 80} 880 Q${x + 120} 400 ${x + 80} 0Z`, lin(c, x, 0, x + 90, 0, al('#5a1a12', 0.75), al('#a83222', 0.7), al('#3a0f0a', 0.8))); } c.fillStyle = lin(c, 0, 860, 0, H, '#7a5630', '#3a2616'); c.fillRect(0, 870, W, 210); for (let i = 0; i < 20; i++) line(c, [[0, 874 + i * i * 0.6], [W, 874 + i * i * 0.6]], al('#20120a', 0.3), 3); sh(c, 960, 970, 560, 80, 0.6); for (let i = 0; i < 9; i++) path(c, `M${i * 240 - 120} -10 Q${i * 240} 150 ${i * 240 + 120} -10Z`, '#8a2418', '#5a120c', 4); };
const DR = (c: any, t: number) => {
  const X = 960, Y = 520, N = 24, R = 470, ht = 230, rot = (t * TAU * 4) / 1, E = (a: number, y: number, r = R) => [X + Math.cos(a) * r, Y + y + Math.sin(a) * r * 0.24]; rr(c, X - 26, 700, 52, 210, 8, lin(c, X - 26, 0, X + 26, 0, '#8a6220', '#f0d08a', '#6a4812')); ell(c, X, 920, 210, 40, 0, '#5a3a1c'); ell(c, X, 908, 210, 40, 0, lin(c, X - 210, 0, X + 210, 0, '#8a6220', '#e0b864', '#6a4812'));
  // dinding dalam belakang: gambar kuda/burung berlari
  const fig = (a: number, k: number) => { const at_ = (u: number, v: number) => { const q = a + (u - 0.5) * (TAU / N) * 0.86; const p = E(q, 40 - ht * v * 0.52 + 80 * 0, R - 6); return p; }; const s = Math.sin((k / N) * TAU * 3), co = Math.cos((k / N) * TAU * 3); const L = (p: number[][], w: number) => line(c, p.map(([u, v]) => at_(u, v)), SP[0], w); const B = (u: number, v: number, r: number) => { const p = at_(u, v), q = at_(u + 0.1, v), rx = Math.abs(q[0] - p[0]) * 10 * r + 2; ell(c, p[0], p[1], rx, r * 120, 0, SP[0]); }; void co; B(0.5, 0.5 - 0.06 * s, 0.07); for (const m of [-1, 1]) L([[0.5, 0.52 - 0.06 * s], [0.5 + m * 0.2, 0.56 + 0.16 * s], [0.5 + m * 0.42, 0.5 + 0.36 * s]], 8); };
  const bk: any[] = [], ft: any[] = []; for (let i = 0; i < N; i++) { const a = (i / N) * TAU + rot, m = Math.sin(a); (m < 0 ? bk : ft).push([a, i]); }
  const top = 40 - ht, bot = 40; c.beginPath(); c.ellipse(X, Y + top, R, R * 0.24, 0, Math.PI, TAU); c.lineTo(X + R, Y + bot); c.ellipse(X, Y + bot, R, R * 0.24, 0, 0, Math.PI, false); c.closePath(); ell(c, X, Y + bot, R, R * 0.24, 0, SP[1]); bk.forEach(([a, i]) => { const d = TAU / N / 2; poly(c, [E(a - d, top), E(a + d, top), E(a + d, bot), E(a - d, bot)], mix('#f4e2ba', '#a87c4a', 0.15 + 0.35 * (1 + Math.cos(a)) / 2), SP[2], 2); fig(a, i); }); ell(c, X, Y + bot + 6, 46, 14, 0, '#f0d08a', SP[0], 3);
  // dinding depan bercelah
  ft.forEach(([a]) => { const d = TAU / N / 2, g = 0.15 * d; for (const [p, q] of [[a - d, a - g], [a + g, a + d]]) poly(c, [E(p, top), E(q, top), E(q, top + 120), E(p, top + 120)], mix('#5a1a12', RD, 0.3 + 0.7 * (1 - Math.abs(Math.cos(a - 0.5))))); poly(c, [E(a - d, top + 118), E(a + d, top + 118), E(a + d, bot + 60), E(a - d, bot + 60)], mix('#5a1a12', RD, 0.3 + 0.7 * (1 - Math.abs(Math.cos(a - 0.5))))); const p = E(a, bot + 14); ell(c, p[0], p[1], 20 * Math.abs(Math.sin(a)) + 3, 22, 0, null, '#f0d08a', 4); ell(c, p[0], p[1], 9 * Math.abs(Math.sin(a)) + 1, 10, 0, '#f0d08a'); }); for (const y of [top, bot + 60]) { c.beginPath(); c.ellipse(X, Y + y, R + 3, R * 0.24, 0, 0, Math.PI); paint(c, null, '#f0d08a', 13); } c.beginPath(); c.ellipse(X, Y + top, R + 3, R * 0.24, 0, Math.PI, TAU); paint(c, null, '#c99a4a', 8);
  poly(c, [[700, 0], [1220, 0], [1560, 900], [360, 900]], al('#fff0c0', 0.1 + 0.02 * wave(t, 9)));
};
export const Z0513ReplayDrum: React.FC = () => <Scene bg={BG} draw={DR} />;
