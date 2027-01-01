import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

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
const arr = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const rgb = (h: string) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const mix = (a: string, b: string, u: number) => { const p = rgb(a), q = rgb(b), v = clamp(u); return '#' + p.map((x, i) => Math.round(x + (q[i] - x) * v).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => { const p = rgb(h); return `rgba(${p[0]},${p[1]},${p[2]},${clamp(a).toFixed(3)})`; };
const stops = (g: CanvasGradient, s: string) => { s.split(',').forEach((q) => { const [o, k, a] = q.trim().split(' '); g.addColorStop(+o, a ? al(k, +a) : k); }); return g; };
const lg = (c: C2, x0: number, y0: number, x1: number, y1: number, s: string) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
const rg = (c: C2, x: number, y: number, r: number, s: string, fx = x, fy = y) => stops(c.createRadialGradient(fx, fy, 0, x, y, r), s);
const B = (c: C2, x: number, y: number, w: number, h: number, r: number, f?: string | CanvasGradient | CanvasPattern | null, s?: string, lw = 2) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw; c.stroke(); } };
const at = (c: C2, x: number, y: number, rot: number, sx: number, sy: number, f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); c.scale(sx, sy); f(); c.restore(); };
const full = (c: C2, f: string | CanvasGradient | CanvasPattern) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const shadow = (c: C2, x: number, y: number, rx: number, ry: number, a = 0.35, k = '#000000') => at(c, x, y, 0, 1, ry / rx, () => { c.fillStyle = rg(c, 0, 0, rx, `0 ${k} ${a},0.45 ${k} ${a * 0.62},1 ${k} 0`); c.fillRect(-rx, -rx, rx * 2, rx * 2); });
/** Tekstur bintik halus yang pegun. */
const grain = (() => { let o: HTMLCanvasElement | null = null; return (c: C2, a: number, s = 1) => { if (!o) { o = document.createElement('canvas'); o.width = o.height = 256; const g = o.getContext('2d')!, d = g.createImageData(256, 256), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; const p = c.createPattern(o, 'repeat')!; c.scale(s, s); c.fillStyle = p; c.fillRect(0, 0, W / s, H / s); c.restore(); }; })();
const rx = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0], p[1] * k - p[2] * s, p[1] * s + p[2] * k]; };
const ry = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0] * k + p[2] * s, p[1], -p[0] * s + p[2] * k]; };

/** dua pompom sorak helaian kerajang; digoncang, helai melenting */
const mk = (seed: number) => { const r = mulberry32(seed); return arr(620, () => { const z = r() * 2 - 1, a = r() * TAU, s = Math.sqrt(1 - z * z); return {d: [Math.cos(a) * s, Math.sin(a) * s, z], l: 0.78 + r() * 0.35, k: Math.floor(r() * 3), g: r(), w: 7 + r() * 8}; }).sort((p, q) => p.d[2] - q.d[2]); };
const A = mk(5), Q = mk(9), CL = [['#ff6f91', '#ffc2d1', '#e03e6b'], ['#3dc9b0', '#c6fff0', '#1e9c8b']];
export const C0803CheerPompoms: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    full(c, lg(c, 0, 0, 0, H, '0 #ffe9d6,0.66 #ffd6c9,0.661 #f7b9ad,1 #f9c9bb')); c.fillStyle = rg(c, 500, 200, 900, '0 #ffffff 0.55,1 #ffffff 0'); c.fillRect(0, 0, W, H);
    const one = (x: number, set: typeof A, cl: string[], ph: number) => { const hop = Math.abs(wave(t, 3, ph)), y = 790 - hop * 190, R = 255, sq = 1 - 0.14 * Math.pow(1 - hop, 6), vy = Math.cos(TAU * (3 * t + ph)) * Math.sign(wave(t, 3, ph) || 1) * Math.min(1, hop * 2.5), sh = wave(t, 6, ph) * 26;
      shadow(c, x, 985, 300 - hop * 90, 46 - hop * 14, 0.4 - hop * 0.18, '#7a2a3a');
      for (const s of set) { const j = wave(t, 6, ph + s.g * 0.5) * 22, r = R * s.l, dx = s.d[0] * r, dy = s.d[1] * r * sq, lag = vy * 46 * (0.4 + s.g * 0.6), ex = x + sh + dx + j, ey = Math.min(y + dy + lag + 46 * (1 - Math.abs(s.d[1])) * 0.7, 985), mx = x + sh + dx * 0.6 + j * 0.2, my = y + dy * 0.6 - 24;
        const lit = clamp(0.5 - s.d[1] * 0.4 + s.d[2] * 0.25), f = pulse(mod(s.g * 3 + t * 6 + s.d[0]), 0.5, 0.06); const k = mix(mix(cl[2], cl[s.k], lit + 0.2), '#ffffff', f * 0.75);
        c.strokeStyle = mix(k, '#4a1030', (1 - s.d[2]) * 0.16); c.lineWidth = s.w * (0.8 + 0.3 * s.d[2]); c.lineCap = 'butt'; c.beginPath(); c.moveTo(x + sh + s.d[0] * 20, y + s.d[1] * 20); c.quadraticCurveTo(mx, my, ex, ey); c.stroke(); } };
    one(650, A, CL[0], 0); one(1290, Q, CL[1], 0.25);
    const r = mulberry32(3); for (let i = 0; i < 26; i++) { const x = 180 + r() * 1560, k = CL[i % 2][1], p = mod(r() + t * (1 + (i % 2))), y = 940 - Math.sin(p * Math.PI) * (200 + r() * 260), s = Math.sin(p * Math.PI); at(c, x + (p - 0.5) * 120, y, p * TAU, s, s * Math.cos(p * TAU * 2), () => B(c, -14, -5, 28, 10, 2, k)); }
    grain(c, 0.04);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
