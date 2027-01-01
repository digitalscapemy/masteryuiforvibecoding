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
const ell = (c: any, x: number, y: number, rx: number, ry: number, a = 0, f?: any, s?: any, w?: number) => { c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), a, 0, TAU); paint(c, f, s, w); };
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const clip = (c: any, shape: () => void, fn: () => void) => { c.save(); shape(); c.clip(); fn(); c.restore(); };
const glow = (c: any, x: number, y: number, r: number, h: string, a = 1) => { c.fillStyle = rad(c, x, y, r, al(h, a), [0.25, al(h, a * 0.5)], [0.55, al(h, a * 0.14)], al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const ngon = (x: number, y: number, n: number, R: number, a = 0) => Array.from({length: n}, (_, i) => [x + Math.cos(a + (i * TAU) / n) * R, y + Math.sin(a + (i * TAU) / n) * R]);
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** mata majmuk mesin, setiap faset melihat bunga berlainan; faset menyala beralun. Teknik: makro gradient. */
const R = 74, DX = R * 1.5, DY = R * Math.sqrt(3), PT = ['#ff4fa3', '#ffd24a', '#ff7a4a', '#c86aff', '#ffffff'];
const BG = (c: any) => { fill(c, lin(c, 0, 0, W, H, '#06251f', '#0c4a3a')); for (let i = 0; i < 60; i++) { const r = mulberry32(i); glow(c, 1200 + r() * 760, r() * H, 40 + r() * 90, r() > 0.5 ? '#ff4fa3' : '#5affb0', 0.16); } };
const DR = (c: any, t: number) => {
  const CX = 560, CY = 540, RR = 640; circ(c, CX + 14, CY + 20, RR + 20, al('#000000', 0.45)); circ(c, CX, CY, RR + 16, lin(c, CX - RR, 0, CX + RR, H, '#1f8a66', '#04140f')); clip(c, () => { c.beginPath(); c.arc(CX, CY, RR, 0, TAU); }, () => {
    fill(c, '#03120e'); for (let i = -8; i <= 8; i++) for (let j = -6; j <= 6; j++) { const u = i * DX, v = j * DY + (i & 1 ? DY / 2 : 0), d = Math.hypot(u, v); if (d > RR * 1.25) continue; const q = d / RR, f = q < 1.4 ? Math.sin(Math.min(1.5, q * 1.25)) / (q * 1.25 + 1e-6) : 0.7, x = CX + u * f * 1.27, y = CY + v * f * 1.27, s = R * 1.27 * (1 - 0.34 * q * q) * 0.985; if (s < 8) continue; const g = pulse(t * 2, fr(d / 900 + Math.atan2(v, u) / TAU), 0.16), p = ngon(x, y, 6, s);
      poly(c, p, rad(c, x - s * 0.2, y - s * 0.25, s * 1.25, mix('#2fae7a', '#d8ffe0', 0.25 + g * 0.5), [0.6, mix('#0f6a4a', '#3fe09a', g * 0.6)], '#04261c'), '#02100c', 5);
      const fx = x + (18 * wave(t, 1) + u * 0.05) * 0.5, fy = y + (14 * wave(t, 1, 0.25) + v * 0.05) * 0.5, k = ((i * 3 + j * 5) % 5 + 5) % 5, n = k % 2 ? 8 : 6, fs = s * (0.44 + 0.08 * g); line(c, [[fx, fy], [fx + 4, y + s * 0.8]], al('#8fe07a', 0.7), 3); for (let m = 0; m < n; m++) { const a = (m / n) * TAU + 0.3 * wave(t, 1, k / 5); ell(c, fx + Math.cos(a) * fs * 0.55, fy + Math.sin(a) * fs * 0.55, fs * 0.5, fs * 0.24, a, al(PT[k], 0.92)); } circ(c, fx, fy, fs * 0.24, k === 1 ? '#8a4a1a' : '#ffe27a');
      ell(c, x - s * 0.34, y - s * 0.46, s * 0.3, s * 0.13, -0.6, al('#ffffff', 0.35 + 0.4 * g)); }
    c.fillStyle = rad(c, CX - 160, CY - 200, RR * 1.35, al('#ffffff', 0.14), [0.5, al('#ffffff', 0)], al('#00140e', 0.75)); c.fillRect(0, 0, W, H); });
  for (let i = 0; i < 20; i++) { const a = -0.9 + i * 0.095, L = 60 + (i % 3) * 30; line(c, [[CX + Math.cos(a) * (RR + 12), CY + Math.sin(a) * (RR + 12)], [CX + Math.cos(a + 0.02 * wave(t, 2, i * 0.1)) * (RR + L), CY + Math.sin(a + 0.02 * wave(t, 2, i * 0.1)) * (RR + L)]], '#1f8a66', 4); }
};
export const Z0451CompoundEye: React.FC = () => <Scene bg={BG} draw={DR} />;
