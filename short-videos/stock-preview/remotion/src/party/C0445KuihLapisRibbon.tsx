import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {H, pulse, TAU, useT, W} from '../lib';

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
const pg = (c: C, p: number[][], f: string | CanvasGradient, s?: string, w = 1) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); c.fillStyle = f; c.fill(); if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const ln = (c: C, p: number[][], s: string | CanvasGradient, w: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(5)})`; };
const mx = (a: string, b: string, k: number) => { const p = parseInt(a.slice(1), 16), q = parseInt(b.slice(1), 16), f = (s: number) => Math.round(((p >> s) & 255) * (1 - k) + ((q >> s) & 255) * k); return '#' + ((1 << 24) | (f(16) << 16) | (f(8) << 8) | f(0)).toString(16).slice(1); };
const glow = (c: C, x: number, y: number, r: number, h: string, a: number, add = true) => { if (a <= 0 || r <= 0) return; const o = c.globalCompositeOperation; if (add) c.globalCompositeOperation = 'lighter'; c.fillStyle = rg(c, x, y, r, ca(h, a), [0.35, ca(h, a * 0.4)], [1, ca(h, 0)]); c.fillRect(x - r, y - r, 2 * r, 2 * r); c.globalCompositeOperation = o; };
const sh = (c: C, x: number, y: number, rx: number, ry: number, a: number, h = '#000000') => { c.save(); c.translate(x, y); c.scale(1, ry / rx); c.fillStyle = rg(c, 0, 0, rx, ca(h, a), [0.5, ca(h, a * 0.55)], [1, ca(h, 0)]); c.fillRect(-rx, -rx, 2 * rx, 2 * rx); c.restore(); };
const sm = (a: number, b: number, x: number) => { const k = Math.max(0, Math.min(1, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const spk = (c: C, x: number, y: number, r: number, h: string, a: number) => { if (a <= 0.01) return; glow(c, x, y, r * 0.7, h, a * 0.5); c.fillStyle = ca('#ffffff', a); c.beginPath(); for (let i = 0; i < 8; i++) { const q = i % 2 ? r * 0.07 : i % 4 ? r * 0.62 : r, b = (i * Math.PI) / 4 - Math.PI / 2; c.lineTo(x + Math.cos(b) * q, y + Math.sin(b) * q); } c.fill(); };
/** Kamera 3D: yaw, pitch, jarak, fokus, pusat skrin → [x, y, skala, kedalaman]. */
const cam = (yaw: number, pitch: number, dist: number, f: number, cx: number, cy: number) => { const a = Math.cos(yaw), b = Math.sin(yaw), p = Math.cos(pitch), q = Math.sin(pitch); return (x: number, y: number, z: number) => { const X = a * x + b * z, Z = -b * x + a * z, Y = p * y - q * Z, D = q * y + p * Z + dist, s = f / D; return [cx + X * s, cy - Y * s, s, D]; }; };
const clip = (c: C, d: string, f: () => void) => { c.save(); c.clip(new Path2D(d)); f(); c.restore(); };

/** Kuih lapis pelangi: setiap lapisan dikupas beralun terbuka kemudian bercantum kembali. */
const LC = ['#e0305a', '#ffffff', '#f58ab0', '#fff6ee', '#58b368', '#f2fff0', '#a8dca0', '#ffffff', '#f2b63a', '#fff6e0', '#e0305a'];
const bg = (c: C) => { full(c, rg(c, 760, 420, 1400, '#fff3e0', '#fbd9b8', '#eeb58a')); sh(c, 820, 890, 820, 110, 0.35, '#5a2a10'); const L = 'M90 850C300 690 900 640 1560 760C1620 772 1620 800 1560 820C1180 960 500 1010 90 850Z'; pf(c, L, lg(c, 0, 680, 0, 960, '#4fae5a', '#2f8a46', '#1f6a38')); clip(c, L, () => { for (let i = 0; i < 44; i++) { const x = 140 + i * 34; ps(c, `M${x} 846C${x + 30} 780 ${x + 60} 720 ${x + 100} 660M${x} 846C${x + 30} 900 ${x + 60} 940 ${x + 100} 980`, i % 2 ? 'rgba(200,255,190,.22)' : 'rgba(10,60,30,.28)', 4); } }); ps(c, 'M90 850C500 838 1100 810 1590 790', '#bfe8a0', 8); };
const K = cam(0.55, 0.42, 1500, 1500, 780, 660);
const draw = (c: C, t: number) => {
  const n = LC.length, TH = 34, L = 620, D = 300, NS = 26, e = 0.5 - 0.5 * Math.cos(TAU * t);
  // lapisan dilukis dari bawah ke atas: muka hadapan (z=-D/2), sisi kanan, permukaan atas
  const lift = (k: number, u: number) => { const q = k / (n - 1), pe = sm(0.1, 1, e) * q ** 1.25; return pe * (430 * u ** 2.1 + 26 * Math.sin(u * 7 - TAU * t * 2 + k * 0.5) * u); }, shx = (k: number, u: number) => -sm(0.1, 1, e) * (k / (n - 1)) ** 1.25 * 200 * u ** 2.4;
  const F = (k: number, i: number, top: number, z: number) => { const u = i / NS, x = -L / 2 + u * L + shx(k, u), y = -190 + k * TH + top * TH + lift(k, u); return K(x, y, z); };
  const fl = [K(-L / 2, -192, -D / 2), K(L / 2, -192, -D / 2), K(L / 2, -192, D / 2), K(-L / 2, -192, D / 2)]; pg(c, fl.map((p) => [p[0] + 20, p[1] + 16]), 'rgba(10,50,25,.4)');
  for (let k = 0; k < n; k++) { const h = LC[k], dk = mx(h, '#7a2a30', h === '#ffffff' || h.startsWith('#ff') ? 0.12 : 0.24), lt = mx(h, '#ffffff', 0.35);
    for (let i = NS - 1; i >= 0; i--) { const a = F(k, i, 1, -D / 2), b = F(k, i + 1, 1, -D / 2), d = F(k, i + 1, 1, D / 2), g = F(k, i, 1, D / 2), sl = (lift(k, (i + 1) / NS) - lift(k, i / NS)) / 24, s = Math.max(-0.4, Math.min(0.5, 0.25 * Math.sin(i * 0.7 - TAU * t * 2 + k * 0.5) * e - sl * 0.14)); pg(c, [a, b, d, g], s > 0 ? mx(lt, '#ffffff', s) : mx(lt, '#7a2a40', -s), s > 0 ? mx(lt, '#ffffff', s) : mx(lt, '#7a2a40', -s), 1.2); }
    const fr1: number[][] = [], fr2: number[][] = []; for (let i = 0; i <= NS; i++) { fr1.push(F(k, i, 0, -D / 2)); fr2.push(F(k, i, 1, -D / 2)); } pg(c, [...fr1, ...fr2.reverse()], lg(c, 0, 420, 0, 900, h, dk), mx(h, '#7a2a30', 0.3), 1.4);
    pg(c, [F(k, NS, 0, -D / 2), F(k, NS, 1, -D / 2), F(k, NS, 1, D / 2), F(k, NS, 0, D / 2)], mx(dk, '#5a1a2a', 0.14)); ln(c, fr2, 'rgba(255,255,255,.5)', 2.5); }
  for (let i = 0; i < 8; i++) { const p = F(n - 1, 3 + i * 3, 1, -D / 4 + (i % 3) * 70); spk(c, p[0], p[1], 30, '#fff3e0', pulse(fr(t * 2), i / 8, 0.05)); }
};
export const C0445KuihLapisRibbon: React.FC = () => <Cv draw={draw} bg={bg} />;
