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
const E = (c: C2, x: number, y: number, rx: number, ry: number, f?: string | CanvasGradient | null, s?: string | CanvasGradient, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
/** Tekstur bintik halus yang pegun. */
const grain = (() => { let o: HTMLCanvasElement | null = null; return (c: C2, a: number, s = 1) => { if (!o) { o = document.createElement('canvas'); o.width = o.height = 256; const g = o.getContext('2d')!, d = g.createImageData(256, 256), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; const p = c.createPattern(o, 'repeat')!; c.scale(s, s); c.fillStyle = p; c.fillRect(0, 0, W / s, H / s); c.restore(); }; })();
const rx = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0], p[1] * k - p[2] * s, p[1] * s + p[2] * k]; };
const ry = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0] * k + p[2] * s, p[1], -p[0] * s + p[2] * k]; };

/** lapisan mutiara nipis berpusar; warna filem nipis mengalir */
let IM: ImageData | null = null, OC: HTMLCanvasElement | null = null; const CW = 480, CH = 270;
export const C0997PearlescentSwirl: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    if (!OC || !IM) { OC = document.createElement('canvas'); OC.width = CW; OC.height = CH; IM = OC.getContext('2d')!.createImageData(CW, CH); } const D = IM.data, T = TAU * t, hf = new Float32Array((CW + 1) * (CH + 1)); for (let y = 0; y <= CH; y++) for (let x = 0; x <= CW; x++) { let u = x / 82, v = y / 82; for (let k = 1; k < 5; k++) { const a = u + (0.95 / k) * Math.sin(k * 1.15 * v + T * (k % 2 ? 1 : -1) + k * 1.7), b = v + (0.85 / k) * Math.sin(k * 1.05 * u + T * (k > 2 ? -1 : 1) + k * 0.9); u = a; v = b; } hf[y * (CW + 1) + x] = Math.sin(u * 1.5 + v * 1.1) + 0.6 * Math.sin(v * 2.3 - u * 0.8 + T); } let p = 0; for (let y = 0; y < CH; y++) for (let x = 0; x < CW; x++) { const i = y * (CW + 1) + x, h = hf[i], gx = (hf[i + 1] - h) * 9, gy = (hf[i + CW + 1] - h) * 9, nl = 1 / Math.sqrt(gx * gx + gy * gy + 1), df = clamp((-gx * 0.5 - gy * 0.65 + 0.75) * nl), sp = Math.pow(clamp((-gx * 0.3 - gy * 0.42 + 0.9) * nl), 22), f = h * 1.5 + gx * 0.5 - gy * 0.4 + x / 210, r1 = 0.5 + 0.5 * Math.cos(f * 1.6), g1 = 0.5 + 0.5 * Math.cos(f * 1.6 - 2.3), b1 = 0.5 + 0.5 * Math.cos(f * 1.6 - 4.1), s = 0.74 + 0.28 * df; D[p] = Math.min(255, (212 + 42 * r1) * s + 46 * sp); D[p + 1] = Math.min(255, (196 + 48 * g1) * s + 46 * sp); D[p + 2] = Math.min(255, (208 + 40 * b1) * s + 46 * sp); D[p + 3] = 255; p += 4; } OC.getContext('2d')!.putImageData(IM, 0, 0); c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high'; c.drawImage(OC, 0, 0, W, H); const r = mulberry32(6); for (let i = 0; i < 260; i++) { const a = pulse(t, r(), 0.06), x = r() * W + 20 * wave(t, 1, r()), y = r() * H + 16 * wave(t, 1, r()); if (a > 0.05) E(c, x, y, 1.4 + 2.6 * a, 1.4 + 2.6 * a, al('#ffffff', a * 0.9)); } grain(c, 0.03);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
