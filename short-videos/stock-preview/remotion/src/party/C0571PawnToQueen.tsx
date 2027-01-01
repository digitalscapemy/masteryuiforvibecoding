import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {H, TAU, useT, W} from '../lib';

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
const lg = (c: C, x0: number, y0: number, x1: number, y1: number, ...s: Stop[]) => st(c.createLinearGradient(x0, y0, x1, y1), s);
const rg = (c: C, x: number, y: number, r: number, ...s: Stop[]) => st(c.createRadialGradient(x, y, 0, x, y, r), s);
const full = (c: C, f: string | CanvasGradient) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: string | CanvasGradient, rot = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); c.fill(); };
const es = (c: C, x: number, y: number, rx: number, ry: number, s: string | CanvasGradient, w: number, rot = 0, a0 = 0, a1 = TAU) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, a0, a1); c.stroke(); };
const pg = (c: C, p: number[][], f: string | CanvasGradient, s?: string, w = 1) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); c.fillStyle = f; c.fill(); if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(5)})`; };
const mx = (a: string, b: string, k0: number) => { const k = Math.max(0, Math.min(1, k0)), p = parseInt(a.slice(1), 16), q = parseInt(b.slice(1), 16), f = (s: number) => Math.round(((p >> s) & 255) * (1 - k) + ((q >> s) & 255) * k); return '#' + ((1 << 24) | (f(16) << 16) | (f(8) << 8) | f(0)).toString(16).slice(1); };
const glow = (c: C, x: number, y: number, r: number, h: string, a: number, add = true) => { if (a <= 0 || r <= 0) return; const o = c.globalCompositeOperation; if (add) c.globalCompositeOperation = 'lighter'; c.fillStyle = rg(c, x, y, r, ca(h, a), [0.35, ca(h, a * 0.4)], [1, ca(h, 0)]); c.fillRect(x - r, y - r, 2 * r, 2 * r); c.globalCompositeOperation = o; };
const sh = (c: C, x: number, y: number, rx: number, ry: number, a: number, h = '#000000') => { c.save(); c.translate(x, y); c.scale(1, ry / rx); c.fillStyle = rg(c, 0, 0, rx, ca(h, a), [0.5, ca(h, a * 0.55)], [1, ca(h, 0)]); c.fillRect(-rx, -rx, 2 * rx, 2 * rx); c.restore(); };
const vig = (c: C, a: number, h = '#000000') => { c.fillStyle = st(c.createRadialGradient(W / 2, H / 2, H * 0.45, W / 2, H / 2, W * 0.62), [ca(h, 0), ca(h, a)]); c.fillRect(0, 0, W, H); };
const sm = (a: number, b: number, x: number) => { const k = Math.max(0, Math.min(1, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
/** Naik di a..b, turun di c..d (0..1..0). */
const ud = (t: number, a: number, b: number, c: number, d: number) => sm(a, b, t) * (1 - sm(c, d, t));
/** Jasad putaran tampak depan: prof [jejari, y]; col = gradien melintang; ry = nisbah elips. */
const lathe = (c: C, x: number, prof: number[][], col: Stop[], ry = 0.16) => {
  const R = Math.max(...prof.map((p) => p[0])), a = prof[0], z = prof[prof.length - 1];
  c.beginPath(); c.moveTo(x - a[0], a[1]); prof.forEach((p) => c.lineTo(x - p[0], p[1])); c.ellipse(x, z[1], z[0], z[0] * ry, 0, Math.PI, 0, true); [...prof].reverse().forEach((p) => c.lineTo(x + p[0], p[1])); c.closePath();
  c.fillStyle = lg(c, x - R, 0, x + R, 0, ...col); c.fill();
};
/** Licinkan profil (Catmull-Rom). */
const crv = (p: number[][], n = 10) => { const o: number[][] = []; for (let i = 0; i < p.length - 1; i++) { const a = p[Math.max(0, i - 1)], b = p[i], d = p[i + 1], e = p[Math.min(p.length - 1, i + 2)]; for (let k = 0; k < n; k++) { const u = k / n; o.push(b.map((_, j) => 0.5 * (2 * b[j] + (d[j] - a[j]) * u + (2 * a[j] - 5 * b[j] + 4 * d[j] - e[j]) * u * u + (3 * b[j] - a[j] - 3 * d[j] + e[j]) * u * u * u))); } } o.push(p[p.length - 1]); return o; };
const beam = (c: C, x: number, y: number, ang: number, len: number, w0: number, w1: number, h: string, a: number) => { c.save(); c.globalCompositeOperation = 'lighter'; c.translate(x, y); c.rotate(ang); for (const k of [1, 0.66, 0.36]) { c.fillStyle = lg(c, 0, 0, 0, len, ca(h, a * 0.5), [0.5, ca(h, a * 0.2)], [1, ca(h, 0)]); c.beginPath(); c.moveTo(-w0 * k, 0); c.lineTo(w0 * k, 0); c.lineTo(w1 * k, len); c.lineTo(-w1 * k, len); c.fill(); } c.restore(); };

/** Render gradien: bidak catur gading meluncur, bersinar dan bertukar menjadi permaisuri. */
const PJ = (x: number, z: number, y = 0) => { const s = 900 / (z + 700); return [960 + x * s, 430 + (430 - y) * s, s]; }; const bg = (c: C) => { full(c, lg(c, 0, 0, 0, 760, '#1a130e', '#4a3320', '#8a6236')); glow(c, 960, 620, 900, '#ffcf8a', 0.3); for (let j = 7; j >= 0; j--) for (let i = -6; i < 6; i++) { const z = -260 + j * 190, p = [PJ(i * 190, z + 190), PJ(i * 190 + 190, z + 190), PJ(i * 190 + 190, z), PJ(i * 190, z)], d = (i + j) % 2 !== 0; pg(c, p, d ? mx('#2a1a10', '#4a3220', j / 8) : mx('#efe0c2', '#c9a878', j / 8), d ? '#2a1a10' : '#e8d5b0', 1); } c.fillStyle = lg(c, 0, 560, 0, 740, '#5a3f26', 'rgba(90,63,38,0)'); c.fillRect(0, 540, W, 240); };
const IV: Stop[] = [[0, '#6a5236'], [0.12, '#c9ae82'], [0.28, '#fffdf4'], [0.42, '#f2e4c4'], [0.64, '#b89a6a'], [0.82, '#e8d4a8'], [1, '#5f4a30']], EB: Stop[] = [[0, '#050403'], [0.16, '#3a322c'], [0.28, '#9a8f86'], [0.38, '#3f3630'], [0.7, '#14100d'], [0.88, '#4a4038'], [1, '#040303']]; const PW = [[2, -270], [30, -263], [47, -236], [43, -206], [24, -186], [21, -180], [50, -171], [48, -161], [23, -152], [25, -112], [42, -54], [64, -41], [66, -29], [80, -18], [82, 0]], QN = [[2, -430], [14, -420], [16, -404], [52, -396], [40, -352], [26, -330], [50, -320], [48, -306], [26, -296], [28, -200], [44, -76], [70, -56], [72, -36], [86, -24], [88, 0]];
const ps0 = (k: number) => crv(QN.map((b, i) => [PW[i][0] + (b[0] - PW[i][0]) * k, PW[i][1] + (b[1] - PW[i][1]) * k]), 6); const pc = (c: C, x: number, z: number, s0: number, k: number, col: Stop[], a = 1) => { const p = PJ(x, z), s = p[2] * s0; c.save(); c.globalAlpha = a; sh(c, p[0] + 26 * s, p[1] + 2, 136 * s, 30 * s, 0.6, '#140a04'); const pr = ps0(k).map(([r, y]) => [r * s, p[1] + y * s]); lathe(c, p[0], pr, col, 0.22); if (k > 0.5) for (let i = 0; i < 7; i++) { const an = (i / 6) * Math.PI, xx = p[0] + Math.cos(an) * 50 * s, yy = p[1] - (396 - Math.sin(an) * 7) * s; el(c, xx, yy - 6 * s, 9 * s * (k - 0.5) * 2, 11 * s * (k - 0.5) * 2, col === IV ? '#ffe7a8' : '#6a5f56'); } c.restore(); };
const draw = (c: C, t0: number) => {
  const t = fr(t0 + 0.62), m = sm(0.08, 0.42, t), k = sm(0.38, 0.54, t), out = sm(0.88, 0.97, t), x = -470 + 660 * m, gl = ud(t, 0.3, 0.46, 0.5, 0.7), z = -10; pc(c, -760, 940, 1.3, 0, EB); pc(c, 380, 1000, 1.3, 1, EB); pc(c, 760, 940, 1.3, 0, EB); pc(c, -190, 980, 1.3, 0, EB); const p = PJ(x, z), f = Math.max(gl, 0.24 * k * (1 - out)); glow(c, p[0], p[1] - 260, 620, '#ffcf6a', 0.55 * f); beam(c, p[0], -60, 0, 1150, 60, 260, '#ffe3a0', 0.45 * gl + 0.25 * k * (1 - out)); c.save(); c.translate(p[0], p[1]); c.scale(1, 0.24); for (let i = 0; i < 3; i++) { const u = fr(t * 4 + i / 3); es(c, 0, 0, 90 + 330 * u, 90 + 330 * u, ca('#ffdf9a', (1 - u) * f), 16); } c.restore(); for (let i = 1; i < 7; i++) { const u = m - i * 0.05; if (u > 0 && m < 1) { const q = PJ(-470 + 660 * u, z); glow(c, q[0], q[1] - 90, 120, '#ffe3a0', 0.26 * (1 - i / 7) * Math.sin(Math.PI * m)); } } pc(c, x, z, 1.55, k, IV, 1 - out); if (out > 0) pc(c, -470, z, 1.55, 0, IV, out); if (gl > 0.02) { c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = gl * 0.24; const s = p[2] * 1.55; lathe(c, p[0], ps0(k).map(([r, y]) => [r * s * 1.05, p[1] + y * s]), [[0, '#ffb84a'], [0.5, '#fff6d8'], [1, '#ffb84a']], 0.22); c.restore(); }
  for (let i = 0; i < 70; i++) { const u = fr(t * 2 + i * i * 0.137), a = i * 2.4 + u * 5, r = 60 + 150 * u; glow(c, p[0] + Math.cos(a) * r, p[1] - 20 - 720 * u + Math.sin(a) * 26, 15, '#ffe3a0', f * Math.sin(Math.PI * u)); } for (let i = 0; i < 26; i++) { const u = fr(t0 + i * i * 0.137); el(c, (i * 463) % W, 900 - 860 * u, 2.3, 2.3, ca('#ffe9c0', 0.45 * Math.sin(Math.PI * u))); } vig(c, 0.45, '#0a0502');
};
export const C0571PawnToQueen: React.FC = () => <Cv draw={draw} bg={bg} />;
