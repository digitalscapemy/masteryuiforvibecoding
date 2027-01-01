import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, pulse, useT, wave} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const mix = (a: string, b: string, k: number) => { const p = RGB(a), q = RGB(b), j = clamp(k); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * j).toString(16).padStart(2, '0')).join(''); };
const stops = (g: any, s: any[]) => { s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const lin = (c: any, x0: number, y0: number, x1: number, y1: number, ...s: any[]) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
const fill = (c: any, f: any) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const paint = (c: any, f?: any, s?: any, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const poly = (c: any, p: any[], f?: any, s?: any, w?: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); paint(c, f, s, w); };
const line = (c: any, p: any[], s: any, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); paint(c, null, s, w); };
const circ = (c: any, x: number, y: number, r: number, f?: any, s?: any, w?: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); paint(c, f, s, w); };
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const at = (c: any, x: number, y: number, r: number, s: any, fn: () => void) => { c.save(); c.translate(x, y); if (r) c.rotate(r); if (Array.isArray(s)) c.scale(s[0], s[1]); else if (s !== 1) c.scale(s, s); fn(); c.restore(); };
const iso = (s: number, ox: number, oy: number) => (x: number, y: number, z = 0) => [ox + (x - y) * s * 0.866, oy + (x + y) * s * 0.5 - z * s];
const box = (c: any, I: any, x: number, y: number, z: number, w: number, d: number, h: number, k: string, e?: string) => { const a = x + w, b = y + d, t = z + h; poly(c, [I(x, b, z), I(a, b, z), I(a, b, t), I(x, b, t)], mix(k, '#0a0820', 0.2), e, 1); poly(c, [I(a, y, z), I(a, b, z), I(a, b, t), I(a, y, t)], mix(k, '#0a0820', 0.42), e, 1); poly(c, [I(x, y, t), I(a, y, t), I(a, b, t), I(x, b, t)], mix(k, '#ffffff', 0.12), e, 1); };
const kf = (t: number, k: number[][]) => { const x = fr(t); let i = k.length - 1; for (let j = 0; j < k.length; j++) if (x >= k[j][0]) i = j; if (x < k[0][0]) i = k.length - 1; const a = k[i], b = k[(i + 1) % k.length], s = fr(b[0] - a[0]) || 1, u = fr(x - a[0]) / s; return a[1] + (b[1] - a[1]) * u * u * (3 - 2 * u); };
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** robot rel mengambil buku dari gudang rak; troli bergerak, buku dihantar. Teknik: isometrik. */
const I = iso(47, 1110, 300), COL = ['#7c5cff', '#f4c33c', '#ff7a5c', '#4fc0b0', '#3b3470'];
const BG = (c: any) => { fill(c, lin(c, 0, 0, W, H, '#f6f4ff', '#d8d2f2')); poly(c, [I(-3, -3), I(17, -3), I(17, 15), I(-3, 15)], '#e9e5fb'); for (let i = -3; i <= 17; i += 2) line(c, [I(i, -3), I(i, 15)], '#dcd6f4', 2); };
const shelf = (c: any, x: number, L: number, s: number) => { for (let k = 0; k < 4; k++) { box(c, I, x, 0, k * 1.5, 1.5, L, 0.12, '#cfc8ee'); const r = mulberry32(s * 17 + k); for (let y = 0.15; y < L - 0.4; y += 0.5) { const gap = (Math.round(y * 10) * 3 + k * 7 + s) % 9 === 0; const h = 0.75 + r() * 0.4, q = (r() * 5) | 0; if (!gap) box(c, I, x + 0.1, y, k * 1.5 + 0.12, 1.3, 0.42, h, COL[q]); } } for (const y of [0, L - 0.15]) box(c, I, x + 1.36, y, 0, 0.14, 0.15, 6.1, '#ffffff'); box(c, I, x, 0, 6, 1.5, L, 0.14, '#ffffff'); };
const DR = (c: any, t: number) => {
  const X = [0, 5, 10]; X.forEach((x, q) => {
    shelf(c, x, 11, q + 1);
    const dir = q % 2 ? 1 : 0, y = kf(t + q * 0.31, [[0, 1], [0.12, 1], [0.3, 7.5], [0.42, 7.5], [0.62, 3.6], [0.72, 3.6], [0.9, 1]]), z = kf(t + q * 0.31, [[0, 0.3], [0.12, 0.3], [0.3, 4.6], [0.42, 4.6], [0.62, 1.7], [0.72, 1.7], [0.9, 0.3]]), u = fr(t + q * 0.31), arm = Math.max(pulse(u, 0.36, 0.045), pulse(u, 0.67, 0.045), pulse(u, 0.02, 0.05)), has = u > 0.36 || u < 0.04;
    const rx = x + 2.3; box(c, I, rx + 0.1, -1, 0, 0.5, 13, 0.1, '#3b3470'); box(c, I, rx, y, 0.1, 0.7, 1.3, 0.35, '#3b3470'); box(c, I, rx + 0.22, y + 0.1, 0.45, 0.22, 0.22, 6.2, '#f4c33c'); 
    box(c, I, rx + 0.02 - arm * 0.8, y + 0.35, z + 0.2, 0.7 + arm * 0.8, 0.7, 0.16, '#ffffff'); if (has) box(c, I, rx - arm * 0.5, y + 0.45, z + 0.36, 0.55, 0.45, 0.9, '#ff7a5c'); box(c, I, rx + 0.1, y - 0.1, z, 0.55, 0.45, 0.7, '#7c5cff'); circ(c, ...(I(rx + 0.65, y + 0.1, z + 0.45) as [number, number]), 7, mix('#3b3470', '#7dffcf', 0.5 + 0.5 * wave(t, 6, q / 3)));
  });
  // konveyor hadapan membawa buku keluar
  box(c, I, -2, 12.4, 0, 17, 1.4, 0.5, '#ffffff'); for (let i = 0; i < 17; i++) { const x = -2 + ((i + t * 6) % 17); line(c, [I(x, 12.4, 0.5), I(x, 13.8, 0.5)], '#cfc8ee', 3); } for (let i = 0; i < 6; i++) { const u = fr(i / 6 + t / 1), x = -2 + u * 16; at(c, 0, 0, 0, 1, () => { c.globalAlpha = Math.min(1, u * 12, (1 - u) * 12); box(c, I, x, 12.7, 0.5, 1, 0.8, 0.3, COL[i % 5]); box(c, I, x + 0.06, 12.74, 0.8, 0.94, 0.74, 0.22, COL[(i + 2) % 5]); c.globalAlpha = 1; }); }
};
export const Z0409ShelfRetriever: React.FC = () => <Scene bg={BG} draw={DR} />;
