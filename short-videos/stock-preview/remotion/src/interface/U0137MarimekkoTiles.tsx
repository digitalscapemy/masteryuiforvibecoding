import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, pulse, TAU, useT, W} from '../lib';

/** Carta marimekko daripada jubin mozek, lebar lajur beralih. Teknik: mozek. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const sn = (t: number, k = 1, ph = 0) => Math.sin(TAU * (k * t + ph));
const lp = (a: number, b: number, u: number) => a + (b - a) * u;
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mx = (a: string, b: string, u: number) => { const p = hx(a), q = hx(b); return '#' + p.map((v, i) => Math.round(lp(v, q[i], cl(u))).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${hx(h).join(',')},${cl(a)})`;
const FS = (c: Ctx, f?: Paint | null, s?: Paint | null, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], f?: Paint | null, s?: Paint | null, l = 2) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); FS(c, f, s, l); };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };

const NX = 48, NY = 27, CS = 40, r0 = mulberry32(5), RV = A(NX * NY, () => r0());
const draw = (c: Ctx, t: number) => {
  BG(c, '#dfe7ea', '#c9d5da'); const wd = A(5, (i) => 1 + 0.45 * sn(t, 1, i * 0.21)), tw = wd.reduce((a, b) => a + b, 0), xe: number[] = [0]; wd.forEach((w, i) => xe.push(xe[i] + (w / tw) * 42)); const KT = [['#1f5f9c', '#3f8fc9', '#8fc9e6', '#e8f4f8'], ['#1f7a6b', '#3fae94', '#9fdcc6', '#eef7ee'], ['#2c4a86', '#5a7fc4', '#a8c0ea', '#eef2fb'], ['#3f8a4f', '#7fbf6a', '#c4e29a', '#f4f8e6'], ['#14708a', '#2fa6b8', '#8fd9dc', '#e6f6f6']], sp = A(5, (i) => { const a = 0.34 + 0.13 * sn(t, 1, i * 0.27 + 0.1), b = 0.28 + 0.1 * sn(t, 1, i * 0.19 + 0.5), d = 0.2 + 0.06 * sn(t, 2, i * 0.3); return [a, a + b, a + b + d, 1]; });
  for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) { const x = i * CS, y = j * CS, rv = RV[j * NX + i], u = i - 3 + 0.5, v = 1 - (j - 6 + 0.5) / 18; let k = mx('#f6fafb', '#e2ebee', rv); if (u > 0 && u < 42 && v > 0 && v < 1) { let q = 0; while (q < 4 && u > xe[q + 1]) q++; const e = xe[q + 1] - u; if (e < 0.5 && q < 4) k = '#ffffff'; else { const s = sp[q].findIndex((z) => v < z); k = mx(KT[q][s], '#ffffff', rv * 0.16); k = mx(k, '#06243a', (1 - rv) * 0.1); } } const gl = pulse(t, fr((i + j) / 75 + 0.3), 0.035), m = 2.5; R(c, x + m, y + m, CS - m * 2, CS - m * 2, 5, k); R(c, x + m + 3, y + m + 3, CS - m * 2 - 6, 7, 3, al('#ffffff', 0.35 + 0.5 * gl)); c.fillStyle = al('#06243a', 0.12); c.fillRect(x + m + 2, y + CS - m - 5, CS - m * 2 - 4, 4); if (gl > 0.05) R(c, x + m, y + m, CS - m * 2, CS - m * 2, 5, al('#ffffff', gl * 0.3)); }
  c.fillStyle = LG(c, 0, 0, W, H, al('#ffffff', 0.16), al('#06243a', 0.16)); c.fillRect(0, 0, W, H); GR(c, 0.04);
};

export const U0137MarimekkoTiles: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
