import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, useT, W} from '../lib';

type C2 = CanvasRenderingContext2D;
/** Canvas deterministik, unit lukisan 1920x1080. */
const Cv: React.FC<{draw: (c: C2) => void}> = ({draw}) => {
  const ref = React.useRef<HTMLCanvasElement>(null), q = typeof window === 'undefined' ? 1 : Math.min(2, window.devicePixelRatio);
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(q, 0, 0, q, 0, 0); c.clearRect(0, 0, W, H); c.save(); c.lineCap = c.lineJoin = 'round'; draw(c); c.restore(); });
  return <canvas ref={ref} width={W * q} height={H * q} style={{position: 'absolute', width: W, height: H}} />;
};
const mod = (a: number, b = 1) => ((a % b) + b) % b;
const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const rgb = (h: string) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const al = (h: string, a: number) => { const p = rgb(h); return `rgba(${p[0]},${p[1]},${p[2]},${clamp(a).toFixed(3)})`; };
const stops = (g: CanvasGradient, s: string) => { s.split(',').forEach((q) => { const [o, k, a] = q.trim().split(' '); g.addColorStop(+o, a ? al(k, +a) : k); }); return g; };
const lg = (c: C2, x0: number, y0: number, x1: number, y1: number, s: string) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
/** Lukis laluan SVG. */
const P = (c: C2, d: string, f?: string | CanvasGradient | CanvasPattern | null, s?: string | CanvasGradient, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const L = (c: C2, p: number[][], s: string | CanvasGradient, w: number, close = false, f?: string | CanvasGradient) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (w) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const star = (x: number, y: number, R: number, r: number, n = 5, rot = -Math.PI / 2) => 'M' + Array.from({length: n * 2}, (_, i) => { const a = rot + (i * Math.PI) / n, q = i % 2 ? r : R; return `${(x + q * Math.cos(a)).toFixed(1)} ${(y + q * Math.sin(a)).toFixed(1)}`; }).join('L') + 'Z';
const full = (c: C2, f: string | CanvasGradient | CanvasPattern) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
/** Tekstur bintik halus yang pegun. */
const grain = (() => { let o: HTMLCanvasElement | null = null; return (c: C2, a: number, s = 1) => { if (!o) { o = document.createElement('canvas'); o.width = o.height = 256; const g = o.getContext('2d')!, d = g.createImageData(256, 256), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; const p = c.createPattern(o, 'repeat')!; c.scale(s, s); c.fillStyle = p; c.fillRect(0, 0, W / s, H / s); c.restore(); }; })();

/** tiang berjalur berpusar; jalur naik berputar */

export const C0963CandyPoleStripes: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    full(c, '#8a1f34'); const N = 8, WD = W / N, PT = 360; for (let i = 0; i < N; i++) { const x = i * WD + WD / 2, R = WD / 2 - 9, d = i % 2 ? -1 : 1, KP = i % 2 ? [['#3fc8a4', 0, 0.3], ['#ffffff', 0.3, 0.5], ['#f0424f', 0.5, 0.58], ['#ffffff', 0.58, 1]] : [['#f0424f', 0, 0.34], ['#ffffff', 0.34, 0.5], ['#3fc8a4', 0.5, 0.57], ['#ffffff', 0.57, 0.66], ['#3fc8a4', 0.66, 0.73], ['#ffffff', 0.73, 1]]; c.fillStyle = '#5a1024'; c.fillRect(x - R - 9, 0, R * 2 + 24, H); c.save(); c.beginPath(); c.rect(x - R, 0, R * 2, H); c.clip(); c.fillStyle = '#ffffff'; c.fillRect(x - R, 0, R * 2, H); const sh = -t * 3 * PT; for (let j = -2; j < 7; j++) { const y0 = j * PT + mod(sh / PT) * PT; for (const [k, a, b] of KP) { if (k === '#ffffff') continue; const pp: number[][] = [], qq: number[][] = []; for (let q = 0; q <= 16; q++) { const th = -Math.PI / 2 + (q / 16) * Math.PI, yy = y0 + d * (th / Math.PI) * PT * 0.5; pp.push([x + R * Math.sin(th), yy + +a * PT]); qq.push([x + R * Math.sin(th), yy + +b * PT]); } L(c, [...pp, ...qq.reverse()], '', 0, true, k as string); } } c.fillStyle = lg(c, x - R, 0, x + R, 0, '0 #5a1034 0.55,0.16 #5a1034 0.14,0.3 #ffffff 0.1,0.36 #ffffff 0.75,0.42 #ffffff 0.1,0.7 #5a1034 0.06,1 #5a1034 0.6'); c.fillRect(x - R, 0, R * 2, H); c.restore(); } const r = mulberry32(3); for (let i = 0; i < 24; i++) { const x = (Math.floor(r() * N) + 0.37) * WD, y = r() * H, a = pulse(t, r(), 0.05); if (a > 0.05) P(c, star(x, y, 36 * a, 4, 4), al('#ffffff', a)); } full(c, lg(c, 0, 0, 0, H, '0 #ffffff 0.1,0.5 #ffffff 0,1 #4a0a24 0.22')); grain(c, 0.04);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
