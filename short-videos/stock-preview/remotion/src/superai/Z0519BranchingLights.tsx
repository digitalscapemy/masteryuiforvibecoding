import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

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
const glow = (c: any, x: number, y: number, r: number, h: string, a = 1) => { c.fillStyle = rad(c, x, y, r, al(h, a), [0.25, al(h, a * 0.5)], [0.55, al(h, a * 0.14)], al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const ngon = (x: number, y: number, n: number, R: number, a = 0) => Array.from({length: n}, (_, i) => [x + Math.cos(a + (i * TAU) / n) * R, y + Math.sin(a + (i * TAU) / n) * R]);
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** hutan keputusan, cahaya memilih dahan; cahaya mendaki dahan bercabang. Teknik: low-poly. */
const TREE = (x: number, y: number, L: number, a: number, d: number, sd: number): any[] => { const r = mulberry32(sd), e = [x + Math.cos(a) * L, y + Math.sin(a) * L], n: any = {a: [x, y], b: e, d, k: []}; if (d < 5) for (const s of [-1, 1]) n.k.push(...TREE(e[0], e[1], L * (0.74 + r() * 0.1), a + s * (0.36 + r() * 0.16), d + 1, sd * 2 + (s > 0 ? 1 : 0) + 7)); return [n]; };
const TS = [[420, 900, 190, 3], [960, 930, 226, 11], [1500, 900, 184, 23]].map(([x, y, L, s]) => TREE(x, y, L, -Math.PI / 2, 0, s)[0]);
const BG = (c: any) => { fill(c, lin(c, 0, 0, 0, H, '#141a44', [0.6, '#2f3f7a'], '#5a6aa0')); const r = mulberry32(4); for (let i = 0; i < 90; i++) poly(c, ngon(r() * W, r() * 600, 4, 1 + r() * 3.4), al('#dfe8ff', 0.5 + r() * 0.5)); poly(c, ngon(1700, 170, 9, 62), '#f4f0d8'); poly(c, ngon(1724, 156, 9, 56), '#1b2250'); for (let l = 0; l < 3; l++) for (let i = 0; i < 10; i++) { const x = i * 220 - 40 + r() * 70, h = 150 + r() * 130, y = 880 + l * 50; poly(c, [[x - 170, y], [x, y - h], [x + 30, y]], ['#26336a', '#1f2b5c', '#18224a'][l]); poly(c, [[x, y - h], [x + 170, y], [x + 30, y]], ['#2f3d78', '#26346a', '#1e2a56'][l]); } poly(c, [[0, 900], [500, 880], [960, 920], [1400, 880], [W, 900], [W, H], [0, H]], '#1a3a3a'); for (let i = 0; i < 40; i++) { const x = r() * W, y = 900 + r() * 170, s = 50 + r() * 90; poly(c, [[x - s, y], [x, y - s * 0.3], [x + s, y]], al(r() > 0.5 ? '#2f5a50' : '#102a2c', 0.5)); } };
const DR = (c: any, t: number) => {
  TS.forEach((T, ti) => { const go: any[][] = []; const pk = (n: any, s: number, p: any[]): void => { p.push(n); if (n.k.length) pk(n.k[mulberry32(s * 31 + n.d)() > 0.5 ? 1 : 0], s, p); }; for (let s = 0; s < 4; s++) { const p: any[] = []; pk(T, s + ti * 10, p); go.push(p); } const seg = (n: any, sw: number) => { const q = n.d / 5, mv = (p: any, d: number) => [p[0] + 11 * wave(t, 1, ti * 0.3) * (d / 5) ** 2 * 2, p[1]]; const A = mv(n.a, n.d), B = mv(n.b, n.d + 1), w0 = 34 * (1 - q) ** 1.3 + 5, w1 = 34 * (1 - (n.d + 1) / 6) ** 1.3 + 3, an = Math.atan2(B[1] - A[1], B[0] - A[0]) + Math.PI / 2, cs = Math.cos(an), sn = Math.sin(an); void sw; let lit = 0; go.forEach((p, s) => { const i = p.indexOf(n); if (i >= 0) { const d = fr(t - s / 4 - ti / 12) * 12 - i; lit = Math.max(lit, d > 0 ? Math.exp(-Math.max(0, d - 1) * 0.9) * ss(0, 0.6, d) : 0); } }); poly(c, [[A[0] + cs * w0, A[1] + sn * w0], A, B, [B[0] + cs * w1, B[1] + sn * w1]], mix('#3a2f56', '#ffd06a', lit)); poly(c, [[A[0] - cs * w0, A[1] - sn * w0], A, B, [B[0] - cs * w1, B[1] - sn * w1]], mix('#5a4a78', '#ffe8a8', lit)); if (n.d === 5) { const s = 30 + ((ti * 7 + Math.round(n.a[0])) % 4) * 6, k = ['#2f8a6a', '#3fa880', '#1f6a5a'][Math.round(Math.abs(n.b[0])) % 3]; if (lit > 0.1) glow(c, B[0], B[1], 90, '#ffd06a', lit * 0.9); poly(c, ngon(B[0], B[1], 5, s, n.b[0]), mix(k, '#ffe08a', lit)); poly(c, ngon(B[0], B[1], 5, s, n.b[0]).slice(0, 3).concat([[B[0], B[1]]]), mix(mix(k, '#ffffff', 0.16), '#fff6d0', lit)); } n.k.forEach((m: any) => seg(m, 0)); }; seg(T, 0); go.forEach((p, s) => { const d = fr(t - s / 4 - ti / 12) * 12, i = Math.floor(d); if (i < 6) { const n = p[i], u = d - i, al_ = ss(0, 0.5, d) * ss(6, 5.5, d), x = lerp(n.a[0], n.b[0], u) + 11 * wave(t, 1, ti * 0.3) * ((n.d + u) / 5) ** 2 * 2, y = lerp(n.a[1], n.b[1], u); glow(c, x, y, 90, '#fff0b0', al_); poly(c, ngon(x, y, 6, 13 * al_, t * TAU), '#ffffff'); } }); });
};
export const Z0519BranchingLights: React.FC = () => <Scene bg={BG} draw={DR} />;
