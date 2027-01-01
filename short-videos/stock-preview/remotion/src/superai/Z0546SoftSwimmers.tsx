import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, pulse, useT, wave} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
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
const path = (c: any, d: string, f?: any, s?: any, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const glow = (c: any, x: number, y: number, r: number, h: string, a = 1) => { c.fillStyle = rad(c, x, y, r, al(h, a), [0.25, al(h, a * 0.5)], [0.55, al(h, a * 0.14)], al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const smooth = (c: any, p: any[], f?: any, s?: any, w?: number, closed = true) => { const n = p.length, m = (i: number) => { const a = p[i % n], b = p[(i + 1) % n]; return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; }; c.beginPath(); if (closed) { c.moveTo(...m(0)); for (let i = 1; i <= n; i++) { const e = m(i); c.quadraticCurveTo(p[i % n][0], p[i % n][1], e[0], e[1]); } c.closePath(); } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) { const e = i === n - 2 ? p[n - 1] : m(i); c.quadraticCurveTo(p[i][0], p[i][1], e[0], e[1]); } } paint(c, f, s, w); };
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** makhluk lembut berevolusi berenang lebih laju; badan mengembang, tentakel. Teknik: gradient fantasi. */
const BG = (c: any) => { fill(c, lin(c, 0, 0, 0, H, '#0f5a7a', [0.4, '#0a3358'], '#050f26')); for (let i = 0; i < 9; i++) poly(c, [[i * 260 - 100, -20], [i * 260 - 20, -20], [i * 260 + 160, H], [i * 260 - 120, H]], al('#9fe8f0', 0.03)); for (let i = 0; i < 26; i++) { const r = mulberry32(i + 4), x = r() * W; path(c, `M${x - 90} ${H} Q${x - 40} ${H - 60 - r() * 80} ${x} ${H - 70 - r() * 60} Q${x + 50} ${H - 60} ${x + 110} ${H}Z`, al('#030a1a', 0.8)); } };
const DR = (c: any, t: number) => {
  for (let i = 0; i < 70; i++) { const r = mulberry32(i + 9), z = 0.4 + r(), u = fr(r() - t * (1 + Math.floor(r() * 2))); circ(c, u * (W + 40) - 20, r() * H + 10 * wave(t, 2, r()), 2.4 * z, al('#bff4f0', 0.35)); }
  // empat generasi: lebih cekap & laju; lorong berasingan
  const G = [[150, '#f0806a', 2, 1, 0.55], [390, '#f4b04a', 3, 1, 0.75], [640, '#c8f04a', 4, 2, 0.95], [890, '#5af0c8', 6, 3, 1.15]] as any[]; G.forEach(([y0, k, f, laps, s], g) => { for (let n = 0; n < (laps > 1 ? 1 : 1); n++) { const u = fr(t * laps + g * 0.27), ph = t * f * laps + g * 0.3, sq = Math.sin(TAU * ph), th_ = Math.max(0, Math.cos(TAU * ph)), x = -330 + u * (W + 660) - 24 * sq * (1 - g * 0.2), y = y0 + (3 - g) * 16 * Math.sin(TAU * u * 2 + g); line(c, [[60, y0 + 104], [W - 60, y0 + 104]], al(k, 0.1), 3);
    for (let i = 0; i < 9; i++) { const q = fr(ph * 1 + i / 9), L = (70 + g * 50) * q; circ(c, x - 150 * s - L * 1.6, y + 26 * Math.sin(i * 2.1) * (1 + q), 9 * (1 - q) + 3, null, al(k, 0.5 * (1 - q) * (0.3 + th_)), 3); } const rx = (118 + g * 16 + 20 * sq) * s, ry = (84 - g * 9 - 18 * sq) * s, tn = 3 + g; glow(c, x, y, 230 * s, k, 0.3);
    // tentakel / ekor
    for (let i = 0; i < tn; i++) { const o = (i - (tn - 1) / 2) / Math.max(1, (tn - 1) / 2), p: any[] = [], ln = (170 + g * 34) * s; for (let m = 0; m <= 18; m++) { const v = m / 18; p.push([x - rx * 0.72 - v * ln, y + o * ry * 0.7 * (1 - v * (0.15 + g * 0.16)) + Math.sin(v * 5.2 - TAU * ph + o) * (24 - g * 3) * v * s + o * 14 * th_ * v]); } for (let m = 0; m < 18; m++) line(c, [p[m], p[m + 1]], al(mix(k, '#ffffff', 0.2 + 0.3 * pulse(ph, m / 18, 0.14)), 0.85 - m * 0.035), (17 - m * 0.78) * s); } if (g > 0) for (const q of [-1, 1]) { const fl = 0.5 + 0.6 * Math.sin(TAU * ph + 0.6); path(c, `M${x + rx * 0.2} ${y + q * ry * 0.7} Q${x - rx * 0.2} ${y + q * (ry + (40 + g * 16) * s * (0.5 + fl))} ${x - rx * (0.7 + g * 0.12)} ${y + q * (ry + (26 + g * 12) * s * (0.5 + fl))} Q${x - rx * 0.4} ${y + q * ry * 0.8} ${x - rx * 0.5} ${y + q * ry * 0.5}Z`, al(mix(k, '#ffffff', 0.15), 0.6)); }
    const B = Array.from({length: 28}, (_, i) => { const a = (i / 28) * TAU, e = 1 + 0.03 * Math.sin(a * 3 + TAU * ph * 2), ps = g * 0.1 * Math.max(0, Math.cos(a)); return [x + Math.cos(a) * rx * (e + ps), y + Math.sin(a) * ry * e * (1 - ps)]; }); smooth(c, B, rad(c, x + rx * 0.2, y - ry * 0.3, rx * 1.35, al('#ffffff', 0.9), [0.3, al(mix(k, '#ffffff', 0.3), 0.85)], [0.75, al(k, 0.7)], al(mix(k, '#0a1a40', 0.5), 0.75)), al('#ffffff', 0.5), 3); for (let i = 0; i < 3 + g; i++) { const r = mulberry32(i + g * 9); circ(c, x - rx * 0.1 + (r() - 0.5) * rx * 1.0 + 4 * Math.sin(TAU * ph + i), y + (r() - 0.5) * ry * 0.9, (9 + r() * 12) * s * 0.7, al(mix(k, '#0a1a40', 0.35), 0.45)); } circ(c, x + rx * 0.62, y - ry * 0.18, 15 * s, '#0a1428'); circ(c, x + rx * 0.66, y - ry * 0.25, 5.4 * s, '#ffffff'); } });
};
export const Z0546SoftSwimmers: React.FC = () => <Scene bg={BG} draw={DR} />;
