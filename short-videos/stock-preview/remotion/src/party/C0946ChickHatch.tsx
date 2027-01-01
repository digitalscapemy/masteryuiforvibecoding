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
/** Smoothstep dari a ke b. */
const sm = (a: number, b: number, x: number) => { const u = clamp((x - a) / (b - a)); return u * u * (3 - 2 * u); };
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
const L = (c: C2, p: number[][], s: string | CanvasGradient, w: number, close = false, f?: string | CanvasGradient) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (w) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const at = (c: C2, x: number, y: number, rot: number, sx: number, sy: number, f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); c.scale(sx, sy); f(); c.restore(); };
const full = (c: C2, f: string | CanvasGradient | CanvasPattern) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
/** Lukis f pada resolusi rendah + kabur, kemudian besarkan: glow / bayang / fokus lembut yang murah. */
const soft = (c: C2, f: (o: C2) => void, blur = 3, q = 4, op: GlobalCompositeOperation = 'source-over', a = 1) => {
  const o = document.createElement('canvas'); o.width = W / q; o.height = H / q; const x = o.getContext('2d', {willReadFrequently: true})!; x.scale(1 / q, 1 / q); x.lineCap = x.lineJoin = 'round'; f(x);
  c.save(); c.globalCompositeOperation = op; c.globalAlpha = a; c.imageSmoothingQuality = 'high';
  if (blur) { const b = document.createElement('canvas'); b.width = o.width; b.height = o.height; const y = b.getContext('2d', {willReadFrequently: true})!; y.filter = `blur(${blur}px)`; y.drawImage(o, 0, 0); c.drawImage(b, 0, 0, W, H); } else c.drawImage(o, 0, 0, W, H);
  c.restore();
};
/** Tekstur bintik halus yang pegun. */
const grain = (() => { let o: HTMLCanvasElement | null = null; return (c: C2, a: number, s = 1) => { if (!o) { o = document.createElement('canvas'); o.width = o.height = 256; const g = o.getContext('2d')!, d = g.createImageData(256, 256), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; const p = c.createPattern(o, 'repeat')!; c.scale(s, s); c.fillStyle = p; c.fillRect(0, 0, W / s, H / s); c.restore(); }; })();
const rx = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0], p[1] * k - p[2] * s, p[1] * s + p[2] * k]; };
const ry = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0] * k + p[2] * s, p[1], -p[0] * s + p[2] * k]; };

/** anak ayam menetas dengan topi kon; telur retak, kepala keluar */

