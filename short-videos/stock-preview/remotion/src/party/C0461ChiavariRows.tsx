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
const lg = (c: C, x0: number, y0: number, x1: number, y1: number, ...s: Stop[]) => st(c.createLinearGradient(x0, y0, x1, y1), s);
const rg = (c: C, x: number, y: number, r: number, ...s: Stop[]) => st(c.createRadialGradient(x, y, 0, x, y, r), s);
const full = (c: C, f: string | CanvasGradient) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const pf = (c: C, d: string, f: string | CanvasGradient) => { c.fillStyle = f; c.fill(new Path2D(d)); };
const ps = (c: C, d: string, s: string | CanvasGradient, w: number) => { c.strokeStyle = s; c.lineWidth = w; c.stroke(new Path2D(d)); };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: string | CanvasGradient, rot = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); c.fill(); };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number | number[], f: string | CanvasGradient) => { c.fillStyle = f; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
const pg = (c: C, p: number[][], f: string | CanvasGradient, s?: string, w = 1) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); c.fillStyle = f; c.fill(); if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const ln = (c: C, p: number[][], s: string | CanvasGradient, w: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const at = (c: C, x: number, y: number, rot: number, s: number | [number, number], f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); if (typeof s === 'number') c.scale(s, s); else c.scale(s[0], s[1]); f(); c.restore(); };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(5)})`; };
const glow = (c: C, x: number, y: number, r: number, h: string, a: number, add = true) => { if (a <= 0 || r <= 0) return; const o = c.globalCompositeOperation; if (add) c.globalCompositeOperation = 'lighter'; c.fillStyle = rg(c, x, y, r, ca(h, a), [0.35, ca(h, a * 0.4)], [1, ca(h, 0)]); c.fillRect(x - r, y - r, 2 * r, 2 * r); c.globalCompositeOperation = o; };
const sh = (c: C, x: number, y: number, rx: number, ry: number, a: number, h = '#000000') => { c.save(); c.translate(x, y); c.scale(1, ry / rx); c.fillStyle = rg(c, 0, 0, rx, ca(h, a), [0.5, ca(h, a * 0.55)], [1, ca(h, 0)]); c.fillRect(-rx, -rx, 2 * rx, 2 * rx); c.restore(); };
const fr = (x: number) => ((x % 1) + 1) % 1;
/** Kamera 3D: yaw, pitch, jarak, fokus, pusat skrin → [x, y, skala, kedalaman]. */
const cam = (yaw: number, pitch: number, dist: number, f: number, cx: number, cy: number) => { const a = Math.cos(yaw), b = Math.sin(yaw), p = Math.cos(pitch), q = Math.sin(pitch); return (x: number, y: number, z: number) => { const X = a * x + b * z, Z = -b * x + a * z, Y = p * y - q * Z, D = q * y + p * Z + dist, s = f / D; return [cx + X * s, cy - Y * s, s, D]; }; };

/** Barisan kerusi emas bertali tulle di halaman istana, tulle beralun dan cahaya matahari menyapu. */
const P = cam(0.08, -0.11, 2150, 1750, 960, 640);
const bg = (c: C) => {
  full(c, lg(c, 0, 0, 0, 560, '#8fc4ea', '#dcedf3', '#fff2dc')); for (const [x, y, s] of [[300, 130, 1], [1000, 90, 0.7], [1600, 180, 0.9]]) for (let i = 0; i < 6; i++) el(c, x + (i - 2.5) * 56 * s, y - 18 * Math.sin(i * 1.3) * s, 70 * s, 28 * s, 'rgba(255,255,255,.6)');
  // istana
  c.globalAlpha = 0.9; rr(c, 420, 330, 900, 170, 0, '#e9dcc8'); rr(c, 420, 318, 900, 18, 0, '#f7eddd'); rr(c, 720, 260, 300, 240, 0, '#f0e4d2'); pg(c, [[700, 264], [870, 196], [1040, 264]], '#dccbb0'); pg(c, [[732, 256], [870, 208], [1008, 256]], '#f3e8d6'); for (let i = 0; i < 8; i++) rr(c, 736 + i * 36, 272, 14, 228, 3, lg(c, 736 + i * 36, 0, 750 + i * 36, 0, '#fffaf0', '#cdb99a')); for (let i = 0; i < 7; i++) for (const s of [0, 1]) { const x = s ? 1048 + i * 38 : 440 + i * 38; rr(c, x, 352, 18, 44, 3, '#a9b4bc'); rr(c, x, 420, 18, 52, [9, 9, 0, 0], '#a9b4bc'); } c.globalAlpha = 1;
  c.fillStyle = lg(c, 0, 490, 0, H, '#9cc46a', '#6fa84a', '#3f7a34'); c.fillRect(0, 492, W, 600); const r = mulberry32(3); for (let i = 0; i < 5200; i++) { const u = r() ** 0.7, y = 496 + u * 600, x = r() * W, h = 4 + 20 * u; c.strokeStyle = r() > 0.5 ? 'rgba(190,225,130,.45)' : 'rgba(40,90,40,.35)'; c.lineWidth = 1 + 2 * u; c.beginPath(); c.moveTo(x, y); c.lineTo(x + (r() - 0.5) * 8, y - h); c.stroke(); }
  for (const [x, s] of [[150, 1.3], [330, 0.9], [1450, 0.95], [1700, 1.35]]) { sh(c, x + 20 * s, 560 + 30 * s, 90 * s, 16 * s, 0.4, '#1f3a1a'); rr(c, x - 6 * s, 500, 12 * s, 90 * s, 3, '#6a4a34'); for (const [dy, q] of [[500, 62], [420, 48], [355, 34]]) el(c, x, 560 + 30 * s - (590 - dy) * s, q * s, q * s * 0.9, rg(c, x - 20 * s, 540 + 30 * s - (590 - dy) * s, q * 1.5 * s, '#8fbf5a', '#4f8a3c', '#2c5a2c')); }
};
const chair = (c: C, x: number, z: number, t: number, ph: number) => {
  const b = -310, w = 52, d = 50, sh0 = [P(x - w, b, z), P(x + w, b, z), P(x + w + 90, b, z + 60), P(x - w + 90, b, z + 60)], k = P(x, b, z)[2], G = ['#8f6420', '#d9a441', '#fbe3a0']; pg(c, sh0, 'rgba(30,70,25,.3)'); const L = (a: number[], e: number[], q: number, f = G[1]) => { const p = P(a[0], a[1], a[2]), o = P(e[0], e[1], e[2]); ln(c, [p, o], G[0], q * k * 1.35); ln(c, [p, o], f, q * k); ln(c, [[p[0] - q * k * 0.2, p[1]], [o[0] - q * k * 0.2, o[1]]], G[2], q * k * 0.28); };
  // belakang kerusi menghadap kamera (z kecil): kaki depan, tempat duduk, sandaran
  L([x - w, b, z + d], [x - w, b + 105, z + d], 9); L([x + w, b, z + d], [x + w, b + 105, z + d], 9); pg(c, [P(x - w, b + 105, z - d), P(x + w, b + 105, z - d), P(x + w, b + 105, z + d), P(x - w, b + 105, z + d)], '#fffaf0'); pg(c, [P(x - w, b + 105, z - d), P(x + w, b + 105, z - d), P(x + w, b + 90, z - d), P(x - w, b + 90, z - d)], '#e0d3bc'); for (const y of [30, 55]) L([x - w, b + y, z - d], [x + w, b + y, z - d], 6);
  L([x - w, b, z - d], [x - w * 0.9, b + 262, z - d - 14], 10); L([x + w, b, z - d], [x + w * 0.9, b + 262, z - d - 14], 10); for (let i = -2; i < 3; i++) L([x + i * 16, b + 140, z - d - 6], [x + i * 15, b + 236, z - d - 12], 5); for (const y of [138, 236, 260]) L([x - w * 0.92, b + y, z - d - 10], [x + w * 0.92, b + y, z - d - 10], y > 250 ? 11 : 7);
  const m = P(x, b + 200, z - d - 20), s1 = wave(t, 2, ph), s2 = wave(t, 3, ph * 1.7); at(c, m[0], m[1], 0, k, () => { for (const s of [-1, 1]) { pf(c, `M0 0C${s * 30} 30 ${s * 34 + 16 * s1} 90 ${s * 26 + 34 * s1 + 8 * s2} 176L${s * 62 + 40 * s1} 166C${s * 66 + 18 * s1} 90 ${s * 44} 30 0 0Z`, 'rgba(255,255,255,.62)'); pf(c, `M0 0C${s * 30} -50 ${s * 96} -50 ${s * 92} -2C${s * 92} 38 ${s * 34} 34 0 0Z`, 'rgba(255,255,255,.82)'); ps(c, `M${s * 6} 0C${s * 30} -24 ${s * 60} -26 ${s * 78} -6`, 'rgba(190,190,205,.7)', 2.4); } el(c, 0, 0, 14, 15, '#ffffff'); el(c, -3, 2, 6, 7, '#f3c3c0'); });
};
const draw = (c: C, t: number) => {
  const LS: [number, number][] = []; for (let r = 6; r >= 0; r--) for (let i = 7; i >= 0; i--) LS.push([(i < 4 ? i - 4.1 : i - 2.9) * 176, r * 300 - 480]); LS.sort((a, b) => P(b[0], -310, b[1])[3] - P(a[0], -310, a[1])[3]);
  const q = [P(-95, -310, 2100), P(95, -310, 2100), P(95, -310, -1100), P(-95, -310, -1100)]; pg(c, q, 'rgba(255,255,255,.72)'); LS.forEach(([x, z]) => { const p = P(x, -310, z); if (p[3] > 500) chair(c, x, z, t, x * 0.001 - z * 0.0006); });
  c.save(); c.globalCompositeOperation = 'lighter'; for (let i = 0; i < 6; i++) { const x = -300 + i * 420 + 110 * wave(t, 1, i * 0.17), a = 0.045 + 0.025 * wave(t, 1, i * 0.31); c.fillStyle = lg(c, x, 0, x - 380, H, `rgba(255,236,180,${a * 1.6})`, `rgba(255,236,180,${a * 0.2})`); c.beginPath(); c.moveTo(x, -20); c.lineTo(x + 130, -20); c.lineTo(x - 180, H); c.lineTo(x - 560, H); c.fill(); } c.restore();
  for (let i = 0; i < 24; i++) { const u = fr(t + i * 0.618), x = W + 60 - 2050 * u, y = 300 + ((i * 131) % 620) + 50 * Math.sin(u * 8 + i); at(c, x, y, u * 14 + i, 1, () => el(c, 0, 0, 12, 7, i % 2 ? '#ffffff' : '#ffd2d0')); } glow(c, 1700, 60, 620, '#fff0c0', 0.4);
};
export const C0461ChiavariRows: React.FC = () => <Cv draw={draw} bg={bg} />;
