import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, useT} from '../lib';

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
const at = (c: any, x: number, y: number, r: number, s: any, fn: () => void) => { c.save(); c.translate(x, y); if (r) c.rotate(r); if (Array.isArray(s)) c.scale(s[0], s[1]); else if (s !== 1) c.scale(s, s); fn(); c.restore(); };
const ngon = (x: number, y: number, n: number, R: number, a = 0) => Array.from({length: n}, (_, i) => [x + Math.cos(a + (i * TAU) / n) * R, y + Math.sin(a + (i * TAU) / n) * R]);
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** jubin heksagon bertukar susunan; heksagon berpusing mengelilingi jiran. Teknik: geometri hex. */
const HS = 62, hx = (q: number, r: number) => [700 + (q + r / 2) * HS * 1.7321, 540 + r * HS * 1.5];
const PL = (() => { const ord: number[][] = [[0, 0]], D = [[1, 0], [0, 1], [-1, 1], [-1, 0], [0, -1], [1, -1]]; for (let R = 1; R <= 3; R++) { let q = 0, r = -R; for (let s = 0; s < 6; s++) for (let i = 0; i < R; i++) { ord.push([q, r]); q += D[s][0]; r += D[s][1]; } } return ord; })();
const BG = (c: any) => { fill(c, lin(c, 0, 0, W, H, '#0e3a2c', '#082218')); for (let r = -8; r <= 8; r++) for (let q = -14; q <= 20; q++) { const p = hx(q, r); poly(c, ngon(p[0], p[1], 6, HS - 5, Math.PI / 6), '#10402f', al('#2a6a50', 0.55), 2); } };
const DR = (c: any, t0: number) => {
  const t = fr(t0 + .03);
  // tiga cincin; setiap cincin berputar satu langkah heks serentak berselang arah
  const st_ = t * 18, k = Math.floor(st_), e = ss(0.1, 0.72, st_ - k), rs = [1, 2, 3], tile = (x: number, y: number, rot: number, K: string, h: number, m: number) => { const HS = 62 - h * 0.85; poly(c, ngon(x + 8 + h * 0.5, y + 12 + h * 0.8, 6, HS - 4, Math.PI / 6 + rot), 'rgba(0,14,8,0.42)'); poly(c, ngon(x, y + 7, 6, HS - 4, Math.PI / 6 + rot), mix(K, '#04140c', 0.5)); poly(c, ngon(x, y, 6, HS - 4, Math.PI / 6 + rot), K, al('#ffffff', 0.35), 2.5); at(c, x, y, rot, 1, () => { const ink = K === '#e8b84a' ? '#6a4a0c' : K === '#a8ecc8' ? '#1a6a4a' : '#8ae0b4'; for (let i = 0; i < 3; i++) { const a = (i / 3) * TAU + (m % 2) * Math.PI / 3 + Math.PI / 6 * 0; line(c, [[0, 0], [Math.cos(a) * 50, Math.sin(a) * 50]], ink, 6); circ(c, Math.cos(a) * 30, Math.sin(a) * 30, 7, ink); } circ(c, 0, 0, 13, K, ink, 6); }); };
  const out: any[] = []; rs.forEach((R) => { const n = R * 6, off = 1 + 3 * R * (R - 1), dir = R === 2 ? -1 : 1, mv = (k + R) % 3 === 0 ? 0 : 1; let done = 0; for (let i = 0; i < k; i++) done += (i + R) % 3 === 0 ? 0 : 1; for (let i = 0; i < n; i++) { const a = ((i + dir * done) % n + n) % n, b = ((a + dir * mv) % n + n) % n, A = PL[off + a], B = PL[off + b], p0 = hx(A[0], A[1]), p1 = hx(B[0], B[1]), g = mv ? e : 0, per = R * 2, id = i % per; const K = id === 0 ? '#e8b84a' : id % 2 ? '#a8ecc8' : '#2f8a66'; out.push([lerp(p0[0], p1[0], g), lerp(p0[1], p1[1], g), mv ? dir * g * Math.PI * 2 / 3 : 0, K, Math.sin(g * Math.PI) * 16, i]); } }); out.forEach((o) => tile(o[0], o[1], o[2], o[3], o[4], o[5])); const pc = hx(0, 0); tile(pc[0], pc[1], -TAU * t, '#e8b84a', 8, 0); for (let i = 0; i < 2; i++) { const u = fr(t * 6 + i / 2); poly(c, ngon(pc[0], pc[1], 6, 60 + u * 400, Math.PI / 6), null, al('#ffe8a0', 0.55 * (1 - u)), 5); }
};
export const Z0571HexReconfigure: React.FC = () => <Scene bg={BG} draw={DR} />;
