import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const mod = (v: number, m = 1) => ((v % m) + m) % m;
const rng = (seed: number, n: number, fn: (r: () => number, i: number) => any): any[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => fn(r, i)); };
const ar = (n: number, fn: (i: number) => any): any[] => Array.from({length: n}, (_, i) => fn(i));
const Cv: React.FC<{d: (c: CanvasRenderingContext2D, t: number) => void; bg?: string}> = ({d, bg}) => {
  const ref = React.useRef<HTMLCanvasElement>(null), t = useT();
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); d(c, t); }, [t]);
  return <AbsoluteFill style={{background: bg}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
const dot = (c: CanvasRenderingContext2D, x: number, y: number, r: number, f: string | CanvasGradient) => { c.fillStyle = f; c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
const rad = (c: CanvasRenderingContext2D, x: number, y: number, r: number, s: [number, string][], r0 = 0) => { const g = c.createRadialGradient(x, y, r0, x, y, r); s.forEach(([o, k]) => g.addColorStop(o, k)); return g; };
const lin = (c: CanvasRenderingContext2D, x0: number, y0: number, x1: number, y1: number, s: [number, string][]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach(([o, k]) => g.addColorStop(o, k)); return g; };
const rgba = (h: string, a: number) => `rgba(${parseInt(h.slice(1, 3), 16)},${parseInt(h.slice(3, 5), 16)},${parseInt(h.slice(5, 7), 16)},${Math.max(0, a).toFixed(3)})`;

let PT: number[][] | null = null;
const draw = (c: CanvasRenderingContext2D, t: number) => {
  if (!PT) { const e = document.createElementNS('http://www.w3.org/2000/svg', 'path'); e.setAttribute('d', 'M330 760C210 760 190 590 310 570C290 430 450 380 530 470C560 320 800 310 840 460C960 410 1080 520 1010 620C1110 640 1100 760 990 760C880 760 860 660 930 640C990 630 1000 700 950 704C860 760 700 790 640 720C590 650 680 580 730 630C760 670 710 710 680 684C620 740 520 770 470 710C430 650 500 600 540 640C560 670 530 700 500 690C450 760 400 760 330 760Z'); const L = e.getTotalLength(); PT = ar(700, (i) => { const p = e.getPointAtLength((i / 700) * L); return [p.x, p.y]; }); }
  const P = PT!, n = P.length; c.fillStyle = rad(c, 660, 560, 1400, [[0, '#14265c'], [0.5, '#0a1434'], [1, '#04071a']]); c.fillRect(0, 0, W, H); rng(5, 34, (r, i) => { const x = r() * W, y = r() * H, R = 30 + r() * 80, o = 0.05 + 0.06 * (0.5 + 0.5 * wave(t, 1 + (i % 2), r())), k = i % 3 ? '#4a7ae0' : '#ffb85c'; dot(c, x + wave(t, 1, r()) * 20, y, R, rad(c, x + wave(t, 1, r()) * 20, y, R, [[0, rgba(k, o)], [0.88, rgba(k, o * 1.1)], [1, rgba(k, 0)]])); });
  const hd = t * n, tail = 0.9 * n, at = (q: number) => { const a = mod(q, n), i = Math.floor(a), f = a - i, p = P[i], w = P[(i + 1) % n]; return [lerp(p[0], w[0], f), lerp(p[1], w[1], f)]; }; c.globalCompositeOperation = 'lighter'; c.lineCap = 'round'; for (const [w, o, col] of [[54, 0.05, '#ff9a3c'], [24, 0.14, '#ffa84c'], [10, 0.5, '#ffcf7a'], [4, 0.95, '#fff6dc']] as [number, number, string][]) for (let i = 0; i < 230; i++) { const a = i / 230, p = at(hd - a * tail), q = at(hd - (a + 1 / 230) * tail), f = (1 - a) ** 1.15; c.strokeStyle = rgba(col, o * f); c.lineWidth = w * (0.5 + 0.5 * f); c.beginPath(); c.moveTo(p[0], p[1]); c.lineTo(q[0], q[1]); c.stroke(); }
  for (let i = 0; i < 260; i++) { const r = mulberry32(i * 13 + 1), k0 = r(), a = mod(k0 + t * 6) , q = at(hd - a * tail * 0.17), th = r() * TAU, v = 30 + r() * 110, x = q[0] + Math.cos(th) * v * a, y = q[1] + Math.sin(th) * v * a + 150 * a * a; dot(c, x, y, 1 + r() * 2, rgba('#ffd98a', (1 - a) * 0.9)); } const h = at(hd), fk = 0.92 + 0.08 * wave(t, 29); for (let i = 0; i < 90; i++) { const r = mulberry32(i * 29 + 3), k = mod(r() + t * (30 + Math.floor(r() * 20))), th = r() * TAU, v = 40 + r() * 150, x = h[0] + Math.cos(th) * v * k, y = h[1] + Math.sin(th) * v * k, l = 24 * (1 - k); c.strokeStyle = rgba(i % 3 ? '#fff0c0' : '#ffb85c', (1 - k)); c.lineWidth = 2.2; c.beginPath(); c.moveTo(x, y); c.lineTo(x - Math.cos(th) * l, y - Math.sin(th) * l); c.stroke(); } [[220, 0.4], [70, 0.9], [26, 1]].forEach(([R, o]) => dot(c, h[0], h[1], R * fk, rad(c, h[0], h[1], R * fk, [[0, `rgba(255,250,226,${o})`], [0.3, `rgba(255,200,110,${o * 0.5})`], [1, 'rgba(255,150,60,0)']]))); c.globalCompositeOperation = 'source-over'; c.strokeStyle = lin(c, h[0], h[1], h[0] + 70, h[1] + 260, [[0, '#ffe0a0'], [0.2, '#7a7480'], [1, 'rgba(70,76,110,0.25)']]); c.lineWidth = 6; c.beginPath(); c.moveTo(h[0] + 3, h[1] + 8); c.lineTo(h[0] + 70, h[1] + 270); c.stroke();
};
export const X0596SparklerCloud: React.FC = () => <Cv d={draw} />;
