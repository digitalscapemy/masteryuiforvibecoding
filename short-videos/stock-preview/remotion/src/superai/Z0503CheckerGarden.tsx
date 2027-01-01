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
const rad = (c: any, x: number, y: number, r: number, ...s: any[]) => stops(c.createRadialGradient(x, y, 0, x, y, r), s);
const fill = (c: any, f: any) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const paint = (c: any, f?: any, s?: any, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const poly = (c: any, p: any[], f?: any, s?: any, w?: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); paint(c, f, s, w); };
const line = (c: any, p: any[], s: any, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); paint(c, null, s, w); };
const circ = (c: any, x: number, y: number, r: number, f?: any, s?: any, w?: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); paint(c, f, s, w); };
const ell = (c: any, x: number, y: number, rx: number, ry: number, a = 0, f?: any, s?: any, w?: number) => { c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), a, 0, TAU); paint(c, f, s, w); };
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const rr = (c: any, x: number, y: number, w: number, h: number, r: number, f?: any, s?: any, lw?: number) => { c.beginPath(); c.roundRect(x, y, w, h, r); paint(c, f, s, lw); };
const at = (c: any, x: number, y: number, r: number, s: any, fn: () => void) => { c.save(); c.translate(x, y); if (r) c.rotate(r); if (Array.isArray(s)) c.scale(s[0], s[1]); else if (s !== 1) c.scale(s, s); fn(); c.restore(); };
const sh = (c: any, x: number, y: number, rx: number, ry: number, a = 0.35, h = '#000000') => at(c, x, y, 0, [1, ry / rx], () => { c.fillStyle = rad(c, 0, 0, rx, al(h, a), [0.5, al(h, a * 0.6)], al(h, 0)); c.fillRect(-rx, -rx, rx * 2, rx * 2); });
const iso = (s: number, ox: number, oy: number) => (x: number, y: number, z = 0) => [ox + (x - y) * s * 0.866, oy + (x + y) * s * 0.5 - z * s];
const box = (c: any, I: any, x: number, y: number, z: number, w: number, d: number, h: number, k: string, e?: string) => { const a = x + w, b = y + d, t = z + h; poly(c, [I(x, b, z), I(a, b, z), I(a, b, t), I(x, b, t)], mix(k, '#0a0820', 0.2), e, 1); poly(c, [I(a, y, z), I(a, b, z), I(a, b, t), I(a, y, t)], mix(k, '#0a0820', 0.42), e, 1); poly(c, [I(x, y, t), I(a, y, t), I(a, b, t), I(x, b, t)], mix(k, '#ffffff', 0.12), e, 1); };
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** papan dam dengan buah batu bermain sendiri; buah melompat. Teknik: isometrik. */
const BG = (c: any) => { fill(c, lin(c, 0, 0, W, H, '#cfe6a8', '#8fbf72')); const r = mulberry32(4); for (let i = 0; i < 260; i++) { const x = r() * W, y = r() * H; line(c, [[x, y], [x + 6, y - 14]], al('#5a9a4a', 0.5), 3); } for (let i = 0; i < 44; i++) { const x = r() * W, y = r() * H; for (let k = 0; k < 5; k++) circ(c, x + Math.cos(k * 1.256) * 8, y + Math.sin(k * 1.256) * 8, 6, '#ffffff'); circ(c, x, y, 5, '#f4c23a'); } };
const MV = [[0, [1, 2], [2, 3], 0.0], [1, [6, 5], [5, 4], 0.14], [0, [2, 3], [4, 5], 0.28], [1, [3, 6], [5, 4], 0.44]] as any[];
const DR = (c: any, t: number) => {
  const I = iso(66, 1060, 190), N = 8; box(c, I, -0.5, -0.5, -0.7, N + 1, N + 1, 0.6, '#8a5a34'); for (let x = 0; x < N; x++) for (let y = 0; y < N; y++) box(c, I, x, y, -0.1, 1, 1, 0.1, (x + y) % 2 ? '#3f7a4a' : '#f4ecd0');
  const pc: any[] = []; for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) if ((x + y) % 2) { if (x < 3 && !(x === 1 && y === 2)) pc.push([0, x, y, 0]); if (x > 4 && !(x === 6 && y === 5) && !(x === 5 && y === 2)) pc.push([1, x, y, 0]); }
  // dua buah bergerak dalam gelung tertutup
  const hop = (pts: any[], T: number) => { const n = pts.length, q = fr(T) * n, k = Math.floor(q), e = ss(0.35, 0.85, q - k), a = pts[k], b = pts[(k + 1) % n]; return [lerp(a[0], b[0], e), lerp(a[1], b[1], e), 1.5 * Math.sin(e * Math.PI)]; }; const A = hop([[1, 2], [2, 3], [4, 3], [3, 4], [2, 1]].map((q, i) => (i === 2 ? [3, 2] : q)), t), B = hop([[6, 5], [5, 4], [4, 5], [5, 6]], t + 0.1), C2 = hop([[5, 2], [4, 1], [3, 0], [4, 1]], t + 0.05); pc.push([0, ...A], [1, ...B], [1, ...C2]); void MV;
  const st = (k: number, x: number, y: number, z: number) => { const p = I(x + 0.5, y + 0.5, 0), q = I(x + 0.5, y + 0.5, z), r = mulberry32(Math.round(x * 7 + y * 3) * 0 + k * 5 + 3); sh(c, p[0], p[1] + 3, 48 - z * 6, 24 - z * 3, 0.45 - z * 0.14); void r; for (let h = 0; h < 2; h++) { const yy = q[1] - 6 - h * 15, rx = 42 - h * 6; c.beginPath(); c.ellipse(q[0], yy, rx, rx * 0.5, 0, 0, Math.PI); c.ellipse(q[0], yy - 12, rx, rx * 0.5, 0, Math.PI, 0, true); c.closePath(); paint(c, k ? '#1f2a2a' : '#c9b48a'); ell(c, q[0], yy - 12, rx, rx * 0.5, 0, k ? '#3a4a4a' : '#f4e6c4'); } ell(c, q[0] - 8, q[1] - 38, 15, 6, -0.2, al('#ffffff', k ? 0.25 : 0.7)); circ(c, q[0] + 2, q[1] - 34, 7, k ? '#5ac08a' : '#e0705a'); };
  pc.sort((a, b) => a[1] + a[2] - b[1] - b[2]).forEach(([k, x, y, z]) => st(k, x, y, z)); for (const [p, h] of [[A, '#f4c23a'], [B, '#5ac08a']] as any[]) { const q = I(Math.round(p[0]) + 0.5, Math.round(p[1]) + 0.5, 0.0), s = 0.5; void s; poly(c, [[0.06, 0.06], [0.94, 0.06], [0.94, 0.94], [0.06, 0.94]].map(([a, b]) => I(Math.round(p[0]) + a, Math.round(p[1]) + b, 0)), null, al(h, 0.9), 5); void q; }
  for (let i = 0; i < 2; i++) { const a = TAU * (t + i / 2), x = 480 + Math.cos(a) * 190 + i * 800, y = 300 + Math.sin(a * 2) * 90 + i * 380, f = Math.abs(Math.sin(TAU * t * 20 + i)); sh(c, x + 20, y + 70, 30, 10, 0.25); for (const s of [-1, 1]) { ell(c, x + s * 17 * f, y - 6, 20 * f + 2, 24, s * 0.3, i ? '#f4a03a' : '#8a7ae0'); ell(c, x + s * 13 * f, y + 16, 13 * f + 2, 14, 0, i ? '#f4c86a' : '#b0a4f0'); } rr(c, x - 3, y - 20, 6, 42, 3, '#3a2a2a'); }
};
export const Z0503CheckerGarden: React.FC = () => <Scene bg={BG} draw={DR} />;
