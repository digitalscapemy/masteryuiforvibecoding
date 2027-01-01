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
const full = (c: C, f: string | CanvasGradient) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const pf = (c: C, d: string, f: string | CanvasGradient) => { c.fillStyle = f; c.fill(new Path2D(d)); };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: string | CanvasGradient, rot = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); c.fill(); };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number | number[], f: string | CanvasGradient) => { c.fillStyle = f; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
const pg = (c: C, p: number[][], f: string | CanvasGradient, s?: string, w = 1) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); c.fillStyle = f; c.fill(); if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const ln = (c: C, p: number[][], s: string | CanvasGradient, w: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const at = (c: C, x: number, y: number, rot: number, s: number | [number, number], f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); if (typeof s === 'number') c.scale(s, s); else c.scale(s[0], s[1]); f(); c.restore(); };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(5)})`; };
const grain = (c: C, a: number, seed = 5, n = 26000, dark = '#000000', light = '#ffffff') => { const r = mulberry32(seed); for (let i = 0; i < n; i++) { c.fillStyle = ca(r() > 0.5 ? light : dark, a * r()); c.fillRect(r() * W, r() * H, 1 + r() * 1.6, 1 + r() * 1.6); } };
const fr = (x: number) => ((x % 1) + 1) % 1;
const arr = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const star = (c: C, x: number, y: number, r: number, k: number, n: number, rot: number, f: string | CanvasGradient) => { c.beginPath(); for (let i = 0; i < n * 2; i++) { const a = rot - Math.PI / 2 + (i * Math.PI) / n, q = i % 2 ? r * k : r; c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.closePath(); c.fillStyle = f; c.fill(); };

/** Papercut: tangga tali dengan anak tangga pensel tergantung pada bulan sabit kertas, awan berlalu. */
const bg = (c: C) => { full(c, lg(c, 0, 0, 0, H, '#16255a', '#274082', '#4a68ae')); for (let i = 5; i > 0; i--) { el(c, 1340, 330, 150 + i * 120, 150 + i * 120, ['#3f5cae', '#3450a0', '#2c4692', '#253d85', '#1f3478'][i - 1]); } grain(c, 0.06, 7, 26000); };
const lay = (c: C, f: (k: number) => void) => { c.save(); c.translate(7, 12); f(1); c.restore(); f(0); }; const draw = (c: C, t: number) => {
  for (let i = 0; i < 22; i++) { const x = 70 + ((i * 443) % 1800), y = 60 + ((i * 211) % 620), s = 1 + 0.2 * wave(t, 2, i * 0.37); lay(c, (k) => star(c, x, y + 10 * 0, (11 + (i % 3) * 7) * s, 0.46, 5, 0.2 * wave(t, 1, i * 0.21), k ? 'rgba(6,14,50,.35)' : i % 2 ? '#ffe9ae' : '#fff8e2')); } const cl = (x: number, y: number, s: number, h: string) => { const d = 'M-190 40C-230 40 -236 -10 -196 -20C-196 -70 -130 -84 -104 -52C-84 -116 10 -124 34 -66C66 -94 126 -80 128 -36C186 -44 206 40 150 40Z'; at(c, x + 7, y + 13, 0, s, () => pf(c, d, 'rgba(6,14,50,.32)')); at(c, x, y, 0, s, () => pf(c, d, h)); }; for (let i = 0; i < 4; i++) cl(-300 + 2520 * fr(t + i / 4), 190 + (i * 137) % 330, 0.72, '#8fa6da');
  const a = 0.13 * wave(t, 2), px0 = 1340, py = -60; at(c, px0, py, a, 1, () => { lay(c, (k) => ln(c, [[0, 0], [0, 220]], k ? 'rgba(6,14,50,.3)' : '#fff3cf', 5)); const M = 'M60 205A190 190 0 1 0 190 470A150 150 0 1 1 60 205Z'; lay(c, (k) => pf(c, M, k ? 'rgba(6,14,50,.4)' : '#f5d27a')); at(c, 4, 376, 0, 0.9, () => at(c, -4, -376, 0, 1, () => pf(c, M, '#fdeab4'))); for (const [x, y, r] of [[-60, 300, 17], [-96, 400, 25], [-34, 484, 15], [30, 520, 11]]) { el(c, x, y, r, r, '#eec868'); el(c, x + 3, y + 4, r - 3, r - 3, '#f7dc92'); } const N = 9, Q = (i: number) => [20 * i * 0 + 7 * i * Math.sin(TAU * (t * 2 - 0.16 - i * 0.03)) * 0.9, 530 + i * 66]; for (const s of [-1, 1]) lay(c, (k) => ln(c, arr(N + 1, (i) => { const p = Q(i); return [p[0] + s * 74, p[1] - 12]; }), k ? 'rgba(6,14,50,.3)' : '#fff3cf', 7)); for (let i = 0; i < N; i++) { const p = Q(i + 0.35), r = 0.05 * wave(t, 2, -i * 0.04); lay(c, (k) => at(c, p[0], p[1], r, 1, () => { const f = (h: string) => (k ? 'rgba(6,14,50,.32)' : h); rr(c, -106, -13, 176, 26, 3, f(['#f0705a', '#ffc83e', '#4fbfa0'][i % 3])); if (!k) { rr(c, -106, -13, 176, 9, 3, 'rgba(255,255,255,.3)'); } rr(c, -124, -13, 22, 26, 7, f('#f7a8b0')); rr(c, -106, -13, 13, 26, 0, f('#d5dbe8')); pg(c, [[70, -13], [70, 13], [112, 0]], f('#f9e0b4')); if (!k) pg(c, [[98, -4.4], [98, 4.4], [112, 0]], '#3a3550'); })); } });
  for (let i = 0; i < 3; i++) cl(-320 + 2560 * fr(t + i / 3 + 0.16), 560 + i * 92, 1, '#c3d0ee'); for (let l = 0; l < 3; l++) { const y = [850, 920, 990][l], h = ['#3a5a9a', '#2a4684', '#1b3068'][l]; let d = `M-20 ${H + 20}`; for (let x = -20; x <= W + 20; x += 40) d += `L${x} ${y + 48 * Math.sin(x / (300 - l * 40) + l * 2) + 20 * Math.sin(x / 130 + l)}`; d += `L${W + 20} ${H + 20}Z`; c.save(); c.translate(0, -10); pf(c, d, 'rgba(6,14,50,.28)'); c.restore(); pf(c, d, h); } for (let i = 0; i < 2; i++) cl(-340 + 2600 * fr(t + i / 2 + 0.3), 970 + i * 40, 1.25, '#eef3ff');
};
export const C0558LadderToMoon: React.FC = () => <Cv draw={draw} bg={bg} />;
