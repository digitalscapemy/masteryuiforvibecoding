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
type V3 = [number, number, number];
const mod = (a: number, b = 1) => ((a % b) + b) % b;
const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
/** Smoothstep dari a ke b. */
const sm = (a: number, b: number, x: number) => { const u = clamp((x - a) / (b - a)); return u * u * (3 - 2 * u); };
const rgb = (h: string) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const mix = (a: string, b: string, u: number) => { const p = rgb(a), q = rgb(b), v = clamp(u); return '#' + p.map((x, i) => Math.round(x + (q[i] - x) * v).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => { const p = rgb(h); return `rgba(${p[0]},${p[1]},${p[2]},${clamp(a).toFixed(3)})`; };
const E = (c: C2, x: number, y: number, rx: number, ry: number, f?: string | CanvasGradient | null, s?: string | CanvasGradient, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const at = (c: C2, x: number, y: number, rot: number, sx: number, sy: number, f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); c.scale(sx, sy); f(); c.restore(); };
const full = (c: C2, f: string | CanvasGradient | CanvasPattern) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
/** Tekstur bintik halus yang pegun. */
const grain = (() => { let o: HTMLCanvasElement | null = null; return (c: C2, a: number, s = 1) => { if (!o) { o = document.createElement('canvas'); o.width = o.height = 256; const g = o.getContext('2d')!, d = g.createImageData(256, 256), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; const p = c.createPattern(o, 'repeat')!; c.scale(s, s); c.fillStyle = p; c.fillRect(0, 0, W / s, H / s); c.restore(); }; })();
const rx = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0], p[1] * k - p[2] * s, p[1] * s + p[2] * k]; };
const ry = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0] * k + p[2] * s, p[1], -p[0] * s + p[2] * k]; };

/** jubin lengkung berpusing; jubin berputar suku berperingkat */

export const C0958TruchetFlip: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    full(c, '#16264a'); const S = 160, NX = 13, NY = 8, r = mulberry32(5); for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) { c.fillStyle = (i + j) % 2 ? '#1b2e58' : '#16264a'; c.fillRect(i * S - 80, j * S - 80, S, S); } const T2: [number, number, number, number, number][] = []; for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) { const d = mod((i * 0.09 + j * 0.13)), v = t * 4 - d + 1, k = Math.floor(v + 1e-9), e = sm(0.3, 0.92, v - k), b = Math.floor(r() * 2); T2.push([i, j, (b + k + e) * (Math.PI / 2), Math.sin(e * Math.PI), (i * 7 + j * 3) % 5]); } T2.sort((a, b) => a[3] - b[3]); for (const [i, j, a, h, m] of T2) { const x = i * S, y = j * S, s = 1 + 0.07 * h, z = S / 2; if (h > 0.02) { c.save(); c.translate(x + 12 * h, y + 20 * h); c.rotate(a); c.scale(s, s); c.fillStyle = al('#050a1c', 0.4 * h); c.fillRect(-z, -z, S, S); c.restore(); } at(c, x, y, a, s, s, () => { if (h > 0.02) { c.fillStyle = mix('#1b2e58', '#2c4580', h); c.fillRect(-z, -z, S, S); } for (const q of [-1, 1]) { c.beginPath(); c.moveTo(q * z, q * z); c.arc(q * z, q * z, z + 21, q > 0 ? Math.PI : 0, q > 0 ? Math.PI * 1.5 : Math.PI / 2); c.closePath(); c.fillStyle = '#f9ead0'; c.fill(); c.beginPath(); c.moveTo(q * z, q * z); c.arc(q * z, q * z, z - 21, q > 0 ? Math.PI : 0, q > 0 ? Math.PI * 1.5 : Math.PI / 2); c.closePath(); c.fillStyle = '#ff6b57'; c.fill(); c.beginPath(); c.moveTo(q * z, q * z); c.arc(q * z, q * z, z - 48, q > 0 ? Math.PI : 0, q > 0 ? Math.PI * 1.5 : Math.PI / 2); c.closePath(); c.fillStyle = m === 0 ? '#ffc24a' : '#16264a'; c.fill(); } for (const q of [-1, 1]) E(c, q * z * 0.62, -q * z * 0.62, 9, 9, '#4fb8b0'); }); } grain(c, 0.07);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
