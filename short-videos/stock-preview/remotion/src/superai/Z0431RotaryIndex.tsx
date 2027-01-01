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

/** indeks kad berputar; kad berselak mengelilingi gandar. Teknik: fotorealistik gradient. */
const CO = ['#d8402f', '#f3e7cd', '#f3e7cd', '#2f6f8f', '#f3e7cd', '#f3e7cd', '#e9a52f', '#f3e7cd'];
const BG = (c: any) => { fill(c, lin(c, 0, 0, W, H, '#f1e6d6', [0.6, '#d9c4ab'], '#b89a7c')); c.fillStyle = lin(c, 0, 790, 0, H, '#8d6748', '#5e4029'); c.fillRect(0, 800, W, 280); for (let i = 0; i < 30; i++) { const r = mulberry32(i); line(c, [[0, 806 + r() * 270], [W, 806 + r() * 270]], al('#3a2414', 0.12), 2); } sh(c, 1240, 925, 560, 80, 0.55); };
const DR = (c: any, t: number) => {
  const X = 1240, Y = 500, N = 40, turn = t * 8 + 0.0, st = Math.floor(turn) + ss(0.15, 0.85, fr(turn)), A = (st / N) * TAU * 5;
  // kaki krom
  for (const s of [-1, 1]) { path(c, `M${X + s * 330} ${Y} L${X + s * 420} 900 L${X + s * 372} 900 L${X + s * 306} ${Y}Z`, lin(c, X + s * 420, 0, X + s * 306, 0, '#6d737c', '#f4f7fa', '#8b929c')); } rr(c, X - 450, 888, 900, 34, 17, lin(c, 0, 888, 0, 922, '#f4f7fa', '#8b929c', '#4f555e'));
  const F: any[] = []; for (let i = 0; i < N; i++) { const a = (i / N) * TAU + A; F.push([a, i]); }
  const pr = (a: number, r: number, x: number) => { const y = Math.sin(a) * r, z = Math.cos(a) * r, k = 1500 / (1500 - z); return [X + x * k, Y - y * k + 30, k]; };
  F.map(([a, i]) => [Math.cos(a), a, i]).sort((m, n) => m[0] - n[0]).forEach(([z, a, i]: any) => {
    const k = CO[i % 8], w = 235, L = clamp(0.62 + 0.4 * Math.sin(a) + 0.18 * z), p = [pr(a, 70, -w), pr(a, 70, w), pr(a, 330, w), pr(a, 330, w - 20), pr(a, 348, w - 30), pr(a, 348, -w + 30), pr(a, 330, -w)], tab = i % 8 === 0 || i % 8 === 3 || i % 8 === 6, tx = [-150, 0, 0, 30, 0, 0, 150, 0][i % 8];
    if (tab) poly(c, [pr(a, 340, tx - 56), pr(a, 388, tx - 46), pr(a, 388, tx + 46), pr(a, 340, tx + 56)], mix('#3a2a20', k, L)); poly(c, p, mix('#4a382b', k, L), al('#3a2a20', 0.5), 1.5);
    if (z > 0) for (let q = 0; q < 4; q++) { const r0 = 300 - q * 46; line(c, [pr(a, r0, -w + 34), pr(a, r0, [150, 40, 110, -40][(q + i) % 4])], al(k === '#f3e7cd' ? '#6a5a4c' : '#ffffff', 0.7 * z), 7 * Math.abs(z) + 1); }
  });
  for (const s of [-1, 1]) { at(c, X + s * 318, Y + 30, A, 1, () => { circ(c, 0, 0, 96, rad(c, -20, -24, 110, '#ffffff', '#aab1ba', '#5c626b')); circ(c, 0, 0, 96, null, '#4f555e', 3); for (let i = 0; i < 24; i++) line(c, [[Math.cos((i * TAU) / 24) * 82, Math.sin((i * TAU) / 24) * 82], [Math.cos((i * TAU) / 24) * 95, Math.sin((i * TAU) / 24) * 95]], '#4f555e', 4); circ(c, 0, 0, 40, '#c43a2b'); circ(c, -10, -12, 14, al('#ffffff', 0.45)); rr(c, -5, -72, 10, 26, 4, '#c43a2b'); }); }
};
export const Z0431RotaryIndex: React.FC = () => <Scene bg={BG} draw={DR} />;
