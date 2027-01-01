import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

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
const star = (x: number, y: number, R: number, r: number, n = 5, rot = -Math.PI / 2) => 'M' + Array.from({length: n * 2}, (_, i) => { const a = rot + (i * Math.PI) / n, q = i % 2 ? r : R; return `${(x + q * Math.cos(a)).toFixed(1)} ${(y + q * Math.sin(a)).toFixed(1)}`; }).join('L') + 'Z';
const full = (c: C2, f: string | CanvasGradient | CanvasPattern) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const vig = (c: C2, a: number, k = '#000000', x = W / 2, y = H / 2) => full(c, rg(c, x, y, 1250, `0.4 ${k} 0,1 ${k} ${a}`));
/** Tekstur bintik halus yang pegun. */
const grain = (() => { let o: HTMLCanvasElement | null = null; return (c: C2, a: number, s = 1) => { if (!o) { o = document.createElement('canvas'); o.width = o.height = 256; const g = o.getContext('2d')!, d = g.createImageData(256, 256), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; const p = c.createPattern(o, 'repeat')!; c.scale(s, s); c.fillStyle = p; c.fillRect(0, 0, W / s, H / s); c.restore(); }; })();
const rx = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0], p[1] * k - p[2] * s, p[1] * s + p[2] * k]; };
const ry = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0] * k + p[2] * s, p[1], -p[0] * s + p[2] * k]; };

/** gunting memotong kertas lipat jadi rantai beruang; gunting membuka, rantai beruang terbentang */
const BR = 'M-80 150C-84 110 -74 84 -62 60C-78 62 -92 56 -100 44L-100 4C-88 10 -74 2 -62 -12C-58 -22 -52 -30 -46 -36C-66 -56 -66 -86 -54 -104C-74 -116 -66 -146 -44 -142C-32 -140 -28 -132 -27 -124C-10 -131 10 -131 27 -124C28 -132 32 -140 44 -142C66 -146 74 -116 54 -104C66 -86 66 -56 46 -36C52 -30 58 -22 62 -12C74 2 88 10 100 4L100 44C92 56 78 62 62 60C74 84 84 110 80 150L24 150C22 130 14 118 0 118C-14 118 -22 130 -24 150Z';
export const C0813BearPaperCutout: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    full(c, lg(c, 0, 0, W, H, '0 #5f9b80,1 #3c7560')); c.strokeStyle = '#ffffff1c'; c.lineWidth = 2; for (let i = 0; i < 33; i++) { c.beginPath(); c.moveTo(i * 60, 0); c.lineTo(i * 60, H); c.stroke(); } for (let i = 0; i < 19; i++) { c.beginPath(); c.moveTo(0, i * 60); c.lineTo(W, i * 60); c.stroke(); }
    const q = mod(t + 0.62), o = sm(0.3, 0.55, q) * (1 - sm(0.84, 0.98, q)), n = 7, w = 200, f = 0.1 + 0.9 * o, X0 = 420, Y = 700, sway = wave(t, 2) * 0.03 * o;
    const pos = arr(n, (i) => ({x: X0 + i * w * f + (i % 2 ? 1 : 0) * 0, s: i % 2 ? 1 : -1}));
    const bear = (x: number, i: number, sh: boolean) => at(c, x + (sh ? 12 : 0), Y + (sh ? 18 : 0) + Math.sin(i * 0.9 + TAU * t * 2) * 10 * o, sway, Math.max(f, 0.1), 1, () => { if (sh) { P(c, BR, '#12352a44'); return; } P(c, BR, lg(c, -100, 0, 100, 0, i % 2 ? '0 #c99a63,1 #e6bf8c' : '0 #ecc896,1 #cf9f68')); P(c, 'M0 -140L0 118', null, '#a9773f55', 3); [-20, 20].forEach((e) => E(c, e, -84, 6, 7, '#5b371a')); E(c, 0, -64, 17, 13, '#f8e3c4'); E(c, 0, -69, 7, 5, '#5b371a'); P(c, 'M-8 -58Q0 -51 8 -58', null, '#5b371a', 3); P(c, star(0, 50, 30, 13), ['#e4572e', '#ffc145', '#4f9dd9'][i % 3]); [-54, 54].forEach((e) => E(c, e * 0.88, -124, 9, 9, '#f8e3c4')); });
    for (let i = n - 1; i >= 0; i--) bear(pos[i].x, i, true); for (let i = n - 1; i >= 0; i--) bear(pos[i].x, i, false);
    // gunting
    const sn = (1 - sm(0.24, 0.3, q) + sm(0.96, 1, q)), ang = 0.1 + 0.3 * (0.5 + 0.5 * wave(t, 12)) * sn + 0.12 * (1 - sn), gx = lerp(330, 190, 1 - sn), gy = lerp(540, 330, 1 - sn) + 40 * wave(t, 4) * sn;
    for (const sh of [1, 0]) for (const s of [-1, 1]) at(c, gx + sh * 16, gy + sh * 24, 0.75 + s * ang, 1, s, () => { P(c, 'M0 -14L230 0Q236 6 226 8L-10 16Z', sh ? '#12352a44' : lg(c, 0, -14, 0, 16, '0 #f4f7f9,0.5 #b9c3ca,1 #8d989f')); c.lineWidth = 24; c.strokeStyle = sh ? '#12352a44' : '#e4572e'; c.beginPath(); c.moveTo(-6, 2); c.lineTo(-70, 20); c.stroke(); c.beginPath(); c.ellipse(-134, 44, 62, 40, 0.3, 0, TAU); c.stroke(); if (!sh) { c.lineWidth = 5; c.strokeStyle = '#ff9a78'; c.beginPath(); c.ellipse(-134, 40, 62, 40, 0.3, 3.4, 5.4); c.stroke(); } });
    E(c, gx, gy, 11, 11, '#6d777e', '#dfe5e9', 3);
    const r = mulberry32(6); for (let i = 0; i < 22; i++) at(c, 160 + r() * 1700, 950 + r() * 90, r() * 6, 1, 1, () => P(c, `M0 0L${16 + r() * 22} ${-6 + r() * 10}L${8 + r() * 10} ${14 + r() * 14}Z`, ['#e6bf8c', '#cf9f68', '#ffc145', '#e4572e'][i % 4]));
    grain(c, 0.08); vig(c, 0.25, '#0c2a20');
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
