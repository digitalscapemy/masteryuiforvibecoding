import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, pulse, useT, wave} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const al = (h: string, a: number) => `rgba(${RGB(h).join(',')},${clamp(a)})`;
const fill = (c: any, f: any) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const paint = (c: any, f?: any, s?: any, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const poly = (c: any, p: any[], f?: any, s?: any, w?: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); paint(c, f, s, w); };
const line = (c: any, p: any[], s: any, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); paint(c, null, s, w); };
const circ = (c: any, x: number, y: number, r: number, f?: any, s?: any, w?: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); paint(c, f, s, w); };
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const path = (c: any, d: string, f?: any, s?: any, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const at = (c: any, x: number, y: number, r: number, s: any, fn: () => void) => { c.save(); c.translate(x, y); if (r) c.rotate(r); if (Array.isArray(s)) c.scale(s[0], s[1]); else if (s !== 1) c.scale(s, s); fn(); c.restore(); };
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** ikan kecil membentuk ikan besar; kawanan berenang, bentuk beralun. Teknik: linocut. */
const FS = (() => { const o: any[] = [], r = mulberry32(6); const ins = (x: number, y: number) => { const b = Math.abs(y) < 0.44 * Math.pow(Math.max(0, 1 - ((x - 0.12) / 0.88) ** 2), 0.6) && x > -0.62, t2 = x <= -0.5 && x > -1.15 && Math.abs(y) < 0.1 + (-0.5 - x) * 0.62 && Math.abs(y) > (-0.86 - x) * 0.9, f = x > -0.2 && x < 0.3 && y < -0.3 && y > -0.62 + Math.abs(x - 0.0) * 0.5; return b || t2 || f; }; for (let y = -0.66; y < 0.66; y += 0.068) for (let x = -1.15; x < 1.02; x += 0.098) { const X = x + (Math.round(y / 0.068) % 2 ? 0.049 : 0) + (r() - 0.5) * 0.016, Y = y + (r() - 0.5) * 0.014; if (ins(X, Y) && Math.hypot(X - 0.66, Y + 0.1) > 0.085) o.push([X, Y, r(), r()]); } return o; })();
const BG = (c: any) => { fill(c, '#1f5a9a'); const r = mulberry32(2); for (let i = 0; i < 420; i++) { const x = r() * W, y = r() * H, l = 40 + r() * 120; path(c, `M${x} ${y} q${l / 2} ${-6 - r() * 8} ${l} 0`, null, al(y > 760 ? '#0f3a70' : '#4a8ac8', 0.5), 2 + r() * 4); } for (let i = 0; i < 9; i++) poly(c, [[300 + i * 190, 0], [360 + i * 190, 0], [160 + i * 190, 700], [70 + i * 190, 700]], al('#8ac0e8', 0.1)); path(c, `M0 ${H} L0 930 Q200 880 420 940 T900 930 T1400 950 T1920 910 L1920 ${H}Z`, '#0c2a52'); for (let i = 0; i < 80; i++) line(c, [[i * 25, 960 + r() * 90], [i * 25 + 30, 956 + r() * 90]], '#2f6aa8', 3); };
const DR = (c: any, t: number) => {
  for (let i = 0; i < 12; i++) { const r = mulberry32(i + 3), x = 60 + i * 165, h = 120 + r() * 150; for (let q = 0; q < 3; q++) { const X = x + q * 26, pts = Array.from({length: 7}, (_, m) => [X + Math.sin(m * 0.8 + TAU * t * 2 + i) * 5 * m, 990 - (h * m) / 6 * (1 - q * 0.16)]); line(c, pts, '#0c2a52', 17 - q * 3); } } const S = 620, X0 = 980 + 22 * wave(t, 1), Y0 = 540 + 18 * wave(t, 1, 0.25); const sw = (x: number) => 46 * (0.35 + Math.max(0, 0.6 - x) * 0.6) * Math.sin(TAU * t * 2 + x * 3.2);
  FS.forEach(([x, y, a, b], i) => { const Y = Y0 + y * S + sw(x) + 3 * Math.sin(TAU * (t * 6 + a)), X = X0 + x * S + 5 * Math.sin(TAU * (t * 3 + b)), an = (46 * (0.35 + Math.max(0, 0.6 - x) * 0.6) * Math.cos(TAU * t * 2 + x * 3.2) * 3.2) / S, rd = pulse(t * 2, fr((1 - x) / 2.3), 0.1), K = a > 0.86 ? '#e8402f' : '#ffffff', fl = 7 * Math.sin(TAU * (t * 12 + b)); at(c, X, Y, an, 1.36 + rd * 0.26, () => { path(c, `M31 0 Q10 -17 -14 -3 L-32 ${-13 + fl} L-27 0 L-32 ${13 + fl} L-14 3 Q10 17 31 0Z`, K, '#0c2a52', 3.5); circ(c, 18, -3, 3.4, '#0c2a52'); line(c, [[6, -8], [3, 0], [6, 8]], '#0c2a52', 2.5); line(c, [[-4, -5], [-6, 0], [-4, 5]], '#0c2a52', 2); }); void i; }); const ex = X0 + 0.66 * S, ey = Y0 - 0.1 * S + sw(0.66); at(c, ex, ey, 0, 1, () => { circ(c, 0, 0, 42, '#0c2a52'); circ(c, 0, 0, 31, '#ffffff'); circ(c, 7, 0, 18, '#e8402f'); circ(c, 9, 0, 8, '#0c2a52'); for (let i = 0; i < 3; i++) { const u = fr(t * 4 + i / 3); circ(c, 0, 0, 42 + u * 46, null, al('#ffffff', 0.8 * (1 - u)), 4); } });
  for (let i = 0; i < 16; i++) { const r = mulberry32(i + 77), u = fr(t * (1 + (i % 2)) + r()), x = r() * W + 18 * Math.sin(u * 14); circ(c, x, 1000 - u * 1060, 6 + r() * 12, null, '#ffffff', 4); }
};
export const Z0567SchoolAsOne: React.FC = () => <Scene bg={BG} draw={DR} />;
