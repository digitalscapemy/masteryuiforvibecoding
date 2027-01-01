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
const el = (c: C, x: number, y: number, rx: number, ry: number, f: string | CanvasGradient, rot = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); c.fill(); };
const es = (c: C, x: number, y: number, rx: number, ry: number, s: string | CanvasGradient, w: number, rot = 0, a0 = 0, a1 = TAU) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, a0, a1); c.stroke(); };
const pg = (c: C, p: number[][], f: string | CanvasGradient, s?: string, w = 1) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); c.fillStyle = f; c.fill(); if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const ln = (c: C, p: number[][], s: string | CanvasGradient, w: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const at = (c: C, x: number, y: number, rot: number, s: number | [number, number], f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); if (typeof s === 'number') c.scale(s, s); else c.scale(s[0], s[1]); f(); c.restore(); };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(5)})`; };
const glow = (c: C, x: number, y: number, r: number, h: string, a: number, add = true) => { if (a <= 0 || r <= 0) return; const o = c.globalCompositeOperation; if (add) c.globalCompositeOperation = 'lighter'; c.fillStyle = rg(c, x, y, r, ca(h, a), [0.35, ca(h, a * 0.4)], [1, ca(h, 0)]); c.fillRect(x - r, y - r, 2 * r, 2 * r); c.globalCompositeOperation = o; };
const fr = (x: number) => ((x % 1) + 1) % 1;
const arr = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const spk = (c: C, x: number, y: number, r: number, h: string, a: number) => { if (a <= 0.01) return; glow(c, x, y, r * 0.7, h, a * 0.5); c.fillStyle = ca('#ffffff', a); c.beginPath(); for (let i = 0; i < 8; i++) { const q = i % 2 ? r * 0.07 : i % 4 ? r * 0.62 : r, b = (i * Math.PI) / 4 - Math.PI / 2; c.lineTo(x + Math.cos(b) * q, y + Math.sin(b) * q); } c.fill(); };
const leaf = (c: C, x: number, y: number, rot: number, l: number, w: number, f: string | CanvasGradient, v?: string) => at(c, x, y, rot, 1, () => { c.fillStyle = f; c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(l * 0.25, -w, l * 0.7, -w * 0.8, l, 0); c.bezierCurveTo(l * 0.7, w * 0.8, l * 0.25, w, 0, 0); c.fill(); if (v) { c.strokeStyle = v; c.lineWidth = Math.max(1, w * 0.07); c.beginPath(); c.moveTo(0, 0); c.lineTo(l * 0.92, 0); c.stroke(); } });

/** Seni garisan: tudung renda pengantin melayang dalam angin dengan motif bunga renda di tepinya. */
const bg = (c: C) => { full(c, lg(c, 0, 0, W, H, '#dfe9f2', '#c3d5e6', '#a9c1d8')); glow(c, 1300, 300, 900, '#ffffff', 0.35, false); };
const draw = (c: C, t: number) => {
  const A = (u: number, v: number) => { const x = 1960 - 1500 * u - 60 * v, amp = 30 + 95 * u, y = -90 + 560 * v * (0.6 + 0.62 * u) + 330 * u * u + amp * Math.sin(u * 5.2 - TAU * t + v * 1.3) + amp * 0.34 * Math.sin(u * 11 - TAU * 2 * t + v * 3); return [x + 46 * Math.sin(u * 4 + v * 5 - TAU * t) * u, y]; };
  const N = 52, M = 40; for (let k = 0; k < 3; k++) { const P = [...arr(M + 1, (i) => A(i / M, 0)), ...arr(M + 1, (i) => A(1, i / M)), ...arr(M + 1, (i) => A(1 - i / M, 1))]; if (!k) pg(c, P, 'rgba(255,255,255,.3)'); }
  for (let i = 0; i < M; i++) { const u = i / M, s = 0.5 + 0.5 * Math.cos(u * 5.2 - TAU * t); pg(c, [A(u, 0), A(u + 1.02 / M, 0), ...arr(7, (k) => A(u + 1.02 / M, k / 6)), ...arr(7, (k) => A(u, 1 - k / 6))], `rgba(255,255,255,${0.06 + 0.34 * s ** 2})`); }
  for (let j = 0; j <= N; j++) ln(c, arr(M + 1, (i) => A(i / M, j / N)), `rgba(255,255,255,${j % 4 ? 0.34 : 0.62})`, j % 4 ? 1.1 : 1.7); for (let i = 0; i <= 70; i++) ln(c, arr(15, (k) => A(i / 70, k / 14)), 'rgba(255,255,255,.28)', 1);
  // tepi renda: sepanjang v=1 dan u=1
  const fl = (x: number, y: number, r: number, a: number) => at(c, x, y, a, 1, () => { for (let k = 0; k < 6; k++) { const q = k * 1.047; c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(Math.cos(q - 0.5) * r, Math.sin(q - 0.5) * r, Math.cos(q - 0.25) * r * 1.35, Math.sin(q - 0.25) * r * 1.35, Math.cos(q) * r * 1.18, Math.sin(q) * r * 1.18); c.bezierCurveTo(Math.cos(q + 0.25) * r * 1.35, Math.sin(q + 0.25) * r * 1.35, Math.cos(q + 0.5) * r, Math.sin(q + 0.5) * r, 0, 0); c.fillStyle = 'rgba(255,255,255,.6)'; c.fill(); c.strokeStyle = '#ffffff'; c.lineWidth = 2.2; c.stroke(); ln(c, [[0, 0], [Math.cos(q) * r * 0.85, Math.sin(q) * r * 0.85]], 'rgba(140,170,200,.7)', 1.3); } el(c, 0, 0, r * 0.22, r * 0.22, '#ffffff'); es(c, 0, 0, r * 0.3, r * 0.3, '#8fabc8', 1.6); });
  const edge = (f: (q: number) => number[], n: number, r: number) => { const at2 = (q: number) => { const a = f(q), b = f(Math.min(1, q + 0.004)), z = f(Math.max(0, q - 0.004)); return [a[0], a[1], Math.atan2(b[1] - z[1], b[0] - z[0])]; }; for (let i = 0; i < n; i++) { const p = at2((i + 0.5) / n); at(c, p[0], p[1], p[2], 1, () => { const w = r * 1.75; c.beginPath(); c.arc(0, 0, w, Math.PI, 0, true); c.fillStyle = 'rgba(255,255,255,.35)'; c.fill(); for (const [q, lw] of [[1, 3], [0.8, 1.4]]) { c.beginPath(); c.arc(0, 0, w * q, Math.PI, 0, true); c.strokeStyle = '#ffffff'; c.lineWidth = lw; c.stroke(); } for (let k = 0; k < 9; k++) { const e = ((k + 0.5) / 9) * Math.PI; el(c, Math.cos(e) * w * 0.9, Math.sin(e) * w * 0.9, 3.4, 3.4, '#ffffff'); } }); } for (let i = 0; i < n; i++) { const p = at2((i + 0.5) / n); fl(p[0], p[1], r * 0.66, p[2] + 0.4); const q = at2((i + 1) / n); if (i < n - 1) for (const d of [-1.9, -1.24]) leaf(c, q[0], q[1], q[2] + d, r * 1.15, r * 0.28, 'rgba(255,255,255,.75)', '#a9c1d8'); } };
  edge((q) => A(1, q), 9, 44); edge((q) => A(q, 1), 21, 42); ln(c, arr(M + 1, (i) => A(i / M, 1)), '#ffffff', 3.4); ln(c, arr(M + 1, (i) => A(1, i / M)), '#ffffff', 3.4);
  for (let i = 0; i < 30; i++) { const p = A(0.08 + ((i * 0.618) % 0.86), 0.1 + ((i * 0.377) % 0.72)); fl(p[0], p[1], 11 + (i % 3) * 4, i); } for (let i = 0; i < 16; i++) { const p = A((i * 0.618) % 1, (i * 0.27) % 1); spk(c, p[0], p[1], 30, '#ffffff', pulse(fr(t * 2), i / 16, 0.04)); }
};
export const C0462LaceVeil: React.FC = () => <Cv draw={draw} bg={bg} />;
