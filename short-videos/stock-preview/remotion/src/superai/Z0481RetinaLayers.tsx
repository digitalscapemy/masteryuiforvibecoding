import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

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
const line = (c: any, p: any[], s: any, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); paint(c, null, s, w); };
const circ = (c: any, x: number, y: number, r: number, f?: any, s?: any, w?: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); paint(c, f, s, w); };
const ell = (c: any, x: number, y: number, rx: number, ry: number, a = 0, f?: any, s?: any, w?: number) => { c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), a, 0, TAU); paint(c, f, s, w); };
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const rr = (c: any, x: number, y: number, w: number, h: number, r: number, f?: any, s?: any, lw?: number) => { c.beginPath(); c.roundRect(x, y, w, h, r); paint(c, f, s, lw); };
const path = (c: any, d: string, f?: any, s?: any, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const glow = (c: any, x: number, y: number, r: number, h: string, a = 1) => { c.fillStyle = rad(c, x, y, r, al(h, a), [0.25, al(h, a * 0.5)], [0.55, al(h, a * 0.14)], al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const grain = (c: any, n: number, h: string, a: number, z = 1.4, seed = 7) => { const r = mulberry32(seed); for (let i = 0; i < n; i++) { c.fillStyle = al(h, a * r()); c.fillRect(r() * W, r() * H, z * (0.5 + r()), z * (0.5 + r())); } };
const along = (p: any[], k: number) => { let L = 0; const s: number[] = []; for (let i = 1; i < p.length; i++) { L += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); s.push(L); } const d = clamp(k) * L; let i = s.findIndex((v) => v >= d); if (i < 0) i = s.length - 1; const a = p[i], b = p[i + 1], q = s[i] - (i ? s[i - 1] : 0), u = q ? (d - (i ? s[i - 1] : 0)) / q : 0; return [lerp(a[0], b[0], u), lerp(a[1], b[1], u), Math.atan2(b[1] - a[1], b[0] - a[0])]; };
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** lapisan retina silikon, batang dan kon; foton jatuh, isyarat mengalir. Teknik: ilustrasi saintifik. */
const LB_ = ['#fbe6ea', '#f4cdd6', '#dbe4f6', '#c9d9f2', '#fdf0cf'];
const BG = (c: any) => { fill(c, '#fdf6f4'); [[360, LB_[0]], [560, LB_[1]], [700, LB_[2]], [850, LB_[3]], [960, LB_[4]]].forEach(([y, h]: any, i) => { c.beginPath(); c.moveTo(0, H); for (let x = 0; x <= W; x += 20) c.lineTo(x, y + 12 * Math.sin(x * 0.005 + i)); c.lineTo(W, H); paint(c, h); line(c, Array.from({length: 97}, (_, k) => [k * 20, y + 12 * Math.sin(k * 0.1 + i)]), al('#8a5a6a', 0.3), 3); }); grain(c, 2600, '#8a5a6a', 0.12, 3); };
const DR = (c: any, t: number) => {
  const N = 16, K = '#5a3a4e'; for (let i = 0; i < N; i++) { const x = 60 + i * 120, cone = i % 3 === 1, h = cone ? ['#f2b632', '#e8604f', '#3f7fd0'][Math.floor(i / 3) % 3] : '#e88aa0', hit = [0, 1].map((q) => fr(t * 2 - fr(i * 0.37 + q * 0.5))).reduce((m, d) => Math.max(m, Math.exp(-d * 9)), 0), hitT = fr(t * 2 - fr(i * 0.37)); void hitT;
    // foton jatuh
    for (let q = 0; q < 2; q++) { const u = fr(t * 2 - fr(i * 0.37 + q * 0.5)), v = (u - 0.55) / 0.45; if (v > 0) { const y = -40 + v * 330; line(c, Array.from({length: 14}, (_, k) => [x + 9 * Math.sin(k * 1.1 + v * 20), y - 70 + k * 6]), cone ? h : '#f2a632', 6); circ(c, x, y + 16, 10, '#fff6c8', cone ? h : '#f2a632', 4); } }
    const lit = mix(h, '#fffbe0', hit * 0.85); if (hit > 0.1) glow(c, x, 380, 110, h, hit * 0.7); if (cone) { path(c, `M${x} 290 L${x + 27} 440 Q${x + 30} 466 ${x} 468 Q${x - 30} 466 ${x - 27} 440Z`, lit, K, 4); for (let k = 1; k < 7; k++) line(c, [[x - k * 3.6, 300 + k * 20], [x + k * 3.6, 300 + k * 20]], al(K, 0.5), 3); } else { rr(c, x - 16, 290, 32, 176, 14, lit, K, 4); for (let k = 1; k < 11; k++) line(c, [[x - 14, 292 + k * 15], [x + 14, 292 + k * 15]], al(K, 0.42), 2.6); } rr(c, x - 7, 464, 14, 34, 3, '#fdf6f4', K, 3.5); ell(c, x, 524, 21, 29, 0, mix('#fdf6f4', h, 0.35), K, 4); circ(c, x, 526, 10, mix(h, K, 0.3)); line(c, [[x, 553], [x, 592]], K, 6);
    circ(c, x, 598, 9, K); }
  // bipolar + ganglion
  const sig = (p: any[], h: string, o: number, n = 2) => { line(c, p, K, 7); line(c, p, '#ffffff', 3); for (let q = 0; q < n; q++) { const m = along(p, fr(t * 4 + q / n + o)); glow(c, m[0], m[1], 30, h, 0.9); circ(c, m[0], m[1], 7, '#fff6c8', h, 3); } };
  for (let i = 0; i < 8; i++) { const x = 120 + i * 240, h = ['#3f7fd0', '#e8604f', '#3fa88a'][i % 3]; for (const s of [-60, 60]) sig([[x + s, 604], [x + s * 0.8, 630], [x + s * 0.2, 650]], h, i * 0.13 + (s > 0 ? 0.3 : 0), 1); ell(c, x, 674, 25, 31, 0, mix(h, '#ffffff', 0.45), K, 4); circ(c, x, 676, 11, h); const g = x + (i % 2 ? -66 : 66); sig([[x, 706], [x, 752], [g - (i % 2 ? -44 : 44), 800]], h, i * 0.21); }
  for (let i = 0; i < 4; i++) { const x = 240 + i * 480, p = [[x, 850], [x, 912], [x + 70, 950], [W + 40, 972 + i * 14]]; line(c, p, K, 9); line(c, p, '#f2c64a', 5); for (let q = 0; q < 5; q++) { const m = along(p, fr(t * 3 + q / 5 + i * 0.13)); circ(c, m[0], m[1], 8, '#ffffff', '#d8902a', 3); } for (const s of [-1, 1]) for (let k = 0; k < 2; k++) path(c, `M${x} 830 Q${x + s * 50} ${800 - k * 10} ${x + s * (70 + k * 36)} ${792 - k * 22}`, null, K, 6); ell(c, x, 836, 44, 36, 0, '#f2c64a', K, 5); circ(c, x, 838, 16, mix('#d8902a', '#fff6c8', 0.5 + 0.5 * wave(t, 4, i / 4))); }
};
export const Z0481RetinaLayers: React.FC = () => <Scene bg={BG} draw={DR} />;
