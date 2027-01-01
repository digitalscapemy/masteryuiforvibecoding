import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Panel lantai matahari dengan jubin tenaga: sinar jubin berputar warna. Teknik: mozek. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const M = (a: string, b: string, u: number) => { const v = Math.min(1, Math.max(0, u)), p = (s: string, i: number) => parseInt(s.slice(i, i + 2), 16); return '#' + [1, 3, 5].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * v).toString(16).padStart(2, '0')).join(''); };
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, Math.max(0.01, r)); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const G = (c: Ctx, x: number, y: number, r: number, k: string, a = 1) => { const h = (v: number) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0'); c.fillStyle = RG(c, x, y, r, k + h(a), k + h(a * 0.38), k + h(a * 0.1), k + '00'); c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.08) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };
const rS = mulberry32(184), TL = A(11800, (i) => { const a = i * 2.399963, r = 12.3 * Math.sqrt(i); return [r, a, rS(), rS(), rS()]; }).filter((q) => Math.abs(Math.cos(q[1]) * q[0]) < 1260 && Math.abs(Math.sin(q[1]) * q[0]) < 570);

const draw = (c: Ctx, t: number) => {
  BG(c, '#d8cbb0', '#c9b994'); const X = 720, Y = 540; for (const [r, a, r1, r2, r3] of TL) { const x = X + Math.cos(a) * r, y = Y + Math.sin(a) * r; if (x < -20 || x > W + 20 || y < -20 || y > H + 20) continue; const aa = ((a % TAU) + TAU) % TAU, ray = Math.abs(fr((aa / TAU) * 16 + 0.5) - 0.5) * 2, rw = Math.abs(fr((aa / TAU) * 16 + 0.06 * Math.sin(r * 0.03) * 3 + 0.5) - 0.5) * 2; let k = '#e9dcc0'; if (r < 120) k = r1 > 0.5 ? '#ffd24a' : '#f5b82a'; else if (r < 142) k = '#8a3a1c'; else if (r < 380) { const u = (r - 142) / 238; k = rw < 0.92 - u * 0.86 ? (Math.floor((aa / TAU) * 16 + 0.5) % 2 ? '#ef7a2a' : '#f5b02a') : '#2f6a9f'; } else if (r < 402) k = '#f2e6c8'; else if (r < 470) k = fr((aa / TAU) * 32) < 0.5 === r < 436 ? '#1f4a80' : '#4f9ac8'; else if (r < 492) k = '#c8502a'; else k = r1 > 0.86 ? '#d8b888' : r1 > 0.4 ? '#e9dcc0' : '#f0e6d0'; void ray; const sh = r2 * 0.28 - 0.12; k = sh > 0 ? M(k, '#ffffff', sh) : M(k, '#2a1a10', -sh * 1.6); const g = Math.pow(0.5 + 0.5 * Math.cos(TAU * (r / 250 - t * 3)), 5) * (r < 492 ? 1 : Math.max(0, 0.5 - (r - 492) / 700)), sw = r < 492 ? Math.pow(0.5 + 0.5 * Math.cos(aa * 2 - TAU * t * 2 + 0), 8) * 0.35 : 0, s = 8.4 + r3 * 1.6; c.save(); c.translate(x, y); c.rotate(a + (r1 - 0.5) * 0.35); c.fillStyle = M(k, '#fff6c0', cl(g * 0.7 + sw)); c.beginPath(); c.roundRect(-s * 0.98, -s, s * 1.96, s * 2, 2.5); c.fill(); c.fillStyle = 'rgba(255,255,255,0.22)'; c.fillRect(-s * 0.8, -s * 0.85, s * 1.5, 2); c.fillStyle = 'rgba(60,30,10,0.18)'; c.fillRect(-s * 0.8, s * 0.72, s * 1.6, 2); c.restore(); } G(c, X, Y, 330, '#ffe27a', 0.3 + 0.18 * wave(t, 3)); GR(c, 0.1);
};

export const Z0184SolarMosaic: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
