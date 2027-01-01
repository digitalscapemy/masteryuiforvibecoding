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
const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const rgb = (h: string) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const al = (h: string, a: number) => { const p = rgb(h); return `rgba(${p[0]},${p[1]},${p[2]},${clamp(a).toFixed(3)})`; };
const stops = (g: CanvasGradient, s: string) => { s.split(',').forEach((q) => { const [o, k, a] = q.trim().split(' '); g.addColorStop(+o, a ? al(k, +a) : k); }); return g; };
const rg = (c: C2, x: number, y: number, r: number, s: string, fx = x, fy = y) => stops(c.createRadialGradient(fx, fy, 0, x, y, r), s);
/** Lukis laluan SVG. */
const P = (c: C2, d: string, f?: string | CanvasGradient | CanvasPattern | null, s?: string | CanvasGradient, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const E = (c: C2, x: number, y: number, rx: number, ry: number, f?: string | CanvasGradient | null, s?: string | CanvasGradient, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const star = (x: number, y: number, R: number, r: number, n = 5, rot = -Math.PI / 2) => 'M' + Array.from({length: n * 2}, (_, i) => { const a = rot + (i * Math.PI) / n, q = i % 2 ? r : R; return `${(x + q * Math.cos(a)).toFixed(1)} ${(y + q * Math.sin(a)).toFixed(1)}`; }).join('L') + 'Z';
/** Tekstur bintik halus yang pegun. */
const grain = (() => { let o: HTMLCanvasElement | null = null; return (c: C2, a: number, s = 1) => { if (!o) { o = document.createElement('canvas'); o.width = o.height = 256; const g = o.getContext('2d')!, d = g.createImageData(256, 256), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; const p = c.createPattern(o, 'repeat')!; c.scale(s, s); c.fillStyle = p; c.fillRect(0, 0, W / s, H / s); c.restore(); }; })();
const rx = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0], p[1] * k - p[2] * s, p[1] * s + p[2] * k]; };
const ry = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0] * k + p[2] * s, p[1], -p[0] * s + p[2] * k]; };

/** jaring cahaya air berwarna; berombak dan berkilau */
let IM: ImageData | null = null, OC: HTMLCanvasElement | null = null; const CW = 480, CH = 270;
export const C0959CausticGlow: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    if (!OC || !IM) { OC = document.createElement('canvas'); OC.width = CW; OC.height = CH; IM = OC.getContext('2d')!.createImageData(CW, CH); } const D = IM.data, T = TAU * t, rd = (u: number, v: number, o: number) => { const a = u + 0.55 * Math.sin(v * 1.3 + T + o) + 0.3 * Math.sin(v * 2.7 - 2 * T + o * 2), b = v + 0.55 * Math.sin(u * 1.2 - T + o * 1.7) + 0.3 * Math.sin(u * 2.3 + 2 * T); const n = Math.sin(a * 1.7 + 0.6 * Math.sin(b * 1.9 + T)) + Math.sin(b * 1.8 + 0.7 * Math.sin(a * 2.1 - T + o)) * 0.9 + 0.55 * Math.sin((a + b) * 2.2 + T * 2 + o); return 1 / (0.13 + Math.abs(n)); }; let p = 0; for (let y = 0; y < CH; y++) { const v = y / 38; for (let x = 0; x < CW; x++) { const u = x / 38, a = rd(u, v, 0), b = rd(u + 0.1, v + 0.06, 0.16), g = rd(u * 0.62 + 7, v * 0.62 + 3, 2.1), w = x / CW, h = y / CH, A = Math.min(1, a * a * 0.02 + a * 0.05), B1 = Math.min(1, b * b * 0.02 + b * 0.05), G = Math.min(1, g * g * 0.016 + g * 0.04), m = 0.5 + 0.5 * Math.sin(w * 4 + h * 3 + T); const br = 150 + 80 * m, bg = 222 - 46 * m, bb = 236 - 6 * m; D[p] = Math.min(255, br * 0.84 + B1 * 130 + G * 46); D[p + 1] = Math.min(255, bg * 0.84 + A * 96 + B1 * 20 + G * 34); D[p + 2] = Math.min(255, bb * 0.86 + A * 110 + B1 * 40 + G * 30); D[p + 3] = 255; p += 4; } } OC.getContext('2d')!.putImageData(IM, 0, 0); c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high'; c.drawImage(OC, 0, 0, W, H); const r = mulberry32(3); for (let i = 0; i < 90; i++) { const x = r() * W + 30 * wave(t, 1, r()), y = r() * H + 20 * wave(t, 1, r()), a = pulse(t, r(), 0.045), q = 10 + r() * 20; if (a > 0.03) { E(c, x, y, q * 1.6, q * 1.6, rg(c, x, y, q * 1.6, `0 #ffffff ${(a * 0.7).toFixed(3)},1 #ffffff 0`)); P(c, star(x, y, q * 1.5 * a, q * 0.13, 4), al('#ffffff', a)); } } grain(c, 0.03);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
