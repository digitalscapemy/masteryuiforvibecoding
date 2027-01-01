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
const lin = (c: any, x0: number, y0: number, x1: number, y1: number, ...s: any[]) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
const rad = (c: any, x: number, y: number, r: number, ...s: any[]) => stops(c.createRadialGradient(x, y, 0, x, y, r), s);
const fill = (c: any, f: any) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const paint = (c: any, f?: any, s?: any, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const line = (c: any, p: any[], s: any, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); paint(c, null, s, w); };
const circ = (c: any, x: number, y: number, r: number, f?: any, s?: any, w?: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); paint(c, f, s, w); };
const ell = (c: any, x: number, y: number, rx: number, ry: number, a = 0, f?: any, s?: any, w?: number) => { c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), a, 0, TAU); paint(c, f, s, w); };
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const rr = (c: any, x: number, y: number, w: number, h: number, r: number, f?: any, s?: any, lw?: number) => { c.beginPath(); c.roundRect(x, y, w, h, r); paint(c, f, s, lw); };
const path = (c: any, d: string, f?: any, s?: any, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const at = (c: any, x: number, y: number, r: number, s: any, fn: () => void) => { c.save(); c.translate(x, y); if (r) c.rotate(r); if (Array.isArray(s)) c.scale(s[0], s[1]); else if (s !== 1) c.scale(s, s); fn(); c.restore(); };
const glow = (c: any, x: number, y: number, r: number, h: string, a = 1) => { c.fillStyle = rad(c, x, y, r, al(h, a), [0.25, al(h, a * 0.5)], [0.55, al(h, a * 0.14)], al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const sh = (c: any, x: number, y: number, rx: number, ry: number, a = 0.35, h = '#000000') => at(c, x, y, 0, [1, ry / rx], () => { c.fillStyle = rad(c, 0, 0, rx, al(h, a), [0.5, al(h, a * 0.6)], al(h, 0)); c.fillRect(-rx, -rx, rx * 2, rx * 2); });
const smooth = (c: any, p: any[], f?: any, s?: any, w?: number, closed = true) => { const n = p.length, m = (i: number) => { const a = p[i % n], b = p[(i + 1) % n]; return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; }; c.beginPath(); if (closed) { c.moveTo(...m(0)); for (let i = 1; i <= n; i++) { const e = m(i); c.quadraticCurveTo(p[i % n][0], p[i % n][1], e[0], e[1]); } c.closePath(); } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) { const e = i === n - 2 ? p[n - 1] : m(i); c.quadraticCurveTo(p[i][0], p[i][1], e[0], e[1]); } } paint(c, f, s, w); };
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** lapisan dari garis ke rama-rama lengkap; lapisan bernafas, cahaya menembusi. Teknik: exploded view. */
const WG = (s: number, k: number) => k === 0 ? [[0, -20], [60, -130], [190, -190], [250, -130], [220, -30], [120, 20], [0, 10]].map(([x, y]) => [x * s, y]) : [[0, 10], [110, 24], [190, 70], [180, 150], [110, 180], [40, 110]].map(([x, y]) => [x * s, y]);
const BG = (c: any) => { fill(c, rad(c, 1150, 520, 1300, '#ffffff', '#dbe4f2')); sh(c, 1100, 950, 700, 90, 0.2, '#1a2a5a'); };
const DR = (c: any, t: number) => {
  const br = 0.5 + 0.5 * wave(t, 1), fl = 0.82 + 0.18 * wave(t, 2), N = 5; for (let L = N - 1; L >= 0; L--) { const i = N - 1 - L, x = 560 + i * (205 + 50 * br), y = 500 - i * 8 + 8 * wave(t, 1, i * 0.12), P = (a: number, b: number) => [x + a * 0.62, y + b * 1.15 - a * 0.3]; void P; }
  for (let i = 0; i < N; i++) { const x = 520 + i * (210 + 46 * br), y = 520 - i * 6 + 8 * wave(t, 1, i * 0.12); c.save(); c.transform(0.62, -0.3, 0, 1.12, x, y); const g = pulse(t * 2, i / N, 0.13); rr(c, -286, -264, 600, 560, 26, al('#1a2a5a', 0.08)); rr(c, -300, -280, 600, 560, 26, i === 4 ? al('#fff6ea', 0.96) : al('#f7faff', 0.82), mix('#9fb4de', '#2f6af0', g), 4 + g * 3);
    if (i === 0) for (let a = 0; a < 7; a++) for (let b = 0; b < 6; b++) { const q = ((a * 3 + b * 5) % 8) * Math.PI / 8 + 0.3 * wave(t, 1, (a + b) / 12), X = -240 + a * 80, Y = -216 + b * 86; line(c, [[X - Math.cos(q) * 22, Y - Math.sin(q) * 22], [X + Math.cos(q) * 22, Y + Math.sin(q) * 22]], '#2f6af0', 7); }
    else if (i === 1) for (let a = 0; a < 5; a++) for (let b = 0; b < 5; b++) { const X = -220 + a * 110, Y = -208 + b * 104; at(c, X, Y, ((a * 2 + b * 3) % 4) * Math.PI / 2 + 0.2 * wave(t, 1, a / 5), 1, () => { if ((a + b) % 3 === 0) arc(c, 0, 14, 30, Math.PI, 0, '#2f6af0', 7); else if ((a + b) % 3 === 1) line(c, [[-26, 20], [0, -22], [26, 20]], '#5a8af5', 7); else circ(c, 0, 0, 20, null, '#ff8a3a', 7); }); }
    else if (i === 2) { for (let a = 0; a < 4; a++) for (let b = 0; b < 3; b++) { const X = -210 + a * 140, Y = -170 + b * 168; if ((a + b) % 2) { for (let q = 3; q > 0; q--) circ(c, X, Y, q * 18, q % 2 ? '#ff8a3a' : '#1b2550'); } else for (let q = 0; q < 3; q++) path(c, `M${X - 46} ${Y - 26 + q * 24} Q${X} ${Y - 58 + q * 24} ${X + 46} ${Y - 26 + q * 24}`, null, ['#2f6af0', '#5a8af5', '#ffb06a'][q], 9); } }
    else if (i === 3) { at(c, 0, 0, 0, [fl, 1], () => { for (const s of [-1, 1]) for (const k of [0, 1]) smooth(c, WG(s, k), al(k ? '#ffb06a' : '#8fb0fa', 0.7), '#2f6af0', 5); }); rr(c, -9, -60, 18, 150, 9, '#1b2550'); }
    else { glow(c, 0, 0, 300, '#ffd08a', 0.5); at(c, 0, 0, 0, [fl, 1], () => { for (const s of [-1, 1]) { smooth(c, WG(s, 0), lin(c, 0, 0, s * 250, -160, '#ff6a2a', '#ffb04a'), '#1b2550', 9); smooth(c, WG(s, 1), lin(c, 0, 0, s * 190, 160, '#ff8a3a', '#ffd06a'), '#1b2550', 9); for (let q = 1; q < 5; q++) line(c, [[s * 8, -4], [s * (70 + q * 34), -160 + q * 34]], '#1b2550', 5); for (let q = 0; q < 5; q++) circ(c, s * (232 - q * 7), -130 + q * 28, 7, '#ffffff'); for (const [X, Y] of [[130, 120], [90, 70]]) { circ(c, s * X, Y, 20, '#1b2550'); circ(c, s * X, Y, 11, '#5ab0ff'); } } }); ell(c, 0, 10, 14, 86, 0, '#1b2550'); circ(c, 0, -78, 18, '#1b2550'); for (const s of [-1, 1]) { path(c, `M0 -90 Q${s * 20} -140 ${s * 54} -156`, null, '#1b2550', 5); circ(c, s * 54, -156, 7, '#1b2550'); } } c.restore();
    if (i < N - 1) for (let q = 0; q < 5; q++) { const u = fr(t * 4 + q / 5 + i * 0.2), x1 = 520 + (i + 1) * (210 + 46 * br); circ(c, lerp(x + 190, x1 + 90, u) - 60, y - 250 + q * 118 - u * 18, 6 * Math.sin(u * Math.PI), q % 2 ? '#ff8a3a' : '#2f6af0'); } }
};
export const Z0461FeatureStack: React.FC = () => <Scene bg={BG} draw={DR} />;
