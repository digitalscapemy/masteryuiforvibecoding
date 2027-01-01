import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, useT, wave} from '../lib';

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
const circ = (c: any, x: number, y: number, r: number, f?: any, s?: any, w?: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); paint(c, f, s, w); };
const ell = (c: any, x: number, y: number, rx: number, ry: number, a = 0, f?: any, s?: any, w?: number) => { c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), a, 0, TAU); paint(c, f, s, w); };
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** sfera menari dalam formasi; formasi bertukar. Teknik: minimal 3D. */
const F0: number[][][] = (() => { const N = 37, hex: number[][] = []; for (let q = -3; q <= 3; q++) for (let r = -3; r <= 3; r++) if (Math.abs(q + r) <= 3) hex.push([(q + r / 2) * 118, r * 102]); const ring = Array.from({length: N}, (_, i) => i === 0 ? [0, 0] : i < 13 ? [Math.cos((i / 12) * TAU) * 190, Math.sin((i / 12) * TAU) * 190] : [Math.cos(((i - 13) / 24) * TAU) * 400, Math.sin(((i - 13) / 24) * TAU) * 400]), spi = Array.from({length: N}, (_, i) => { const a = i * 2.39996, r = 68 * Math.sqrt(i); return [Math.cos(a) * r, Math.sin(a) * r]; }), pet = Array.from({length: N}, (_, i) => { if (!i) return [0, 0]; const a = ((i - 1) / 36) * TAU, r = 260 + 160 * Math.cos(a * 6); return [Math.cos(a) * r, Math.sin(a) * r]; }); const so = (A: number[][]) => A.slice().sort((m, n) => Math.hypot(m[0], m[1]) - Math.hypot(n[0], n[1])); const base = so(hex), match = (A: number[][], B: number[][]) => { const L = B.slice(); return A.map((a) => { let b = 0, d = 1e9; L.forEach((p, i) => { const e = Math.hypot(p[0] - a[0], p[1] - a[1]); if (e < d) { d = e; b = i; } }); return L.splice(b, 1)[0]; }); }; const B = match(base, ring), C = match(B, spi), D = match(C, pet); return [base, B, C, D]; })();
const BG = (c: any) => { fill(c, rad(c, 960, 480, 1300, '#fff6f8', [0.6, '#fbdfe6'], '#eab8c6')); };
const DR = (c: any, t: number) => {
  const q = fr(t + 0.02) * 4, k = Math.floor(q), e = q - k, A = F0[k], B = F0[(k + 1) % 4], P = A.map((a, i) => { const d = (Math.hypot(a[0], a[1]) / 420) * 0.16, m = ss(0.3 + d, 0.8 + d, e), tw = Math.sin(m * Math.PI), x = lerp(a[0], B[i][0], m), y = lerp(a[1], B[i][1], m), an = tw * 0.5 * (k % 2 ? 1 : -1) + 0.1 * wave(t, 1), cs = Math.cos(an), sn = Math.sin(an); return [x * cs - y * sn, x * sn + y * cs, tw * 60 + 14 * Math.max(0, wave(t, 4, i * 0.07)), i]; }); P.forEach(([x, y, h]) => { const X = 960 + x * 1.12 + 26 + h * 0.5, Y = 540 + y * 1.12 + 34 + h * 0.7; c.fillStyle = rad(c, X, Y, 64 + h * 0.3, al('#7a2040', 0.5 - h * 0.003), [0.55, al('#7a2040', 0.24)], al('#7a2040', 0)); c.fillRect(X - 110, Y - 110, 220, 220); }); P.sort((a, b) => a[2] - b[2]).forEach(([x, y, h, i]) => { const X = 960 + x * 1.12, Y = 540 + y * 1.12 - h * 0.15, R = 45 * (1 + h / 420), K = i === 0 ? '#8a1a3c' : i % 3 === 0 ? '#ffffff' : i % 3 === 1 ? '#f48aa8' : '#8a1a3c'; circ(c, X, Y, R, rad(c, X - R * 0.35, Y - R * 0.4, R * 1.6, mix(K, '#ffffff', 0.75), [0.3, K], [0.75, mix(K, '#4a0a24', K === '#ffffff' ? 0.2 : 0.35)], mix(K, '#2a0414', 0.55))); ell(c, X - R * 0.34, Y - R * 0.42, R * 0.24, R * 0.15, -0.7, al('#ffffff', 0.9)); }); for (let i = 0; i < 2; i++) { const u = fr(t * 4 + i / 2); circ(c, 960, 540, 430 + u * 420, null, al('#c84a70', 0.22 * (1 - u)), 5); }
};
export const Z0570SphereBallet: React.FC = () => <Scene bg={BG} draw={DR} />;
