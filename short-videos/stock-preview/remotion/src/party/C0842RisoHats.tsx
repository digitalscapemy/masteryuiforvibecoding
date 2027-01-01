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
const E = (c: C2, x: number, y: number, rx: number, ry: number, f?: string | CanvasGradient | null, s?: string | CanvasGradient, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const B = (c: C2, x: number, y: number, w: number, h: number, r: number, f?: string | CanvasGradient | CanvasPattern | null, s?: string, lw = 2) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw; c.stroke(); } };
const at = (c: C2, x: number, y: number, rot: number, sx: number, sy: number, f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); c.scale(sx, sy); f(); c.restore(); };
const full = (c: C2, f: string | CanvasGradient | CanvasPattern) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
/** Tekstur bintik halus yang pegun. */
const grain = (() => { let o: HTMLCanvasElement | null = null; return (c: C2, a: number, s = 1) => { if (!o) { o = document.createElement('canvas'); o.width = o.height = 256; const g = o.getContext('2d')!, d = g.createImageData(256, 256), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; const p = c.createPattern(o, 'repeat')!; c.scale(s, s); c.fillStyle = p; c.fillRect(0, 0, W / s, H / s); c.restore(); }; })();
const rx = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0], p[1] * k - p[2] * s, p[1] * s + p[2] * k]; };
const ry = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0] * k + p[2] * s, p[1], -p[0] * s + p[2] * k]; };

/** topi pelbagai bentuk bertindih tinta; corak bergerak serong */
const PK = '#ff4b91', BU = '#2f62d9', YE = '#ffd02e'; type Hp = {y: string; p: string; b: string}; const HT: Hp[] = [
  {y: 'M-100 110L0 -130L100 110Z', p: 'M-100 110L-78 56L70 110ZM-52 -6L-26 -66L62 20L84 72Z', b: 'M0 -130m-34 0a34 34 0 1 0 68 0a34 34 0 1 0 -68 0'}, {y: 'M-76 10H76V56H-76Z', p: 'M-130 80Q0 130 130 80Q130 56 78 56H-78Q-130 56 -130 80Z', b: 'M-76 56L-84 -110Q0 -134 84 -110L76 56V10H-76Z'},
  {y: 'M-110 90L-124 -60L-60 20L0 -90L60 20L124 -60L110 90Z', p: 'M-110 90H110V56H-110ZM-124 -60m-18 0a18 18 0 1 0 36 0a18 18 0 1 0 -36 0M124 -60m-18 0a18 18 0 1 0 36 0a18 18 0 1 0 -36 0', b: 'M0 -92m-22 0a22 22 0 1 0 44 0a22 22 0 1 0 -44 0M-60 72m-12 0a12 12 0 1 0 24 0a12 12 0 1 0 -24 0M60 72m-12 0a12 12 0 1 0 24 0a12 12 0 1 0 -24 0'}, {y: 'M-100 70A100 110 0 0 1 100 70Z', p: 'M-100 70A100 110 0 0 1 -34 -32L-34 70ZM34 70V-32A100 110 0 0 1 100 70Z', b: 'M-112 66H112V92H-112ZM-70 -66Q0 -20 70 -66Q0 -92 -70 -66Z'},
  {y: 'M-150 70Q0 130 150 70Q120 40 70 44L40 -70Q0 -100 -40 -70L-70 44Q-120 40 -150 70Z', p: 'M-70 44Q0 72 70 44L62 14Q0 40 -62 14ZM-150 70Q0 130 150 70Q140 62 130 58Q0 106 -130 58Z', b: 'M-52 -24Q0 0 52 -24L46 -48Q0 -26 -46 -48Z'}];
export const C0842RisoHats: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    full(c, '#f8f1e2'); const TX = 320, TY = 300, sx = t * TX, sy = t * TY * 2; const lay = (k: string, q: keyof Hp, ox: number, oy: number, dots: boolean) => { c.save(); c.globalCompositeOperation = 'multiply'; c.beginPath(); c.fillStyle = k; const p = new Path2D(); for (let j = -3; j < 6; j++) for (let i = -4; i < 9; i++) { const id = mod(i + j * 2, 5), x = i * TX + (mod(j, 2)) * 0 + ox + mod(sx, TX * 1) * 1 + 40, y = j * TY + oy + mod(sy, TY) + 120 - i * 0; void id; const ii = i - Math.floor(sx / TX + 1e-9), jj = j - Math.floor(sy / TY + 1e-9), d = HT[mod(ii + jj * 2, 5)], a = (mod(ii * 3 + jj, 5) - 2) * 0.16 + 0.1 * wave(t, 2, mod(ii + jj * 2, 5) * 0.2); p.addPath(new Path2D(d[q]), new DOMMatrix().translate(x + (mod(j, 2) ? 0 : 0), y).rotate((a * 180) / Math.PI)); } c.fill(p); if (dots) { c.globalCompositeOperation = 'source-over'; c.clip(p); c.fillStyle = '#f8f1e2'; c.beginPath(); for (let y = 0; y < 78; y++) for (let x = 0; x < 138; x++) { const X = x * 14 + (y % 2) * 7, Y = y * 14, R = 1.6 + 2.2 * (Y / H); c.moveTo(X + R, Y); c.arc(X, Y, R, 0, TAU); } c.fill(); } c.restore(); };
    lay(YE, 'y', 0, 0, false); lay(PK, 'p', 7, -5, true); lay(BU, 'b', -6, 6, false); c.globalCompositeOperation = 'multiply'; const r = mulberry32(8); for (let i = 0; i < 60; i++) { const x = mod(r() * 2240 + t * 2240, 2240) - 160, y = mod(r() * 1500 + t * 1500, 1500) - 200, q = i % 3; at(c, x, y, r() * 6, 1, 1, () => { if (q) B(c, -16, -5, 32, 10, 5, [PK, BU, YE][q]); else E(c, 0, 0, 11, 11, PK); }); } c.globalCompositeOperation = 'source-over'; grain(c, 0.16);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
