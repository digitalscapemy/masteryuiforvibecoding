import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {H, TAU, useT, W, wave} from '../lib';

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
const el = (c: C, x: number, y: number, rx: number, ry: number, f: string | CanvasGradient, rot = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); c.fill(); };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number | number[], f: string | CanvasGradient) => { c.fillStyle = f; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
const pg = (c: C, p: number[][], f: string | CanvasGradient, s?: string, w = 1) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); c.fillStyle = f; c.fill(); if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const at = (c: C, x: number, y: number, rot: number, s: number | [number, number], f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); if (typeof s === 'number') c.scale(s, s); else c.scale(s[0], s[1]); f(); c.restore(); };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(5)})`; };
const fr = (x: number) => ((x % 1) + 1) % 1;
const star = (c: C, x: number, y: number, r: number, k: number, n: number, rot: number, f: string | CanvasGradient) => { c.beginPath(); for (let i = 0; i < n * 2; i++) { const a = rot - Math.PI / 2 + (i * Math.PI) / n, q = i % 2 ? r * k : r; c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.closePath(); c.fillStyle = f; c.fill(); };

/** Abstrak geometri: letusan sinar dan bintang keluar berterusan dari tengah dalam jingga, kuning dan merah. */
const bg = (c: C) => full(c, '#ff7a1e'); const draw = (c: C, t: number) => {
  const X = 960, Y = 540, n = 24; for (let i = 0; i < n; i++) { const a = (i / n) * TAU + (t * TAU * 2) / 12, w = (TAU / n) * 0.5; pg(c, [[X, Y], [X + Math.cos(a - w) * 1300, Y + Math.sin(a - w) * 1300], [X + Math.cos(a + w) * 1300, Y + Math.sin(a + w) * 1300]], i % 2 ? '#ffb42e' : '#f5541e'); } for (let k = 0; k < 6; k++) { const u = fr(t * 2 + k / 6), R = 160 + 1150 * u ** 1.5, rr0 = (r: number, m: number, rot: number) => { c.beginPath(); for (let i = 0; i < m * 2; i++) { const a = rot + (i * Math.PI) / m, q = i % 2 ? r * 0.86 : r; c.lineTo(X + Math.cos(a) * q, Y + Math.sin(a) * q); } c.closePath(); }; rr0(R, 20, k * 0.3 + t * TAU / 20 * 2); c.strokeStyle = ca(['#ffffff', '#ffe04a', '#d8281e'][k % 3], Math.min(1, u * 5) * (1 - u) ** 0.6); c.lineWidth = 8 + 40 * u; c.stroke(); }
  for (let i = 0; i < 84; i++) { const u = fr(t * 2 + i * i * 0.0713), a = i * 2.39996 + 0.35 * u, r = 170 + 1060 * u ** 1.4, s = (10 + (i % 5) * 7) * (0.35 + 1.7 * u) * Math.min(1, u * 6), x = X + Math.cos(a) * r, y = Y + Math.sin(a) * r, h = ['#ffffff', '#ffe04a', '#d8281e', '#fff3c4', '#b8141e'][i % 5]; if (i % 4 === 0) { star(c, x + s * 0.12, y + s * 0.16, s * 1.3, 0.47, 5, u * 5 + i, 'rgba(140,20,10,.35)'); star(c, x, y, s * 1.3, 0.47, 5, u * 5 + i, h); } else if (i % 4 === 1) at(c, x, y, a, 1, () => pg(c, [[s * 1.7, 0], [-s, -s * 0.5], [-s, s * 0.5]], h)); else if (i % 4 === 2) el(c, x, y, s * 0.6, s * 0.6, h); else at(c, x, y, a + 0.785, 1, () => rr(c, -s * 0.55, -s * 0.55, s * 1.1, s * 1.1, 2, h)); } const p = 1 + 0.035 * wave(t, 4); star(c, X + 10, Y + 16, 420 * p, 0.8, 20, t * TAU / 20 * 2, 'rgba(140,20,10,.35)'); star(c, X, Y, 420 * p, 0.8, 20, t * TAU / 20 * 2, '#d8281e'); star(c, X, Y, 390 * p, 0.8, 20, t * TAU / 20 * 2, '#ffe04a'); star(c, X, Y, 352 * p, 0.82, 20, -t * TAU / 20 * 2, '#ffffff'); el(c, X, Y, 268, 268, rg(c, X, Y, 268, '#ffffff', '#fffaf0')); for (let i = 0; i < 20; i++) { const a = (i / 20) * TAU - (t * TAU) / 20 * 2; el(c, X + Math.cos(a) * 270, Y + Math.sin(a) * 270, 8, 8, i % 2 ? '#f5541e' : '#ffb42e'); }
};
export const C0600TriumphBurst: React.FC = () => <Cv draw={draw} bg={bg} />;
