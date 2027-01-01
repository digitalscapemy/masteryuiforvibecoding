import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, useT} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = clamp((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const mix = (a: string, b: string, k: number) => { const p = RGB(a), q = RGB(b), j = clamp(k); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * j).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${RGB(h).join(',')},${clamp(a)})`;
const stops = (g: any, s: any[]) => { s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const lin = (c: any, x0: number, y0: number, x1: number, y1: number, ...s: any[]) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
const fill = (c: any, f: any) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const paint = (c: any, f?: any, s?: any, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const poly = (c: any, p: any[], f?: any, s?: any, w?: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); paint(c, f, s, w); };
const line = (c: any, p: any[], s: any, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); paint(c, null, s, w); };
const circ = (c: any, x: number, y: number, r: number, f?: any, s?: any, w?: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); paint(c, f, s, w); };
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const rr = (c: any, x: number, y: number, w: number, h: number, r: number, f?: any, s?: any, lw?: number) => { c.beginPath(); c.roundRect(x, y, w, h, r); paint(c, f, s, lw); };
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** kepala sensor membaca jalur warna; kepala bergerak, graf berubah. Teknik: gaya swiss. */
const SW_ = ['#e8402f', '#f2822a', '#f7c62a', '#8fc43a', '#2fa86a', '#2fb0c0', '#2f6fd8', '#5a45c0', '#a83fb0', '#e84a8a', '#8a5a3a', '#2a2d34'];
const BG = (c: any) => { fill(c, '#fafafa'); SW_.forEach((h, i) => { c.fillStyle = h; c.fillRect(120 + i * 140, 130, 140, 330); for (let k = 0; k < 3; k++) { c.fillStyle = al('#ffffff', 0.2 + k * 0.2); c.fillRect(120 + i * 140, 130 + k * 0 + 330 - (3 - k) * 36, 140, 36); } }); c.fillStyle = '#16181c'; c.fillRect(120, 1000, 1680, 5); for (let i = 0; i < 4; i++) rr(c, 120, 60 + i * 0, 260, 14, 0, '#16181c'); rr(c, 410, 60, 90, 14, 0, '#e8402f'); };
const DR = (c: any, t: number) => {
  const q = 5.5 - 5.5 * Math.cos(TAU * t), hx = 190 + q * 140, k = Math.min(11, Math.floor(q + 0.5)), g = clamp((q + 0.5 - k - 0.35) / 0.3) * 0 + 0, cA = SW_[Math.floor(q)], cB = SW_[Math.min(11, Math.floor(q) + 1)], m = ss(0.35, 0.65, q - Math.floor(q)), col = mix(cA, cB, m), rgb = RGB(col); void g;
  rr(c, 120, 482, 1680, 10, 0, '#16181c'); // rel
  c.fillStyle = al('#ffffff', 0.35); c.fillRect(hx - 26, 130, 52, 330); rr(c, hx - 30, 126, 60, 338, 0, null, '#16181c', 8); rr(c, hx - 80, 462, 160, 120, 10, '#16181c'); circ(c, hx, 522, 40, col, '#ffffff', 8); for (const s of [-1, 1]) circ(c, hx + s * 52, 492, 9, '#8a8f98'); poly(c, [[hx - 26, 582], [hx + 26, 582], [hx, 620]], '#16181c');
  // tiga bar RGB + lengkung spektrum
  ['#e8402f', '#2fa86a', '#2f6fd8'].forEach((h, i) => { const v = rgb[i] / 255; c.fillStyle = '#ececee'; c.fillRect(120 + i * 110, 680, 86, 320); c.fillStyle = h; c.fillRect(120 + i * 110, 1000 - 320 * v, 86, 320 * v); c.fillStyle = '#16181c'; c.fillRect(120 + i * 110, 1000 - 320 * v - 8, 86, 8); });
  const p: any[] = []; for (let i = 0; i <= 120; i++) { const u = i / 120, v = (rgb[2] / 255) * Math.exp(-(((u - 0.2) / 0.13) ** 2)) + (rgb[1] / 255) * Math.exp(-(((u - 0.5) / 0.14) ** 2)) + (rgb[0] / 255) * Math.exp(-(((u - 0.8) / 0.13) ** 2)); p.push([540 + u * 860, 992 - v * 280 - 3 * Math.sin(u * 60 + TAU * t * 8) * v]); } poly(c, [[540, 1000], ...p, [1400, 1000]], lin(c, 540, 0, 1400, 0, '#5a45c0', '#2f6fd8', '#2fa86a', '#f7c62a', '#e8402f')); line(c, p, '#16181c', 7); circ(c, 1620, 840, 160, col); circ(c, 1620, 840, 160, null, '#16181c', 8); for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU - Math.PI / 2, s = i === k ? 15 : 8; circ(c, 1620 + Math.cos(a) * 196, 840 + Math.sin(a) * 196 * 0.92, s, SW_[i]); }
};
export const Z0486SwatchReader: React.FC = () => <Scene bg={BG} draw={DR} />;
