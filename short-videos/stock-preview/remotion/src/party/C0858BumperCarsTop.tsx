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
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const bake = (f: (c: C2) => void) => { let o: HTMLCanvasElement | null = null; return (c: C2, x = 0, y = 0) => { if (!o) { const q = Math.min(2, window.devicePixelRatio); o = document.createElement('canvas'); o.width = W * q; o.height = H * q; const g = o.getContext('2d', {willReadFrequently: true})!; g.scale(q, q); g.lineCap = g.lineJoin = 'round'; f(g); } c.drawImage(o, x, y, W, H); }; };
/** Tekstur bintik halus yang pegun. */
const grain = (() => { let o: HTMLCanvasElement | null = null; return (c: C2, a: number, s = 1) => { if (!o) { o = document.createElement('canvas'); o.width = o.height = 256; const g = o.getContext('2d')!, d = g.createImageData(256, 256), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; const p = c.createPattern(o, 'repeat')!; c.scale(s, s); c.fillStyle = p; c.fillRect(0, 0, W / s, H / s); c.restore(); }; })();
const rx = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0], p[1] * k - p[2] * s, p[1] * s + p[2] * k]; };
const ry = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0] * k + p[2] * s, p[1], -p[0] * s + p[2] * k]; };

/** kereta langgar; berlanggar dan berpusing */
const FL2 = bake((c) => { full(c, '#3a4560'); for (let j = 0; j < 10; j++) for (let i = 0; i < 17; i++) { const v = ((i * 7 + j * 13) % 5) / 5; B(c, i * 116 - 20, j * 116 - 20, 114, 114, 2, mix('#465274', '#566388', v)); c.strokeStyle = '#ffffff10'; c.lineWidth = 2; for (let q = 0; q < 6; q++) { c.beginPath(); c.moveTo(i * 116 - 14 + q * 18, j * 116 - 14); c.lineTo(i * 116 - 6 + q * 18, j * 116 + 84); c.stroke(); } } const r = mulberry32(3); for (let i = 0; i < 24; i++) { c.strokeStyle = al('#1a2036', 0.2 + r() * 0.2); c.lineWidth = 8 + r() * 6; c.beginPath(); c.arc(r() * W, r() * H, 120 + r() * 260, r() * 6, r() * 6 + 1.2); c.stroke(); } c.lineWidth = 64; c.strokeStyle = '#1a2036'; c.strokeRect(6, 6, W - 12, H - 12); for (let i = 0; i < 50; i++) { const k = i % 2 ? '#f2b33d' : '#e8eef5'; c.fillStyle = k; c.fillRect(i * 40, 0, 40, 28); c.fillRect(i * 40, H - 28, 40, 28); if (i < 28) { c.fillRect(0, i * 40, 28, 40); c.fillRect(W - 28, i * 40, 28, 40); } } });
const car = (c: C2, k: string, k2: string, st: number, sh: boolean) => { const BD = 'M-112 -58Q-124 0 -112 58Q-70 84 20 80Q108 70 126 0Q108 -70 20 -80Q-70 -84 -112 -58Z'; if (sh) { P(c, BD, '#0a0e1e', '#0a0e1e', 26); return; } P(c, BD, '#20242f', '#20242f', 30); P(c, BD, null, '#4a5266', 6); P(c, BD, lg(c, -110, -80, 110, 80, `0 ${mix(k, '#ffffff', 0.4)},0.45 ${k},1 ${mix(k, '#1a0a2a', 0.35)}`)); P(c, 'M40 -72Q104 -58 118 0Q104 58 40 72Q70 0 40 -72Z', k2); P(c, star(84, 0, 20, 9, 5, 0), k); [-46, 46].forEach((y) => { E(c, 92, y * 0.72, 12, 9, '#fff6c8', '#ffffff', 3); }); P(c, 'M-84 -46Q-90 0 -84 46Q-40 62 26 50Q40 0 26 -50Q-40 -62 -84 -46Z', '#2a1a2a'); B(c, -80, -40, 52, 80, 18, '#7a3a2a'); B(c, -76, -36, 20, 72, 10, '#9a5238'); E(c, 6, 0, 25, 25, null, '#e8eef5', 7); at(c, 6, 0, st, 1, 1, () => L(c, [[-24, 0], [24, 0]], '#e8eef5', 6)); E(c, 6, 0, 7, 7, '#e8eef5'); E(c, -98, 0, 12, 12, '#c8d0de', '#5a6278', 4); };
const CA = [['#e8413c', '#fff0d4'], ['#f2b33d', '#e8413c'], ['#22a6a0', '#fff0d4'], ['#8f5fd8', '#f2b33d'], ['#3f7fe0', '#fff0d4'], ['#ff7fa8', '#22a6a0']];
export const C0858BumperCarsTop: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    FL2(c); const bump = (u: number) => { const v = mod(u); return v < 0.5 ? sm(0, 0.5, v) * 0.35 + (v / 0.5) ** 2 * 0.65 : 1 - (1 - (1 - (v - 0.5) / 0.5) ** 2) * 1; }; type Cr = {x: number; y: number; a: number}; const PR: [number[], number[], number[], number][] = [[[330, 260], [700, 400], [1060, 220], 0], [[1600, 820], [1230, 690], [880, 870], 0.5], [[300, 830], [420, 560], [640, 900], 0.25]];
    const cs: Cr[] = [], sp: number[][] = []; PR.forEach(([a, m, b, ph], i) => { const u = bump(t * 2 + ph), v = mod(t * 2 + ph), ang = Math.atan2(b[1] - a[1], b[0] - a[0]), dx = Math.cos(ang) * 136, dy = Math.sin(ang) * 136, hit = v > 0.5 ? Math.exp(-(v - 0.5) * 9) : 0, rec = v > 0.5 ? Math.sin((v - 0.5) * 2 * Math.PI) : 0; cs.push({x: lerp(a[0], m[0] - dx, u), y: lerp(a[1], m[1] - dy, u), a: ang + rec * 1.1 * (i % 2 ? 1 : -1) * 0.7 + 0.12 * Math.sin(v * 12) * (1 - u) * 0}); cs.push({x: lerp(b[0], m[0] + dx, u), y: lerp(b[1], m[1] + dy, u), a: ang + Math.PI - rec * 0.9 * (i % 2 ? 1 : -1)}); sp.push([m[0], m[1], v > 0.5 ? (v - 0.5) / 0.22 : 2, hit]); });
    const B4: Cr = {x: 1480 + 230 * Math.cos(TAU * t), y: 330 - 150 * Math.sin(TAU * t), a: Math.atan2(-150 * Math.cos(TAU * t), -230 * Math.sin(TAU * t))}; cs[5] = {...cs[5]}; cs.push(B4); soft(c, (o) => cs.forEach((q) => at(o, q.x + 18, q.y + 26, q.a, 1, 1, () => car(o, '', '', 0, true))), 3, 5, 'source-over', 0.5); cs.forEach((q, i) => { at(c, q.x, q.y, q.a, 1, 1, () => { c.fillStyle = lg(c, 130, 0, 430, 0, '0 #fff6c8 0.3,1 #fff6c8 0'); P(c, 'M120 -30L430 -120V120L120 30Z', c.fillStyle as unknown as string); car(c, CA[i % 6][0], CA[i % 6][1], wave(t, 4, i / 7), false); }); });
    sp.forEach(([x, y, u], i) => { if (u > 1) return; const r = mulberry32(i + 3); P(c, star(x, y, 110 * (1 - u * 0.4), 46 * (1 - u), 9, i), al('#fff6c8', 1 - u)); P(c, star(x, y, 66 * (1 - u), 28 * (1 - u), 9, i + 0.2), al('#ffb02e', 1 - u)); for (let j = 0; j < 18; j++) { const a = r() * TAU, q = 50 + u * (120 + r() * 160); L(c, [[x + q * Math.cos(a), y + q * Math.sin(a)], [x + (q + 26 * (1 - u)) * Math.cos(a), y + (q + 26 * (1 - u)) * Math.sin(a)]], al(j % 2 ? '#ffd24a' : '#ffffff', 1 - u), 6 * (1 - u) + 0.1); } }); soft(c, (o) => { for (let i = 0; i < 5; i++) { const x = mod(i / 5 + t) * 2600 - 340; o.fillStyle = lg(o, x - 130, 0, x + 130, 80, `0 ${['#ff5f8f', '#5fc8ff', '#ffd24a', '#8f5fd8', '#5fe0b0'][i]} 0,0.5 ${['#ff5f8f', '#5fc8ff', '#ffd24a', '#8f5fd8', '#5fe0b0'][i]} 0.22,1 #000000 0`); o.fillRect(x - 300, 0, 600, H); } }, 3, 8, 'lighter'); vig(c, 0.4, '#0a0e1e'); grain(c, 0.05);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
