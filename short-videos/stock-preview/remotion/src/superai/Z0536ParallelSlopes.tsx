import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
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
const iso = (s: number, ox: number, oy: number) => (x: number, y: number, z = 0) => [ox + (x - y) * s * 0.866, oy + (x + y) * s * 0.5 - z * s];
const box = (c: any, I: any, x: number, y: number, z: number, w: number, d: number, h: number, k: string, e?: string) => { const a = x + w, b = y + d, t = z + h; poly(c, [I(x, b, z), I(a, b, z), I(a, b, t), I(x, b, t)], mix(k, '#0a0820', 0.2), e, 1); poly(c, [I(a, y, z), I(a, b, z), I(a, b, t), I(a, y, t)], mix(k, '#0a0820', 0.42), e, 1); poly(c, [I(x, y, t), I(a, y, t), I(a, b, t), I(x, b, t)], mix(k, '#ffffff', 0.12), e, 1); };
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** banyak kereta luncur mainan di cerun selari; kereta meluncur, jejak. Teknik: isometrik. */
const BG = (c: any) => { fill(c, lin(c, 0, 0, W, H, '#cfe4f8', '#8fb4dc')); };
const DR = (c: any, t: number) => {
  const I = iso(36, 0, 0), N: any[] = []; for (let gx = 0; gx < 4; gx++) for (let gy = 0; gy < 3; gy++) N.push([gx, gy]); N.sort((a, b) => a[0] + a[1] - b[0] - b[1]).forEach(([gx, gy]) => { const id = gy * 4 + gx, ox = 800 + (gx - gy) * 330, oy = 110 + (gx + gy) * 158, bob = 8 * wave(t, 1, id / 12); at(c, ox, oy + bob, 0, 1, () => { const B = (x: number, y: number, z = 0) => I(x, y, z); const L = 7, Wd = 4.4, hz = (x: number) => 2.6 * (1 - ss(0.3, 5.2, x)) ; for (let k = 0; k < 7; k++) { const a = B(k + 0.5, Wd, -0.5); poly(c, [[a[0] - 20, a[1] - 4], [a[0] + 20, a[1] + 8], [a[0] + 2, a[1] + 30 + ((k * 7 + id) % 4) * 14]], '#9ab4cc'); } box(c, B, 0, 0, -0.9, L, Wd, 0.6, '#b8a08a'); // lereng salji
    const st = 14; for (let i = 0; i < st; i++) { const x0 = (i / st) * L, x1 = ((i + 1) / st) * L, h0 = hz(x0), h1 = hz(x1); poly(c, [B(x0, 0, h0 - 0.3), B(x1, 0, h1 - 0.3), B(x1, Wd, h1 - 0.3), B(x0, Wd, h0 - 0.3)], mix('#ffffff', '#b8d0ec', clamp((h0 - h1) * 1.5))); poly(c, [B(x0, Wd, -0.35), B(x1, Wd, -0.35), B(x1, Wd, h1 - 0.3), B(x0, Wd, h0 - 0.3)], '#c8dcf2'); } poly(c, [B(L, 0, -0.35), B(L, Wd, -0.35), B(L, Wd, -0.3), B(L, 0, -0.3)], '#a8c4e4'); const r = mulberry32(id + 3), gt = [1.5 + r() * 0.5, 3.1 + r() * 0.5, 4.6]; gt.forEach((x, q) => { const y = Wd / 2 + (q % 2 ? 0.95 : -0.95), p = B(x, y - 0.55, hz(x) - 0.3), m = B(x, y + 0.55, hz(x) - 0.3), k = q % 2 ? '#2f6fe0' : '#e8402f'; line(c, [p, [p[0], p[1] - 40]], k, 4); line(c, [m, [m[0], m[1] - 40]], k, 4); poly(c, [[p[0], p[1] - 40], [m[0], m[1] - 40], [m[0], m[1] - 22], [p[0], p[1] - 22]], k); }); for (const [x, y] of [[0.5, 0.4], [1.2, 3.9], [5.9, 0.5], [6.3, 3.8]]) { const p = B(x, y, hz(x) - 0.3); for (let q = 0; q < 3; q++) poly(c, [[p[0] - 21 + q * 5, p[1] - 9 - q * 17], [p[0], p[1] - 48 - q * 16], [p[0] + 21 - q * 5, p[1] - 9 - q * 17]], ['#2f7a6a', '#3f9a84', '#5fb89c'][q]); }
    // kereta luncur, setiap pulau kemahiran berbeza
    const sk = id / 11, u = fr(t * 2 + r()), pt = (q: number) => { const x = 0.35 + q * 6.3, am = 0.95 * (0.4 + 0.6 * sk), y = Wd / 2 - am * Math.cos(((x - 1.7) / 3.1) * TAU) + (1 - sk) * 0.5 * Math.sin(q * 19 + id); return [x, clamp(y, 0.5, Wd - 0.5)]; }; const tr: any[] = []; for (let q = 0; q <= 26; q++) { const v = u - (q / 26) * 0.5; if (v < 0) break; const [x, y] = pt(v); tr.push(B(x, y, hz(x) - 0.28)); } for (let q = 1; q < tr.length; q++) line(c, [tr[q - 1], tr[q]], al('#7fa4d0', 0.9 * (1 - q / 27)), 6); const [x, y] = pt(u), p = B(x, y, hz(x) - 0.3), al_ = Math.min(1, u * 12, (1 - u) * 12), k = ['#e8402f', '#2f6fe0', '#f4b82a', '#2fa88a'][id % 4], [x2, y2] = pt(Math.min(1, u + 0.02)), p2 = B(x2, y2, hz(x2) - 0.3), an = Math.atan2(p2[1] - p[1], p2[0] - p[0]); c.globalAlpha = al_; at(c, p[0], p[1] - 6, an, 1, () => { rr(c, -27, -2, 54, 7, 3, '#7a4a24'); rr(c, -21, -17, 36, 14, 5, k); rr(c, -8, -30, 24, 15, 7, '#2f3a4c'); circ(c, 10, -23, 3.4, '#6affe8'); line(c, [[-3, -30], [-6, -42]], '#2f3a4c', 3); }); c.globalAlpha = 1; if (u > 0.05) for (let q = 0; q < 4; q++) { const v = fr(t * 16 + q / 4); circ(c, p[0] - Math.cos(an) * (24 + v * 24), p[1] - Math.sin(an) * 20 - v * 20, 6 * (1 - v) * al_, '#ffffff'); }
    const f = B(6.2, 0.2, 1.1); rr(c, f[0] - 4, f[1] - 30, 58, 13, 6, '#ffffff'); rr(c, f[0] - 1, f[1] - 27, 52 * (0.25 + 0.72 * sk), 7, 3, k); }); });
  for (let i = 0; i < 70; i++) { const r = mulberry32(i + 90), u = fr(t * 2 + r()); circ(c, fr(r() + 0.05 * Math.sin(u * 6 + i)) * W, u * (H + 30) - 15, 2.5 + r() * 5, al('#ffffff', 0.85)); }
};
export const Z0536ParallelSlopes: React.FC = () => <Scene bg={BG} draw={DR} />;
