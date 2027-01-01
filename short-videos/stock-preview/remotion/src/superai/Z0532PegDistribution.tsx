import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const ss = (a: number, b: number, x: number) => { const k = clamp((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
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
const at = (c: any, x: number, y: number, r: number, s: any, fn: () => void) => { c.save(); c.translate(x, y); if (r) c.rotate(r); if (Array.isArray(s)) c.scale(s[0], s[1]); else if (s !== 1) c.scale(s, s); fn(); c.restore(); };
const clip = (c: any, shape: () => void, fn: () => void) => { c.save(); shape(); c.clip(); fn(); c.restore(); };
const drop = (c: any, a = 0.35, b = 18, x = 6, y = 10, h = '#000000') => { c.shadowColor = al(h, a); c.shadowBlur = b * 2; c.shadowOffsetX = x * 2; c.shadowOffsetY = y * 2; };
const undrop = (c: any) => { c.shadowColor = 'transparent'; c.shadowBlur = 0; c.shadowOffsetX = 0; c.shadowOffsetY = 0; };
const gear = (x: number, y: number, n: number, R: number, d: number, a = 0) => Array.from({length: n * 4}, (_, i) => { const u = a + ((Math.floor(i / 4) + [0, 0.2, 0.5, 0.7][i % 4]) * TAU) / n, r = i % 4 === 1 || i % 4 === 2 ? R : R - d; return [x + Math.cos(u) * r, y + Math.sin(u) * r]; });
const ball = (c: any, x: number, y: number, r: number, h: string, hi = 0.6) => circ(c, x, y, r, (() => { const g = c.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.05, x, y, r); g.addColorStop(0, mix(h, '#ffffff', hi)); g.addColorStop(0.45, h); g.addColorStop(1, mix(h, '#08061a', 0.5)); return g; })());
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** bebola jatuh melalui paku membentuk taburan; bebola melantun, lajur terisi. Teknik: steampunk. */
const NR = 11, GX = 68, GY = 52, X0 = 1120, Y0 = 210, NB = 190;
const BL = Array.from({length: NB}, (_, i) => { const r = mulberry32(i * 7 + 5); let k = 0; const d: number[] = []; for (let j = 0; j < NR; j++) { const s = r() > 0.5 ? 1 : 0; d.push(s); k += s; } return {d, k, o: r()}; });
const ORD = BL.map((b, i) => BL.slice(0, i).filter((q) => q.k === b.k).length);
const BG = (c: any) => { fill(c, lin(c, 0, 0, W, H, '#3a2418', '#1a0f0a')); for (let i = 0; i < 50; i++) { const r = mulberry32(i); line(c, [[0, r() * H], [W, r() * H]], al(r() > 0.5 ? '#8a5a38' : '#0a0503', 0.15), 2 + r() * 4); } drop(c, 0.7, 40, 14, 22); rr(c, X0 - 470, 50, 940, 990, 26, lin(c, 0, 50, 940, 1040, '#b8803f', [0.5, '#d8a860'], '#8a5a2a')); undrop(c); rr(c, X0 - 440, 80, 880, 930, 14, lin(c, 0, 80, 0, 1010, '#1f4a5a', '#0f2a38')); for (const a of [-1, 1]) for (const b of [0, 1]) { const x = X0 + a * 455, y = b ? 1025 : 65; circ(c, x, y, 13, '#f0d08a', '#6a4812', 3); line(c, [[x - 7, y - 5], [x + 7, y + 5]], '#6a4812', 3); } poly(c, [[X0 - 200, 80], [X0 - 26, 176], [X0 - 26, 196], [X0 - 240, 96]], '#d8a860'); poly(c, [[X0 + 200, 80], [X0 + 26, 176], [X0 + 26, 196], [X0 + 240, 96]], '#b8803f'); for (let k = 0; k <= NR + 1; k++) { const x = X0 + (k - (NR + 1) / 2) * GX; rr(c, x - 4, 780, 8, 224, 2, lin(c, x - 4, 0, x + 4, 0, '#f0d08a', '#8a6220')); } };
const DR = (c: any, t0: number) => {
  const t = fr(t0 + .64);
  const T1 = 0.66, sl = ss(0.84, 0.95, t); const bell: any[] = []; for (let i = 0; i <= 80; i++) { const u = (i / 80 - 0.5) * (NR + 1), g = Math.exp(-(u * u) / (2 * NR * 0.25)); bell.push([X0 + u * GX, 1000 - g * 206]); } line(c, bell, al('#ffe0a0', 0.25 + 0.5 * ss(0.5, 0.7, t) * (1 - sl)), 5);
  for (let j = 0; j < NR; j++) for (let i = 0; i <= j; i++) { const x = X0 + (i - j / 2) * GX, y = Y0 + 30 + j * GY; circ(c, x + 4, y + 6, 10, 'rgba(0,0,0,0.4)'); ball(c, x, y, 10, '#e0b04a', 0.9); } const bp = (x: number, y: number) => { circ(c, x + 3, y + 4, 9.5, 'rgba(0,0,0,0.35)'); ball(c, x, y, 9.5, '#5ab8f0', 0.95); };
  c.save(); c.beginPath(); c.rect(0, 0, W, 1006); c.clip(); BL.forEach((b, i) => { const st = (i / NB) * T1 + 0.01, dur = 0.17, u = (t - st) / dur; if (u < 0) return; const col = ORD[i], sx = X0 + (b.k - NR / 2) * GX - 21 + (col % 3) * 21, sy = 990 - Math.floor(col / 3) * 19; if (u >= 1) { bp(sx, sy + sl * (70 + sl * 200)); return; } if (u < 0.1) { bp(X0, lerp(120, Y0 + 12, u / 0.1)); return; } const q = ((u - 0.1) / 0.68) * NR, n = Math.floor(q), e = q - n; if (n < NR) { let k = 0; for (let m = 0; m < n; m++) k += b.d[m]; const xa = X0 + (k - n / 2) * GX, xb = X0 + (k + b.d[n] - (n + 1) / 2) * GX; bp(lerp(xa, xb, e), Y0 + 12 + n * GY + GY * e - 26 * Math.sin(e * Math.PI) * (1 - e * 0.3)); } else { const v = (u - 0.78) / 0.22; bp(lerp(X0 + (b.k - NR / 2) * GX, sx, v), lerp(Y0 + 12 + NR * GY, sy, v * v)); } });
  c.restore(); rr(c, X0 - 440, 1004, 880, 40, 4, lin(c, 0, 1004, 0, 1044, '#d8a860', '#8a5a2a')); for (let i = 0; i < 2; i++) at(c, 330, 400 + i * 222, (i ? -1 : 1) * TAU * t * 2 + (i ? 0.13 : 0), 1, () => { poly(c, gear(0, 0, 16, 128, 22), lin(c, -128, -128, 128, 128, '#f0d08a', '#8a6220'), '#4a300c', 4); circ(c, 0, 0, 78, '#2a1810'); for (let k = 0; k < 5; k++) { c.rotate(TAU / 5); rr(c, -9, 0, 18, 84, 4, '#c99a4a'); } circ(c, 0, 0, 24, '#f0d08a', '#4a300c', 4); });
};
export const Z0532PegDistribution: React.FC = () => <Scene bg={BG} draw={DR} />;
