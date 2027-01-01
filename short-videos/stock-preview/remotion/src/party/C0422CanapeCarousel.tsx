import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {H, pulse, TAU, useT, W, wave} from '../lib';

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
const pf = (c: C, d: string, f: string | CanvasGradient) => { c.fillStyle = f; c.fill(new Path2D(d)); };
const ps = (c: C, d: string, s: string | CanvasGradient, w: number) => { c.strokeStyle = s; c.lineWidth = w; c.stroke(new Path2D(d)); };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: string | CanvasGradient, rot = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); c.fill(); };
const es = (c: C, x: number, y: number, rx: number, ry: number, s: string | CanvasGradient, w: number, rot = 0, a0 = 0, a1 = TAU) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, a0, a1); c.stroke(); };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number | number[], f: string | CanvasGradient) => { c.fillStyle = f; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
const ln = (c: C, p: number[][], s: string | CanvasGradient, w: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const at = (c: C, x: number, y: number, rot: number, s: number | [number, number], f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); if (typeof s === 'number') c.scale(s, s); else c.scale(s[0], s[1]); f(); c.restore(); };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(5)})`; };
const glow = (c: C, x: number, y: number, r: number, h: string, a: number, add = true) => { if (a <= 0 || r <= 0) return; const o = c.globalCompositeOperation; if (add) c.globalCompositeOperation = 'lighter'; c.fillStyle = rg(c, x, y, r, ca(h, a), [0.35, ca(h, a * 0.4)], [1, ca(h, 0)]); c.fillRect(x - r, y - r, 2 * r, 2 * r); c.globalCompositeOperation = o; };
const sh = (c: C, x: number, y: number, rx: number, ry: number, a: number, h = '#000000') => { c.save(); c.translate(x, y); c.scale(1, ry / rx); c.fillStyle = rg(c, 0, 0, rx, ca(h, a), [0.5, ca(h, a * 0.55)], [1, ca(h, 0)]); c.fillRect(-rx, -rx, 2 * rx, 2 * rx); c.restore(); };
const vig = (c: C, a: number, h = '#000000') => { c.fillStyle = st(c.createRadialGradient(W / 2, H / 2, H * 0.45, W / 2, H / 2, W * 0.62), [ca(h, 0), ca(h, a)]); c.fillRect(0, 0, W, H); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const arr = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const spk = (c: C, x: number, y: number, r: number, h: string, a: number) => { if (a <= 0.01) return; glow(c, x, y, r * 0.7, h, a * 0.5); c.fillStyle = ca('#ffffff', a); c.beginPath(); for (let i = 0; i < 8; i++) { const q = i % 2 ? r * 0.07 : i % 4 ? r * 0.62 : r, b = (i * Math.PI) / 4 - Math.PI / 2; c.lineTo(x + Math.cos(b) * q, y + Math.sin(b) * q); } c.fill(); };
/** Jasad putaran tampak depan: prof [jejari, y]; col = gradien melintang; ry = nisbah elips. */
const lathe = (c: C, x: number, prof: number[][], col: Stop[], ry = 0.16) => {
  const R = Math.max(...prof.map((p) => p[0])), a = prof[0], z = prof[prof.length - 1];
  c.beginPath(); c.moveTo(x - a[0], a[1]); prof.forEach((p) => c.lineTo(x - p[0], p[1])); c.ellipse(x, z[1], z[0], z[0] * ry, 0, Math.PI, 0, true); [...prof].reverse().forEach((p) => c.lineTo(x + p[0], p[1])); c.closePath();
  c.fillStyle = lg(c, x - R, 0, x + R, 0, ...col); c.fill();
};
/** Licinkan profil (Catmull-Rom). */
const crv = (p: number[][], n = 10) => { const o: number[][] = []; for (let i = 0; i < p.length - 1; i++) { const a = p[Math.max(0, i - 1)], b = p[i], d = p[i + 1], e = p[Math.min(p.length - 1, i + 2)]; for (let k = 0; k < n; k++) { const u = k / n; o.push(b.map((_, j) => 0.5 * (2 * b[j] + (d[j] - a[j]) * u + (2 * a[j] - 5 * b[j] + 4 * d[j] - e[j]) * u * u + (3 * b[j] - a[j] - 3 * d[j] + e[j]) * u * u * u))); } } o.push(p[p.length - 1]); return o; };
const GOLD: Stop[] = [[0, '#5e3a08'], [0.12, '#b9812a'], [0.26, '#ffe9a6'], [0.36, '#e0a93f'], [0.55, '#8a5614'], [0.72, '#d79b34'], [0.84, '#fff0bd'], [0.93, '#b27823'], [1, '#4c2e06']];
const beam = (c: C, x: number, y: number, ang: number, len: number, w0: number, w1: number, h: string, a: number) => { c.save(); c.globalCompositeOperation = 'lighter'; c.translate(x, y); c.rotate(ang); for (const k of [1, 0.66, 0.36]) { c.fillStyle = lg(c, 0, 0, 0, len, ca(h, a * 0.5), [0.5, ca(h, a * 0.2)], [1, ca(h, 0)]); c.beginPath(); c.moveTo(-w0 * k, 0); c.lineTo(w0 * k, 0); c.lineTo(w1 * k, len); c.lineTo(-w1 * k, len); c.fill(); } c.restore(); };
const leaf = (c: C, x: number, y: number, rot: number, l: number, w: number, f: string | CanvasGradient, v?: string) => at(c, x, y, rot, 1, () => { c.fillStyle = f; c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(l * 0.25, -w, l * 0.7, -w * 0.8, l, 0); c.bezierCurveTo(l * 0.7, w * 0.8, l * 0.25, w, 0, 0); c.fill(); if (v) { c.strokeStyle = v; c.lineWidth = Math.max(1, w * 0.07); c.beginPath(); c.moveTo(0, 0); c.lineTo(l * 0.92, 0); c.stroke(); } });
/** Lukisan piksel: f(p) melukis segi empat pada grid gw×gh. */
const px = (c: C, s: number) => (x: number, y: number, w: number, h: number, f: string) => { c.fillStyle = f; c.fillRect(Math.round(x) * s, Math.round(y) * s, Math.round(w) * s, Math.round(h) * s); };

/** Dulang kanape tiga tingkat berputar bertentangan di bawah lampu sorot. */
const X = 1290;
const bg = (c: C) => { full(c, lg(c, 0, 0, W, H, '#3c5a50', '#577a6a', '#2b4239')); glow(c, X, 480, 800, '#ffe9c4', 0.42); pf(c, 'M0 880C500 850 1500 850 1920 880L1920 1080L0 1080Z', lg(c, 0, 860, 0, H, '#8fb09c', '#3f5f50')); glow(c, X, 950, 640, '#fff0cf', 0.35); sh(c, X + 10, 965, 470, 50, 0.6, '#0e1f18'); vig(c, 0.35, '#0a1a12'); };
type IT = (c: C) => void;
const F: IT[] = [
  (c) => { rr(c, -27, -20, 54, 24, 6, '#c98a46'); rr(c, -27, -22, 54, 14, 6, '#efc07a'); pf(c, 'M-24 -22C-20 -46 22 -44 25 -22Z', '#ff8f66'); ps(c, 'M-16 -26C-8 -38 8 -38 16 -28', '#ffd0b6', 3.5); leaf(c, 0, -42, -0.8, 24, 9, '#5fae48'); },
  (c) => { rr(c, -22, -26, 44, 30, 7, '#fff3d6'); rr(c, -22, -40, 44, 16, 5, '#d9423c'); rr(c, -20, -40, 40, 6, 3, '#ff8a80'); el(c, 0, -46, 15, 11, '#fffaf0'); ln(c, [[0, -52], [0, -90]], '#e7c787', 3.5); el(c, 0, -92, 6, 6, '#3e8f52'); },
  (c) => { el(c, 0, -6, 29, 12, '#b9742e'); pf(c, 'M-29 -8L-22 -26L22 -26L29 -8Z', '#dd9a4a'); el(c, 0, -27, 23, 10, '#8cc356'); for (let i = 0; i < 7; i++) el(c, Math.cos(i * 2.4) * 13, -32 + Math.sin(i * 2.4) * 5, 6, 6, i % 2 ? '#ff6f4c' : '#ffa24c'); },
  (c) => { el(c, 0, -8, 27, 12, '#7c3b55'); el(c, 0, -14, 27, 13, '#a65478'); el(c, 0, -24, 20, 14, rg(c, -6, -30, 26, '#fff', '#f9e8ef', '#e0c0cf')); el(c, 0, -40, 9, 9, '#3a2d6e'); el(c, -3, -43, 3, 2, '#fff'); },
];
const draw = (c: C, t: number) => {
  for (let i = 0; i < 3; i++) { const a = -0.35 + i * 0.35 + 0.05 * wave(t, 1, i / 3); beam(c, X + (i - 1) * 260, -60, -(i - 1) * 0.24 + a * 0.08, 1050, 22, 220, '#fff0cc', 0.12); }
  const tier = (y: number, R: number, n: number, dir: number, ph: number, k0: number) => {
    const ry = R * 0.2, pts = arr(n, (i) => { const a = ((i + 0.5) / n + ph + dir * t * (4 / n)) * TAU; return {a, i, z: Math.sin(a)}; }).sort((p, q) => p.z - q.z), it = (b: boolean) => pts.filter((p) => (p.z < 0) === b).forEach((p) => { const px = X + Math.cos(p.a) * R * 0.8, py = y + Math.sin(p.a) * ry * 0.8, s = 1.42 + 0.22 * p.z; sh(c, px, py + 2, 44, 12, 0.35, '#3a2412'); at(c, px, py, 0, s, () => F[(p.i + k0) % 4](c)); });
    c.beginPath(); c.ellipse(X, y, R, ry, 0, 0, Math.PI); c.lineTo(X - R, y + 14); c.ellipse(X, y + 14, R, ry, 0, Math.PI, 0, true); c.closePath(); c.fillStyle = lg(c, X - R, 0, X + R, 0, ...GOLD); c.fill(); el(c, X, y, R, ry, '#fffdf7'); el(c, X, y, R * 0.97, ry * 0.95, lg(c, X - R, 0, X + R, 0, '#d9d2c4', '#ffffff', '#efe9dc', '#c9c1b0')); es(c, X, y, R * 0.55, ry * 0.55, 'rgba(200,170,110,.55)', 2.5); it(true); return () => it(false);
  };
  lathe(c, X, crv([[20, 880], [30, 900], [110, 930], [170, 950]], 8), GOLD, 0.2);
  const f1 = tier(850, 400, 16, 1, 0, 0); rr(c, X - 11, 600, 22, 250, 8, lg(c, X - 11, 0, X + 11, 0, ...GOLD)); f1();
  const f2 = tier(605, 290, 12, -1, 0.1, 1); rr(c, X - 10, 400, 20, 205, 8, lg(c, X - 10, 0, X + 10, 0, ...GOLD)); f2();
  const f3 = tier(395, 185, 8, 1, 0.2, 2); rr(c, X - 8, 250, 16, 145, 8, lg(c, X - 8, 0, X + 8, 0, ...GOLD)); f3(); es(c, X, 222, 30, 32, lg(c, X - 30, 0, X + 30, 0, ...GOLD), 10);
  for (let i = 0; i < 8; i++) spk(c, X + Math.cos(i * 2.4) * 360, 300 + i * 78, 32, '#fff0c0', pulse(fr(t * 2), i / 8, 0.05));
};
export const C0422CanapeCarousel: React.FC = () => <Cv draw={draw} bg={bg} />;
