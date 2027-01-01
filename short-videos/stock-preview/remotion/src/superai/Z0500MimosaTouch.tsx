import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const ss = (a: number, b: number, x: number) => { const k = clamp((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const mix = (a: string, b: string, k: number) => { const p = RGB(a), q = RGB(b), j = clamp(k); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * j).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${RGB(h).join(',')},${clamp(a)})`;
const stops = (g: any, s: any[]) => { s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const rad = (c: any, x: number, y: number, r: number, ...s: any[]) => stops(c.createRadialGradient(x, y, 0, x, y, r), s);
const fill = (c: any, f: any) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const paint = (c: any, f?: any, s?: any, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const line = (c: any, p: any[], s: any, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); paint(c, null, s, w); };
const circ = (c: any, x: number, y: number, r: number, f?: any, s?: any, w?: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); paint(c, f, s, w); };
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const path = (c: any, d: string, f?: any, s?: any, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const at = (c: any, x: number, y: number, r: number, s: any, fn: () => void) => { c.save(); c.translate(x, y); if (r) c.rotate(r); if (Array.isArray(s)) c.scale(s[0], s[1]); else if (s !== 1) c.scale(s, s); fn(); c.restore(); };
const glow = (c: any, x: number, y: number, r: number, h: string, a = 1) => { c.fillStyle = rad(c, x, y, r, al(h, a), [0.25, al(h, a * 0.5)], [0.55, al(h, a * 0.14)], al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const smooth = (c: any, p: any[], f?: any, s?: any, w?: number, closed = true) => { const n = p.length, m = (i: number) => { const a = p[i % n], b = p[(i + 1) % n]; return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; }; c.beginPath(); if (closed) { c.moveTo(...m(0)); for (let i = 1; i <= n; i++) { const e = m(i); c.quadraticCurveTo(p[i % n][0], p[i % n][1], e[0], e[1]); } c.closePath(); } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) { const e = i === n - 2 ? p[n - 1] : m(i); c.quadraticCurveTo(p[i][0], p[i][1], e[0], e[1]); } } paint(c, f, s, w); };
const grain = (c: any, n: number, h: string, a: number, z = 1.4, seed = 7) => { const r = mulberry32(seed); for (let i = 0; i < n; i++) { c.fillStyle = al(h, a * r()); c.fillRect(r() * W, r() * H, z * (0.5 + r()), z * (0.5 + r())); } };
const bez = (a: any, b: any, e: any, d: any, n = 40) => Array.from({length: n + 1}, (_, i) => { const u = i / n, v = 1 - u; return [0, 1].map((j) => v * v * v * a[j] + 3 * v * v * u * b[j] + 3 * v * u * u * e[j] + u * u * u * d[j]); });
const blot = (c: any, x: number, y: number, rx: number, ry: number, h: string, a: number, seed: number) => { const r = mulberry32(seed); for (let k = 0; k < 7; k++) { const p = Array.from({length: 14}, (_, i) => { const u = (i / 14) * TAU, q = 0.78 + r() * 0.36; return [x + Math.cos(u) * rx * q, y + Math.sin(u) * ry * q]; }); smooth(c, p, al(h, a / 4)); } };
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** daun semalu menguncup bila disentuh titisan; daun lipat buka berantai. Teknik: cat air. */
const BG = (c: any) => { fill(c, '#fbf6ec'); for (let i = 0; i < 30; i++) { const r = mulberry32(i + 3); blot(c, r() * W, r() * H, 340, 190, ['#dcebd0', '#f6dde0', '#eef0dc', '#d8e8e4'][i % 4], 0.22, i + 6); } grain(c, 9000, '#8a8a60', 0.12, 2); };
const DR = (c: any, t: number) => {
  // tiga pelepah; sentuhan merambat dari hujung
  const FR = [[1120, 1120, 1560, 330, 0.0], [1040, 1120, 700, 250, 0.34], [1180, 1130, 1830, 690, 0.62], [1000, 1130, 420, 620, 0.5]] as any[]; line(c, [[1090, H + 20], [1096, 960]], '#8a5a5a', 24);
  FR.forEach(([x0, y0, x1, y1, ph], k) => { const u0 = fr(t - ph), drp = ss(0.14, 0.24, u0) * ss(0.95, 0.55, u0), dy = 74 * drp, P = bez([1092, 980], [lerp(1092, x1, 0.1), lerp(980, y1, 0.6)], [lerp(1092, x1, 0.6), y1 + dy * 0.4 - 20], [x1, y1 + dy], 40); void x0; void y0; line(c, P, al('#a8606a', 0.9), 10); line(c, P, al('#d89a9a', 0.7), 4);
    for (let i = 12; i < 41; i++) { const q = (40 - i) / 28, close = ss(0.1 + q * 0.16, 0.15 + q * 0.16, u0) * (1 - ss(0.55 + q * 0.12, 0.78 + q * 0.12, u0)), p = P[i], n = P[Math.min(40, i + 1)], m = P[i - 1], a = Math.atan2(n[1] - m[1], n[0] - m[0]), L = 96 * Math.sin(((i - 9) / 34) * Math.PI) ** 0.7 + 14; for (const s of [-1, 1]) { const an = a + s * lerp(1.38, 0.16, close), wd = L * lerp(0.15, 0.07, close); at(c, p[0], p[1], an, 1, () => { const d = `M0 0 Q${L * 0.3} ${-wd} ${L} 0 Q${L * 0.3} ${wd} 0 0Z`; path(c, d, al(mix(['#5f9a4a', '#7fb25a', '#4a8a56'][(i + (s > 0 ? 1 : 0) + k) % 3], '#4a6a5a', close * 0.5), 0.55)); path(c, d, al('#3f7a44', 0.3), al('#3a6a3a', 0.45), 1.4); line(c, [[0, 0], [L * 0.9, 0]], al('#e8f0c8', 0.6), 1.5); }); } }
    // titisan menyentuh hujung
    const fall = clamp(u0 / 0.1), e = [P[40][0], y1]; if (u0 < 0.1) { const yy = lerp(e[1] - 620, e[1] - 10, fall * fall); path(c, `M${e[0]} ${yy - 46} Q${e[0] + 22} ${yy - 6} ${e[0]} ${yy + 14} Q${e[0] - 22} ${yy - 6} ${e[0]} ${yy - 46}Z`, al('#6ab0d0', 0.75 * ss(0, 0.2, fall)), al('#3a80a8', 0.5), 2); } else if (u0 < 0.24) { const g = (u0 - 0.1) / 0.14; for (let m = 0; m < 9; m++) { const an = -Math.PI * (0.1 + m * 0.1); circ(c, e[0] + Math.cos(an) * 120 * g, e[1] + Math.sin(an) * 110 * g + 130 * g * g, 8 * (1 - g), al('#6ab0d0', 0.8)); } circ(c, e[0], e[1], 20 + g * 130, null, al('#6ab0d0', 0.6 * (1 - g)), 5); } });
  // bunga bebola merah jambu
  for (const [x, y, s, ph] of [[960, 560, 1, 0], [1290, 640, 0.8, 0.4], [820, 800, 0.66, 0.7]] as any[]) { const X = x + 8 * wave(t, 1, ph), Y = y + 5 * wave(t, 2, ph); path(c, `M1094 980 Q${lerp(1094, x, 0.3)} ${lerp(980, y, 0.7)} ${X} ${Y}`, null, al('#8aa05a', 0.9), 6); glow(c, X, Y, 130 * s, '#f0a0c0', 0.4); for (let i = 0; i < 90; i++) { const r = mulberry32(i + 7), a = i * 2.4 + 0.05 * wave(t, 1, r()), d = (34 + 42 * Math.sqrt((i % 30) / 30)) * s; line(c, [[X + Math.cos(a) * 8, Y + Math.sin(a) * 8], [X + Math.cos(a) * d, Y + Math.sin(a) * d]], al(i % 3 ? '#e070a0' : '#f4a8c8', 0.7), 2.2); circ(c, X + Math.cos(a) * d, Y + Math.sin(a) * d, 3 * s, al('#fff0d0', 0.95)); } }
};
export const Z0500MimosaTouch: React.FC = () => <Scene bg={BG} draw={DR} />;
