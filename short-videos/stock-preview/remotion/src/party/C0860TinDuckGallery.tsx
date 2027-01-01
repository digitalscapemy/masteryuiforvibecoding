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
const L = (c: C2, p: number[][], s: string | CanvasGradient, w: number, close = false, f?: string | CanvasGradient) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (w) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const at = (c: C2, x: number, y: number, rot: number, sx: number, sy: number, f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); c.scale(sx, sy); f(); c.restore(); };
const star = (x: number, y: number, R: number, r: number, n = 5, rot = -Math.PI / 2) => 'M' + Array.from({length: n * 2}, (_, i) => { const a = rot + (i * Math.PI) / n, q = i % 2 ? r : R; return `${(x + q * Math.cos(a)).toFixed(1)} ${(y + q * Math.sin(a)).toFixed(1)}`; }).join('L') + 'Z';
const full = (c: C2, f: string | CanvasGradient | CanvasPattern) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const vig = (c: C2, a: number, k = '#000000', x = W / 2, y = H / 2) => full(c, rg(c, x, y, 1250, `0.4 ${k} 0,1 ${k} ${a}`));
/** Tekstur bintik halus yang pegun. */
const grain = (() => { let o: HTMLCanvasElement | null = null; return (c: C2, a: number, s = 1) => { if (!o) { o = document.createElement('canvas'); o.width = o.height = 256; const g = o.getContext('2d')!, d = g.createImageData(256, 256), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; const p = c.createPattern(o, 'repeat')!; c.scale(s, s); c.fillStyle = p; c.fillRect(0, 0, W / s, H / s); c.restore(); }; })();
const rx = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0], p[1] * k - p[2] * s, p[1] * s + p[2] * k]; };
const ry = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0] * k + p[2] * s, p[1], -p[0] * s + p[2] * k]; };

