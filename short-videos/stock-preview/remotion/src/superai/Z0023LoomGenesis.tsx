import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Alat tenun menghasilkan corak pertama: anak torak melintas, kain turun. Teknik: tenunan tekstil. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const sm = (x: number) => { const u = Math.min(1, Math.max(0, x)); return u * u * (3 - 2 * u); };
const mx = (a: number, b: number, u: number) => a + (b - a) * u;
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number, f?: Paint, s?: Paint, l = 2) => { c.beginPath(); c.roundRect(x, y, w, h, r); FS(c, f, s, l); };
const Q = (c: Ctx, d: string, f?: Paint, s?: Paint, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, Math.max(0.01, r)); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const G = (c: Ctx, x: number, y: number, r: number, k: string, a = 1) => { const h = (v: number) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0'); c.fillStyle = RG(c, x, y, r, k + h(a), k + h(a * 0.38), k + h(a * 0.1), k + '00'); c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.08) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };
const PR = 32, cell = (i: number, r: number) => { const y = ((r % PR) + PR) % PR, x = i % 24, d = Math.abs(x - 11.5) + Math.abs(y - 15.5); if (d < 3) return 2; if (d < 6) return 0; if (d < 8.1) return 1; if (d > 20) return 2; if (Math.floor(d) % 6 === 0) return 3; return 0; };
const CW = ['#21356e', '#f6ead0', '#f0a92e', '#c9452f'];

const draw = (c: Ctx, t: number) => {
  BG(c, '#e9d8bd', '#d8bf9b'); G(c, 400, 200, 900, '#fff6e2', 0.7); const X0 = 560, CWD = 17, N = 72, fell = 560, row = 15, sc = t * PR, k = Math.floor(sc), f = sc - k, dir = k % 2 ? 1 : 0;
  R(c, 430, 60, 60, 1100, 8, LG(c, 430, 0, 490, 0, '#a8703c', '#7a4a22')); R(c, 1850 - 20, 60, 60, 1100, 8, LG(c, 1830, 0, 1890, 0, '#a8703c', '#7a4a22')); R(c, 400, 90, 1520, 62, 12, LG(c, 0, 90, 0, 152, '#c48a50', '#8a5529'));
  for (let i = 0; i < N; i++) { const x = X0 + i * CWD + 8, up = (i + k) % 2 === 0 ? -1 : 1, o = up * 11 * Math.sin(f * Math.PI); L(c, [[x, 150], [x, 330 + o], [x, fell]], i % 2 ? '#fffaf0' : '#cdb58f', 5); L(c, [[x + 2.5, 150], [x + 2.5, 330 + o], [x + 2.5, fell]], '#9c7f5644', 2); }
  for (const h of [0, 1]) { const y = 318 + (h ? 1 : -1) * ((k % 2 ? 1 : -1) * 16 * Math.sin(f * Math.PI)) + h * 52; R(c, 520, y, 1290, 17, 8, '#8a5529', '#5f3817', 2); }
  const bt = Math.pow(Math.max(0, Math.cos(Math.PI * 2 * f)), 6), by = mx(430, fell - 34, f < 0.5 ? bt * (f < 0.25 ? 1 : 0) : bt); for (let i = 0; i <= N; i++) L(c, [[X0 + i * CWD, by - 52], [X0 + i * CWD, by + 20]], '#70431c', 3); R(c, 520, by - 74, 1290, 32, 10, LG(c, 0, by - 74, 0, by - 42, '#d79c5e', '#8a5529')); R(c, 520, by + 14, 1290, 22, 8, '#9a6130');
  c.save(); c.beginPath(); c.rect(X0 - 12, fell, N * CWD + 24, 700); c.clip();
  for (let r = -1; r < 37; r++) { const y = fell + (r + f) * row, n = k - r; for (let i = 0; i < N; i++) { const v = cell(i, n), x = X0 + i * CWD; c.fillStyle = CW[v]; c.fillRect(x, y, CWD - 0.5, row - 0.5); const up = (i + n) % 2; c.fillStyle = up ? '#ffffff26' : '#00000026'; c.fillRect(x, y + (up ? 1 : row * 0.55), CWD - 1, row * 0.35); } C(c, X0 - 4, y + row / 2, 7, CW[cell(0, n)]); C(c, X0 + N * CWD + 4, y + row / 2, 7, CW[cell(0, n)]); }
  c.restore(); c.fillStyle = LG(c, 0, fell, 0, fell + 60, '#00000044', '#00000000'); c.fillRect(X0 - 8, fell, N * CWD + 16, 60);
  const sx = mx(470, 1845, dir ? 1 - sm(f) : sm(f)), sy = fell - 76; L(c, [[dir ? X0 + N * CWD : X0, fell - 2], [sx, sy + 8]], CW[cell(3, k + 1)], 5); T(c, sx, sy, 0, 1, () => { Q(c, 'M-120 0C-70 -36 70 -36 120 0C70 36 -70 36 -120 0Z', LG(c, 0, -30, 0, 30, '#f0c084', '#8a4f20'), '#5f3817', 4); R(c, -52, -13, 104, 26, 12, CW[cell(3, k + 1)]); for (let i = 0; i < 9; i++) L(c, [[-44 + i * 11, -12], [-44 + i * 11, 12]], '#ffffff44', 3); });
  G(c, 200, 540, 380, '#fff3d8', 0.5); GR(c, 0.08);
};

export const Z0023LoomGenesis: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
