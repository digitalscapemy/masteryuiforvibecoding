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
const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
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
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const bake = (f: (c: C2) => void) => { let o: HTMLCanvasElement | null = null; return (c: C2, x = 0, y = 0) => { if (!o) { const q = Math.min(2, window.devicePixelRatio); o = document.createElement('canvas'); o.width = W * q; o.height = H * q; const g = o.getContext('2d', {willReadFrequently: true})!; g.scale(q, q); g.lineCap = g.lineJoin = 'round'; f(g); } c.drawImage(o, x, y, W, H); }; };
/** Tekstur bintik halus yang pegun. */
const grain = (() => { let o: HTMLCanvasElement | null = null; return (c: C2, a: number, s = 1) => { if (!o) { o = document.createElement('canvas'); o.width = o.height = 256; const g = o.getContext('2d')!, d = g.createImageData(256, 256), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; const p = c.createPattern(o, 'repeat')!; c.scale(s, s); c.fillStyle = p; c.fillRect(0, 0, W / s, H / s); c.restore(); }; })();
const rx = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0], p[1] * k - p[2] * s, p[1] * s + p[2] * k]; };
const ry = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0] * k + p[2] * s, p[1], -p[0] * s + p[2] * k]; };

/** payung kertas koktel berputar; payung berpusing bertukar arah macam gear */
const SD = bake((c) => { full(c, lg(c, 0, 0, W, H, '0 #f8e3b8,1 #ecc98e')); const r = mulberry32(6); for (let i = 0; i < 16000; i++) { c.fillStyle = al(['#b9853e', '#fff6dd', '#d9a860'][i % 3], 0.2 + r() * 0.35); c.fillRect(r() * W, r() * H, 1.6, 1.6); } for (let i = 0; i < 15; i++) P(c, `M-20 ${i * 80 + 20}C400 ${i * 80 - 40} 800 ${i * 80 + 70} 1200 ${i * 80}S1800 ${i * 80 + 40} 1960 ${i * 80}`, null, '#c9944a22', 16); });
const UM = [[700, 520, 250, '#ff6f61', '#fff3dc', 1, 0], [1166, 500, 216, '#19b5b0', '#ffe27a', -1, 1], [1010, 905, 158, '#ffc93a', '#ff6f61', 1, 2], [390, 850, 178, '#8f6bd6', '#ffd9ec', -1, 1], [1512, 640, 158, '#ff8fb5', '#ffffff', 1, 0], [1420, 250, 130, '#ffc93a', '#19b5b0', 1, 2], [360, 200, 140, '#19b5b0', '#ffffff', -1, 0], [920, 130, 128, '#ff8fb5', '#ff6f61', 1, 1], [1600, 960, 128, '#ff6f61', '#ffe27a', -1, 1]] as [number, number, number, string, string, number, number][];
const um = (c: C2, R: number, k: string, k2: string, st: number, rot: number, flat: boolean) => { const n = 16; for (let i = 0; i < n; i++) { const a = rot + (i * TAU) / n, b = a + TAU / n, m = (a + b) / 2, q = (r: number, z: number) => `${(r * Math.cos(z)).toFixed(1)} ${(r * Math.sin(z)).toFixed(1)}`, pan = `M0 0L${q(R, a)}Q${q(R * 0.93, m)} ${q(R, b)}Z`; if (flat) { P(c, pan, '#4a2208'); continue; } const l = Math.cos(m + 2.35), half = (z0: number, z1: number, d: number) => { const s = clamp(0.5 + l * 0.34 + d); c.save(); c.clip(new Path2D(pan)); P(c, `M0 0L${q(R * 1.1, z0)}L${q(R * 1.1, z1)}Z`, mix(mix(k, '#3a1020', 0.32), mix(k, '#ffffff', 0.35), s)); c.restore(); }; half(a - 0.01, m + 0.01, 0.12); half(m, b + 0.01, -0.12);
  c.save(); c.clip(new Path2D(pan)); c.globalAlpha = 0.9; if (st === 0) { E(c, 0, 0, R * 0.8, R * 0.8, null, k2, R * 0.07); E(c, R * 0.55 * Math.cos(m), R * 0.55 * Math.sin(m), R * 0.07, R * 0.07, k2); } else if (st === 1) { if (i % 2) P(c, `M0 0L${q(R * 1.1, a)}L${q(R * 1.1, b)}Z`, al(k2, 0.75)); E(c, 0, 0, R * 0.9, R * 0.9, null, '#ffffff', R * 0.03); } else { for (let p = 0; p < 5; p++) { const z = (p * TAU) / 5 + m; E(c, R * 0.66 * Math.cos(m) + R * 0.07 * Math.cos(z), R * 0.66 * Math.sin(m) + R * 0.07 * Math.sin(z), R * 0.06, R * 0.06, k2); } E(c, 0, 0, R * 0.38, R * 0.38, null, k2, R * 0.05); } c.restore(); L(c, [[0, 0], [R * Math.cos(a), R * Math.sin(a)]], '#3a102044', 2.5); E(c, R * Math.cos(a), R * Math.sin(a), R * 0.022 + 2, R * 0.022 + 2, '#8a5a2a'); } };
export const C0830CocktailUmbrellas: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    SD(c); UM.forEach(([x, y, R, k, k2, d, s], i) => { const rot = d * (TAU / 16) * (4 + (R < 150 ? 2 : 0)) * t + i * 0.4; soft(c, (o) => at(o, x + R * 0.14, y + R * 0.2, 0, 1, 1, () => um(o, R, k, k2, s, rot, true)), 4, 6, 'source-over', 0.38); });
    UM.forEach(([x, y, R, k, k2, d, s], i) => at(c, x, y, 0, 1, 1, () => { um(c, R, k, k2, s, d * (TAU / 16) * (4 + (R < 150 ? 2 : 0)) * t + i * 0.4, false); E(c, 0, 0, R * 0.1, R * 0.1, rg(c, 0, 0, R * 0.1, '0 #fff3dc,1 #a8743a', -R * 0.03, -R * 0.04)); E(c, 0, 0, R * 0.045, R * 0.045, '#7a4a1c'); }));
    soft(c, (o) => { for (let j = 0; j < 3; j++) for (let i = 0; i < 9; i++) { const a = j * 2.1 - 0.5 + (i - 4) * 0.13 + 0.03 * wave(t, 1, i * 0.08), x = [1980, -60, 1900][j], y = [-60, 1120, 1160][j], a2 = a + [2.4, -2.0 - 0.2, -4.6][j]; L(o, [[x, y], [x + 620 * Math.cos(a2), y + 620 * Math.sin(a2)]], '#3a2208', 30); } }, 6, 6, 'source-over', 0.2); grain(c, 0.05);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
