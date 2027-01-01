import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

type C2 = CanvasRenderingContext2D;
/** Canvas deterministik, unit lukisan 1920x1080. */
const Cv: React.FC<{draw: (c: C2) => void}> = ({draw}) => {
  const ref = React.useRef<HTMLCanvasElement>(null), q = typeof window === 'undefined' ? 1 : Math.min(2, window.devicePixelRatio);
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(q, 0, 0, q, 0, 0); c.clearRect(0, 0, W, H); c.save(); c.lineCap = c.lineJoin = 'round'; draw(c); c.restore(); });
  return <canvas ref={ref} width={W * q} height={H * q} style={{position: 'absolute', width: W, height: H}} />;
};
type V3 = [number, number, number];
const mod = (a: number, b = 1) => ((a % b) + b) % b;
const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
/** Smoothstep dari a ke b. */
const sm = (a: number, b: number, x: number) => { const u = clamp((x - a) / (b - a)); return u * u * (3 - 2 * u); };
const arr = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const rgb = (h: string) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const al = (h: string, a: number) => { const p = rgb(h); return `rgba(${p[0]},${p[1]},${p[2]},${clamp(a).toFixed(3)})`; };
const stops = (g: CanvasGradient, s: string) => { s.split(',').forEach((q) => { const [o, k, a] = q.trim().split(' '); g.addColorStop(+o, a ? al(k, +a) : k); }); return g; };
const lg = (c: C2, x0: number, y0: number, x1: number, y1: number, s: string) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
const rg = (c: C2, x: number, y: number, r: number, s: string, fx = x, fy = y) => stops(c.createRadialGradient(fx, fy, 0, x, y, r), s);
/** Lukis laluan SVG. */
const P = (c: C2, d: string, f?: string | CanvasGradient | CanvasPattern | null, s?: string | CanvasGradient, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const E = (c: C2, x: number, y: number, rx: number, ry: number, f?: string | CanvasGradient | null, s?: string | CanvasGradient, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const L = (c: C2, p: number[][], s: string | CanvasGradient, w: number, close = false, f?: string | CanvasGradient) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (w) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const at = (c: C2, x: number, y: number, rot: number, sx: number, sy: number, f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); c.scale(sx, sy); f(); c.restore(); };
const full = (c: C2, f: string | CanvasGradient | CanvasPattern) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const vig = (c: C2, a: number, k = '#000000', x = W / 2, y = H / 2) => full(c, rg(c, x, y, 1250, `0.4 ${k} 0,1 ${k} ${a}`));
/** Tekstur bintik halus yang pegun. */
const grain = (() => { let o: HTMLCanvasElement | null = null; return (c: C2, a: number, s = 1) => { if (!o) { o = document.createElement('canvas'); o.width = o.height = 256; const g = o.getContext('2d')!, d = g.createImageData(256, 256), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; const p = c.createPattern(o, 'repeat')!; c.scale(s, s); c.fillStyle = p; c.fillRect(0, 0, W / s, H / s); c.restore(); }; })();
const rx = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0], p[1] * k - p[2] * s, p[1] * s + p[2] * k]; };
const ry = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0] * k + p[2] * s, p[1], -p[0] * s + p[2] * k]; };
type Cam = {x: number; y: number; s: number; rx: number; ry?: number; d?: number};
const cam3 = (k: Cam) => { const a = ry(k.ry ?? 0), b = rx(k.rx), d = k.d ?? 12; return (p: V3): V3 => { const q = b(a(p)), f = d / (d - q[2]); return [k.x + q[0] * k.s * f, k.y - q[1] * k.s * f, q[2]]; }; };

/** bentangan topi kon jadi kon siap; lipatan garis mengikut langkah */

