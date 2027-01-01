import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Carta bump, reben kedudukan bersilang bertukar tempat. Teknik: aliran gradien. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
type Pt = number[];
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const sm = (x: number, a = 0, b = 1) => { const u = cl((x - a) / (b - a)); return u * u * (3 - 2 * u); };
const lp = (a: number, b: number, u: number) => a + (b - a) * u;
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const al = (h: string, a: number) => `rgba(${hx(h).join(',')},${cl(a)})`;
const FS = (c: Ctx, f?: Paint | null, s?: Paint | null, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const L = (c: Ctx, p: Pt[], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], f?: Paint | null, s?: Paint | null, l = 2) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); FS(c, f, s, l); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => ks(c.createRadialGradient(x, y, 0, x, y, r), k);
const GL = (c: Ctx, x: number, y: number, r: number, h: string, a = 0.5) => { c.fillStyle = RG(c, x, y, r, al(h, a), al(h, a * 0.35), al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };

const KR = ['#4fa8ff', '#ffd23f', '#ff6fae', '#4fe0b0', '#b08aff', '#ff8f5a'], PM = [[0, 1, 2, 3, 4, 5], [1, 0, 2, 4, 3, 5], [1, 2, 0, 4, 5, 3], [2, 1, 0, 5, 4, 3], [2, 0, 1, 5, 3, 4], [0, 2, 1, 3, 5, 4], [0, 2, 3, 1, 5, 4], [0, 3, 2, 1, 4, 5], [0, 1, 3, 2, 4, 5], [0, 1, 2, 3, 4, 5]].slice(0, 9);
const draw = (c: Ctx, t: number) => {
  c.fillStyle = LG(c, 0, 0, W, H, '#161a30', '#10132460'.slice(0, 7), '#1c1230'); c.fillRect(0, 0, W, H); const n = PM.length, st = 300, off = fr(t) * n, X = (k: number) => 1500 + (k - off) * st, Y = (r: number) => 330 + r * 122, rk = (k: number, i: number) => PM[((k % n) + n) % n][i], k0 = Math.floor(off) - 6; for (let k = k0; k < off + 1; k++) { const x = X(k); L(c, [[x, 270], [x, 1000]], al('#ffffff', 0.07), 3); R(c, x - 34, 224, 68, 12, 6, al('#ffffff', 0.25)); } A(6, (r) => L(c, [[0, Y(r)], [1500, Y(r)]], al('#ffffff', 0.04), 2));
  const yAt = (i: number, kf0: number) => { const k = Math.floor(kf0), u = sm(kf0 - k, 0.22, 0.78); return lp(Y(rk(k, i)), Y(rk(k + 1, i)), u); }; const seg: {i: number; k: number; z: number}[] = []; for (let k = k0; k < off; k++) KR.forEach((_, i) => seg.push({i, k, z: rk(k, i) > rk(k + 1, i) ? 2 : rk(k, i) < rk(k + 1, i) ? 0 : 1})); seg.sort((a, b) => a.z - b.z).forEach(({i, k}) => { const m = 24, e = Math.min(1, off - k), p = A(m + 1, (q) => { const kk = k + (q / m) * e; return [X(kk), yAt(i, kk)]; }); if (p[0][0] > 1960 || p[m][0] < -60) return; c.lineCap = 'butt'; L(c, p.map((z) => [z[0], z[1] + 10]), al('#060814', 0.35), 42); L(c, p, al('#10132c', 0.9), 48); L(c, p, KR[i], 36); L(c, p.map((z) => [z[0], z[1] - 9]), al('#ffffff', 0.28), 8); L(c, p.map((z) => [z[0], z[1] + 12]), al('#060814', 0.2), 9); c.lineCap = 'round'; });
  for (let k = k0; k <= off; k++) KR.forEach((h, i) => { const x = X(k); if (x < -40 || x > 1500) return; C(c, x, Y(rk(k, i)), 15, '#ffffff'); C(c, x, Y(rk(k, i)), 8, h); }); KR.forEach((h, i) => { const y = yAt(i, off), r = (y - Y(0)) / 122; GL(c, 1500, y, 90, h, 0.5); C(c, 1500, y, 34, '#ffffff'); C(c, 1500, y, 26, h); R(c, 1556, y - 15, 230 - r * 24, 30, 15, al(h, 0.9)); R(c, 1572, y - 4, 90, 8, 4, al('#ffffff', 0.8)); }); c.fillStyle = LG(c, 0, 0, 420, 0, '#161a30', al('#161a30', 0)); c.fillRect(0, 0, 420, H); GR(c, 0.04);
};

export const U0142RankingRibbons: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
