import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, useT, W, wave} from '../lib';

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
const mix = (a: string, b: string, u: number) => { const p = rgb(a), q = rgb(b), v = clamp(u); return '#' + p.map((x, i) => Math.round(x + (q[i] - x) * v).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => { const p = rgb(h); return `rgba(${p[0]},${p[1]},${p[2]},${clamp(a).toFixed(3)})`; };
const stops = (g: CanvasGradient, s: string) => { s.split(',').forEach((q) => { const [o, k, a] = q.trim().split(' '); g.addColorStop(+o, a ? al(k, +a) : k); }); return g; };
const rg = (c: C2, x: number, y: number, r: number, s: string, fx = x, fy = y) => stops(c.createRadialGradient(fx, fy, 0, x, y, r), s);
/** Lukis laluan SVG. */
const P = (c: C2, d: string, f?: string | CanvasGradient | CanvasPattern | null, s?: string | CanvasGradient, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const B = (c: C2, x: number, y: number, w: number, h: number, r: number, f?: string | CanvasGradient | CanvasPattern | null, s?: string, lw = 2) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw; c.stroke(); } };
const at = (c: C2, x: number, y: number, rot: number, sx: number, sy: number, f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); c.scale(sx, sy); f(); c.restore(); };
const star = (x: number, y: number, R: number, r: number, n = 5, rot = -Math.PI / 2) => 'M' + Array.from({length: n * 2}, (_, i) => { const a = rot + (i * Math.PI) / n, q = i % 2 ? r : R; return `${(x + q * Math.cos(a)).toFixed(1)} ${(y + q * Math.sin(a)).toFixed(1)}`; }).join('L') + 'Z';
const full = (c: C2, f: string | CanvasGradient | CanvasPattern) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const vig = (c: C2, a: number, k = '#000000', x = W / 2, y = H / 2) => full(c, rg(c, x, y, 1250, `0.4 ${k} 0,1 ${k} ${a}`));
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const bake = (f: (c: C2) => void) => { let o: HTMLCanvasElement | null = null; return (c: C2, x = 0, y = 0) => { if (!o) { const q = Math.min(2, window.devicePixelRatio); o = document.createElement('canvas'); o.width = W * q; o.height = H * q; const g = o.getContext('2d', {willReadFrequently: true})!; g.scale(q, q); g.lineCap = g.lineJoin = 'round'; f(g); } c.drawImage(o, x, y, W, H); }; };

/** topi badut istana daripada jubin; jubin berkilau bergelombang */
const HAT = [['M900 760C860 560 760 470 690 520C650 550 640 600 600 610C620 450 760 330 900 380C1010 420 1060 560 1080 740Z', '#6a2fb5'], ['M1620 760C1660 560 1760 470 1830 520C1870 550 1880 600 1920 610C1900 450 1760 330 1620 380C1510 420 1460 560 1440 740Z', '#1f9d5b'], ['M1020 760C1040 520 1120 300 1260 190C1400 300 1480 520 1500 760Z', '#f2b21c'], ['M860 740H1660V850H860Z', '#8c3fd1']] as [string, string][];
const BL = [[690, 648], [1804, 648], [1248, 252]], S = 24;
type Tl = {x: number; y: number; r: number; k: string; g: number; w: number};
let TI: Tl[] | null = null; const tiles = (c: C2) => { if (TI) return TI; const r = mulberry32(19), pp = HAT.map(([d, k]) => { const p = new Path2D(); p.addPath(new Path2D(d), new DOMMatrix([0.84, 0, 0, 0.84, 190, 110])); return {p, k}; }), o: Tl[] = []; c.save(); c.setTransform(1, 0, 0, 1, 0, 0); for (let j = 0; j < 46; j++) for (let i = 0; i < 81; i++) { const x = i * S + 8, y = j * S + 4; let k = mix('#efe3cd', '#d8c6a6', r()), g = 0.4; const a = Math.atan2(y - 560, x - 1248), d = Math.hypot(x - 1248, y - 560); if (Math.sin(a * 14) > 0.55 && d > 300) k = mix('#e9cf8e', '#d9b766', r()); pp.forEach((q, n) => { if (c.isPointInPath(q.p, x - 0, y)) { k = mix(q.k, r() > 0.5 ? '#ffffff' : '#120428', r() * 0.3); if (n === 3 && Math.floor((x - 860) / 72) % 2) k = mix('#f2b21c', '#fff0b0', r() * 0.5); if (n < 3 && (Math.floor(x / 72) + Math.floor(y / 72)) % 3 === 0) k = mix(['#a567ea', '#5fd394', '#ffdf7a'][n], '#ffffff', r() * 0.3); g = 1; } }); BL.forEach(([bx, by]) => { const q = Math.hypot(x - bx, y - by); if (q < 62) { k = q < 20 ? '#7a4d08' : mix('#ffd84d', '#c98a14', clamp(q / 62 + (r() - 0.5) * 0.3)); g = 1.3; } }); o.push({x: x + (r() - 0.5) * 3, y: y + (r() - 0.5) * 3, r: (r() - 0.5) * 0.2, k, g, w: r()}); } c.restore(); TI = o; return o; };
const BASE = bake((c) => { full(c, '#6f6352'); for (const q of tiles(c)) at(c, q.x, q.y, q.r, 1, 1, () => { B(c, -10.5, -10.5, 21, 21, 3, q.k); c.fillStyle = '#ffffff30'; c.fillRect(-9, -9, 18, 4); c.fillStyle = '#00000026'; c.fillRect(-9, 6, 18, 4); }); });
export const C0821JesterMosaic: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    BASE(c); for (const q of tiles(c)) { const d = (q.x + q.y * 0.8) / 2784, l = pulse(t, d, 0.055) * 0.8 + pulse(t, mod(d * 1.2 + 0.5), 0.035) * 0.6 + pulse(mod(t * 2 + q.w), 0.5, 0.03) * (q.w > 0.6 ? 1 : 0), a = l * q.g * (0.45 + 0.55 * q.w); if (a < 0.05) continue; at(c, q.x, q.y, q.r, 1, 1, () => B(c, -10.5, -10.5, 21, 21, 3, al('#fffbe6', a * 0.72))); if (a > 0.85) P(c, star(q.x, q.y, 34 * a, 3, 4), al('#ffffff', 0.9)); }
    BL.forEach(([x, y], i) => { const s = wave(t, 4, i * 0.3); for (const e of [-1, 1]) { c.strokeStyle = al('#7a4d08', 0.35 + 0.35 * Math.abs(s)); c.lineWidth = 6; c.beginPath(); c.arc(x, y, 84 + 8 * s, e > 0 ? -0.5 : Math.PI - 0.5, e > 0 ? 0.5 : Math.PI + 0.5); c.stroke(); } }); vig(c, 0.35, '#2a1a08', 1200, 540);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
