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
const rad = (c: any, x: number, y: number, r: number, ...s: any[]) => stops(c.createRadialGradient(x, y, 0, x, y, r), s);
const fill = (c: any, f: any) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const paint = (c: any, f?: any, s?: any, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const poly = (c: any, p: any[], f?: any, s?: any, w?: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); paint(c, f, s, w); };
const line = (c: any, p: any[], s: any, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); paint(c, null, s, w); };
const circ = (c: any, x: number, y: number, r: number, f?: any, s?: any, w?: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); paint(c, f, s, w); };
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const glow = (c: any, x: number, y: number, r: number, h: string, a = 1) => { c.fillStyle = rad(c, x, y, r, al(h, a), [0.25, al(h, a * 0.5)], [0.55, al(h, a * 0.14)], al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const iso = (s: number, ox: number, oy: number) => (x: number, y: number, z = 0) => [ox + (x - y) * s * 0.866, oy + (x + y) * s * 0.5 - z * s];
const box = (c: any, I: any, x: number, y: number, z: number, w: number, d: number, h: number, k: string, e?: string) => { const a = x + w, b = y + d, t = z + h; poly(c, [I(x, b, z), I(a, b, z), I(a, b, t), I(x, b, t)], mix(k, '#0a0820', 0.2), e, 1); poly(c, [I(a, y, z), I(a, b, z), I(a, b, t), I(a, y, t)], mix(k, '#0a0820', 0.42), e, 1); poly(c, [I(x, y, t), I(a, y, t), I(a, b, t), I(x, b, t)], mix(k, '#ffffff', 0.12), e, 1); };
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** tetingkap kernel meluncur atas imej piksel; tetingkap bergerak, peta ciri terisi. Teknik: isometrik. */
const M = 16, pic = (x: number, y: number) => { const a = (x - 7.5) / 5.6, b = (6.6 - y) / 5.6 + 0.15, h = (a * a + b * b - 1) ** 3 - a * a * b * b * b; return h < 0 ? (x > 9 && y > 7 ? 0.62 : 0.85) : (x + y) % 7 === 0 ? 0.2 : 0.1; };
const KR = [[-1, -1, -1], [-1, 8, -1], [-1, -1, -1]], O = M - 2, out = (x: number, y: number) => { let s = 0; for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) s += KR[a][b] * pic(x + a, y + b); return clamp(Math.abs(s) / 3.6); };
const BG = (c: any) => { fill(c, lin(c, 0, 0, W, H, '#2b2e35', '#16181c')); };
const DR = (c: any, t0: number) => {
  const t = fr(t0 + 0.6);
  const A = iso(33, 640, 430), B = iso(33, 1300, 70 + 40), T = O * O, q = fr(t) < 0.9 ? (fr(t) / 0.9) * T : T, k = Math.min(T - 1, Math.floor(q)), e = ss(0.1, 0.9, q - Math.floor(q)), ky = Math.floor(k / O), kx = k % O, back = ky % 2 ? O - 1 - kx : kx, nx = k + 1 < T ? (Math.floor((k + 1) / O) % 2 ? O - 1 - ((k + 1) % O) : (k + 1) % O) : back, ny = k + 1 < T ? Math.floor((k + 1) / O) : ky, ret = ss(0.91, 0.99, fr(t)), wx = lerp(lerp(back, nx, e), 0, ret), wy = lerp(lerp(ky, ny, e), 0, ret);
  box(c, A, -0.4, -0.4, -0.5, M + 0.8, M + 0.8, 0.4, '#3a3e47'); for (let s = 0; s < 2 * M; s++) for (let x = 0; x < M; x++) { const y = s - x; if (y < 0 || y >= M) continue; const v = pic(x, y), inn = x > wx - 0.5 && x < wx + 2.5 && y > wy - 0.5 && y < wy + 2.5; box(c, A, x + 0.04, y + 0.04, 0, 0.92, 0.92, 0.12 + v * 0.9 + (inn ? 0.25 : 0), mix(mix('#454a55', '#f4f6ee', v), '#b8ff3a', inn ? 0.45 : 0)); }
  box(c, B, 0.6, 0.6, -0.5, O + 0.8, O + 0.8, 0.4, '#3a3e47'); for (let s = 0; s < 2 * O; s++) for (let x = 0; x < O; x++) { const y = s - x; if (y < 0 || y >= O) continue; const id = y * O + (y % 2 ? O - 1 - x : x), on = ss(id, id + 1, q) * (1 - ss(0.0, 1, (ret * (O * 2 + 4) - (x + y)) / 4)), v = out(x, y); box(c, B, x + 1.04, y + 1.04, 0, 0.92, 0.92, 0.1 + on * v * 1.9, mix('#454a55', mix('#5a6a2a', '#c8ff4a', v), on)); }
  // kernel dan alur
  const fl = 1.5, cn = [[wx, wy], [wx + 3, wy], [wx + 3, wy + 3], [wx, wy + 3]], tg = B(wx + 1.5, wy + 1.5, 1.6); cn.forEach(([x, y]) => line(c, [A(x, y, fl), tg], al('#b8ff3a', 0.55 * (1 - ret)), 2.5)); poly(c, cn.map(([x, y]) => A(x, y, fl)), al('#b8ff3a', 0.16), '#b8ff3a', 6); for (let i = 1; i < 3; i++) { line(c, [A(wx + i, wy, fl), A(wx + i, wy + 3, fl)], '#b8ff3a', 2.5); line(c, [A(wx, wy + i, fl), A(wx + 3, wy + i, fl)], '#b8ff3a', 2.5); } for (const [x, y] of cn) line(c, [A(x, y, fl), A(x, y, 0.3)], al('#b8ff3a', 0.6), 2); glow(c, tg[0], tg[1], 70, '#b8ff3a', 0.8 * (1 - ret)); circ(c, tg[0], tg[1], 8, '#ffffff');
};
export const Z0460KernelWindow: React.FC = () => <Scene bg={BG} draw={DR} />;
