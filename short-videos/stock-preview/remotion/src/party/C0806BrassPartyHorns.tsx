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
const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const arr = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const rgb = (h: string) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const mix = (a: string, b: string, u: number) => { const p = rgb(a), q = rgb(b), v = clamp(u); return '#' + p.map((x, i) => Math.round(x + (q[i] - x) * v).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => { const p = rgb(h); return `rgba(${p[0]},${p[1]},${p[2]},${clamp(a).toFixed(3)})`; };
const stops = (g: CanvasGradient, s: string) => { s.split(',').forEach((q) => { const [o, k, a] = q.trim().split(' '); g.addColorStop(+o, a ? al(k, +a) : k); }); return g; };
const lg = (c: C2, x0: number, y0: number, x1: number, y1: number, s: string) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
const rg = (c: C2, x: number, y: number, r: number, s: string, fx = x, fy = y) => stops(c.createRadialGradient(fx, fy, 0, x, y, r), s);
/** Lukis laluan SVG. */
const P = (c: C2, d: string, f?: string | CanvasGradient | CanvasPattern | null, s?: string | CanvasGradient, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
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

/** trompet loyang mainan melontar reben; reben memancar, bunyi berdenyut */
const horn = (c: C2) => { const g = lg(c, 0, -70, 0, 70, '0 #8a5b12,0.28 #ffe9a8,0.5 #d9a23a,0.72 #fff0bd,1 #704708'); P(c, 'M-430 -12L60 -18C150 -24 220 -60 262 -128L262 128C220 60 150 24 60 18L-430 12Z', g, '#5a3a08', 2); E(c, 262, 0, 34, 128, lg(c, 230, -128, 296, 128, '0 #ffe9a8,0.5 #a8721c,1 #ffe9a8'), '#5a3a08', 2); E(c, 266, 0, 22, 104, '#3d2504'); B(c, -470, -22, 46, 44, 12, g, '#5a3a08'); [-300, -240, -60].forEach((x) => B(c, x, -24, 16, 48, 5, '#fff0bd', '#8a5b12', 2)); P(c, 'M-240 20C-240 96 -40 96 -50 20', null, '#d9a23a', 14); P(c, 'M-240 20C-240 90 -40 90 -50 20', null, '#fff0bd', 4); [-190, -150, -110].forEach((x) => { B(c, x - 9, -62, 18, 50, 6, g); E(c, x, -64, 14, 7, '#fff0bd'); }); };
export const C0806BrassPartyHorns: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    full(c, lg(c, 0, 0, 0, H, '0 #063b33,1 #02211f')); const cy = 1010;
    for (let i = -16; i <= 16; i++) { const a = -Math.PI / 2 + i * 0.098, w = 0.03 + 0.012 * wave(t, 2, i / 8); P(c, `M960 ${cy}L${960 + 1700 * Math.cos(a - w)} ${cy + 1700 * Math.sin(a - w)}L${960 + 1700 * Math.cos(a + w)} ${cy + 1700 * Math.sin(a + w)}Z`, rg(c, 960, cy, 1300, `0 #e2b04a 0.6,0.4 #e2b04a ${i % 2 ? 0.18 : 0.34},1 #e2b04a 0`)); }
    [380, 300, 220].forEach((r, i) => { E(c, 960, cy, r, r, i === 2 ? '#04302b' : null, '#e2b04a', i === 1 ? 10 : 4); });
    const beat = Math.pow(0.5 + 0.5 * wave(t, 4), 2), cols = ['#f4d58a', '#e86a4f', '#fdf6e3', '#3fb59b'];
    for (const s of [-1, 1]) at(c, 960, 830, 0, s, 1, () => at(c, 360, -30, -0.5 - beat * 0.03, 1 + beat * 0.02, 1, () => {
      for (let j = 0; j < 7; j++) { const y0 = (j - 3) * 26, pts = arr(64, (i) => { const u = i / 63, amp = 14 + u * 62; return [272 + u * (560 + (j % 3) * 90), y0 + y0 * u * 3 + u * u * 190 + Math.sin(TAU * (u * (2.2 + (j % 3) * 0.5) - t * 4 + j * 0.17)) * amp]; }); c.lineCap = 'butt';
        for (let i = 0; i < 63; i++) { const tw = Math.cos(TAU * ((i / 63) * (2.2 + (j % 3) * 0.5) - t * 4 + j * 0.17)); L(c, [pts[i], pts[i + 1]], mix(cols[j % 4], '#03231f', 0.35 - 0.35 * tw), 9 + 9 * Math.abs(tw)); } }
      for (let i = 0; i < 3; i++) { const u = mod(t * 4 + i / 3); c.strokeStyle = al('#ffe9a8', (1 - u) * 0.9); c.lineWidth = 5; c.beginPath(); c.ellipse(290 + u * 190, 0, 26 + u * 40, 110 + u * 120, 0, -1.25, 1.25); c.stroke(); }
      horn(c); }));
    for (const s of [-1, 1]) at(c, s < 0 ? 0 : W, 0, 0, -s, 1, () => { for (let i = 0; i < 4; i++) { L(c, [[40 + i * 22, 260 - i * 50], [40 + i * 22, 40 + i * 22], [260 - i * 50 + 120, 40 + i * 22]], '#e2b04a', i ? 3 : 7); } });
    grain(c, 0.05); vig(c, 0.4);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
