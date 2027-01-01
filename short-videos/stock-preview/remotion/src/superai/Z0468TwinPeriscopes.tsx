import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const al = (h: string, a: number) => `rgba(${RGB(h).join(',')},${clamp(a)})`;
const stops = (g: any, s: any[]) => { s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const lin = (c: any, x0: number, y0: number, x1: number, y1: number, ...s: any[]) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
const fill = (c: any, f: any) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const paint = (c: any, f?: any, s?: any, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const poly = (c: any, p: any[], f?: any, s?: any, w?: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); paint(c, f, s, w); };
const circ = (c: any, x: number, y: number, r: number, f?: any, s?: any, w?: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); paint(c, f, s, w); };
const ell = (c: any, x: number, y: number, rx: number, ry: number, a = 0, f?: any, s?: any, w?: number) => { c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), a, 0, TAU); paint(c, f, s, w); };
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const rr = (c: any, x: number, y: number, w: number, h: number, r: number, f?: any, s?: any, lw?: number) => { c.beginPath(); c.roundRect(x, y, w, h, r); paint(c, f, s, lw); };
const path = (c: any, d: string, f?: any, s?: any, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const at = (c: any, x: number, y: number, r: number, s: any, fn: () => void) => { c.save(); c.translate(x, y); if (r) c.rotate(r); if (Array.isArray(s)) c.scale(s[0], s[1]); else if (s !== 1) c.scale(s, s); fn(); c.restore(); };
const clip = (c: any, shape: () => void, fn: () => void) => { c.save(); shape(); c.clip(); fn(); c.restore(); };
const grain = (c: any, n: number, h: string, a: number, z = 1.4, seed = 7) => { const r = mulberry32(seed); for (let i = 0; i < n; i++) { c.fillStyle = al(h, a * r()); c.fillRect(r() * W, r() * H, z * (0.5 + r()), z * (0.5 + r())); } };
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** dua periskop melihat satu pulau dalam 3D; periskop menoleh, ombak. Teknik: poster retro. */
const R1 = '#d8402f', CR = '#f6e6c4', TL = '#1f6f78', D = '#123a48';
const BG = (c: any) => { fill(c, CR); for (let i = 0; i < 28; i++) poly(c, [[960, 560], [960 + Math.cos((i * TAU) / 28) * 1600, 560 + Math.sin((i * TAU) / 28) * 1600], [960 + Math.cos(((i + 0.5) * TAU) / 28) * 1600, 560 + Math.sin(((i + 0.5) * TAU) / 28) * 1600]], al('#e8a04a', 0.35)); circ(c, 960, 470, 200, R1); grain(c, 12000, '#8a5a2a', 0.2, 2.4); };
const isl = (c: any, a: string, b: string, k: string) => { path(c, 'M-170 0 Q-120 -50 -50 -56 L-10 -150 L50 -70 Q130 -50 180 0Z', a); path(c, 'M-10 -150 L50 -70 L10 -60Z', b); for (const [x, s] of [[-96, 1], [104, 0.8]]) at(c, x, -40, 0, s, () => { path(c, 'M-4 10 Q2 -40 14 -76 L22 -74 Q12 -36 8 10Z', k); for (let i = 0; i < 6; i++) path(c, `M17 -76 Q${17 + Math.cos(i * 1.05) * 36} ${-92 + Math.sin(i * 1.05) * 14} ${17 + Math.cos(i * 1.05) * 58} ${-66 + Math.sin(i * 1.05) * 30}`, null, k, 8); }); };
const DR = (c: any, t: number) => {
  const wv = (y: number, A: number, n: number, s: number, f: string) => { c.beginPath(); c.moveTo(0, H); for (let x = 0; x <= W; x += 10) c.lineTo(x, y + A * Math.sin((x / W) * TAU * n + s * TAU * t) - A * 0.5 * Math.abs(Math.sin((x / W) * TAU * n * 0.5 + (s * TAU * t) / 2))); c.lineTo(W, H); c.closePath(); paint(c, f); };
  at(c, 960, 700, 0, 1, () => isl(c, TL, '#2f8f8a', D)); wv(716, 10, 8, 2, '#3f9a98'); const tn = 0.5 * wave(t, 1);
  [[430, 1], [1490, -1]].forEach(([x, s], i) => { const b = 12 * wave(t, 2, i * 0.3), y = 560 + b; for (let q = 0; q < 2; q++) { const u = fr(t * 2 + q / 2); ell(c, x, 840, 70 + u * 110, 12 + u * 16, 0, null, al(CR, 1 - u), 6); } rr(c, x - 30, y, 60, 480, 0, lin(c, x - 30, 0, x + 30, 0, '#2a5a68', '#6fb0b0', D)); for (let q = 0; q < 3; q++) rr(c, x - 36, y + 70 + q * 110, 72, 18, 4, R1); rr(c, x - 44, y - 90, 88, 110, 22, D); const ca = s * (70 + 26 * tn * s); path(c, `M${x} ${y - 90} L${x + ca} ${y - 92} L${x + ca} ${y + 2} L${x} ${y}Z`, D); ell(c, x + ca, y - 45, 18 + 8 * Math.abs(tn), 52, 0, R1); ell(c, x + ca + s * 3, y - 45, 12 + 6 * Math.abs(tn), 38, 0, '#bfe8e0'); ell(c, x + ca + s * 6, y - 60, 5, 12, 0, '#ffffff'); poly(c, [[x + ca + s * 10, y - 70], [960 - s * 130, 560], [960 + s * 130, 720], [x + ca + s * 10, y - 20]], al('#fff6d8', 0.26)); });
  // gabungan imej stereo: dua bulatan bertumpu
  const q = 0.5 + 0.5 * wave(t, 1, 0.25), o = 34 * q; for (const [s, h] of [[-1, R1], [1, '#2fa8a8']] as any[]) circ(c, 960 + s * (o + 74), 210, 128, al(h, 0.0), h, 10); clip(c, () => { c.beginPath(); c.arc(960 - o - 74, 210, 124, 0, TAU); }, () => { fill(c, al('#f2b89a', 1)); at(c, 960 - 20 - o, 268, 0, 0.66, () => isl(c, R1, '#a8281f', '#a8281f')); }); clip(c, () => { c.beginPath(); c.arc(960 + o + 74, 210, 124, 0, TAU); }, () => { fill(c, al('#9fd8d0', 0.8)); at(c, 960 + 20 + o, 268, 0, 0.66, () => isl(c, '#2fa8a8', TL, D)); at(c, 960 - 20 - o, 268, 0, 0.66, () => isl(c, al(R1, 0.5), al(R1, 0.5), al(R1, 0.5))); }); wv(800, 20, 5, -2, TL); wv(880, 24, 4, 3, D); wv(960, 20, 3, -2, '#0c2a36');
};
export const Z0468TwinPeriscopes: React.FC = () => <Scene bg={BG} draw={DR} />;
