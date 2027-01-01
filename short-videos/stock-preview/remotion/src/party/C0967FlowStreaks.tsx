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
const arr = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const rgb = (h: string) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const mix = (a: string, b: string, u: number) => { const p = rgb(a), q = rgb(b), v = clamp(u); return '#' + p.map((x, i) => Math.round(x + (q[i] - x) * v).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => { const p = rgb(h); return `rgba(${p[0]},${p[1]},${p[2]},${clamp(a).toFixed(3)})`; };
const stops = (g: CanvasGradient, s: string) => { s.split(',').forEach((q) => { const [o, k, a] = q.trim().split(' '); g.addColorStop(+o, a ? al(k, +a) : k); }); return g; };
const lg = (c: C2, x0: number, y0: number, x1: number, y1: number, s: string) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
const rg = (c: C2, x: number, y: number, r: number, s: string, fx = x, fy = y) => stops(c.createRadialGradient(fx, fy, 0, x, y, r), s);
const E = (c: C2, x: number, y: number, rx: number, ry: number, f?: string | CanvasGradient | null, s?: string | CanvasGradient, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const L = (c: C2, p: number[][], s: string | CanvasGradient, w: number, close = false, f?: string | CanvasGradient) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (w) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const full = (c: C2, f: string | CanvasGradient | CanvasPattern) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const vig = (c: C2, a: number, k = '#000000', x = W / 2, y = H / 2) => full(c, rg(c, x, y, 1250, `0.4 ${k} 0,1 ${k} ${a}`));
/** Tekstur bintik halus yang pegun. */
const grain = (() => { let o: HTMLCanvasElement | null = null; return (c: C2, a: number, s = 1) => { if (!o) { o = document.createElement('canvas'); o.width = o.height = 256; const g = o.getContext('2d')!, d = g.createImageData(256, 256), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; const p = c.createPattern(o, 'repeat')!; c.scale(s, s); c.fillStyle = p; c.fillRect(0, 0, W / s, H / s); c.restore(); }; })();
const rx = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0], p[1] * k - p[2] * s, p[1] * s + p[2] * k]; };
const ry = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0] * k + p[2] * s, p[1], -p[0] * s + p[2] * k]; };

/** garisan aliran warna; mengalir ikut medan vektor */
const FL = (() => { const r = mulberry32(12), o: {p: number[][]; u: number; n: number; w: number; h: number; l: number}[] = []; for (let i = 0; i < 620; i++) { let x = -80 + r() * 2080, y = -80 + r() * 1240; const p: number[][] = []; for (let j = 0; j < 110; j++) { p.push([x, y]); const a = 1.15 * Math.sin(x / 330 + 1.2 * Math.sin(y / 260)) + 0.9 * Math.cos(y / 210 - x / 520) + 0.25; x += Math.cos(a) * 11; y += Math.sin(a) * 11; } o.push({p, u: r(), n: 1 + Math.floor(r() * 2), w: 3 + r() * r() * 11, h: r(), l: 0.22 + r() * 0.3}); } return o; })(); const RW = ['#ff4f6a', '#ff8f3a', '#ffd23f', '#4fd88a', '#2fc0f0', '#6a7aff', '#c85aff'];
export const C0967FlowStreaks: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    full(c, lg(c, 0, 0, W, H, '0 #0c1a44,1 #081030')); for (const f of FL) { L(c, f.p.filter((_, i) => i % 5 === 0), '#2a4080', 1.6); } for (const f of FL) { const n = f.p.length - 1, u = mod(f.u + t * f.n) * (1 + f.l) - f.l, a = Math.max(0, u), b = Math.min(1, u + f.l); if (b <= a) continue; const m = f.p[Math.floor(n * 0.5)], q = mod((m[0] / 1920) * 0.7 + (m[1] / 1080) * 0.4 + f.h * 0.14) * 7, k = mix(RW[Math.floor(q) % 7], RW[(Math.floor(q) + 1) % 7], q % 1), fd = clamp(Math.min(b, 1 - a) * 6), i0 = a * n, i1 = b * n, at1 = (i: number) => { const j = Math.min(n - 1, Math.floor(i)), e = i - j; return [lerp(f.p[j][0], f.p[j + 1][0], e), lerp(f.p[j][1], f.p[j + 1][1], e)]; }, S = 9, pp = arr(S + 1, (i) => at1(lerp(i0, i1, i / S))); void fd; for (let i = 0; i < S; i++) L(c, [pp[i], pp[i + 1]], mix('#0a1538', k, 0.25 + 0.75 * ((i + 1) / S)), f.w * (0.35 + 0.65 * ((i + 1) / S))); const e = pp[S]; E(c, e[0], e[1], f.w * 0.5, f.w * 0.5, mix(k, '#ffffff', 0.6)); } vig(c, 0.3, '#040820', 1150); grain(c, 0.05);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
