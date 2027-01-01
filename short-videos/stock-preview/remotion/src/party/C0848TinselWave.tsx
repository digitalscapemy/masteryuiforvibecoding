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
const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const arr = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const rgb = (h: string) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const mix = (a: string, b: string, u: number) => { const p = rgb(a), q = rgb(b), v = clamp(u); return '#' + p.map((x, i) => Math.round(x + (q[i] - x) * v).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => { const p = rgb(h); return `rgba(${p[0]},${p[1]},${p[2]},${clamp(a).toFixed(3)})`; };
const stops = (g: CanvasGradient, s: string) => { s.split(',').forEach((q) => { const [o, k, a] = q.trim().split(' '); g.addColorStop(+o, a ? al(k, +a) : k); }); return g; };
const rg = (c: C2, x: number, y: number, r: number, s: string, fx = x, fy = y) => stops(c.createRadialGradient(fx, fy, 0, x, y, r), s);
/** Lukis laluan SVG. */
const P = (c: C2, d: string, f?: string | CanvasGradient | CanvasPattern | null, s?: string | CanvasGradient, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const star = (x: number, y: number, R: number, r: number, n = 5, rot = -Math.PI / 2) => 'M' + Array.from({length: n * 2}, (_, i) => { const a = rot + (i * Math.PI) / n, q = i % 2 ? r : R; return `${(x + q * Math.cos(a)).toFixed(1)} ${(y + q * Math.sin(a)).toFixed(1)}`; }).join('L') + 'Z';
const full = (c: C2, f: string | CanvasGradient | CanvasPattern) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const vig = (c: C2, a: number, k = '#000000', x = W / 2, y = H / 2) => full(c, rg(c, x, y, 1250, `0.4 ${k} 0,1 ${k} ${a}`));
/** Lukis f pada resolusi rendah + kabur, kemudian besarkan: glow / bayang / fokus lembut yang murah. */
const soft = (c: C2, f: (o: C2) => void, blur = 3, q = 4, op: GlobalCompositeOperation = 'source-over', a = 1) => {
  const o = document.createElement('canvas'); o.width = W / q; o.height = H / q; const x = o.getContext('2d', {willReadFrequently: true})!; x.scale(1 / q, 1 / q); x.lineCap = x.lineJoin = 'round'; f(x);
  c.save(); c.globalCompositeOperation = op; c.globalAlpha = a; c.imageSmoothingQuality = 'high';
  if (blur) { const b = document.createElement('canvas'); b.width = o.width; b.height = o.height; const y = b.getContext('2d', {willReadFrequently: true})!; y.filter = `blur(${blur}px)`; y.drawImage(o, 0, 0); c.drawImage(b, 0, 0, W, H); } else c.drawImage(o, 0, 0, W, H);
  c.restore();
};
/** Tekstur bintik halus yang pegun. */
const grain = (() => { let o: HTMLCanvasElement | null = null; return (c: C2, a: number, s = 1) => { if (!o) { o = document.createElement('canvas'); o.width = o.height = 256; const g = o.getContext('2d')!, d = g.createImageData(256, 256), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; const p = c.createPattern(o, 'repeat')!; c.scale(s, s); c.fillStyle = p; c.fillRect(0, 0, W / s, H / s); c.restore(); }; })();

/** garland tinsel dalam barisan ombak; helai berkilau beralun */
const ST = (() => { const r = mulberry32(54); return arr(4600, (i) => ({row: i % 6, u: r(), a: r() * TAU, l: 62 + r() * 104, g: r(), w: 4 + r() * 6})).sort((a, b) => a.row - b.row || a.g - b.g); })(), KT = [['#0f7a45', '#5fe69a'], ['#b0122a', '#ff6f7c'], ['#8f9bab', '#ffffff']];
export const C0848TinselWave: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    full(c, '#0a0d12'); const cy = (row: number, u: number) => 40 + row * 200 + 44 * Math.sin(TAU * (u * 1.5 - t * (row % 2 ? 1 : -1) + row * 0.21)) + 15 * Math.sin(TAU * (u * 4 - t * 2 + row * 0.3)); let last = -1;
    for (const s of ST) { if (s.row !== last) { last = s.row; const rw = s.row; soft(c, (o) => { o.strokeStyle = '#000000'; o.lineWidth = 170; o.beginPath(); for (let i = 0; i <= 50; i++) o.lineTo((i / 50) * 2000 - 40, cy(rw, i / 50) + 26); o.stroke(); }, 5, 8, 'source-over', 0.55); } const x = s.u * 2000 - 40, y = cy(s.row, s.u), a = s.a + 0.35 * Math.sin(TAU * (s.u * 3 - t * 2 + s.g * 0.3)), ex = x + Math.cos(a) * s.l, ey = y + Math.sin(a) * s.l * 0.86 + 10, K = KT[s.row % 3], lit = clamp(0.45 - Math.sin(a) * 0.38 + (s.g - 0.5) * 0.5), fl = Math.pow(Math.max(0, Math.sin(TAU * (s.g * 5 + t * 3 + s.u * 2))), 14); c.lineCap = 'butt'; c.strokeStyle = mix(mix(mix(K[0], '#05060a', 0.3), K[1], lit), '#ffffff', fl); c.lineWidth = s.w; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + Math.cos(a + 0.35) * s.l * 0.6, y + Math.sin(a + 0.35) * s.l * 0.55, ex, ey); c.stroke(); if (fl > 0.985 && s.g > 0.6) P(c, star(ex, ey, 24, 2, 4), '#ffffff'); }
    vig(c, 0.45); grain(c, 0.04);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
