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
const pf = (c: C, d: string, f: string | CanvasGradient) => { c.fillStyle = f; c.fill(new Path2D(d)); };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: string | CanvasGradient, rot = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); c.fill(); };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number | number[], f: string | CanvasGradient) => { c.fillStyle = f; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
const pg = (c: C, p: number[][], f: string | CanvasGradient, s?: string, w = 1) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); c.fillStyle = f; c.fill(); if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const ln = (c: C, p: number[][], s: string | CanvasGradient, w: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const at = (c: C, x: number, y: number, rot: number, s: number | [number, number], f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); if (typeof s === 'number') c.scale(s, s); else c.scale(s[0], s[1]); f(); c.restore(); };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(5)})`; };
const mx = (a: string, b: string, k0: number) => { const k = Math.max(0, Math.min(1, k0)), p = parseInt(a.slice(1), 16), q = parseInt(b.slice(1), 16), f = (s: number) => Math.round(((p >> s) & 255) * (1 - k) + ((q >> s) & 255) * k); return '#' + ((1 << 24) | (f(16) << 16) | (f(8) << 8) | f(0)).toString(16).slice(1); };
const glow = (c: C, x: number, y: number, r: number, h: string, a: number, add = true) => { if (a <= 0 || r <= 0) return; const o = c.globalCompositeOperation; if (add) c.globalCompositeOperation = 'lighter'; c.fillStyle = rg(c, x, y, r, ca(h, a), [0.35, ca(h, a * 0.4)], [1, ca(h, 0)]); c.fillRect(x - r, y - r, 2 * r, 2 * r); c.globalCompositeOperation = o; };
const sm = (a: number, b: number, x: number) => { const k = Math.max(0, Math.min(1, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
/** Naik di a..b, turun di c..d (0..1..0). */
const ud = (t: number, a: number, b: number, c: number, d: number) => sm(a, b, t) * (1 - sm(c, d, t));
const arr = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
/** Mozek: lukis scene kecil, kemudian warnakan jubin berjitter daripadanya. */
const mosa = (size: number, seed: number, gap = 1.6) => { const r = mulberry32(seed), nx = Math.ceil(W / size), ny = Math.ceil(H / size), K = mk(() => {}, W, H, 1 / 8), kc = K.getContext('2d', {willReadFrequently: true})!; const T = arr(nx * ny, (i) => { const x = (i % nx) * size, y = Math.floor(i / nx) * size, j = () => gap + r() * size * 0.12; return {p: [[x + j(), y + j()], [x + size - j(), y + j()], [x + size - j(), y + size - j()], [x + j(), y + size - j()]], x: Math.min(W / 8 - 1, Math.floor((x + size / 2) / 8)), y: Math.min(H / 8 - 1, Math.floor((y + size / 2) / 8)), n: (r() - 0.5) * 30, s: r()}; }); return (c: C, t: number, grout: string, f: (k: C) => void) => { kc.setTransform(1 / 8, 0, 0, 1 / 8, 0, 0); kc.lineCap = 'round'; kc.lineJoin = 'round'; f(kc); const d = kc.getImageData(0, 0, W / 8, H / 8).data; full(c, grout); for (const q of T) { const i = (q.y * (W / 8) + q.x) * 4, g = q.n + 20 * Math.max(0, wave(t, 1, q.s)) ** 6; c.fillStyle = `rgb(${d[i] + g | 0},${d[i + 1] + g | 0},${d[i + 2] + g | 0})`; c.beginPath(); c.moveTo(q.p[0][0], q.p[0][1]); c.lineTo(q.p[1][0], q.p[1][1]); c.lineTo(q.p[2][0], q.p[2][1]); c.lineTo(q.p[3][0], q.p[3][1]); c.fill(); } }; };

/** Mozek: burung merak mengembangkan ekor penuh, mata bulu berkilau teal, emas dan ungu. */
const Z = mosa(12, 8, 0.6); const draw = (c: C, t0: number) => Z(c, t0, '#232a4a', (k) => {
  const t = fr(t0 + 0.5), op = ud(t, 0.04, 0.34, 0.68, 0.95), X = 960, Y = 900; full(k, '#151a36'); glow(k, X, Y - 200, 900, '#3a2a7a', 0.9, false); for (let i = 0; i < 40; i++) el(k, (i * 397) % W, (i * 211) % H, 9, 9, mx('#2a2f5f', '#ffd98a', 0.6 * Math.max(0, wave(t, 2, i * 0.37)))); rr(k, 0, 980, W, 110, 0, '#1f5a5a'); const sp = 0.12 + 1.34 * op, rows: [number, number, number][] = [[760, 19, 1], [600, 15, 0.9], [440, 11, 0.78]]; rows.forEach(([L0, n, s], j) => { const L = L0 * (0.55 + 0.45 * op); for (let q = 0; q < n; q++) { const i = (q % 2 ? 1 : -1) * Math.ceil(q / 2) + (n % 2 ? 0 : 0.5), a = -Math.PI / 2 + (i / ((n - 1) / 2)) * sp * 1.02 + 0.014 * wave(t, 4, i * 0.1), x = X + Math.cos(a) * L, y = Y - 60 + Math.sin(a) * L * 1.04, sh1 = Math.max(0, wave(t, 2, -Math.abs(i) * 0.06 - j * 0.15)) * op; ln(k, [[X, Y - 60], [x, y]], j % 2 ? '#1f8f8a' : '#2fa87a', 15 * s); for (let m = 4; m < 9; m++) { const u = m / 10; for (const d of [-1, 1]) { const px0 = X + Math.cos(a) * L * u, py = Y - 60 + Math.sin(a) * L * u * 1.04; ln(k, [[px0, py], [px0 + Math.cos(a + d * 0.7) * 44 * s, py + Math.sin(a + d * 0.7) * 44 * s]], '#2fc09a', 9); } } at(k, x, y, a + Math.PI / 2, s * (0.7 + 0.3 * op), () => { pf(k, 'M0 74C-62 34 -62 -60 0 -84C62 -60 62 34 0 74Z', mx('#1fa88a', '#a8ffd8', 0.5 * sh1)); el(k, 0, -12, 43, 48, mx('#e0a02a', '#fff3b0', sh1)); el(k, 0, -6, 31, 35, mx('#2fc0d0', '#d0ffff', 0.6 * sh1)); el(k, 0, 0, 20, 23, '#4a2a9a'); }); } }); pf(k, `M${X - 74} ${Y + 20}C${X - 130} ${Y - 90} ${X - 90} ${Y - 210} ${X - 30} ${Y - 270}L${X + 34} ${Y - 270}C${X + 92} ${Y - 210} ${X + 130} ${Y - 90} ${X + 74} ${Y + 20}Z`, '#1f5fc0'); pf(k, `M${X - 40} ${Y}C${X - 76} ${Y - 90} ${X - 40} ${Y - 180} ${X} ${Y - 220}C${X + 40} ${Y - 180} ${X + 76} ${Y - 90} ${X + 40} ${Y}Z`, '#3f8fe8'); const hx0 = X + 12 * wave(t, 2), hy = Y - 360; ln(k, [[X, Y - 220], [hx0, hy]], '#2f78d8', 66); el(k, hx0, hy - 18, 52, 50, '#3f8fe8'); for (let i = -2; i < 3; i++) { ln(k, [[hx0, hy - 60], [hx0 + i * 24, hy - 126]], '#2fc09a', 8); el(k, hx0 + i * 25, hy - 134, 14, 14, i % 2 ? '#ffd24a' : '#a06af0'); } pg(k, [[hx0 - 14, hy - 10], [hx0 + 14, hy - 10], [hx0, hy + 30]], '#ffc83a'); for (const s of [-1, 1]) { el(k, hx0 + s * 25, hy - 24, 16, 14, '#ffffff'); el(k, hx0 + s * 24, hy - 23, 8, 8, '#14102a'); ln(k, [[X + s * 30, Y + 14], [X + s * 34, Y + 90]], '#e0a02a', 15); ln(k, [[X + s * 10, Y + 92], [X + s * 62, Y + 92]], '#e0a02a', 13); }
});
export const C0595PeacockPride: React.FC = () => <Cv draw={draw} />;
