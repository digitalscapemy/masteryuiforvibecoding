import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Treemap dilihat sebagai petak ladang dari udara. Teknik: pemandangan udara bertekstur. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
type Pt = number[];
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const sn = (t: number, k = 1, ph = 0) => Math.sin(TAU * (k * t + ph));
const lp = (a: number, b: number, u: number) => a + (b - a) * u;
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mx = (a: string, b: string, u: number) => { const p = hx(a), q = hx(b); return '#' + p.map((v, i) => Math.round(lp(v, q[i], cl(u))).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${hx(h).join(',')},${cl(a)})`;
const FS = (c: Ctx, f?: Paint | null, s?: Paint | null, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const L = (c: Ctx, p: Pt[], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], f?: Paint | null, s?: Paint | null, l = 2) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); FS(c, f, s, l); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const EL = (c: Ctx, x: number, y: number, a: number, b: number, f?: Paint | null, s?: Paint | null, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), rot, 0, TAU); FS(c, f, s, w); };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
const CP = (c: Ctx, path: () => void, f: () => void) => { c.save(); c.beginPath(); path(); c.clip(); f(); c.restore(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };

const KF = [['#8fb54a', '#7aa23c'], ['#d9b64f', '#c9a23c'], ['#5f8f3f', '#4f7d34'], ['#b9844a', '#a8733c'], ['#a9c760', '#98b850'], ['#e5cf7a', '#d6bd62'], ['#6fa04a', '#5c8c3c'], ['#9a6b3f', '#895c33']];
const draw = (c: Ctx, t: number) => {
  BG(c, '#6f8a46'); const s = (o: number, a = 0.1) => a * sn(t, 1, o), x1 = W * (0.42 + s(0, 0.07)), y1 = H * (0.56 + s(0.2)), y2 = H * (0.38 + s(0.45)), x2 = x1 + (W - x1) * (0.5 + s(0.65)), x3 = x1 * (0.55 + s(0.8, 0.12)), y3 = y2 + (H - y2) * (0.5 + s(0.1, 0.12)), x4 = x1 + (W - x1) * (0.58 + s(0.35)); const F = [[0, 0, x1, y1, 0], [0, y1, x3, H, 1], [x3, y1, x1, H, 2], [x1, 0, x2, y2, 3], [x2, 0, W, y2, 4], [x1, y2, x4, y3, 5], [x1, y3, x4, H, 6], [x4, y2, W, H, 7]];
  F.forEach(([a, b, d, e, i]) => { const g = 9, k = KF[i]; CP(c, () => c.roundRect(a + g, b + g, d - a - g * 2, e - b - g * 2, 14), () => { c.fillStyle = LG(c, a, b, d, e, mx(k[0], '#ffffff', 0.1), k[0], k[1]); c.fillRect(a, b, d - a, e - b); const ang = [0.15, -0.3, 1.57, 0.05, 1.2, -0.1, 0.6, 1.57][i], sp = [15, 22, 18, 13, 26, 17, 21, 15][i], R0 = 1500; T(c, (a + d) / 2, (b + e) / 2, ang, 1, () => { for (let q = -60; q < 60; q++) { L(c, [[-R0, q * sp], [R0, q * sp]], al(q % 2 ? k[1] : mx(k[0], '#ffffff', 0.22), 0.85), sp * 0.36); } }); if (i === 2 || i === 4) { for (let y = 0; y < 9; y++) for (let x = 0; x < 12; x++) { const px = a + 46 + x * 62, py = b + 46 + y * 62; C(c, px + 9, py + 11, 17, al('#1f2f12', 0.35)); C(c, px, py, 18, i === 2 ? '#37632a' : '#4f8a3a'); C(c, px - 5, py - 5, 8, al('#ffffff', 0.14)); } } if (i === 7) { const cx = (a + d) / 2, cy = (b + e) / 2; C(c, cx, cy, 240, al('#7fb048', 0.85)); A(6, (q) => C(c, cx, cy, 36 + q * 38, null, al('#5c8c3c', 0.55), 7)); L(c, [[cx, cy], [cx + Math.cos(TAU * t) * 238, cy + Math.sin(TAU * t) * 238]], '#e8eef2', 6); C(c, cx, cy, 10, '#e8eef2'); } }); });
  const rd = (p: Pt[], w: number) => { L(c, p, al('#3a3a24', 0.35), w + 6); L(c, p, '#dccb9c', w); L(c, p, al('#b5a06a', 0.6), 2.5); }; rd([[x1, -10], [x1, H + 10]], 15); rd([[-10, y1], [x1, y1]], 11); rd([[x1, y2], [W + 10, y2]], 13); const ty = fr(t) * (H + 200) - 100; T(c, x1, ty, 0, 1, () => { R(c, -15, -24 + 8, 36, 56, 6, al('#1f2f12', 0.4)); R(c, -17, -26, 34, 52, 6, '#d8402c'); R(c, -12, -12, 24, 22, 4, '#8fc4dc'); R(c, -23, 6, 8, 24, 3, '#22221c'); R(c, 15, 6, 8, 24, 3, '#22221c'); });
  T(c, x3 + 10, y1 - 90, 0.1, 1, () => { R(c, 12, 16, 130, 80, 4, al('#1f2f12', 0.4)); R(c, 0, 0, 130, 40, 3, '#c9523a'); R(c, 0, 40, 130, 40, 3, '#a83e2a'); C(c, 176, 44 + 6, 27, al('#1f2f12', 0.4)); C(c, 170, 40, 27, '#d5dbe0'); C(c, 170, 40, 12, '#aeb8c0'); }); A(4, (i) => { const x = lp(-620, 2540, fr(t + i * 0.27)), y = 150 + i * 260; [[0, 0, 210, 100], [150, 40, 170, 90], [-130, 50, 150, 74]].forEach((q) => EL(c, x + q[0], y + q[1], q[2], q[3], al('#14240c', 0.15))); }); GR(c, 0.1);
};

export const U0113TreemapFarmland: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
