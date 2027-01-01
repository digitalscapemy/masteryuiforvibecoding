import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {H, pulse, useT, W, wave} from '../lib';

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
const ps = (c: C, d: string, s: string | CanvasGradient, w: number) => { c.strokeStyle = s; c.lineWidth = w; c.stroke(new Path2D(d)); };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number | number[], f: string | CanvasGradient) => { c.fillStyle = f; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
const rs = (c: C, x: number, y: number, w: number, h: number, r: number | number[], s: string | CanvasGradient, lw: number) => { c.strokeStyle = s; c.lineWidth = lw; c.beginPath(); c.roundRect(x, y, w, h, r); c.stroke(); };
const pg = (c: C, p: number[][], f: string | CanvasGradient, s?: string, w = 1) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); c.fillStyle = f; c.fill(); if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const ln = (c: C, p: number[][], s: string | CanvasGradient, w: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(5)})`; };
const glow = (c: C, x: number, y: number, r: number, h: string, a: number, add = true) => { if (a <= 0 || r <= 0) return; const o = c.globalCompositeOperation; if (add) c.globalCompositeOperation = 'lighter'; c.fillStyle = rg(c, x, y, r, ca(h, a), [0.35, ca(h, a * 0.4)], [1, ca(h, 0)]); c.fillRect(x - r, y - r, 2 * r, 2 * r); c.globalCompositeOperation = o; };
const sh = (c: C, x: number, y: number, rx: number, ry: number, a: number, h = '#000000') => { c.save(); c.translate(x, y); c.scale(1, ry / rx); c.fillStyle = rg(c, 0, 0, rx, ca(h, a), [0.5, ca(h, a * 0.55)], [1, ca(h, 0)]); c.fillRect(-rx, -rx, 2 * rx, 2 * rx); c.restore(); };
const vig = (c: C, a: number, h = '#000000') => { c.fillStyle = st(c.createRadialGradient(W / 2, H / 2, H * 0.45, W / 2, H / 2, W * 0.62), [ca(h, 0), ca(h, a)]); c.fillRect(0, 0, W, H); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const star = (c: C, x: number, y: number, r: number, k: number, n: number, rot: number, f: string | CanvasGradient) => { c.beginPath(); for (let i = 0; i < n * 2; i++) { const a = rot - Math.PI / 2 + (i * Math.PI) / n, q = i % 2 ? r * k : r; c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.closePath(); c.fillStyle = f; c.fill(); };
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

/** Art deco: tiang emas dan tali baldu beratur, kamera menyusur lobi hitam emas. */
const G = '#e0b455', G2 = '#8f6a24'; const pan = (c: C, x: number) => { rr(c, x + 10, 60, 460, 660, 0, '#171319'); rs(c, x + 10, 60, 460, 660, 0, G, 6); rs(c, x + 26, 76, 428, 628, 0, G2, 3); c.save(); c.beginPath(); c.rect(x + 32, 82, 416, 616); c.clip(); for (let i = 0; i < 25; i++) { const a = Math.PI + (i / 24) * Math.PI; pg(c, [[x + 240, 698], [x + 240 + Math.cos(a - 0.022) * 640, 698 + Math.sin(a - 0.022) * 640], [x + 240 + Math.cos(a + 0.022) * 640, 698 + Math.sin(a + 0.022) * 640]], i % 2 ? '#5f1228' : '#3a2f22'); } for (const [r, h] of [[300, G], [284, '#171319'], [210, '#5f1228'], [200, G2], [194, '#171319'], [110, G], [98, '#5f1228']] as [number, string][]) { c.beginPath(); c.arc(x + 240, 698, r, Math.PI, 0); c.fillStyle = h; c.fill(); } for (let i = 0; i < 9; i++) { const a = Math.PI + ((i + 0.5) / 9) * Math.PI; star(c, x + 240 + Math.cos(a) * 248, 698 + Math.sin(a) * 248, 17, 0.36, 4, a, G); } c.restore(); rr(c, x + 470, 40, 20, 700, 0, lg(c, x + 470, 0, x + 490, 0, G2, '#ffeab0', G2)); };
const bg = (c: C) => full(c, '#0e0a10'); let PN: HTMLCanvasElement | null = null;
const draw = (c: C, t: number) => {
  PN ??= mk((k) => { k.fillStyle = '#0e0a10'; k.fillRect(0, 0, 480, 860); pan(k, 0); k.fillStyle = '#1f0c16'; k.fillRect(0, 760, 480, 100); k.fillStyle = G; k.fillRect(0, 756, 480, 7); for (let i = 0; i < 12; i++) pg(k, [[i * 40, 770], [i * 40 + 20, 812], [i * 40 + 40, 770]], i % 2 ? G2 : '#5f1228'); }, 480, 860); const o = fr(t) * 480; for (let i = 0; i < 6; i++) c.drawImage(PN, i * 480 - o, 0, 480, 860); rr(c, 0, 850, W, 230, 0, lg(c, 0, 850, 0, H, '#3a1420', '#12080e')); for (let j = -3; j < 9; j++) for (let k = 0; k < 2; k++) { const x = j * 480 - ((o * 1.5) % 480) * 1 + k * 240; pg(c, [[x, 862], [x + 120, 862], [x + 60, H], [x - 130, H]], 'rgba(224,180,85,.055)'); } c.fillStyle = 'rgba(8,4,8,.3)'; c.fillRect(0, 0, W, 860);
  const P = 640, q = fr(t * 1) * P * 2, Y = 950; for (let j = -1; j < 7; j++) { const x = j * P - q + 200, d = 150 + 12 * wave(t, 2, (((j % 2) + 2) % 2) * 0.5); for (const [h, w, dy] of [['rgba(0,0,0,.4)', 40, 20], ['#4a0a1c', 42, 0], ['#a81c38', 32, -3], ['#e0506a', 9, -11]] as [string, number, number][]) ps(c, `M${x + 24} ${Y - 370 + dy}C${x + 170} ${Y - 370 + d * 1.35 + dy} ${x + P - 170} ${Y - 370 + d * 1.35 + dy} ${x + P - 24} ${Y - 370 + dy}`, h, w); for (let i = 1; i < 28; i++) { const u = i / 28, X0 = (1 - u) ** 3 * (x + 24) + 3 * u * (1 - u) ** 2 * (x + 170) + 3 * u * u * (1 - u) * (x + P - 170) + u ** 3 * (x + P - 24), Y0 = Y - 370 + 3 * u * (1 - u) * d * 1.35; ps(c, `M${X0 - 9} ${Y0 + 17}q3 -18 17 -33`, 'rgba(50,4,16,.5)', 4); } }
  for (let j = -1; j < 7; j++) { const x = j * P - q + 200; sh(c, x + 20, Y + 12, 130, 20, 0.6); lathe(c, x, [[30, Y - 40], [44, Y - 30], [86, Y - 8], [94, Y + 4], [94, Y + 14]], GOLD, 0.18); rr(c, x - 15, Y - 380, 30, 350, 6, lg(c, x - 15, 0, x + 15, 0, ...GOLD)); for (const y of [Y - 250, Y - 236, Y - 120, Y - 106]) rr(c, x - 20, y, 40, 8, 3, lg(c, x - 20, 0, x + 20, 0, ...GOLD)); rr(c, x - 34, Y - 392, 68, 34, 8, lg(c, x - 34, 0, x + 34, 0, ...GOLD)); lathe(c, x, crv([[10, Y - 470], [34, Y - 448], [40, Y - 424], [26, Y - 400], [22, Y - 392]], 6), GOLD, 0.16); for (let i = -2; i < 3; i++) ln(c, [[x + i * 8, Y - 462 + Math.abs(i) * 8], [x + i * 9, Y - 402]], 'rgba(90,54,8,.45)', 2.4); spk(c, x - 12, Y - 442, 54, '#fff3c8', 0.3 + 0.6 * pulse(fr(t * 2 + (((j % 2) + 2) % 2) * 0.5), 0.5, 0.1)); } vig(c, 0.45);
};
export const C0506RopeStanchions: React.FC = () => <Cv draw={draw} bg={bg} />;
