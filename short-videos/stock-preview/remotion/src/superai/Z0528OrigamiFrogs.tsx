import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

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
const poly = (c: any, p: any[], f?: any, s?: any, w?: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); paint(c, f, s, w); };
const line = (c: any, p: any[], s: any, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); paint(c, null, s, w); };
const circ = (c: any, x: number, y: number, r: number, f?: any, s?: any, w?: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); paint(c, f, s, w); };
const ell = (c: any, x: number, y: number, rx: number, ry: number, a = 0, f?: any, s?: any, w?: number) => { c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), a, 0, TAU); paint(c, f, s, w); };
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const at = (c: any, x: number, y: number, r: number, s: any, fn: () => void) => { c.save(); c.translate(x, y); if (r) c.rotate(r); if (Array.isArray(s)) c.scale(s[0], s[1]); else if (s !== 1) c.scale(s, s); fn(); c.restore(); };
const sh = (c: any, x: number, y: number, rx: number, ry: number, a = 0.35, h = '#000000') => at(c, x, y, 0, [1, ry / rx], () => { c.fillStyle = rad(c, 0, 0, rx, al(h, a), [0.5, al(h, a * 0.6)], al(h, 0)); c.fillRect(-rx, -rx, rx * 2, rx * 2); });
const drop = (c: any, a = 0.35, b = 18, x = 6, y = 10, h = '#000000') => { c.shadowColor = al(h, a); c.shadowBlur = b * 2; c.shadowOffsetX = x * 2; c.shadowOffsetY = y * 2; };
const undrop = (c: any) => { c.shadowColor = 'transparent'; c.shadowBlur = 0; c.shadowOffsetX = 0; c.shadowOffsetY = 0; };
const ngon = (x: number, y: number, n: number, R: number, a = 0) => Array.from({length: n}, (_, i) => [x + Math.cos(a + (i * TAU) / n) * R, y + Math.sin(a + (i * TAU) / n) * R]);
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** katak kertas besar melompat ditiru katak kecil; lompatan berturut. Teknik: origami. */
const BG = (c: any) => { fill(c, lin(c, 0, 0, 0, H, '#f8f0e0', '#cfe8dc')); drop(c, 0.18, 20, 0, 6, '#1a4a3a'); for (let l = 0; l < 2; l++) { const p: any[] = [[-20, 760]], r = mulberry32(l + 4); for (let i = 0; i <= 12; i++) p.push([i * 170 - 50, 470 + l * 90 - (i % 2 ? 0 : 90 + r() * 90)]); p.push([W + 40, 760]); poly(c, p, ['#c4e0cc', '#a0ccb4'][l]); } undrop(c); c.fillStyle = lin(c, 0, 640, 0, H, '#8fc8d4', '#4a94b0'); c.fillRect(0, 650, W, 430); for (let i = 0; i < 26; i++) { const r = mulberry32(i + 30), x = r() * W, y = 660 + r() * 400; poly(c, [[x - 90, y], [x, y - 9], [x + 90, y], [x, y + 9]], al(r() > 0.5 ? '#ffffff' : '#2f7a98', 0.25)); } };
const frog = (c: any, s: number, sq: number, air: number, k: string[], t: number) => { const T = (p: any[], h: string) => poly(c, p.map(([x, y]) => [x * s, y * s * sq]), h, al('#ffffff', 0.4), 1.5); drop(c, 0.28, 12, 4, 10, '#0f3a2a'); T([[-70, 0], [-170 - 40 * air, -20 + 60 * air], [-110 - 110 * air, 56 + 30 * air], [-40, 40]], k[2]); T([[-110 - 110 * air, 56 + 30 * air], [-30 - 190 * air, 60 + 60 * air], [-20 - 190 * air, 42 + 60 * air], [-100 - 110 * air, 36 + 30 * air]], k[1]); undrop(c); T([[-100, -10], [-10, -96], [60, 30], [-60, 50]], k[1]); T([[-10, -96], [110, -60], [60, 30]], k[0]); T([[110, -60], [150, -20], [60, 30]], k[1]); T([[-60, 50], [60, 30], [150, -20], [80, 50]], '#f8f0e0'); T([[40, 20], [80 + 50 * air, 56 - 20 * air], [110 + 60 * air, 60 - 30 * air], [70, 10]], k[2]); T([[20, -88], [44, -136], [80, -74]], k[0]); T([[44, -136], [80, -74], [84, -112]], k[2]); circ(c, 58 * s, -104 * s * sq, 11 * s, '#ffffff'); circ(c, 61 * s, -104 * s * sq, 6 * s, '#1a2a24'); void t; };
const DR = (c: any, t: number) => {
  const pad = (x: number, y: number, s: number, dip: number) => { const Y = y + dip * 16; for (let q = 0; q < 2; q++) { const u = fr(t * 3 + q / 2 + x / 900); ell(c, x, Y + 8, (150 + u * 90) * s, (44 + u * 26) * s, 0, null, al('#ffffff', 0.5 * (1 - u)), 4); } drop(c, 0.3, 10, 2, 8, '#0f3a4a'); const p = Array.from({length: 15}, (_, i) => { const a = 0.35 + (i / 14) * (TAU - 0.5); return [x + Math.cos(a) * 150 * s, Y + Math.sin(a) * 44 * s]; }); poly(c, [[x + 20 * s, Y], ...p], '#4fa878'); undrop(c); poly(c, [[x + 20 * s, Y], ...p.slice(7)], '#6fc090'); p.forEach((m, i) => i % 3 === 0 && line(c, [[x + 20 * s, Y], m], al('#2f7a58', 0.5), 2.5)); };
  const P = 560, big = fr(t * 2), FL = [[0, 1.25, 820, 0, ['#7fd07a', '#4fb05a', '#2f8a48']], [1, 0.62, 940, 0.13, ['#f8a8b8', '#f07a98', '#d0507a']], [2, 0.5, 1010, 0.22, ['#ffd87a', '#f4b43a', '#d08a1a']]] as any[]; const o = (big < 0.1 ? 0 : ss(0.1, 0.62, big)), cam = (Math.floor(t * 2) + o) * P; void cam; const J = (u: number) => ss(0.12, 0.6, u), lift = (u: number) => { const q = clamp((u - 0.12) / 0.48); return 4 * q * (1 - q); };
  // dunia bergerak: pad setiap P; katak relatif kamera
  const cm = (Math.floor(fr(t) * 2) + J(big)) * P; for (const [id, s, y] of FL) { void id; for (let i = -2; i < 6; i++) { const x = i * P - (cm % P) + 420 + id * 110; pad(x, y + 46 * s, s * 1.12, id === 0 ? Math.exp(-(((big - 0.64) / 0.05) ** 2)) * (Math.abs(x - 980) < 200 ? 1 : 0.1) : 0); } } FL.forEach(([id, s, y, dl, k]) => { const uu = fr(t * 2 - dl), n = Math.floor(t * 2 - dl + 4) - 4, wx = (n + J(uu)) * P, x = wx - cm + 980 + id * 110 - 0 * P - (id ? 0 : 0), l = lift(uu), hp = l * (330 * s + 60), sq = 1 - 0.34 * Math.exp(-(((uu - 0.09) / 0.045) ** 2)) - 0.3 * Math.exp(-(((uu - 0.63) / 0.04) ** 2)) + 0.1 * l, a = lerp(-0.55, 0.5, clamp((uu - 0.12) / 0.48)) * (uu > 0.12 && uu < 0.6 ? 1 : 0) * Math.sqrt(l); sh(c, x, y + 50 * s, 150 * s * (1 - l * 0.4), 24 * s, 0.35 * (1 - l * 0.5), '#0f3a2a'); at(c, x, y - hp, a, 1, () => frog(c, s, sq, l > 0 ? Math.min(1, l * 1.6) * (uu < 0.36 ? 1 : 0.4 + 0.6 * clamp(1 - (uu - 0.36) * 5)) : 0, k, t)); if (uu > 0.1 && uu < 0.4) for (let i = 0; i < 6; i++) { const q = (uu - 0.1) / 0.3, r = mulberry32(i + id * 9), b = -Math.PI * (0.15 + r() * 0.7); const xx = x - J(uu) * P; poly(c, ngon(xx + Math.cos(b) * 110 * q * s, y + 50 * s + Math.sin(b) * 120 * q * s + 130 * q * q, 3, 11 * (1 - q) * s + 1, q * 6), '#ffffff'); } });
  for (const [x, y, s] of [[180, 1010, 1], [1740, 760, 0.7]] as any[]) at(c, x, y + 4 * wave(t, 2, x), 0, s, () => { for (let i = 0; i < 9; i++) at(c, 0, 0, -1.3 + i * 0.325, 1, () => { poly(c, [[-20, 0], [0, -96], [20, 0]], i % 2 ? '#f8b8cc' : '#fbd4e0'); poly(c, [[0, 0], [0, -96], [20, 0]], i % 2 ? '#f098b4' : '#f8b8cc'); }); });
};
export const Z0528OrigamiFrogs: React.FC = () => <Scene bg={BG} draw={DR} />;
