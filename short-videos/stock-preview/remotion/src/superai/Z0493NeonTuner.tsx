import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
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
const glow = (c: any, x: number, y: number, r: number, h: string, a = 1) => { c.fillStyle = rad(c, x, y, r, al(h, a), [0.25, al(h, a * 0.5)], [0.55, al(h, a * 0.14)], al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const grain = (c: any, n: number, h: string, a: number, z = 1.4, seed = 7) => { const r = mulberry32(seed); for (let i = 0; i < n; i++) { c.fillStyle = al(h, a * r()); c.fillRect(r() * W, r() * H, z * (0.5 + r()), z * (0.5 + r())); } };
const ngon = (x: number, y: number, n: number, R: number, a = 0) => Array.from({length: n}, (_, i) => [x + Math.cos(a + (i * TAU) / n) * R, y + Math.sin(a + (i * TAU) / n) * R]);
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** penala isyarat dengan tiub neon gelombang; gelombang neon bertukar frekuensi. Teknik: neon. */
const nl = (c: any, p: any[], h: string, a: number, w = 9) => { line(c, p, al(h, 0.1 * a), w * 7); line(c, p, al(h, 0.2 * a), w * 3.4); line(c, p, mix('#4a4a50', h, a), w); line(c, p, al('#ffffff', 0.85 * a), w * 0.36); };
const BG = (c: any) => { fill(c, lin(c, 0, 0, W, H, '#4a4d54', '#2a2c32')); const r = mulberry32(3); for (let i = 0; i < 260; i++) ell(c, r() * W, r() * H, 60 + r() * 200, 30 + r() * 90, r() * 3, al(r() > 0.5 ? '#5f636b' : '#1c1e22', 0.12)); grain(c, 15000, '#ffffff', 0.09, 2.4); grain(c, 9000, '#000000', 0.2, 3, 9); for (const x of [480, 960, 1440]) line(c, [[x, 0], [x, H]], al('#1a1b1f', 0.7), 5); line(c, [[0, 540], [W, 540]], al('#1a1b1f', 0.7), 5); for (const x of [120, 360, 600, 840, 1080, 1320, 1560, 1800]) for (const y of [90, 450, 630, 990]) { circ(c, x, y, 13, '#232529'); circ(c, x + 2, y + 2, 11, '#33363c'); } c.fillStyle = rad(c, 960, 560, 1150, al('#000000', 0), al('#000000', 0.6)); c.fillRect(0, 0, W, H); };
const DR = (c: any, t: number) => {
  const OR = '#ff7a2a', BL = '#2aa8ff', X0 = 260, X1 = 1660, Y = 470, q = 0.5 + 0.5 * Math.sin(TAU * t - Math.PI / 2), m = Math.exp(-((q - 0.5) ** 2) / 0.012); glow(c, 960, Y, 860, mix(BL, OR, 0.5), 0.2); glow(c, 960, Y, 500, '#ffffff', 0.13 * m);
  // gelombang rujukan (biru, tetap) dan gelombang yang ditala (oren)
  const wv = (n: number, A: number, s: number) => { const p: any[] = []; for (let i = 0; i <= 220; i++) { const u = i / 220, e = Math.sin(u * Math.PI) ** 0.6; p.push([lerp(X0, X1, u), Y + A * e * Math.sin(TAU * (n * (u - 0.5)) + s)]); } return p; }; const ph = TAU * t * 6; nl(c, wv(7, 150, ph), BL, 0.95, 9); nl(c, wv(3 + q * 8, 150, ph), OR, 0.97, 9); rr(c, X0 - 50, Y - 190, 30, 380, 8, '#17181c', '#5a5d64', 2); rr(c, X1 + 20, Y - 190, 30, 380, 8, '#17181c', '#5a5d64', 2);
  // skala + jarum neon
  const sx0 = 420, sx1 = 1500, sy = 800; nl(c, [[sx0, sy], [sx1, sy]], '#f4e0c0', 0.7, 5); for (let i = 0; i <= 24; i++) { const x = lerp(sx0, sx1, i / 24), h = i % 6 ? 22 : 44, near = Math.exp(-(((i / 24 - q) / 0.06) ** 2)); nl(c, [[x, sy - 10], [x, sy - 10 - h]], mix('#f4e0c0', OR, near), 0.45 + 0.5 * near, 5); } const nx = lerp(sx0, sx1, q); nl(c, [[nx, sy + 18], [nx - 24, sy + 62], [nx + 24, sy + 62], [nx, sy + 18]], OR, 1, 7); nl(c, ngon(960, sy - 104, 24, 24).concat([[984, sy - 104]]), mix('#5a5d64', '#5aff9a', m), 0.15 + 0.85 * m, 7); for (let i = 0; i < 3; i++) { const g = clamp(m * 3 - i); for (const s of [-1, 1]) arc(c, 960, sy - 104, 52 + i * 26, s > 0 ? -0.5 : Math.PI - 0.5, s > 0 ? 0.5 : Math.PI + 0.5, al('#5aff9a', 0.1 + 0.85 * g), 6); }
  for (const x of [sx0 - 90, sx1 + 90]) { const a = (x < 960 ? 1 : -1) * q * 5; nl(c, Array.from({length: 33}, (_, i) => [x + Math.cos((i / 32) * TAU) * 50, sy + Math.sin((i / 32) * TAU) * 50]), BL, 0.8, 6); nl(c, [[x + Math.cos(a) * 12, sy + Math.sin(a) * 12], [x + Math.cos(a) * 40, sy + Math.sin(a) * 40]], OR, 1, 6); }
};
export const Z0493NeonTuner: React.FC = () => <Scene bg={BG} draw={DR} />;
