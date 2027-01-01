import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Carta ikon kapal layar bertambah baris demi baris. Teknik: isotype 1930-an. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
type Pt = number[];
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const sn = (t: number, k = 1, ph = 0) => Math.sin(TAU * (k * t + ph));
const sm = (x: number, a = 0, b = 1) => { const u = cl((x - a) / (b - a)); return u * u * (3 - 2 * u); };
const lp = (a: number, b: number, u: number) => a + (b - a) * u;
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mx = (a: string, b: string, u: number) => { const p = hx(a), q = hx(b); return '#' + p.map((v, i) => Math.round(lp(v, q[i], cl(u))).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${hx(h).join(',')},${cl(a)})`;
const FS = (c: Ctx, f?: Paint | null, s?: Paint | null, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: Pt[], f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: Pt[], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], f?: Paint | null, s?: Paint | null, l = 2) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); FS(c, f, s, l); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
const CP = (c: Ctx, path: () => void, f: () => void) => { c.save(); c.beginPath(); path(); c.clip(); f(); c.restore(); };
const OP = (c: Ctx, a: number, f: () => void) => { if (a <= 0.003) return; const o = c.globalAlpha; c.globalAlpha = o * cl(a); f(); c.globalAlpha = o; };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };

const ROW = [3, 5, 4, 7, 9], KR = ['#1f3a5f', '#1f3a5f', '#c8362c', '#1f3a5f', '#c8362c'];
const draw = (c: Ctx, t: number) => {
  BG(c, '#f2e7cf'); R(c, 0, 0, W, 120, 0, '#1f3a5f'); R(c, 120, 48, 420, 26, 0, '#f2e7cf'); R(c, 580, 54, 200, 13, 0, '#c8362c'); const u = fr(t); let id = 0; const tot = ROW.reduce((a, b) => a + b, 0);
  ROW.forEach((n, j) => { const y = 250 + j * 158; L(c, [[330, y + 56], [1290, y + 56]], al('#1f3a5f', 0.25), 3); A(3, (k) => { const q = A(33, (i) => [330 + i * 30, y + 64 + k * 9 + 3.2 * Math.sin(i * 1.05 - TAU * t * 2 + k)]); L(c, q, al('#1f3a5f', 0.35 - k * 0.1), 3); }); R(c, 130, y - 16, [130, 100, 150, 110, 140][j], 18, 0, '#1f3a5f'); R(c, 130, y + 14, 80, 10, 0, al('#1f3a5f', 0.4)); A(n, (i) => { const s = 0.05 + (id / tot) * 0.5, g = sm(u, s, s + 0.05), o = sm(u, 0.84 + (i / 9) * 0.06, 0.93 + (i / 9) * 0.06); id++; if (g <= 0 || o >= 1) return; const x = 384 + i * 102 + (1 - g) * 260 + o * 0, bo = 3 * sn(t, 4, i * 0.13 + j * 0.2) + (o ? o * 50 : 0); CP(c, () => c.rect(300, y - 90, 1620, 152), () => OP(c, Math.min(1, g * 2) * (1 - o), () => T(c, x, y + bo, 0.045 * sn(t, 4, i * 0.13 + j * 0.2 + 0.25), 1, () => { P(c, [[-4, -72], [-4, 22], [-38, 22]], KR[j]); P(c, [[5, -58], [5, 22], [40, 22]], mx(KR[j], '#f2e7cf', 0.25)); P(c, [[-46, 30], [46, 30], [30, 54], [-32, 54]], KR[j]); R(c, -2, -78, 5, 108, 0, KR[j]); }))); }); });
  const sx = 1610, sy = 430; C(c, sx, sy, 150, '#c8362c'); A(5, (i) => R(c, sx - 170, sy + 20 + i * 30, 340, 11 + i * 1.5, 0, '#f2e7cf')); T(c, sx, sy + 190, 0.05 * sn(t, 2), 1, () => { P(c, [[-10, -250], [-10, 20], [-120, 20]], '#1f3a5f'); P(c, [[14, -210], [14, 20], [126, 20]], mx('#1f3a5f', '#f2e7cf', 0.25)); P(c, [[-150, 40], [150, 40], [100, 112], [-106, 112]], '#1f3a5f'); R(c, -5, -264, 14, 304, 0, '#1f3a5f'); }); A(3, (k) => L(c, A(26, (i) => [1420 + i * 15.5, sy + 322 + k * 22 + 6 * Math.sin(i * 0.8 - TAU * t * 2 + k)]), '#1f3a5f', 7 - k * 2)); GR(c, 0.13);
};

export const U0138IsotypeBoats: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, (t + 0.72) % 1);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
