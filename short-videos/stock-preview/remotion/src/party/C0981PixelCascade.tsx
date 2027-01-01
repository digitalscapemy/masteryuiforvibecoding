import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

type C2 = CanvasRenderingContext2D;
/** Canvas deterministik, unit lukisan 1920x1080. */
const Cv: React.FC<{draw: (c: C2) => void}> = ({draw}) => {
  const ref = React.useRef<HTMLCanvasElement>(null), q = typeof window === 'undefined' ? 1 : Math.min(2, window.devicePixelRatio);
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(q, 0, 0, q, 0, 0); c.clearRect(0, 0, W, H); c.save(); c.lineCap = c.lineJoin = 'round'; draw(c); c.restore(); });
  return <canvas ref={ref} width={W * q} height={H * q} style={{position: 'absolute', width: W, height: H}} />;
};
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
const full = (c: C2, f: string | CanvasGradient | CanvasPattern) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
/** Tekstur bintik halus yang pegun. */
const grain = (() => { let o: HTMLCanvasElement | null = null; return (c: C2, a: number, s = 1) => { if (!o) { o = document.createElement('canvas'); o.width = o.height = 256; const g = o.getContext('2d')!, d = g.createImageData(256, 256), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; const p = c.createPattern(o, 'repeat')!; c.scale(s, s); c.fillStyle = p; c.fillRect(0, 0, W / s, H / s); c.restore(); }; })();

/** petak warna jatuh dan menyusun gelombang; petak turun baris demi baris */

export const C0981PixelCascade: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    full(c, lg(c, 0, 0, 0, H, '0 #05040c,1 #120822')); const G = 40, NX = 48, sq = (x: number, y: number, k: string, a: number, s = 1) => { const q = (G - 5) * s, o = (G - q) / 2; c.globalAlpha = a; c.fillStyle = k; c.fillRect(x + o, y + o, q, q); c.fillStyle = '#ffffff'; c.globalAlpha = a * 0.28; c.fillRect(x + o, y + o, q, 5 * s); c.fillRect(x + o, y + o, 5 * s, q); c.globalAlpha = 1; }, col = (i: number, j: number) => { const v = clamp(0.5 + 0.34 * Math.sin(TAU * (i / 24 - t + j * 0.03)) + 0.26 * Math.sin(TAU * (j / 9 + i / 48 + t))); return v < 0.5 ? mix('#0fd8f0', '#5a4af0', v * 2) : mix('#5a4af0', '#ff2fa8', v * 2 - 1); }; for (let j = 0; j < 27; j++) for (let i = 0; i < NX; i++) { c.fillStyle = al('#3a2a6a', 0.16); c.fillRect(i * G + 17, j * G + 17, 6, 6); } for (let i = 0; i < NX; i++) { const h = 7.2 + 3.1 * Math.sin(TAU * (i / 24 - t)) + 1.9 * Math.sin(TAU * (i / 12 + t * 2)) + 0.8 * Math.sin(TAU * (i / 8 - t * 3)), n = Math.ceil(h), fr = h - Math.floor(h); for (let j = 0; j < n; j++) { const top = j === n - 1, a = top ? (fr === 0 ? 1 : fr) : 1, k = col(i, j); sq(i * G, H - (j + 1) * G, mix(k, '#ffffff', clamp(1 - (h - j) / 2.4) * 0.5), a * (0.5 + 0.5 * clamp(j / 5 + 0.3)), top ? 0.55 + 0.45 * fr : 1); } const r = mulberry32(i + 70); for (let q = 0; q < 3; q++) { const u = mod(r() + t * (1 + (q % 2))), y = lerp(-G * 2, H - h * G, u * u * 0.4 + u * 0.6), a = sm(0.05, 0.35, u) * (1 - sm(0.94, 1, u)), k = col(i, 14); if (q === 2 && i % 2) continue; for (let e = 4; e >= 0; e--) sq(i * G, y - e * G * 0.9, e ? k : mix(k, '#ffffff', 0.55), a * (e ? 0.3 * (1 - e / 5) : 1), 1 - e * 0.1); } } c.globalCompositeOperation = 'lighter'; full(c, lg(c, 0, 560, 0, H, '0 #7a2fd0 0,1 #7a2fd0 0.24')); c.globalCompositeOperation = 'source-over'; grain(c, 0.045);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
