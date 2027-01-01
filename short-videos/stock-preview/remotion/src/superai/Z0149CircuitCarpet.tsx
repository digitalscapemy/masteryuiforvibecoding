import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Permaidani bermotif jejak litar: motif berkilau dari pusat, jumbai bergoyang. Teknik: tenunan tekstil. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const M = (a: string, b: string, u: number) => { const v = Math.min(1, Math.max(0, u)), p = (s: string, i: number) => parseInt(s.slice(i, i + 2), 16); return '#' + [1, 3, 5].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * v).toString(16).padStart(2, '0')).join(''); };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.08) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };
const GWx = 192, GHx = 108, MAP = (() => { const m = new Uint8Array(GWx * GHx), hw = GWx / 2, hh = GHx / 2; const g = new Uint8Array(hw * hh), set = (x: number, y: number, v: number) => { if (x >= 0 && y >= 0 && x < hw && y < hh) g[y * hw + x] = v; }; for (let y = 0; y < hh; y++) for (let x = 0; x < hw; x++) { const ex = hw - 1 - x, ey = hh - 1 - y, e = Math.min(ex, ey), d = x + y * 1.35; let v = d < 62 ? 1 : 0; if (Math.abs(d - 62) < 1.4) v = 3; if (e < 15) v = 2; if (e === 15 || e === 2) v = 3; if (e === 13 || e === 4) v = 4; if (e < 2) v = 1; if (e > 4 && e < 13) { const q = ex < ey ? y : x, p = ((q % 16) + 16) % 16, r = Math.abs(p - 8) + Math.abs(e - 8.5); if (r < 2.5) v = 4; else if (r < 4) v = 3; else if (Math.abs(r - 6) < 0.8) v = 0; } if (d < 25) v = d < 8 ? 4 : d < 11 ? 3 : d < 20 ? 2 : 3; set(x, y, v); } const tr = (p: number[][], k: number) => { for (let i = 0; i < p.length - 1; i++) { let [x, y] = p[i]; const [a, b] = p[i + 1]; for (let n = 0; n < 200; n++) { set(x, y, k); if (x === a && y === b) break; x += Math.sign(a - x); y += Math.sign(b - y); } } const e = p[p.length - 1]; for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) set(e[0] + dx, e[1] + dy, k); set(e[0], e[1], 2); }; tr([[21, 0], [30, 0], [36, 6], [44, 6]], 3); tr([[18, 4], [24, 10], [34, 10]], 4); tr([[12, 8], [20, 16], [30, 16]], 3); tr([[6, 12], [12, 18], [12, 26], [18, 26]], 4); tr([[0, 15], [0, 26], [5, 31], [5, 34]], 3); tr([[40, 0], [50, 0]], 4); tr([[46, 14], [56, 24], [70, 24]], 4); tr([[62, 6], [70, 6], [74, 10], [74, 16]], 3); tr([[30, 30], [40, 30], [44, 34], [56, 34]], 3); tr([[62, 34], [72, 34]], 4); tr([[70, 0], [76, 0]], 3); tr([[24, 33], [32, 33]], 4); for (let y = 0; y < GHx; y++) for (let x = 0; x < GWx; x++) { const a = x < hw ? hw - 1 - x : x - hw, b = y < hh ? hh - 1 - y : y - hh; m[y * GWx + x] = g[b * hw + a]; } return m; })();

const draw = (c: Ctx, t: number) => {
  const K = ['#1c2350', '#8f1c2e', '#14183a', '#f0dfba', '#d9a040']; BG(c, '#8f1c2e'); const Z = 10; for (let y = 0; y < GHx; y++) for (let x = 0; x < GWx; x++) { const v = MAP[y * GWx + x], h = ((x * 7 + y * 13 + ((x * y) % 7)) % 10) / 10, d = Math.hypot(x - 95.5, (y - 53.5) * 1.35), w = Math.pow(0.5 + 0.5 * Math.cos(TAU * (d / 60 - t * 2)), 8) * (v > 2 ? 1 : 0.14), sh = 0.5 + 0.5 * Math.sin(x * 0.05 + y * 0.03 + TAU * t); let k = M(K[v], v > 2 ? '#8a6a3a' : '#050612', h * 0.16); k = M(k, '#fff6d0', w * 0.75 + sh * 0.05); c.fillStyle = k; c.fillRect(x * Z, y * Z, Z, Z); } for (let x = 0; x <= GWx; x++) { c.fillStyle = '#0000001c'; c.fillRect(x * Z, 0, 2, H); } for (let y = 0; y <= GHx; y++) { c.fillStyle = y % 2 ? '#00000030' : '#ffffff14'; c.fillRect(0, y * Z, W, 3); } c.fillStyle = LG(c, 0, 0, W, H, '#ffffff1a', '#00000000', '#00000055'); c.fillRect(0, 0, W, H); GR(c, 0.14);
};

export const Z0149CircuitCarpet: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
