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
const rg = (c: C, x: number, y: number, r: number, ...s: Stop[]) => st(c.createRadialGradient(x, y, 0, x, y, r), s);
const full = (c: C, f: string | CanvasGradient) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const pg = (c: C, p: number[][], f: string | CanvasGradient, s?: string, w = 1) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); c.fillStyle = f; c.fill(); if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(5)})`; };
const mx = (a: string, b: string, k0: number) => { const k = Math.max(0, Math.min(1, k0)), p = parseInt(a.slice(1), 16), q = parseInt(b.slice(1), 16), f = (s: number) => Math.round(((p >> s) & 255) * (1 - k) + ((q >> s) & 255) * k); return '#' + ((1 << 24) | (f(16) << 16) | (f(8) << 8) | f(0)).toString(16).slice(1); };
const sh = (c: C, x: number, y: number, rx: number, ry: number, a: number, h = '#000000') => { c.save(); c.translate(x, y); c.scale(1, ry / rx); c.fillStyle = rg(c, 0, 0, rx, ca(h, a), [0.5, ca(h, a * 0.55)], [1, ca(h, 0)]); c.fillRect(-rx, -rx, 2 * rx, 2 * rx); c.restore(); };
const vig = (c: C, a: number, h = '#000000') => { c.fillStyle = st(c.createRadialGradient(W / 2, H / 2, H * 0.45, W / 2, H / 2, W * 0.62), [ca(h, 0), ca(h, a)]); c.fillRect(0, 0, W, H); };

/** Kain 3D: selempang kepujian emas, putih dan biru laut beralun bersilang penuh bingkai. */
const draw = (c: C, t: number) => {
  full(c, '#0a1430'); const C0 = [['#f2c14e', '#7a4a0c', '#fff6d0'], ['#f6f3ec', '#8a8fa6', '#ffffff'], ['#24418a', '#070f2c', '#8fb0f0'], ['#f2c14e', '#7a4a0c', '#fff6d0'], ['#24418a', '#070f2c', '#8fb0f0'], ['#f6f3ec', '#8a8fa6', '#ffffff']]; const band = (v: boolean, j: number, k0: number, k1: number) => { const n = 16, [h, d, l] = C0[(((j + (v ? 2 : 0)) % 6) + 6) % 6], hw = 118, L = v ? 7 : 11, a0 = v ? -40 : -60, step = 200, cen = (v ? 60 : 40) + j * step; for (let i = k0 * n; i < k1 * n; i++) { const P = (q: number, w: number) => { const s = a0 + (q / n) * step, y = cen + 24 * Math.sin(TAU * (t * 1 + q / n / 5 + j * 0.23)) + w * hw * (1 + 0.05 * Math.sin(TAU * (t * 2 - q / n / 3 + j * 0.3))); const X = v ? y : s, Y = v ? s : y; return [960 + (X - 960) * 0.94 - (Y - 540) * 0.34, 540 + (Y - 540) * 0.94 + (X - 960) * 0.34]; }, q = i / n, over = Math.cos(Math.PI * (q - 0.5 + j + (v ? 1 : 0) + (v ? 0.3 : 0.5))), sh1 = 0.5 + 0.5 * Math.sin(TAU * (t * 2 - q / 2.6 + j * 0.37)), e = 0.45 + 0.35 * over + 0.22 * (sh1 - 0.5), f = e > 0.62 ? mx(h, l, (e - 0.62) * 2) : mx(d, h, e / 0.62); const S = (w0: number, w1: number, col: string) => pg(c, [P(i, w0), P(i + 1.06, w0), P(i + 1.06, w1), P(i, w1)], col, col, 0.8); S(-1, 1, f); for (const s of [-1, 1]) { S(s * 0.82, s * 0.7, mx(f, j % 6 === 0 || j % 6 === 3 ? '#fffaf0' : '#e8b84a', 0.7)); S(s * 0.64, s * 0.61, mx(f, '#e8b84a', 0.6)); S(s * 1, s * 0.96, mx(f, '#000000', 0.3)); } S(-0.3, 0.06, mx(f, '#ffffff', 0.1 * sh1)); } void L; };
  for (let j = -2; j < 8; j++) band(false, j + 0, -2, 14); void 0; for (let j = -3; j < 12; j++) for (let k = -3; k < 9; k++) if (((j + k) % 2 + 2) % 2 === 0) { const X = 60 + j * 200, Y = 40 + k * 200, x = 960 + (X - 960) * 0.94 - (Y - 540) * 0.34, y = 540 + (Y - 540) * 0.94 + (X - 960) * 0.34; if (x < -260 || x > W + 260 || y < -260 || y > H + 260) continue; sh(c, x + 8, y + 12, 176, 176, 0.5, '#04081c'); band(true, (j + 12) % 12 === j ? j : j, k, k + 1); } vig(c, 0.3, '#040818');
};
export const C0564HonorStoles: React.FC = () => <Cv draw={draw} />;
