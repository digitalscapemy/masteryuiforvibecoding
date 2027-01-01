import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, pulse, useT, wave} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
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
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const glow = (c: any, x: number, y: number, r: number, h: string, a = 1) => { c.fillStyle = rad(c, x, y, r, al(h, a), [0.25, al(h, a * 0.5)], [0.55, al(h, a * 0.14)], al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const iso = (s: number, ox: number, oy: number) => (x: number, y: number, z = 0) => [ox + (x - y) * s * 0.866, oy + (x + y) * s * 0.5 - z * s];
const along = (p: any[], k: number) => { let L = 0; const s: number[] = []; for (let i = 1; i < p.length; i++) { L += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); s.push(L); } const d = clamp(k) * L; let i = s.findIndex((v) => v >= d); if (i < 0) i = s.length - 1; const a = p[i], b = p[i + 1], q = s[i] - (i ? s[i - 1] : 0), u = q ? (d - (i ? s[i - 1] : 0)) / q : 0; return [lerp(a[0], b[0], u), lerp(a[1], b[1], u), Math.atan2(b[1] - a[1], b[0] - a[0])]; };
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** kurier cahaya di grid bandar; jejak cahaya berbelok. Teknik: neon. */
const PN = '#ff2f9a', TN = '#1af0d8', BH = (() => { const r = mulberry32(12), o: any[] = []; for (let y = 0; y < 9; y++) for (let x = 0; x < 9; x++) { const d = Math.hypot(x - 4, y - 4); o.push([x * 2, y * 2, 0.3 + r() * 0.7 + Math.max(0, 1.3 - d * 0.3) * r(), r()]); } return o; })();
const CI = iso(64, 960, 40);
const BG = (c: any) => { fill(c, lin(c, 0, 0, 0, H, '#050509', '#0a0814')); for (let i = -1; i < 10; i++) { const a = CI(i * 2 - 0.35, -1.5, 0), b = CI(i * 2 - 0.35, 18, 0), e = CI(-1.5, i * 2 - 0.35, 0), f = CI(18, i * 2 - 0.35, 0); line(c, [a, b], al('#3a2a6a', 0.55), 15); line(c, [e, f], al('#3a2a6a', 0.55), 15); } };
const DR = (c: any, t: number) => {
  const G = (x: number, y: number) => CI(x * 2 - 0.35, y * 2 - 0.35, 0), RT = [[[0, 2], [4, 2], [4, 5], [8, 5], [8, 8], [5, 8], [5, 3], [0, 3], [0, 2]], [[7, 0], [7, 4], [2, 4], [2, 8], [6, 8], [6, 1], [3, 1], [3, 0], [7, 0]], [[1, 1], [1, 6], [7, 6], [7, 3], [4, 3], [4, 1], [1, 1]], [[8, 2], [5, 2], [5, 7], [1, 7], [1, 5], [3, 5], [3, 2], [8, 2], [8, 2]]] as any[], rts: any[] = []; RT.forEach((r, i) => [0, 1, 2].forEach((j) => { const p = r.map((q: any) => G(q[0], q[1])), u = (i % 2 ? 1 - fr(t + j / 3) : fr(t + j / 3)), K = (i + j) % 2 ? PN : TN, tr = Array.from({length: 26}, (_, k) => along(p, fr(u - (i % 2 ? -1 : 1) * k * 0.0042))); rts.push({tr, K}); })); rts.forEach(({tr, K}) => { glow(c, tr[0][0], tr[0][1], 90, K, 0.9); for (let k = 0; k < 25; k++) line(c, [tr[k], tr[k + 1]], al(mix(K, '#ffffff', k < 3 ? 0.7 : 0), 1 - k / 25), 9 - k * 0.24); });
  BH.forEach(([x, y, h, r]) => { const A = (a: number, b: number, z: number) => CI(x + 0.22 + a * 0.9, y + 0.22 + b * 0.9, z), K = r > 0.5 ? PN : TN, pl = pulse(t * 2, fr((x + y) / 34), 0.12); poly(c, [A(0, 1, 0), A(1, 1, 0), A(1, 1, h), A(0, 1, h)], '#0d0b1a', al(K, 0.75), 2.5); poly(c, [A(1, 0, 0), A(1, 1, 0), A(1, 1, h), A(1, 0, h)], '#090812', al(K, 0.75), 2.5); poly(c, [A(0, 0, h), A(1, 0, h), A(1, 1, h), A(0, 1, h)], mix('#141024', K, 0.12 + 0.4 * pl), K, 3); const n = Math.floor(h * 3); for (let i = 0; i < n; i++) for (let j = 0; j < 3; j++) { const q = mulberry32(Math.floor(r * 999) + i * 7 + j * 31)(), on = q > 0.55 ? 0.5 + 0.5 * wave(t, 1 + Math.floor(q * 3), q * 9) : 0.08, z = (i + 0.3) / 3; line(c, [A(0.16 + j * 0.28, 1, z), A(0.32 + j * 0.28, 1, z)], al(K, on), 5); line(c, [A(1, 0.16 + j * 0.28, z), A(1, 0.32 + j * 0.28, z)], al(K, on * 0.7), 5); } if (r > 0.78) { const p = A(0.5, 0.5, h), q = A(0.5, 0.5, h + 0.5); line(c, [p, q], K, 3); circ(c, q[0], q[1], 5, '#ffffff'); glow(c, q[0], q[1], 46, K, 0.5 + 0.5 * wave(t, 4, r)); } });
};
export const Z0586NeonCouriers: React.FC = () => <Scene bg={BG} draw={DR} />;
