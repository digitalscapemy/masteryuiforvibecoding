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
const rg = (c: C, x: number, y: number, r: number, ...s: Stop[]) => st(c.createRadialGradient(x, y, 0, x, y, r), s);
const el = (c: C, x: number, y: number, rx: number, ry: number, f: string | CanvasGradient, rot = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); c.fill(); };
const pg = (c: C, p: number[][], f: string | CanvasGradient, s?: string, w = 1) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); c.fillStyle = f; c.fill(); if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const ln = (c: C, p: number[][], s: string | CanvasGradient, w: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const at = (c: C, x: number, y: number, rot: number, s: number | [number, number], f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); if (typeof s === 'number') c.scale(s, s); else c.scale(s[0], s[1]); f(); c.restore(); };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(5)})`; };
const mx = (a: string, b: string, k0: number) => { const k = Math.max(0, Math.min(1, k0)), p = parseInt(a.slice(1), 16), q = parseInt(b.slice(1), 16), f = (s: number) => Math.round(((p >> s) & 255) * (1 - k) + ((q >> s) & 255) * k); return '#' + ((1 << 24) | (f(16) << 16) | (f(8) << 8) | f(0)).toString(16).slice(1); };
const glow = (c: C, x: number, y: number, r: number, h: string, a: number, add = true) => { if (a <= 0 || r <= 0) return; const o = c.globalCompositeOperation; if (add) c.globalCompositeOperation = 'lighter'; c.fillStyle = rg(c, x, y, r, ca(h, a), [0.35, ca(h, a * 0.4)], [1, ca(h, 0)]); c.fillRect(x - r, y - r, 2 * r, 2 * r); c.globalCompositeOperation = o; };
const fr = (x: number) => ((x % 1) + 1) % 1;
const arr = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const spk = (c: C, x: number, y: number, r: number, h: string, a: number) => { if (a <= 0.01) return; glow(c, x, y, r * 0.7, h, a * 0.5); c.fillStyle = ca('#ffffff', a); c.beginPath(); for (let i = 0; i < 8; i++) { const q = i % 2 ? r * 0.07 : i % 4 ? r * 0.62 : r, b = (i * Math.PI) / 4 - Math.PI / 2; c.lineTo(x + Math.cos(b) * q, y + Math.sin(b) * q); } c.fill(); };
/** Jaring segi tiga berjitter: [[x,y]×3, hingar, cx, cy]. */
const tris = (x0: number, y0: number, w: number, h: number, nx: number, ny: number, seed: number) => { const r = mulberry32(seed), P = arr((nx + 1) * (ny + 1), (i) => { const a = i % (nx + 1), b = Math.floor(i / (nx + 1)); return [x0 + ((a + (b % 2) * 0.5 + (r() - 0.5) * 0.55) * w) / nx, y0 + ((b + (r() - 0.5) * 0.55) * h) / ny]; }), o: {p: number[][]; n: number; x: number; y: number}[] = []; for (let b = 0; b < ny; b++) for (let a = 0; a < nx; a++) { const i = b * (nx + 1) + a, q = [P[i], P[i + 1], P[i + nx + 1], P[i + nx + 2]]; for (const p of b % 2 ? [[q[0], q[1], q[3]], [q[0], q[3], q[2]]] : [[q[0], q[1], q[2]], [q[1], q[3], q[2]]]) o.push({p, n: r(), x: (p[0][0] + p[1][0] + p[2][0]) / 3, y: (p[0][1] + p[1][1] + p[2][1]) / 3}); } return o; };

/** Low-poly: pesawat dwisayap melukis cincin asap berbatu permata di langit gunung. */
const X = 1230, Y = 530, R = 290; const SK = tris(-400, -200, 2700, 1100, 14, 7, 3), MT = tris(-300, 620, 2500, 560, 20, 5, 8);
const RD = (x: number, a: number, b: number) => a + b * Math.abs(Math.sin(x * 0.0042 + 1)) + 50 * Math.sin(x * 0.013);
const bg = (c: C) => { SK.forEach((q) => pg(c, q.p, mx(mx('#3f8fd8', '#ffe2c8', Math.max(0, Math.min(1, q.y / 850))), '#ffffff', q.n * 0.16))); [[700, 200, '#8f9fd0', '#f6f2ff'], [820, 150, '#5f78b0', '#a8bce0'], [930, 110, '#3f7a6a', '#8fc49a']].forEach(([a, b, d, l], k) => { c.save(); c.beginPath(); c.moveTo(0, H); for (let x = 0; x <= W; x += 60) c.lineTo(x, RD(x + k * 700, +a, -+b)); c.lineTo(W, H); c.clip(); tris(-300, 400, 2600, 760, 20, 8, 8 + k).forEach((q) => { const up = Math.max(0, 1 - (q.y - RD(q.x + k * 700, +a, -+b)) / 190); pg(c, q.p, mx(mx(d as string, l as string, q.n * 0.6 + up * 0.5), k ? '#ffffff' : '#ffffff', k ? 0 : up * 0.6)); }); c.restore(); }); };
const blob = (c: C, x: number, y: number, r: number, q: number, a: number) => { const P = arr(7, (i) => { const b = (i / 7) * TAU + q; return [x + Math.cos(b) * r * (0.85 + 0.25 * Math.sin(i * 2.4 + q * 3)), y + Math.sin(b) * r * (0.85 + 0.25 * Math.cos(i * 1.7 + q))]; }); for (let i = 0; i < 7; i++) { const p = P[i], n = P[(i + 1) % 7], m = (p[1] + n[1]) / 2; pg(c, [p, n, [x - r * 0.15, y - r * 0.2]], ca(mx('#c9cfe6', '#ffffff', Math.max(0, Math.min(1, 0.6 - (m - y) / r * 0.6))), a)); } };
const draw = (c: C, t: number) => {
  for (let i = 0; i < 3; i++) { const u = fr(t + i / 3), x = -250 + 2400 * u, y = 180 + i * 330 - (i === 2 ? 560 : 0); for (const [a, b, r] of [[-90, 14, 52], [0, -14, 78], [92, 10, 56], [40, 24, 50]]) blob(c, x + a, y + b, r, i + a, 0.5); }
  // asap cincin: usia mengikut kedudukan pesawat
  const pa = TAU * t - Math.PI / 2, n = 84; for (let i = 0; i < n; i++) { const a = (i / n) * TAU - Math.PI / 2, age = fr((pa - a) / TAU), r = 16 + 26 * Math.sqrt(age) + 5 * Math.sin(i * 2.4), al = (1 - 0.45 * age) * (age > 0.965 ? (1 - age) / 0.035 : 1); blob(c, X + Math.cos(a) * (R + 9 * Math.sin(i * 3.1) * age), Y + Math.sin(a) * (R + 9 * Math.cos(i * 2.2) * age), r, i, al); }
  const G = [[-62, -44], [-34, -78], [34, -78], [62, -44], [0, 34], [-62, -44], [62, -44], [0, 34], [-20, -44], [0, -78], [20, -44], [0, 34]]; for (let k = 0; k < G.length - 1; k++) { if (k === 7) continue; for (let j = 0; j < 7; j++) { const u = j / 7, x = X + (G[k][0] + (G[k + 1][0] - G[k][0]) * u) * 1.25, y = Y - R - 66 + (G[k][1] + (G[k + 1][1] - G[k][1]) * u) * 1.1; blob(c, x + 2 * wave(t, 1, j * 0.3 + k * 0.2), y + 2 * wave(t, 1, k * 0.17), 12, j + k, 0.95); } } for (let i = 0; i < 4; i++) spk(c, X - 70 + i * 48, Y - R - 110 + (i % 2) * 40, 52, '#fff6d8', pulse(fr(t * 2), i / 4, 0.06));
  // pesawat
  const px0 = X + Math.cos(pa) * R, py = Y + Math.sin(pa) * R; at(c, px0, py, pa + Math.PI / 2, 0.92, () => { pg(c, [[-96, -6], [-70, -40], [-54, -8]], '#c9382c'); pg(c, [[-96, -6], [-54, -8], [-60, 6]], '#8f2420'); pg(c, [[-90, -10], [60, -24], [84, 0], [-20, -2]], '#f2604a'); pg(c, [[-90, -10], [-20, -2], [84, 0], [60, 22], [-10, 20]], '#c9382c'); pg(c, [[60, -24], [84, 0], [60, 22]], '#ffc12e'); pg(c, [[4, -18], [30, -21], [24, -34], [10, -33]], '#bfe6f6'); for (const [y, l, d] of [[-52, '#fff3dc', '#e0c9a0'], [18, '#fff3dc', '#d9b98a']] as [number, string, string][]) { pg(c, [[-26, y], [52, y - 4], [46, y + 8], [-30, y + 10]], l); pg(c, [[-30, y + 10], [46, y + 8], [40, y + 14], [-26, y + 15]], d); } for (const x of [-16, 36]) ln(c, [[x, -42], [x + 2, 20]], '#5a3a2a', 4); ln(c, [[10, 24], [14, 40]], '#5a3a2a', 4); el(c, 14, 44, 11, 11, '#2a2a3a'); el(c, 14, 44, 5, 5, '#ffc12e'); const k = Math.sin(TAU * t * 30) * 44; c.globalAlpha = 0.4; el(c, 88, 0, 5, 46, '#ffffff'); c.globalAlpha = 1; ln(c, [[88, -k], [88, k]], '#5a3a2a', 6); });
  for (let i = 0; i < 5; i++) { const u = fr(t + 0.3), x = W + 80 - 2200 * u + (i - 2) * -58, y = 720 - 140 * u + Math.abs(i - 2) * 30, f = 16 * wave(t, 8, i * 0.15); pg(c, [[x, y], [x - 30, y - 10 - f], [x - 8, y + 5]], '#2a3a5a'); pg(c, [[x, y], [x + 30, y - 10 - f], [x + 8, y + 5]], '#3a4f7a'); }
};
export const C0452SkywriterRing: React.FC = () => <Cv draw={draw} bg={bg} />;
