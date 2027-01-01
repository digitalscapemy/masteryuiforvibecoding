import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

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
const full = (c: C, f: string | CanvasGradient) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: string | CanvasGradient, rot = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); c.fill(); };
const ln = (c: C, p: number[][], s: string | CanvasGradient, w: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const at = (c: C, x: number, y: number, rot: number, s: number | [number, number], f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); if (typeof s === 'number') c.scale(s, s); else c.scale(s[0], s[1]); f(); c.restore(); };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(3)})`; };
const grain = (c: C, a: number, seed = 5, n = 26000, dark = '#000000', light = '#ffffff') => { const r = mulberry32(seed); for (let i = 0; i < n; i++) { c.fillStyle = ca(r() > 0.5 ? light : dark, a * r()); c.fillRect(r() * W, r() * H, 1 + r() * 1.6, 1 + r() * 1.6); } };
const sm = (a: number, b: number, x: number) => { const k = Math.max(0, Math.min(1, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
/** Naik di a..b, turun di c..d (0..1..0). */
const ud = (t: number, a: number, b: number, c: number, d: number) => sm(a, b, t) * (1 - sm(c, d, t));
/** Licinkan profil (Catmull-Rom). */
const crv = (p: number[][], n = 10) => { const o: number[][] = []; for (let i = 0; i < p.length - 1; i++) { const a = p[Math.max(0, i - 1)], b = p[i], d = p[i + 1], e = p[Math.min(p.length - 1, i + 2)]; for (let k = 0; k < n; k++) { const u = k / n; o.push(b.map((_, j) => 0.5 * (2 * b[j] + (d[j] - a[j]) * u + (2 * a[j] - 5 * b[j] + 4 * d[j] - e[j]) * u * u + (3 * b[j] - a[j] - 3 * d[j] + e[j]) * u * u * u))); } } o.push(p[p.length - 1]); return o; };

/** Satu garisan berterusan melukis dua gelas tulip yang berlaga, percikan emas keluar pada saat bertemu. */
const GLS = crv([[-300, 0], [-190, 4], [-90, 2], [0, 0], [-4, -60], [-6, -200], [-16, -250], [-78, -330], [-92, -440], [-76, -560], [-40, -572], [40, -572], [76, -560], [92, -440], [78, -330], [16, -250], [6, -200], [4, -60], [0, -2], [60, 1]], 12);
const bg = (c: C) => { full(c, lg(c, 0, 0, W, H, '#fbf5e6', '#f3e8d0')); grain(c, 0.06, 9, 20000, '#8a6a3a'); };
const draw = (c: C, t0: number) => {
  const t = fr(t0 + 0.5), p = ud(t, 0, 0.3, 0.8, 0.99), cl = pulse(t, 0.5, 0.05) + pulse(t, 0.64, 0.04) * 0.5, tl = 0.1 + 0.09 * cl, Y = 905;
  const pose = (x0: number, s: number) => GLS.map(([x, y]) => { const k = sm(0, 1, Math.min(1, -y / 120)), a = -s * (0.02 + tl * 0.75) * k; const X = x * (s > 0 ? 1 : 1); return [x0 + X * Math.cos(-a) - y * Math.sin(-a) * 1, Y + y * Math.cos(a) + X * Math.sin(-a)]; });
  const A = pose(800, 1), B = pose(1120, -1), pts = [...crv([[40, Y + 8], [180, Y - 30], [300, Y + 18], [500, Y]], 10), ...A, ...B.slice(36), ...crv([[1190, Y + 1], [1420, Y + 10], [1560, Y - 46], [1640, Y + 24], [1740, Y - 20], [1890, Y + 4]], 10)];
  const n = Math.max(2, Math.round(pts.length * p)), sub = pts.slice(0, n); ln(c, sub.map((q) => [q[0] + 7, q[1] + 10]), 'rgba(140,100,50,.14)', 7); ln(c, sub, '#1b2c55', 7);
  if (n < pts.length) { const e = sub[n - 1]; el(c, e[0], e[1], 9, 9, '#d79a2b'); }
  // aras minuman
  const k = sm(0.2, 0.34, t) * (1 - sm(0.76, 0.86, t)); for (const [x0, s] of [[800, 1], [1120, -1]]) { const a = s * (0.02 + tl * 0.75), y = -445; c.save(); c.globalAlpha = k; at(c, x0, Y, a, 1, () => { c.beginPath(); c.moveTo(-84, y); c.quadraticCurveTo(0, y + 18 * wave(t, 6) * (0.3 + cl) - s * 30 * tl, 84, y); c.bezierCurveTo(88, -370, 74, -320, 14, -262); c.quadraticCurveTo(0, -250, -14, -262); c.bezierCurveTo(-74, -320, -88, -370, -84, y); c.fillStyle = 'rgba(226,166,52,.55)'; c.fill(); for (let i = 0; i < 8; i++) { const u = fr(t * 3 + i * 0.37); el(c, Math.sin(i * 4) * 50 * (0.4 + 0.6 * u), -290 - 150 * u, 4, 4, 'rgba(255,250,225,.9)'); } }); c.restore(); }
  for (let i = 0; i < 22; i++) { const u = (t - 0.5 - (i % 3) * 0.008) / 0.26; if (u < 0 || u > 1) continue; const a = -Math.PI / 2 + (i / 21 - 0.5) * 2.7, v = 210 + (i * 47) % 170, x = 960 + Math.cos(a) * v * u * 1.25, y = 340 + Math.sin(a) * v * u * 1.3 + 260 * u * u, s = (4 + (i % 4) * 3) * (1 - u); el(c, x, y, s, s * 1.25, i % 3 ? '#d79a2b' : '#1b2c55'); }
  const b = sm(0.48, 0.53, t) * (1 - sm(0.56, 0.66, t)); for (let i = 0; i < 7; i++) { const a = -Math.PI / 2 + (i - 3) * 0.36; ln(c, [[960 + Math.cos(a) * (64 + 40 * b), 330 + Math.sin(a) * (64 + 40 * b)], [960 + Math.cos(a) * (64 + 90 * b), 330 + Math.sin(a) * (64 + 90 * b)]], ca('#d79a2b', b), 7); }
};
export const C0406ToastOneLine: React.FC = () => <Cv draw={draw} bg={bg} />;
