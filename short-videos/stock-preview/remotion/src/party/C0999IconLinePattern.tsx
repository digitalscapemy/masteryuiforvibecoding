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
/** Lukis laluan SVG. */
const P = (c: C2, d: string, f?: string | CanvasGradient | CanvasPattern | null, s?: string | CanvasGradient, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const E = (c: C2, x: number, y: number, rx: number, ry: number, f?: string | CanvasGradient | null, s?: string | CanvasGradient, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const at = (c: C2, x: number, y: number, rot: number, sx: number, sy: number, f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); c.scale(sx, sy); f(); c.restore(); };
const full = (c: C2, f: string | CanvasGradient | CanvasPattern) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
/** Tekstur bintik halus yang pegun. */
const grain = (() => { let o: HTMLCanvasElement | null = null; return (c: C2, a: number, s = 1) => { if (!o) { o = document.createElement('canvas'); o.width = o.height = 256; const g = o.getContext('2d')!, d = g.createImageData(256, 256), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; const p = c.createPattern(o, 'repeat')!; c.scale(s, s); c.fillStyle = p; c.fillRect(0, 0, W / s, H / s); c.restore(); }; })();
const rx = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0], p[1] * k - p[2] * s, p[1] * s + p[2] * k]; };
const ry = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0] * k + p[2] * s, p[1], -p[0] * s + p[2] * k]; };

/** ikon parti garis berselang; baris bergerak berlawanan arah */
const IC: [string, string][] = [['M0 -46C30 -46 40 -24 36 -2C32 20 14 34 0 36C-14 34 -32 20 -36 -2C-40 -24 -30 -46 0 -46ZM-7 44L0 36L7 44ZM0 44C-10 56 10 64 0 78', 'M-20 -18C-18 -28 -10 -33 -4 -34'], ['M-40 -14H40V46H-40ZM-46 -32H46V-14H-46ZM-8 -32V46M8 -32V46', 'M0 -32C-10 -58 -38 -58 -34 -42C-32 -32 -12 -32 0 -32C12 -32 32 -32 34 -42C38 -58 10 -58 0 -32'], ['M-44 12V46H44V12ZM-30 -16V12H30V-16ZM-52 46H52', 'M-44 24Q-33 36 -22 24T0 24T22 24T44 24M-14 -18V-36M14 -18V-36M0 -18V-36M-14 -44v-3M0 -44v-3M14 -44v-3'], ['M-38 42L0 -42L38 42Q0 56 -38 42Z', 'M-21 8L16 -6M-31 30L28 8M0 -42m-9 -8a9 9 0 1 0 18 0a9 9 0 1 0 -18 0'], ['M0 -48L14 -16L48 -14L22 8L32 42L0 22L-32 42L-22 8L-48 -14L-14 -16Z', 'M-8 2Q0 10 8 2'], ['M-36 -40H36L0 6ZM0 6V44M-22 46H22', 'M-24 -24H24M14 -40L30 -62'], ['M0 44C-64 4 -50 -44 -20 -42C-8 -42 0 -30 0 -24C0 -30 8 -42 20 -42C50 -44 64 4 0 44Z', 'M-28 -22C-34 -14 -32 -4 -28 2'], ['M-46 30L-12 -34L20 14ZM-36 32L-2 -18', 'M14 -24C24 -34 20 -44 30 -52M26 -8C40 -14 46 -4 56 -12M10 -42v-8M44 -34l5 -5M40 12h8']];
export const C0999IconLinePattern: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    full(c, '#16234f'); const G = 176; for (let j = 0; j < 8; j++) { const d = j % 2 ? 1 : -1, y = j * 150 + 14, per = G * 8, o = mod(d * t) * per; if (j % 2) { c.fillStyle = '#1b2b60'; c.fillRect(0, y - 75, W, 150); } for (let i = -8; i < 20; i++) { const x = i * G + o; if (x < -90 || x > W + 90) continue; const q = mod(i, 8), ic = (q * 3 + j * 5) % 8, cr = (q + j * 3) % 3, k = cr === 0 ? '#ff7a66' : '#ffffff', k2 = cr === 0 ? '#ffffff' : '#ff7a66', b = 0.12 * wave(t, 3, q / 8 + j * 0.13); at(c, x, y, b, 1.02, 1.02, () => { c.lineJoin = 'round'; P(c, IC[ic][0], null, k, 5.5); P(c, IC[ic][1], null, k2, 5.5); }); const z = x + G / 2, tw = 0.7 + 0.3 * wave(t, 3, q / 8 + 0.3); if (q % 2) P(c, `M${z - 9 * tw} ${y + 34}H${z + 9 * tw}M${z} ${y + 34 - 9 * tw}V${y + 34 + 9 * tw}`, null, '#6f86c8', 4.5); else E(c, z, y - 36, 6 * tw, 6 * tw, null, '#6f86c8', 4.5); } } grain(c, 0.05);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