export const C0946ChickHatch: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    full(c, lg(c, 0, 0, 0, H, '0 #fdf3d6,0.7 #fbe6b8,1 #f2d08f')); soft(c, (o) => { E(o, 960, 560, 700, 430, '#fffaf0'); E(o, 300, 260, 260, 150, '#fde0c4'); E(o, 1640, 320, 280, 170, '#e4f0d4'); }, 12, 7, 'source-over', 0.8); const u = mod(t + 0.42), up = sm(0.2, 0.34, u) * (1 - sm(0.84, 0.96, u)) + 0.05 * (pulse(u, 0.4, 0.02) + pulse(u, 0.6, 0.02)), shk = (pulse(u, 0.06, 0.025) + pulse(u, 0.14, 0.025)) * wave(t, 30), cr = sm(0.02, 0.18, u) * (1 - sm(0.95, 0.995, u)), X = 960, Y = 800; E(c, X, 960, 560, 74, '#a8702a44'); const st = (sd: number, n: number, y0: number, hh: number) => { const r = mulberry32(sd); for (let i = 0; i < n; i++) { const a = r() * Math.PI, d = 300 + r() * 230, x = X + Math.cos(a) * d * (0.3 + r() * 0.8), y = y0 + r() * hh - Math.abs(x - X) * 0.05, l = 130 + r() * 160, b = (r() - 0.5) * 0.9, k = ['#f2cf6a', '#e0b24a', '#fbe59a', '#c9963a'][i % 4]; P(c, `M${x - l * 0.5 * Math.cos(b)} ${y - l * 0.5 * Math.sin(b)}Q${x} ${y - 16 - r() * 24} ${x + l * 0.5 * Math.cos(b)} ${y + l * 0.5 * Math.sin(b)}`, null, mix(k, '#8a5a1a', 0.35), 13); P(c, `M${x - l * 0.5 * Math.cos(b)} ${y - 3 - l * 0.5 * Math.sin(b)}Q${x} ${y - 20 - r() * 20} ${x + l * 0.5 * Math.cos(b)} ${y - 3 + l * 0.5 * Math.sin(b)}`, null, k, 8); } }; st(3, 120, 870, 80);
    at(c, X, Y + 130, 0.035 * shk, 1, 1, () => { const zig = arr(13, (i) => [-206 + (i / 12) * 412, -214 + (i % 2 ? 24 : -26) + ((i * 7) % 5) * 3 - 20 * Math.sin((i / 12) * Math.PI)]), zl = zig.map((p) => `L${p[0]} ${p[1]}`).join(''), zr = [...zig].reverse().map((p) => `L${p[0]} ${p[1]}`).join(''); P(c, 'M-204 -214Q0 -290 204 -214Q0 -130 -204 -214Z', '#d9b88a'); const cy = -196 - 196 * up; c.save(); c.beginPath(); c.rect(-700, -1300, 1400, 1100); c.ellipse(0, -214, 200, 180, 0, 0, Math.PI); c.clip(); at(c, 0, cy, 0.05 * wave(t, 3) * up, 1, 1, () => { const wg = up * (0.4 + 0.5 * Math.abs(wave(t, 10)) * pulse(u, 0.6, 0.12)); for (const s of [-1, 1]) at(c, s * 150, 80, -s * wg, s, 1, () => P(c, 'M-30 -40C40 -46 80 0 74 50C60 44 50 60 36 58C10 62 -24 40 -30 -40Z', rg(c, 20, 0, 90, '0 #ffe884,1 #eeb93a', 6, -20))); E(c, 0, 90, 176, 190, rg(c, 0, 90, 200, '0 #fff3a8,0.55 #ffe06a,1 #efb838', -56, 20)); E(c, 0, -16, 158, 146, rg(c, 0, -16, 176, '0 #fff6b8,0.55 #ffe372,1 #f0bb3c', -50, -70)); for (const s of [-1, 1]) { const b = 1 - pulse(u, 0.5, 0.014) - pulse(u, 0.72, 0.014); E(c, s * 62, -20, 20, 24 * b + 2, '#3a2a2a'); E(c, s * 62 + 7, -29, 7, 7 * b, '#fff'); E(c, s * 62 - 5, -10, 4, 4 * b, '#ffffff99'); E(c, s * 102, 22, 27, 18, '#ffa47a88'); } const ch = pulse(u, 0.44, 0.03) + pulse(u, 0.56, 0.03) + pulse(u, 0.66, 0.03); P(c, `M-28 ${22 + ch * 4}Q0 ${30 + ch * 34} 28 ${22 + ch * 4}Z`, '#d9702a'); P(c, 'M-32 20Q0 -14 32 20Q0 36 -32 20Z', lg(c, 0, 0, 0, 34, '0 #ffb25a,1 #f08a34')); at(c, 0, -146, 0.1 * wave(t, 3, 0.15), 1, 1, () => { P(c, 'M-62 16L0 -140L62 16Q0 42 -62 16Z', lg(c, -60, 0, 60, 0, '0 #ffc2cc,0.4 #ff9fb2,1 #e87a92')); for (const [x, y] of [[-24, -6], [22, -14], [-4, -52], [14, -82], [2, 16]]) E(c, x, y, 11, 11, '#fff4e0'); E(c, 0, -142, 24, 24, rg(c, 0, -142, 26, '0 #ffffff,1 #f0dcc0', -6, -150)); }); }); c.restore();
      const shell = lg(c, -210, 0, 210, 0, '0 #f4e2c4,0.3 #fffaf0,0.7 #fdf0da,1 #d9bd94'); const low = `M-206 -214${zl}C214 -60 130 20 0 20C-130 20 -214 -60 -206 -214Z`; P(c, low, shell); P(c, `M-206 -214${zl}`, null, '#ffffff', 8); for (const [x, y, q] of [[-120, -110, 13], [-60, -40, 9], [50, -90, 15], [120, -130, 10], [100, -40, 9], [-20, -130, 8]]) E(c, x, y, q, q * 0.9, '#e8c48a'); const hx = up * 250, ha = up * 1.25, hy = -up * 40; c.save(); c.translate(hx * 1.3, hy + up * 190); c.rotate(ha); c.translate(up * 40, 0); const tp = `M206 -214${zr}C-200 -360 -110 -500 0 -500C110 -500 200 -360 206 -214Z`; P(c, tp, shell); for (const [x, y, q] of [[-90, -330, 13], [20, -400, 10], [90, -310, 15], [-20, -290, 8]]) E(c, x, y, q, q * 0.9, '#e8c48a'); E(c, -80, -390, 22, 48, '#ffffffbb', undefined, 0, 0.5); P(c, `M206 -214${zr}`, null, '#ffffff88', 6); c.restore(); if (cr > 0 && up < 0.05) { c.save(); c.beginPath(); c.rect(-210, -320, 420 * cr, 300); c.clip(); P(c, `M-206 -214${zl}`, null, '#8a6a44', 6); P(c, 'M-60 -232L-84 -290L-60 -310M70 -230L96 -180L80 -150', null, '#8a6a44', 5); c.restore(); } }); st(8, 90, 936, 70); for (let i = 0; i < 14; i++) { const q = mulberry32(i + 5), v = clamp((u - 0.22) / 0.3); if (v <= 0 || v >= 1) continue; const a = -Math.PI * (0.1 + 0.8 * q()), d = (260 + q() * 380) * v; at(c, X + d * Math.cos(a), 700 + d * Math.sin(a) + 560 * v * v, v * 8 + i, 1 - v * 0.4, 1 - v * 0.4, () => P(c, 'M-13 9L-2 -15L15 6Z', i % 2 ? '#fffaf0' : '#f4e2c4')); } for (let i = 0; i < 11; i++) { const q = mulberry32(i + 61), v = mod(q() + t), x = q() * W, y = -40 + v * 1160; at(c, x + 60 * Math.sin(v * 7 + i), y, Math.sin(v * 8 + i), 1, 1, () => P(c, 'M0 -30C16 -14 14 14 0 30C-14 14 -16 -14 0 -30ZM0 30V44', al('#fff6c0', 0.9), '#f2cf6a', 3)); } grain(c, 0.07);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
