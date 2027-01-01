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
const line = (c: any, p: any[], s: any, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); paint(c, null, s, w); };
const circ = (c: any, x: number, y: number, r: number, f?: any, s?: any, w?: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); paint(c, f, s, w); };
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const rr = (c: any, x: number, y: number, w: number, h: number, r: number, f?: any, s?: any, lw?: number) => { c.beginPath(); c.roundRect(x, y, w, h, r); paint(c, f, s, lw); };
const path = (c: any, d: string, f?: any, s?: any, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const at = (c: any, x: number, y: number, r: number, s: any, fn: () => void) => { c.save(); c.translate(x, y); if (r) c.rotate(r); if (Array.isArray(s)) c.scale(s[0], s[1]); else if (s !== 1) c.scale(s, s); fn(); c.restore(); };
const glow = (c: any, x: number, y: number, r: number, h: string, a = 1) => { c.fillStyle = rad(c, x, y, r, al(h, a), [0.25, al(h, a * 0.5)], [0.55, al(h, a * 0.14)], al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const smooth = (c: any, p: any[], f?: any, s?: any, w?: number, closed = true) => { const n = p.length, m = (i: number) => { const a = p[i % n], b = p[(i + 1) % n]; return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; }; c.beginPath(); if (closed) { c.moveTo(...m(0)); for (let i = 1; i <= n; i++) { const e = m(i); c.quadraticCurveTo(p[i % n][0], p[i % n][1], e[0], e[1]); } c.closePath(); } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) { const e = i === n - 2 ? p[n - 1] : m(i); c.quadraticCurveTo(p[i][0], p[i][1], e[0], e[1]); } } paint(c, f, s, w); };
const grain = (c: any, n: number, h: string, a: number, z = 1.4, seed = 7) => { const r = mulberry32(seed); for (let i = 0; i < n; i++) { c.fillStyle = al(h, a * r()); c.fillRect(r() * W, r() * H, z * (0.5 + r()), z * (0.5 + r())); } };
const blot = (c: any, x: number, y: number, rx: number, ry: number, h: string, a: number, seed: number) => { const r = mulberry32(seed); for (let k = 0; k < 7; k++) { const p = Array.from({length: 14}, (_, i) => { const u = (i / 14) * TAU, q = 0.78 + r() * 0.36; return [x + Math.cos(u) * rx * q, y + Math.sin(u) * ry * q]; }); smooth(c, p, al(h, a / 4)); } };
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** boya hidrofon mendengar paus; boya terapung, gelombang lagu. Teknik: cat air. */
const BG = (c: any) => {
  fill(c, '#fbf7ec'); for (let i = 0; i < 16; i++) { const r = mulberry32(i + 1); blot(c, r() * W, r() * 300, 320, 90, ['#bcdde8', '#f6dcae', '#dfeaf0'][i % 3], 0.2, i + 2); } blot(c, 380, 170, 74, 70, '#f4b84a', 0.9, 70); for (let i = 0; i < 64; i++) { const r = mulberry32(i + 40), y = 430 + r() * 680, d = (y - 430) / 650; blot(c, r() * W, y, 330, 130, mix(mix('#7fc8cc', '#2f8aa8', d), '#14385f', clamp(d * 1.3 - 0.35)), 0.34, i + 90); } for (let i = 0; i < 20; i++) blot(c, i * 105, 1060, 130, 60 + (i % 4) * 26, ['#1f3a50', '#2f5a5a'][i % 2], 0.5, i + 200); grain(c, 9000, '#ffffff', 0.25, 2.4);
};
const DR = (c: any, t: number) => {
  for (let l = 0; l < 3; l++) { const p: any[] = []; for (let x = 0; x <= W; x += 16) p.push([x, 424 + l * 20 + 13 * Math.sin((x / W) * TAU * (4 + l) + TAU * t * (l % 2 ? -2 : 2)) + 6 * Math.sin((x / W) * TAU * 9 - TAU * t * 3)]); line(c, p, al(['#ffffff', '#3f93a8', '#bfe8e4'][l], 0.65), 7 - l); }
  const bx = 1290, by = 400 + 15 * wave(t, 2), a = 0.09 * wave(t, 2, 0.2), hx = 1290 + 26 * wave(t, 1), hy = 790;
  // paus
  const wx = 620 + 50 * wave(t, 1), wy = 800 + 22 * wave(t, 1, 0.25), tl = 40 * wave(t, 2); at(c, wx, wy, 0.03 * wave(t, 1), 1, () => { const B = [[330, 10], [270, -74], [110, -122], [-90, -112], [-270, -50], [-400, -6 + tl * 0.5], [-440, 10 + tl * 0.8], [-380, 30 + tl * 0.5], [-230, 62], [-40, 112], [140, 108], [280, 66]]; for (let k = 0; k < 3; k++) smooth(c, B.map(([x, y], i) => [x * (1 - k * 0.03) + k * 4, y * (1 - k * 0.06) + 3 * Math.sin(i * 2 + k)]), al(['#1f4a70', '#2a5f88', '#173a5c'][k], 0.5)); smooth(c, [[320, 20], [200, 56], [40, 74], [-140, 66], [-40, 108], [140, 104], [270, 64]], al('#dceef0', 0.6)); for (let i = 0; i < 7; i++) path(c, `M${270 - i * 10} ${48 + i * 7} Q${130 - i * 12} ${70 + i * 7} ${-10 - i * 16} ${78 + i * 5}`, null, al('#1f4a70', 0.4), 2.5); smooth(c, [[120, 76], [60, 190 + 24 * wave(t, 2)], [-20, 240 + 34 * wave(t, 2)], [20, 150], [50, 80]], al('#1f4a70', 0.8)); path(c, `M-420 ${6 + tl * 0.8} Q-480 ${-60 + tl} -560 ${-70 + tl * 1.3} Q-520 ${0 + tl} -556 ${80 + tl * 1.3} Q-480 ${60 + tl} -420 ${18 + tl * 0.8}Z`, al('#1f4a70', 0.8)); circ(c, 226, 14, 9, '#0c1c30'); circ(c, 229, 11, 3, '#ffffff'); });
  for (let i = 0; i < 7; i++) { const u = fr(t * 2 + i / 7), sx = wx + 330, sy = wy - 10, A = Math.atan2(hy - sy, hx - sx), R = 30 + u * (Math.hypot(hx - sx, hy - sy) - 40); c.beginPath(); c.arc(sx, sy, R, A - 0.55, A + 0.55); paint(c, null, al(i % 2 ? '#f6c85a' : '#fff6dc', 0.85 * Math.sin(u * Math.PI)), 9 - 5 * u); }
  // tali + hidrofon
  smooth(c, [[bx, by + 60], [bx + 20 * wave(t, 2, 0.1), by + 180], [hx - 20 * wave(t, 2, 0.2), hy - 160], [hx, hy - 30]], null, '#24384a', 6, false); const g = Math.exp(-fr(t * 14) * 2.5); glow(c, hx, hy, 130, '#ffd86a', 0.35 + 0.4 * g); rr(c, hx - 24, hy - 40, 48, 92, 20, '#f2b23a', '#8a5a1a', 4); for (let i = 0; i < 4; i++) rr(c, hx - 15, hy - 14 + i * 15, 30, 6, 3, '#5a3a14');
  at(c, bx, by, a, 1, () => { path(c, 'M-84 22 L84 22 L56 86 L-56 86Z', '#c84a30'); rr(c, -96, -6, 192, 36, 16, '#e0603a'); rr(c, -96, 8, 192, 10, 2, '#fbf7ec'); for (const s of [-1, 1]) line(c, [[s * 58, -6], [s * 18, -170]], '#c84a30', 11); line(c, [[-40, -80], [40, -80]], '#c84a30', 9); line(c, [[-46, -40], [20, -130]], '#c84a30', 6); rr(c, -30, -206, 60, 38, 8, '#f6c85a'); rr(c, -62, -132, 50, 62, 4, '#2f5f88'); for (let i = 0; i < 2; i++) line(c, [[-60, -112 + i * 20], [-14, -112 + i * 20]], '#8fc0e0', 2); line(c, [[0, -206], [0, -250]], '#5a3a2a', 6); circ(c, 0, -254, 10, mix('#a83020', '#ffe08a', 0.5 + 0.5 * wave(t, 4))); for (let i = 0; i < 2; i++) { const u = fr(t * 4 + i / 2); for (const s of [0, Math.PI]) arc(c, 0, -254, 20 + u * 70, s - 0.5, s + 0.5, al('#e0603a', 1 - u), 6); } });
  for (let i = 0; i < 24; i++) { const r = mulberry32(i + 300), u = fr(t + r()); circ(c, 200 + r() * 1600, 1060 - u * 600, 3 + r() * 7, null, al('#ffffff', 0.6 * Math.sin(u * Math.PI)), 2); }
};
export const Z0484HydrophoneBuoy: React.FC = () => <Scene bg={BG} draw={DR} />;
