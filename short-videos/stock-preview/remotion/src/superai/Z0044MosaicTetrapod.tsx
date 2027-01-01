import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Ikan bersirip kaki naik ke darat: badan mengensot, air beralun jubin. Teknik: mozek. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const M = (a: string, b: string, u: number) => { const v = Math.min(1, Math.max(0, u)), p = (s: string, i: number) => parseInt(s.slice(i, i + 2), 16); return '#' + [1, 3, 5].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * v).toString(16).padStart(2, '0')).join(''); };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const Zm = 17, ri = mulberry32(85), JJ = A(7600, () => ri());
const fishIn = (x: number, y: number, t: number) => { const cx = 800, cy = 600, u = (x - (cx - 470)) / 900, bend = 16 * Math.sin(u * 4 - TAU * 2 * t) * (1 - u) * 1.6; const yy = y - cy - bend + 60 * (u - 0.5); if (u > 0 && u < 1) { const w = 108 * Math.pow(Math.sin(Math.PI * Math.pow(u, 0.78)), 0.75) + (u > 0.72 ? 12 : 0); if (Math.abs(yy) < w) { const ex = Math.hypot(x - (cx + 320), yy + 34); if (ex < 15) return 5; if (ex < 32) return 6; if (u > 0.74 && Math.abs(yy - 30) < 8) return 5; return yy > w * 0.45 ? 3 : Math.abs(Math.sin(u * 26)) > 0.86 ? 2 : 1; } } if (u > -0.2 && u < 0.08) { const w = 20 + (0.08 - u) * 430; if (Math.abs(yy) < w) return Math.floor((yy + 200) / 34) % 2 ? 4 : 2; } for (const [fx, p] of [[250, 0], [-160, 0.5]]) { const sw = 0.5 * Math.sin(TAU * (2 * t + p)), dx = x - (cx + fx), dy = y - (cy + 64), a = 1.2 + sw, l = dx * Math.cos(a) + dy * Math.sin(a), n = -dx * Math.sin(a) + dy * Math.cos(a); if (l > -10 && l < 180 && Math.abs(n) < 26 + l * 0.17) return l > 130 ? 4 : 2; } if (u > 0.3 && u < 0.62 && yy < -70 && yy > -70 - 110 * Math.sin(((u - 0.3) / 0.32) * Math.PI)) return Math.floor(x / 26) % 2 ? 4 : 2; return 0; };

const draw = (c: Ctx, t: number) => {
  BG(c, '#5a4a3c'); const KF = ['', '#c8603a', '#8f3a28', '#eec28a', '#e59a3e', '#1f1a1a', '#fff3d6'];
  for (let j = 0; j < 64; j++) for (let i = 0; i < 114; i++) { const r = JJ[j * 114 + i], r2 = JJ[(j * 131 + i * 17) % 7600], x = i * Zm + 8, y = j * Zm + 8, f = fishIn(x, y, t), sh = 760 - (x - 300) * 0.16 + 26 * Math.sin(x * 0.01), wl = 640 + (x < 760 ? 0 : (x - 760) * 0.9) + 14 * Math.sin(x * 0.018 - TAU * t * 2); let k: string; if (f) k = M(KF[f], r > 0.5 ? '#ffffff' : '#3a1a10', r2 * 0.2); else if (y > sh) k = M('#d9b27a', '#b98a55', r * 0.8 + (y - sh) / 900); else if (y > wl) k = M(M('#2f8f9a', '#7fd0cc', 0.5 + 0.5 * Math.sin(x * 0.02 + y * 0.09 - TAU * t * 2)), '#15555f', r * 0.5); else if (y > wl - 20) k = '#f4fbf4'; else { const d = Math.hypot(x - 1560, y - 230); k = d < 96 ? M('#f3b23e', '#ffdf8a', r) : d < 300 && Math.floor((Math.atan2(y - 230, x - 1560) / TAU) * 24 + 48 + t * 2) % 2 === 0 ? M('#f2d6a0', '#eac07a', r) : M('#f3e7cb', '#e0cfa8', r * 0.9); } const g = Math.pow(Math.max(0, Math.sin(x * 0.006 + y * 0.004 - TAU * t + r * 0.7)), 14); c.save(); c.translate(x, y); c.rotate((r - 0.5) * 0.24); c.fillStyle = g > 0.02 ? M(k, '#ffffff', g * 0.5) : k; c.fillRect(-7.2, -7.2, 14.4, 14.4); c.fillStyle = '#ffffff22'; c.fillRect(-7.2, -7.2, 14.4, 3); c.restore(); }
  const v = c.createRadialGradient(900, 500, 600, 900, 540, 1250); v.addColorStop(0, '#00000000'); v.addColorStop(1, '#2a1a0c77'); c.fillStyle = v; c.fillRect(0, 0, W, H);
};

export const Z0044MosaicTetrapod: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
