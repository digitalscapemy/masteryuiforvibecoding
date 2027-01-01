import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

type C = CanvasRenderingContext2D;
const mk = (f: (c: C) => void, w = W, h = H, s = 2) => { const k = document.createElement('canvas'); k.width = w * s; k.height = h * s; const c = k.getContext('2d', {willReadFrequently: true})!; c.scale(s, s); f(c); return k; };
const Cv: React.FC<{draw: (c: C, t: number) => void; bg?: (c: C) => void}> = ({draw, bg}) => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null), base = useMemo(() => (bg ? mk(bg) : null), [bg]);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true, alpha: false})! as C;
    c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
    if (base) c.drawImage(base, 0, 0);
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.save(); draw(c, t); c.restore();
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />;
};
type Stop = string | [number, string];
const st = (g: CanvasGradient, s: Stop[]) => { s.forEach((q, i) => (typeof q === 'string' ? g.addColorStop(s.length > 1 ? i / (s.length - 1) : 0, q) : g.addColorStop(q[0], q[1]))); return g; };
const rg = (c: C, x: number, y: number, r: number, ...s: Stop[]) => st(c.createRadialGradient(x, y, 0, x, y, r), s);
const full = (c: C, f: string | CanvasGradient) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const pg = (c: C, p: number[][], f: string | CanvasGradient, s?: string, w = 1) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); c.fillStyle = f; c.fill(); if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const ln = (c: C, p: number[][], s: string | CanvasGradient, w: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const at = (c: C, x: number, y: number, rot: number, s: number | [number, number], f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); if (typeof s === 'number') c.scale(s, s); else c.scale(s[0], s[1]); f(); c.restore(); };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(5)})`; };
const mx = (a: string, b: string, k0: number) => { const k = Math.max(0, Math.min(1, k0)), p = parseInt(a.slice(1), 16), q = parseInt(b.slice(1), 16), f = (s: number) => Math.round(((p >> s) & 255) * (1 - k) + ((q >> s) & 255) * k); return '#' + ((1 << 24) | (f(16) << 16) | (f(8) << 8) | f(0)).toString(16).slice(1); };
const sh = (c: C, x: number, y: number, rx: number, ry: number, a: number, h = '#000000') => { c.save(); c.translate(x, y); c.scale(1, ry / rx); c.fillStyle = rg(c, 0, 0, rx, ca(h, a), [0.5, ca(h, a * 0.55)], [1, ca(h, 0)]); c.fillRect(-rx, -rx, 2 * rx, 2 * rx); c.restore(); };
const grain = (c: C, a: number, seed = 5, n = 26000, dark = '#000000', light = '#ffffff') => { const r = mulberry32(seed); for (let i = 0; i < n; i++) { c.fillStyle = ca(r() > 0.5 ? light : dark, a * r()); c.fillRect(r() * W, r() * H, 1 + r() * 1.6, 1 + r() * 1.6); } };
const sm = (a: number, b: number, x: number) => { const k = Math.max(0, Math.min(1, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
/** Naik di a..b, turun di c..d (0..1..0). */
const ud = (t: number, a: number, b: number, c: number, d: number) => sm(a, b, t) * (1 - sm(c, d, t));
const star = (c: C, x: number, y: number, r: number, k: number, n: number, rot: number, f: string | CanvasGradient) => { c.beginPath(); for (let i = 0; i < n * 2; i++) { const a = rot - Math.PI / 2 + (i * Math.PI) / n, q = i % 2 ? r * k : r; c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.closePath(); c.fillStyle = f; c.fill(); };
/** Warna logam dari k 0..1 melalui senarai hentian. */
const ramp = (s: string[], k: number) => { const q = Math.max(0, Math.min(0.9999, k)) * (s.length - 1), i = Math.floor(q); return mx(s[i], s[i + 1], q - i); };

/** Origami: sehelai kertas emas melipat dirinya menjadi piala kemudian terbuka semula. */
const bg = (c: C) => { full(c, rg(c, 960, 600, 1300, '#4a86d8', '#2f62b0', '#1f4688')); for (let i = -12; i < 24; i++) { ln(c, [[i * 130, 0], [i * 130 + 620, H]], 'rgba(255,255,255,.05)', 2.5); ln(c, [[i * 130 + 620, 0], [i * 130, H]], 'rgba(255,255,255,.05)', 2.5); } grain(c, 0.05, 4, 24000); };
const draw = (c: C, t0: number) => {
  const t = fr(t0 + 0.5);
  const X = 960, Y = 640, T0 = [[-205, -104, 0, 104, 205], [-196, -100, 0, 100, 196], [-112, -58, 0, 58, 112], [-32, -18, 0, 18, 32], [-150, -74, 0, 74, 150]], TY = [-280, -130, 40, 150, 270], pr = (i: number, j: number) => ud(t, 0.08 + j * 0.045 + Math.abs(i - 2) * 0.02, 0.26 + j * 0.045 + Math.abs(i - 2) * 0.02, 0.66 + (4 - j) * 0.03, 0.82 + (4 - j) * 0.03), V = (i: number, j: number) => { const k = pr(i, j), lift = Math.sin(Math.PI * k), sx = (i - 2) * 150, sy = (j - 2) * 150, r = 0.16 * (1 - k), x0 = sx * Math.cos(r) - sy * Math.sin(r), y0 = (sx * Math.sin(r) + sy * Math.cos(r)) * 0.96; return [X + x0 + (T0[j][i] - x0) * k, Y + y0 + (TY[j] + (j === 0 ? 20 * Math.abs(i - 2) * 0 : 0) - y0) * k - 74 * lift * ((i + j) % 2 ? 1 : 0.2)]; }, hk = ud(t, 0.42, 0.52, 0.6, 0.68), all = pr(2, 2); sh(c, X + 24, Y + 300 - 90 * (1 - all), 420 - 190 * all, 70 - 22 * all, 0.5, '#0a1c44'); if (all < 0.5) { const p = [V(0, 0), V(4, 0), V(4, 4), V(0, 4)].map((q) => [q[0] + 18, q[1] + 22]); pg(c, p, `rgba(10,28,68,${0.34 * (1 - all * 2)})`); }
  if (hk > 0) for (const s of [-1, 1]) { const q = (x: number, y: number) => [X + s * (150 + (x - 150) * hk), Y + y]; pg(c, [q(170, -250), q(310, -226), q(286, -176), q(176, -194)], s > 0 ? '#c98a22' : '#f5cf6a', 'rgba(120,70,10,.4)', 2); pg(c, [q(310, -226), q(286, -176), q(250, -60), q(300, -110)], s > 0 ? '#a86c14' : '#d9a23a', 'rgba(120,70,10,.4)', 2); pg(c, [q(300, -110), q(250, -60), q(130, 10), q(140, -36)], s > 0 ? '#e0a832' : '#ffe08a', 'rgba(120,70,10,.4)', 2); }
  for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { const a = V(i, j), b = V(i + 1, j), d = V(i, j + 1), e = V(i + 1, j + 1), k = (pr(i, j) + pr(i + 1, j + 1)) / 2, F = (p: number[][], m: number) => { const cx = (p[0][0] + p[1][0] + p[2][0]) / 3 - X, base = 0.62 + 0.05 * Math.sin(m * 7.3 + i * 2 + j * 3), fo = 0.5 + 0.3 * Math.sin(m * 2.6 + i * 2.1 + j * 1.3) - cx / 900, mid = 0.45 * Math.sin(Math.PI * k) * (m % 2 ? 1 : -1), l = base * (1 - k) + fo * k + mid * 0.6; pg(c, p, ramp(['#8a5208', '#c98a1e', '#f0bc42', '#ffdf80', '#fff6cc'], l), 'rgba(130,78,10,.35)', 2); }; if ((i + j) % 2) { F([a, b, e], 1 + i); F([a, e, d], 2 + j); } else { F([a, b, d], 3 + i); F([b, e, d], 4 + j); } } if (hk > 0.01) { const s0 = 54 * hk; at(c, X, Y - 120, 0.2 * (1 - hk), 1, () => { star(c, 3, 5, s0, 0.48, 5, 0, 'rgba(110,64,8,.4)'); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5, b = a + Math.PI / 5, r0 = i % 2 ? s0 * 0.48 : s0, r1 = i % 2 ? s0 : s0 * 0.48; pg(c, [[0, 0], [Math.cos(a) * r0, Math.sin(a) * r0], [Math.cos(b) * r1, Math.sin(b) * r1]], i % 2 ? '#ffffff' : '#cfe0f5'); } }); for (let i = 0; i < 16; i++) { const a = (i / 16) * TAU, r = 340 + 60 * hk; if (Math.sin(a) < 0.3) pg(c, [[X + Math.cos(a) * r, Y - 40 + Math.sin(a) * r * 0.95], [X + Math.cos(a + 0.03) * (r + 64 * hk), Y - 40 + Math.sin(a + 0.03) * (r + 64 * hk) * 0.95], [X + Math.cos(a - 0.03) * (r + 64 * hk), Y - 40 + Math.sin(a - 0.03) * (r + 64 * hk) * 0.95]], ca('#ffffff', 0.8 * hk)); } }
  for (let i = 0; i < 8; i++) { const x = [170, 380, 1560, 1760, 230, 1690, 480, 1440][i], y = [220, 860, 210, 540, 560, 880, 300, 800][i], a = TAU * (i % 2 ? t : -t) + i, h = ['#ffffff', '#ffd25a', '#9ac4ff'][i % 3]; at(c, x, y + 14 * wave(t, 1, i * 0.2), a, 1, () => { pg(c, [[-3, 42], [38, -16], [0, -6]], 'rgba(10,28,68,.2)'); pg(c, [[0, -36], [32, 22], [0, 8]], h); pg(c, [[0, -36], [0, 8], [-32, 22]], mx(h, '#1f4688', 0.3)); }); }
};
export const C0565OrigamiTrophy: React.FC = () => <Cv draw={draw} bg={bg} />;