export const C0817HatNetBlueprint: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    full(c, lg(c, 0, 0, W, H, '0 #1457a8,1 #0b3a7c')); for (let i = 0; i <= 64; i++) { c.fillStyle = i % 4 ? '#ffffff12' : '#ffffff2c'; c.fillRect(i * 30, 0, 1.6, H); c.fillRect(0, i * 30, W, 1.6); }
    const A = 1.9, R = 430, INK = '#eaf4ff', u = sm(0.1, 0.42, t) * (1 - sm(0.64, 0.94, t));
    // bentangan rata
    at(c, 470, 790, 0, 1, 1, () => { const a0 = -Math.PI / 2 - A / 2; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, R, a0, a0 + A); c.closePath(); c.fillStyle = '#ffffff14'; c.fill(); c.strokeStyle = INK; c.lineWidth = 5; c.stroke(); c.setLineDash([16, 10]); c.lineWidth = 3; for (let i = 1; i < 8; i++) { const a = a0 + (A * i) / 8; c.beginPath(); c.moveTo(0, 0); c.lineTo(R * Math.cos(a), R * Math.sin(a)); c.stroke(); } c.setLineDash([]); [0.33, 0.66].forEach((q) => { c.beginPath(); c.arc(0, 0, R * q, a0, a0 + A); c.strokeStyle = '#8fc4ff'; c.stroke(); });
      const b = a0 + A, tx = R * Math.cos(b), ty = R * Math.sin(b); P(c, `M0 0L${tx} ${ty}L${tx * 0.94 + 44} ${ty * 0.94 + 30}L${40} ${18}Z`, '#ffffff22', INK, 4); c.beginPath(); c.arc(0, 0, R + 40, a0, a0 + A); c.lineWidth = 3; c.strokeStyle = '#ffd25e'; c.stroke(); for (let i = 0; i <= 24; i++) { const a = a0 + (A * i) / 24, q = i % 6 ? 12 : 26; L(c, [[(R + 40 - q / 2) * Math.cos(a), (R + 40 - q / 2) * Math.sin(a)], [(R + 40 + q / 2) * Math.cos(a), (R + 40 + q / 2) * Math.sin(a)]], '#ffd25e', 3); }
      const m = a0 + A * mod(t * 2), d = Math.sin(mod(t * 2) * Math.PI); E(c, (R + 40) * Math.cos(m), (R + 40) * Math.sin(m), 11 * d, 11 * d, '#ffd25e'); });
    // kon bergulung: sudut separa-kon berubah, panjang lelasan kekal
    const sa = lerp(1, A / TAU, u), ca = Math.sqrt(1 - sa * sa), k: Cam = {x: 1130, y: 820 - 70 * (1 - u), s: 330, rx: 0.36 + 0.95 * (1 - u) * 0.9, ry: TAU * t, d: 9}, pr = cam3(k), pt = (r: number, f: number): number[] => { const th = (f - 0.5) * (A / sa); const q = pr([r * sa * Math.sin(th), (1.3 - r * 1.3) * ca * 1 + (1 - ca) * 0.05, r * sa * Math.cos(th) * -1 + (1 - u) * 0.6]); return q; };
    E(c, 1130, 845, 210, 54, null, '#8fc4ff66', 3); const nA = 32; for (let i = 0; i < nA; i++) L(c, [...arr(2, (j) => pt(1, (i + j) / nA)), pt(0, 0.5)], INK, 0, true, `rgba(190,225,255,${i % 8 < 4 ? 0.13 : 0.06})`);
    [0.33, 0.66].forEach((q) => L(c, arr(nA + 1, (i) => pt(q, i / nA)), '#8fc4ff', 3)); for (let i = 0; i <= 8; i++) L(c, [pt(0, 0.5), pt(1, i / 8)], i % 8 ? '#cfe6ff' : INK, i % 8 ? 2.5 : 5); L(c, arr(nA + 1, (i) => pt(1, i / nA)), INK, 5);
    const tip = pt(0, 0.5); for (let i = 0; i < 12; i++) { const a = (i * TAU) / 12 + TAU * t; L(c, [[tip[0], tip[1] - 8], [tip[0] + 44 * u * Math.cos(a), tip[1] - 8 + 44 * u * Math.sin(a)]], '#ffd25e', 4 * u + 0.01); } E(c, tip[0], tip[1] - 8, 12 * u, 12 * u, '#ffd25e');
    L(c, [[1380, 820], [1380, 820 - 410 * u - 8]], '#ffd25e', 3); [820, 812 - 410 * u].forEach((y) => L(c, [[1364, y], [1396, y]], '#ffd25e', 4)); P(c, 'M850 500H930M914 484L932 500L914 516', null, '#ffd25e', 5);
    c.strokeStyle = '#ffffff55'; c.lineWidth = 4; c.strokeRect(36, 36, W - 72, H - 72); grain(c, 0.06); vig(c, 0.35, '#04204a');
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
