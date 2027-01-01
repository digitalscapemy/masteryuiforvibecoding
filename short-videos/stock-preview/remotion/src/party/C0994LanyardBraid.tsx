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
const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const rgb = (h: string) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const mix = (a: string, b: string, u: number) => { const p = rgb(a), q = rgb(b), v = clamp(u); return '#' + p.map((x, i) => Math.round(x + (q[i] - x) * v).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => { const p = rgb(h); return `rgba(${p[0]},${p[1]},${p[2]},${clamp(a).toFixed(3)})`; };
const stops = (g: CanvasGradient, s: string) => { s.split(',').forEach((q) => { const [o, k, a] = q.trim().split(' '); g.addColorStop(+o, a ? al(k, +a) : k); }); return g; };
const lg = (c: C2, x0: number, y0: number, x1: number, y1: number, s: string) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
const rg = (c: C2, x: number, y: number, r: number, s: string, fx = x, fy = y) => stops(c.createRadialGradient(fx, fy, 0, x, y, r), s);
const E = (c: C2, x: number, y: number, rx: number, ry: number, f?: string | CanvasGradient | null, s?: string | CanvasGradient, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const B = (c: C2, x: number, y: number, w: number, h: number, r: number, f?: string | CanvasGradient | CanvasPattern | null, s?: string, lw = 2) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw; c.stroke(); } };
const L = (c: C2, p: number[][], s: string | CanvasGradient, w: number, close = false, f?: string | CanvasGradient) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (w) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const at = (c: C2, x: number, y: number, rot: number, sx: number, sy: number, f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); c.scale(sx, sy); f(); c.restore(); };
const full = (c: C2, f: string | CanvasGradient | CanvasPattern) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const vig = (c: C2, a: number, k = '#000000', x = W / 2, y = H / 2) => full(c, rg(c, x, y, 1250, `0.4 ${k} 0,1 ${k} ${a}`));
/** Tekstur bintik halus yang pegun. */
const grain = (() => { let o: HTMLCanvasElement | null = null; return (c: C2, a: number, s = 1) => { if (!o) { o = document.createElement('canvas'); o.width = o.height = 256; const g = o.getContext('2d')!, d = g.createImageData(256, 256), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; const p = c.createPattern(o, 'repeat')!; c.scale(s, s); c.fillStyle = p; c.fillRect(0, 0, W / s, H / s); c.restore(); }; })();
const rx = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0], p[1] * k - p[2] * s, p[1] * s + p[2] * k]; };
const ry = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0] * k + p[2] * s, p[1], -p[0] * s + p[2] * k]; };

/** anyaman tali plastik boondoggle; tali berkilat menyilang dan bergerak naik */

export const C0994LanyardBraid: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    full(c, '#5a1030'); const N = 6, CW0 = W / N, HH = 150, PR = [['#f0384a', '#ffc845'], ['#ff7ab4', '#fff0e4'], ['#ffc845', '#c9184a']], strap = (x0: number, y0: number, x1: number, y1: number, w: number, k: string, x: number) => { void x; const mx = (x0 + x1) / 2, my = (y0 + y1) / 2, a = Math.atan2(y1 - y0, x1 - x0), l = Math.hypot(x1 - x0, y1 - y0); at(c, mx, my, a, 1, 1, () => { B(c, -l / 2 + 6, -w / 2 + 11, l, w, 14, '#2a041855'); B(c, -l / 2, -w / 2, l, w, 14, lg(c, 0, -w / 2, 0, w / 2, `0 ${mix(k, '#3a0620', 0.35)},0.16 ${k},0.3 ${mix(k, '#ffffff', 0.55)},0.4 ${mix(k, '#ffffff', 0.12)},0.7 ${k},1 ${mix(k, '#3a0620', 0.5)}`)); c.fillStyle = lg(c, -l / 2, 0, l / 2, 0, '0 #2a0418 0,0.14 #2a0418 0.5,0.3 #2a0418 0.1,0.5 #ffffff 0.25,0.7 #2a0418 0.1,0.86 #2a0418 0.5,1 #2a0418 0'); c.beginPath(); c.roundRect(-l / 2, -w / 2, l, w, 14); c.fill(); L(c, [[-l * 0.34, -w * 0.24], [l * 0.3, -w * 0.24]], '#ffffff99', 5); }); }; for (let q = 0; q < N; q++) { const x = q * CW0 + CW0 / 2, d = q % 2 ? 1 : -1, [k1, k2] = PR[q % 3], sh = mod(d * t * 4) * HH; c.fillStyle = lg(c, x - CW0 / 2, 0, x + CW0 / 2, 0, '0 #2a0418,0.5 #7a1a40,1 #2a0418'); c.fillRect(x - CW0 / 2, 0, CW0, H); for (let i = -2; i < 10; i++) { const y = i * HH + sh, hw = CW0 * 0.4; strap(x - hw, y + 62, x + hw, y - 32, 76, k1, x); strap(x + hw, y + 62 + HH / 2, x - hw, y - 32 + HH / 2, 76, k2, x); } for (const s of [-1, 1]) for (let i = -2; i < 10; i++) { const y = i * HH + sh + (s > 0 ? HH / 2 : 0) + 14, k = s > 0 ? k2 : k1; E(c, x + s * CW0 * 0.4, y + 6, 40, 47, rg(c, x + s * CW0 * 0.405, y, 50, `0 ${mix(k, '#ffffff', 0.5)},0.5 ${k},1 ${mix(k, '#3a0620', 0.55)}`, x + s * CW0 * 0.405 - 7, y - 18)); } } vig(c, 0.3, '#1a0210', 1150); grain(c, 0.045);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