/** itik timah sasaran bergerak; barisan itik bergerak, sasaran tumbang */
const DK = 'M-92 8C-100 -30 -70 -34 -52 -20C-30 -8 0 -12 16 -30C6 -44 6 -78 34 -88C66 -98 88 -74 84 -48C82 -28 70 -20 72 -2C74 34 40 54 -10 54C-60 54 -86 40 -92 8Z';
const duck = (c: C2, k: string, k2: string, hit: number) => at(c, 0, 54, 0, 1, Math.max(0.04, 1 - hit), () => { c.translate(0, -54); L(c, [[-10, 50], [-10, 120]], '#5a4a3a', 12); P(c, DK, lg(c, 0, -90, 0, 56, `0 ${mix(k, '#ffffff', 0.5)},0.5 ${k},1 ${mix(k, '#5a2a0a', 0.35)}`), '#5a3a14', 5); P(c, 'M-62 4C-44 -10 -4 -8 14 6C4 34 -44 38 -62 4Z', k2, '#5a3a14', 4); P(c, 'M-46 8Q-24 22 0 10M-38 20Q-22 28 -8 20', null, '#5a3a14', 3); P(c, 'M82 -62L116 -54Q118 -44 104 -42L80 -42Z', '#f0762e', '#5a3a14', 4); E(c, 56, -62, 9, 9, '#fff6e0', '#2a1a10', 4); E(c, 57, -62, 3.5, 3.5, '#2a1a10'); E(c, -22, -24, 3, 3, '#8a5a1a'); E(c, 30, 30, 3, 3, '#8a5a1a'); E(c, 36, -82, 16, 5, '#ffffff66', undefined, 0, -0.3); });
export const C0860TinDuckGallery: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    full(c, '#16384f'); const sp = (n: number, v: number) => n * v; void sp; for (let i = 0; i < 24; i++) { const a = (i * TAU) / 24 + (TAU / 12) * t; P(c, `M960 620L${960 + 1500 * Math.cos(a)} ${620 + 1500 * Math.sin(a)}L${960 + 1500 * Math.cos(a + TAU / 48)} ${620 + 1500 * Math.sin(a + TAU / 48)}Z`, '#1f4d68'); } full(c, lg(c, 0, 0, 0, 500, '0 #0a1c2c 0.6,1 #0a1c2c 0')); const r = mulberry32(3); for (let i = 0; i < 26; i++) { const x = r() * W, y = 60 + r() * 330, g = 0.6 + 0.4 * wave(t, 2, r()); P(c, star(x, y, 17 * g, 7 * g), '#e8c877'); }
    const shelf = (y: number) => { c.fillStyle = lg(c, 0, y, 0, y + 30, '0 #e8c07a,0.4 #b07a3a,1 #6a3f1a'); c.fillRect(0, y, W, 30); }; const hitOf = (ph: number) => { const u = mod(t * 1 + ph); return sm(0.1, 0.13, u) * (1 - sm(0.3, 0.38, u)); }; const pop = (x: number, y: number, ph: number) => { const u = (mod(t + ph) - 0.09) / 0.07; if (u < 0 || u > 1) return; P(c, star(x, y, 90 * (0.4 + u * 0.6), 40 * (1 - u * 0.6), 9), al('#fff0b0', 1 - u)); P(c, star(x, y, 50 * (0.4 + u * 0.6), 20 * (1 - u), 9, 0), al('#f0762e', 1 - u)); };
    // sasaran bulat baris atas
    for (let i = 0; i < 8; i++) { const x = mod(i * 260 - t * 2080 + 200, 2080) - 130, ph = i * 0.27, h = hitOf(ph), y = 478; at(c, x, y, 0, Math.cos(h * Math.PI * 3) * (1 - h * 0.0), 1, () => { L(c, [[0, 60], [0, 120]], '#5a4a3a', 12); [[72, '#f6e6c8'], [56, '#d23a34'], [40, '#f6e6c8'], [24, '#d23a34'], [9, '#f2b33d']].forEach(([q, k]) => E(c, 0, 0, +q, +q, k as string, '#5a3a14', +q === 72 ? 5 : 2)); E(c, -20, -26, 30, 16, '#ffffff44', undefined, 0, -0.6); }); pop(x, y, ph); } shelf(560);
    const row = (y: number, dir: number, k: string, k2: string, n: number, ph0: number, s: number) => { const g = 2240 / n; for (let i = 0; i < n; i++) { const x = mod(i * g + dir * t * 2240 + 160, 2240) - 160, ph = ph0 + i * 0.23, h = hitOf(ph); at(c, x, y + 7 * wave(t, 4, i / n * 2), 0, -s * -dir, s, () => duck(c, k, k2, h)); pop(x, y - 20, ph); } }; const wv = (y: number, k: string, dir: number, h: number) => { let d = `M-80 1080V${y}`; const s = mod(dir * t * 240 * 2, 120); for (let i = -2; i < 19; i++) d += `Q${i * 120 + 30 + s} ${y - h * 2} ${i * 120 + 60 + s} ${y}T${i * 120 + 120 + s} ${y}`; P(c, d + 'V1080Z', k, '#5a3a14', 4); };
    row(672, 1, '#f7c531', '#e89a1e', 8, 0.1, 1); wv(750, '#3f9fb5', 1, 20); row(846, -1, '#f2933d', '#d0641e', 7, 0.45, 1.1); wv(930, '#2f83a0', -1, 24); wv(1000, '#1f6a88', 1, 22); for (let i = 0; i < 33; i++) { const x = i * 60, o = 0.5 + 0.5 * wave(t, 6, i / 4); E(c, x, 24, 34, 34, rg(c, x, 24, 34, `0 #ffd98a ${(0.8 * o).toFixed(3)},1 #ffb84a 0`)); E(c, x, 24, 10, 10, mix('#a8703a', '#fffbe6', o)); } for (const x of [0, W - 70]) { c.fillStyle = lg(c, x, 0, x + 70, 0, '0 #8a1f24,0.4 #d23a34,1 #7a181e'); c.fillRect(x, 0, 70, H); for (let y = 30; y < H; y += 90) P(c, star(x + 35, y + mod(t, 1) * 0, 20, 9), '#e8c877'); } grain(c, 0.11); const s = mulberry32(44); for (let i = 0; i < 110; i++) { c.fillStyle = al('#3a2412', 0.25 + s() * 0.3); c.fillRect(s() * W, s() * H, 2 + s() * 9, 1.5 + s() * 3); } vig(c, 0.4, '#06121c');
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
