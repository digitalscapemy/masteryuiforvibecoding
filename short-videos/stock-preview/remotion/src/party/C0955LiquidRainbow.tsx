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
const E = (c: C2, x: number, y: number, rx: number, ry: number, f?: string | CanvasGradient | null, s?: string | CanvasGradient, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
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

/** cecair gula-gula bergabung dan berpisah; gumpalan naik turun */
const GX = 121, GY = 69, ST = 16; const iso = (c: C2, F: Float32Array, lv: number, k: string | CanvasGradient, dx = 0, dy = 0) => { c.beginPath(); for (let j = 0; j < GY - 1; j++) for (let i = 0; i < GX - 1; i++) { const v = [F[j * GX + i], F[j * GX + i + 1], F[(j + 1) * GX + i + 1], F[(j + 1) * GX + i]], n = (v[0] > lv ? 1 : 0) + (v[1] > lv ? 1 : 0) + (v[2] > lv ? 1 : 0) + (v[3] > lv ? 1 : 0); if (!n) continue; const q = [[0, 0], [1, 0], [1, 1], [0, 1]]; let st = false; const go = (x: number, y: number) => { const X = (i + x) * ST + dx, Y = (j + y) * ST + dy; if (st) c.lineTo(X, Y); else { c.moveTo(X, Y); st = true; } }; for (let a = 0; a < 4; a++) { const b = (a + 1) % 4; if (v[a] > lv) go(q[a][0], q[a][1]); if (v[a] > lv !== v[b] > lv) { const u = (lv - v[a]) / (v[b] - v[a]); go(q[a][0] + (q[b][0] - q[a][0]) * u, q[a][1] + (q[b][1] - q[a][1]) * u); } } c.closePath(); } c.fillStyle = k; c.fill(); };
export const C0955LiquidRainbow: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    full(c, lg(c, 0, 0, W, H, '0 #ffe9c4,0.5 #ffd9cf,1 #e9d3ff')); const LY = [[11, '#8f5ae8', '#b98aff', '#6a38c4'], [23, '#ffc02e', '#ffe07a', '#f09a10'], [37, '#ff6a5a', '#ff9f8a', '#e03f4a']] as [number, string, string, string][]; LY.forEach(([sd, k, hi, dk], l) => { const r = mulberry32(sd), bl: number[][] = []; for (let i = 0; i < 13; i++) { const x0 = (i + 0.5) * 148 + (r() - 0.5) * 130, n = 1 + (i % 2), p = r(), rr = 66 + r() * 70 + l * 5; bl.push([x0 + 46 * wave(t, 1, r()), 540 + (470 + 60 * r()) * Math.sin(TAU * (n * t + p)), rr * (1 + 0.08 * wave(t, 2, r()))]); } const F = new Float32Array(GX * GY); for (let j = 0; j < GY; j++) for (let i = 0; i < GX; i++) { const x = i * ST, y = j * ST; let v = 0; for (const b of bl) { const dx = x - b[0], dy = y - b[1]; v += (b[2] * b[2]) / (dx * dx + dy * dy + 60); } const e0 = 62 + 20 * Math.sin(x / 150 + l * 2 + TAU * t) + 10 * Math.sin(x / 70 - TAU * t * 2 + l), e1 = 62 + 20 * Math.sin(x / 170 + l + 2 - TAU * t) + 10 * Math.sin(x / 80 + TAU * t * 2); v += (e0 * e0 * 0.55) / ((y + 26) ** 2 + 60) + (e1 * e1 * 0.55) / ((H + 26 - y) ** 2 + 60); F[j * GX + i] = v; } soft(c, (o) => iso(o, F, 1.0, '#6a2a5a', 14, 26), 4, 5, 'source-over', 0.3); iso(c, F, 1.0, dk); iso(c, F, 1.08, lg(c, 0, 0, 0, H, `0 ${hi},0.5 ${k},1 ${mix(k, dk, 0.4)}`)); iso(c, F, 1.5, al(hi, 0.3), -5, -8); iso(c, F, 2.3, al(hi, 0.35), -10, -15); for (const b of bl) { const q = b[2]; E(c, b[0] - q * 0.36, b[1] - q * 0.42, q * 0.2, q * 0.12, '#ffffffcc', undefined, 0, -0.65); E(c, b[0] - q * 0.58, b[1] - q * 0.16, q * 0.05, q * 0.065, '#ffffffbb'); } }); grain(c, 0.04);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
