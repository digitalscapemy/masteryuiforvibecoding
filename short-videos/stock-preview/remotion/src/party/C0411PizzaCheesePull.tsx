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
const lg = (c: C, x0: number, y0: number, x1: number, y1: number, ...s: Stop[]) => st(c.createLinearGradient(x0, y0, x1, y1), s);
const full = (c: C, f: string | CanvasGradient) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const pf = (c: C, d: string, f: string | CanvasGradient) => { c.fillStyle = f; c.fill(new Path2D(d)); };
const ps = (c: C, d: string, s: string | CanvasGradient, w: number) => { c.strokeStyle = s; c.lineWidth = w; c.stroke(new Path2D(d)); };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: string | CanvasGradient, rot = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); c.fill(); };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number | number[], f: string | CanvasGradient) => { c.fillStyle = f; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
const pg = (c: C, p: number[][], f: string | CanvasGradient, s?: string, w = 1) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); c.fillStyle = f; c.fill(); if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(5)})`; };
const sm = (a: number, b: number, x: number) => { const k = Math.max(0, Math.min(1, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
/** Naik di a..b, turun di c..d (0..1..0). */
const ud = (t: number, a: number, b: number, c: number, d: number) => sm(a, b, t) * (1 - sm(c, d, t));
const arr = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));

/** Kartun garis tebal: hirisan piza diangkat, tali keju meregang lalu jatuh semula. */
const OL = '#3a1a1e';
const bg = (c: C) => { full(c, lg(c, 0, 0, 0, H, '#35b8b0', '#5fd3c2')); for (let y = 0; y < 30; y++) for (let x = 0; x < 50; x++) { const q = 9 * Math.max(0, 1 - Math.hypot(x * 40 - 1100, y * 40 - 760) / 1250); el(c, x * 40 + (y % 2) * 20, y * 40, q, q, '#2aa39c'); } pf(c, 'M0 930C500 905 1400 905 1920 930L1920 1080L0 1080Z', '#f6b95a'); ps(c, 'M0 930C500 905 1400 905 1920 930', OL, 9); };
const CX = 940, CY = 760, RX = 600, RY = 168;
const pt = (a: number, r = 1, dy = 0) => [CX + Math.cos(a) * RX * r, CY + Math.sin(a) * RY * r + dy];
const arcp = (a0: number, a1: number, r: number, dy = 0) => arr(25, (i) => pt(a0 + ((a1 - a0) * i) / 24, r, dy));
const pep = (c: C, x: number, y: number, s: number, k: number) => { el(c, x, y, 52 * s, 20 * s, OL); el(c, x, y - 2, 46 * s, 16 * s, '#d8402f'); el(c, x - 12 * s, y - 6, 18 * s, 5 * s, '#f0745c'); el(c, x + 14 * s, y + 3, 5, 3, '#a8261f'); if (k % 2) { el(c, x + 60 * s, y + 20, 17, 8, OL); el(c, x + 60 * s, y + 19, 12, 5, '#3f9a4c'); } };
const draw = (c: C, t: number) => {
  rr(c, 210, 800, 1460, 150, 75, OL); rr(c, 220, 800, 1440, 138, 68, '#c9803f'); rr(c, 220, 800, 1440, 104, 52, '#e6a25c'); for (let i = 0; i < 5; i++) ps(c, `M${300 + i * 60} ${820 + i * 18}C${700} ${812 + i * 20} ${1200} ${830 + i * 16} ${1580 - i * 40} ${820 + i * 18}`, 'rgba(150,80,30,.35)', 5);
  const a0 = 0.16, a1 = 0.98, h = ud(t, 0.05, 0.42, 0.62, 0.9) + 0.02 * wave(t, 4) * ud(t, 0.3, 0.42, 0.6, 0.7), ox = 170 * h, oy = -430 * h, tilt = -0.2 * h;
  // badan piza
  pg(c, [...arcp(a1, a0 + TAU, 1.04, 46), ...arcp(a1, a0 + TAU, 1.04).reverse()], '#c9742c', OL, 10); pg(c, [pt(0, 0), ...arcp(a1, a0 + TAU, 1.04)], '#e9a04a', OL, 10); pg(c, [pt(0, 0), ...arcp(a1 + 0.02, a0 + TAU - 0.02, 0.9)], '#ffd45a', '#c9742c', 5);
  pg(c, [pt(0, 0), pt(a1, 1.04), pt(a1, 1.04, 46), pt(0, 0, 40)], '#e8b04c', OL, 8); pg(c, [pt(0, 0), pt(a0, 1.04), pt(a0, 1.04, 46), pt(0, 0, 40)], '#f0bb58', OL, 8);
  [[2, 0.55], [2.9, 0.68], [3.6, 0.45], [4.4, 0.66], [5.2, 0.5], [5.9, 0.7], [1.45, 0.66]].forEach(([a, r], i) => { const p = pt(a, r); pep(c, p[0], p[1], 0.8 + 0.25 * Math.sin(a), i); });
  // hirisan
  const P = [pt(0, 0), ...arcp(a0, a1, 1.04)], M = pt((a0 + a1) / 2, 0.6), R = (p: number[]) => { const x = p[0] - M[0], y = p[1] - M[1]; return [M[0] + ox + x * Math.cos(tilt) - y * Math.sin(tilt) * 1.3, M[1] + oy + x * Math.sin(tilt) * 1.3 + y * Math.cos(tilt) * (1 + 0.35 * h)]; };
  const edge = [...arr(5, (i) => pt(a1, 0.18 + i * 0.16)), ...arr(4, (i) => pt(a0, 0.16 + i * 0.18))];
  edge.forEach((p, i) => { const q = R(p), b = [p[0], p[1] + 14], th = (30 - (i % 3) * 7) * (1 - 0.62 * h), sg = (8 + 12 * h) * Math.sin(i * 2 + TAU * t * 3) * h; if (h < 0.01) return; const mx2 = (q[0] + b[0]) / 2 + sg, my = (q[1] + b[1]) / 2 + 40 * h; for (const [w, f] of [[9, OL], [0, '#ffd45a']] as [number, string][]) { c.beginPath(); c.moveTo(q[0] - th * 1.5 - w, q[1]); c.quadraticCurveTo(mx2 - th * 0.25 - w * 0.8, my, b[0] - th * 1.5 - w, b[1]); c.lineTo(b[0] + th * 1.5 + w, b[1]); c.quadraticCurveTo(mx2 + th * 0.25 + w * 0.8, my, q[0] + th * 1.5 + w, q[1]); c.closePath(); c.fillStyle = f; c.fill(); } el(c, mx2, my, 3, 20, '#fff0b0'); });
  const T = P.map(R), A = arcp(a0, a1, 1.04), th = 40; pg(c, [...A.map(R), ...A.map((p) => { const q = R(p); return [q[0], q[1] + th]; }).reverse()], '#c9742c', OL, 10); pg(c, [T[0], T[T.length - 1], [T[T.length - 1][0], T[T.length - 1][1] + th], [T[0][0], T[0][1] + th * 0.7]], '#f0bb58', OL, 9); pg(c, T, '#e9a04a', OL, 10); pg(c, [pt(0, 0.02), ...arcp(a0 + 0.03, a1 - 0.03, 0.9)].map(R), '#ffd45a', '#c9742c', 5);
  [[0.38, 0.55], [0.74, 0.7], [0.5, 0.82]].forEach(([a, r], i) => { const q = R(pt(a, r)); pep(c, q[0], q[1], 0.95, i); }); for (const u of [0.25, 0.6]) { const q = R(pt(a1, u)); el(c, q[0], q[1] + 24 + 8 * h, 12, 20 + 14 * h, '#ffd45a'); }
  for (let i = 0; i < 4; i++) { const u = fr(t * 2 + i / 4), x = 560 + i * 150; ps(c, `M${x} ${600 - u * 190}c-26 -30 26 -54 0 -88`, ca('#ffffff', 0.75 * Math.sin(Math.PI * u)), 11); }
};
export const C0411PizzaCheesePull: React.FC = () => <Cv draw={draw} bg={bg} />;
