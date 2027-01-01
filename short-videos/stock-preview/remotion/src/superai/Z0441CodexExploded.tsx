import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, pulse, useT, wave} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
const mix = (a: string, b: string, k: number) => { const p = RGB(a), q = RGB(b), j = clamp(k); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * j).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${RGB(h).join(',')},${clamp(a)})`;
const stops = (g: any, s: any[]) => { s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const rad = (c: any, x: number, y: number, r: number, ...s: any[]) => stops(c.createRadialGradient(x, y, 0, x, y, r), s);
const fill = (c: any, f: any) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const paint = (c: any, f?: any, s?: any, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const poly = (c: any, p: any[], f?: any, s?: any, w?: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); paint(c, f, s, w); };
const line = (c: any, p: any[], s: any, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); paint(c, null, s, w); };
const circ = (c: any, x: number, y: number, r: number, f?: any, s?: any, w?: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); paint(c, f, s, w); };
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const at = (c: any, x: number, y: number, r: number, s: any, fn: () => void) => { c.save(); c.translate(x, y); if (r) c.rotate(r); if (Array.isArray(s)) c.scale(s[0], s[1]); else if (s !== 1) c.scale(s, s); fn(); c.restore(); };
const sh = (c: any, x: number, y: number, rx: number, ry: number, a = 0.35, h = '#000000') => at(c, x, y, 0, [1, ry / rx], () => { c.fillStyle = rad(c, 0, 0, rx, al(h, a), [0.5, al(h, a * 0.6)], al(h, 0)); c.fillRect(-rx, -rx, rx * 2, rx * 2); });
const iso = (s: number, ox: number, oy: number) => (x: number, y: number, z = 0) => [ox + (x - y) * s * 0.866, oy + (x + y) * s * 0.5 - z * s];
const box = (c: any, I: any, x: number, y: number, z: number, w: number, d: number, h: number, k: string, e?: string) => { const a = x + w, b = y + d, t = z + h; poly(c, [I(x, b, z), I(a, b, z), I(a, b, t), I(x, b, t)], mix(k, '#0a0820', 0.2), e, 1); poly(c, [I(a, y, z), I(a, b, z), I(a, b, t), I(a, y, t)], mix(k, '#0a0820', 0.42), e, 1); poly(c, [I(x, y, t), I(a, y, t), I(a, b, t), I(x, b, t)], mix(k, '#ffffff', 0.12), e, 1); };
const kf = (t: number, k: number[][]) => { const x = fr(t); let i = k.length - 1; for (let j = 0; j < k.length; j++) if (x >= k[j][0]) i = j; if (x < k[0][0]) i = k.length - 1; const a = k[i], b = k[(i + 1) % k.length], s = fr(b[0] - a[0]) || 1, u = fr(x - a[0]) / s; return a[1] + (b[1] - a[1]) * u * u * (3 - 2 * u); };
const along = (p: any[], k: number) => { let L = 0; const s: number[] = []; for (let i = 1; i < p.length; i++) { L += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); s.push(L); } const d = clamp(k) * L; let i = s.findIndex((v) => v >= d); if (i < 0) i = s.length - 1; const a = p[i], b = p[i + 1], q = s[i] - (i ? s[i - 1] : 0), u = q ? (d - (i ? s[i - 1] : 0)) / q : 0; return [lerp(a[0], b[0], u), lerp(a[1], b[1], u), Math.atan2(b[1] - a[1], b[0] - a[0])]; };
const star = (x: number, y: number, n: number, R: number, q: number, a = 0) => Array.from({length: n * 2}, (_, i) => { const r = i % 2 ? q : R, u = a + (i * Math.PI) / n; return [x + Math.cos(u) * r, y + Math.sin(u) * r]; });
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** buku diurai: kulit, tulang, halaman, cip; lapisan berpisah dan bercantum. Teknik: exploded view. */
const LY = [['cover', '#2347c5'], ['end', '#e9edf8'], ['pages', '#ffffff'], ['chip', '#e8eefc'], ['pages', '#ffffff'], ['core', '#d98a4a'], ['pages', '#ffffff'], ['cover', '#2347c5']] as any[];
const BG = (c: any) => { fill(c, rad(c, 820, 480, 1300, '#ffffff', '#dfe5f1')); sh(c, 800, 960, 560, 110, 0.28, '#1a2a5a'); for (let i = 0; i < 6; i++) line(c, [[1330, 300 + i * 90], [1330 + 60, 300 + i * 90]], al('#2347c5', 0.0), 2); };
const DR = (c: any, t0: number) => {
  const t = fr(t0 + 0.35);
  const op = kf(t, [[0, 0.06], [0.3, 1], [0.62, 1], [0.92, 0.06]]), I = iso(66, 800, 560), n = LY.length, hT = [0.16, 0.05, 0.34, 0.12, 0.34, 0.14, 0.34, 0.16]; let z = -1.1 - op * 2.2;
  const Z: number[] = []; hT.forEach((h) => { Z.push(z); z += h + 0.02 + op * 0.66; });
  for (const [x, y] of [[-3, -2.1], [3, -2.1], [3, 2.1], [-3, 2.1]]) { c.setLineDash([6, 10]); line(c, [I(x, y, Z[0]), I(x, y, Z[n - 1])], al('#2347c5', 0.55 * op), 2.5); c.setLineDash([]); }
  LY.forEach(([k, h], i) => { const zz = Z[i] + 0.03 * wave(t, 2, i * 0.13) * op, T = hT[i], m = k === 'cover' ? 0.16 : 0, g = pulse(t * 2, i / n * 0.8, 0.12);
    const s = [I(-3 - m, 2.1 + m, zz - 0.05), I(3 + m, 2.1 + m, zz - 0.05), I(3 + m, -2.1 - m, zz - 0.05), I(-3 - m, -2.1 - m, zz - 0.05)]; if (i) poly(c, s.map((p) => [p[0], p[1] + 34 * op]), al('#1a2a5a', 0.12 * op)); box(c, I, -3 - m, -2.1 - m, zz, 6 + 2 * m, 4.2 + 2 * m, T, h); const tp = (x: number, y: number) => I(x, y, zz + T);
    if (k === 'pages') { for (let q = 1; q < 7; q++) { const e = zz + (T * q) / 7; line(c, [I(-3, 2.1, e), I(3, 2.1, e), I(3, -2.1, e)], al('#8fa0cc', 0.6), 1.4); } for (const sd of [-1, 1]) for (let q = 0; q < 7; q++) { const x0 = sd < 0 ? -2.6 : 0.4; line(c, [tp(x0, -1.6 + q * 0.52), tp(x0 + 2.2 - ((q * 3 + i) % 4) * 0.35, -1.6 + q * 0.52)], al('#2347c5', 0.25 + 0.6 * g), 5); } line(c, [tp(0, -2.1), tp(0, 2.1)], '#c6d0ea', 3); }
    if (k === 'chip') { for (let q = 0; q < 9; q++) { const y = -1.7 + q * 0.42, p = [tp(-2.8, y), tp(-1.3, y), tp(-0.9, y * 0.45)], p2 = [tp(2.8, y), tp(1.3, y), tp(0.9, y * 0.45)]; for (const P of [p, p2]) { line(c, P, '#d98a4a', 4); circ(c, P[0][0], P[0][1], 6, '#d98a4a'); const a = along(P, fr(t * 3 + q / 9)); circ(c, a[0], a[1], 6, '#2347c5'); } } box(c, I, -0.9, -0.9, zz + T, 1.8, 1.8, 0.14, '#1b2550'); poly(c, [[-0.5, -0.5], [0.5, -0.5], [0.5, 0.5], [-0.5, 0.5]].map(([x, y]) => I(x, y, zz + T + 0.14)), mix('#2347c5', '#9fe0ff', 0.5 + 0.5 * wave(t, 4))); }
    if (k === 'core') for (let q = 0; q < 5; q++) { const r = 0.35 + q * 0.33, p: any[] = []; for (let a = 0; a <= 40; a++) p.push(tp(Math.cos((a / 40) * TAU) * r * 1.35, Math.sin((a / 40) * TAU) * r)); line(c, p, mix('#8a4a1a', '#ffe0a8', pulse(t * 3, q / 5, 0.2)), 5); }
    if (k === 'cover' && i) { const q = [[-2.5, -1.6], [2.5, -1.6], [2.5, 1.6], [-2.5, 1.6]].map(([x, y]) => tp(x, y)); poly(c, q, null, '#f0b070', 5); poly(c, star(0, 0, 8, 1, 0.55).map(([x, y]) => tp(x, y)), '#f0b070'); } });
};
export const Z0441CodexExploded: React.FC = () => <Scene bg={BG} draw={DR} />;
