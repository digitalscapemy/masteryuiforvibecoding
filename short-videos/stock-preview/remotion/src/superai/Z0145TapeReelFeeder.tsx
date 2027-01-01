import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Gegelung komponen menyuap pita: pita bergerak, muncung mengambil. Teknik: flat grafik. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sm = (x: number) => { const u = Math.min(1, Math.max(0, x)); return u * u * (3 - 2 * u); };
const mx = (a: number, b: number, u: number) => a + (b - a) * u;
const fr = (x: number) => ((x % 1) + 1) % 1;
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: number[][], f?: Paint, s?: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number, f?: Paint, s?: Paint, l = 2) => { c.beginPath(); c.roundRect(x, y, w, h, r); FS(c, f, s, l); };
const Q = (c: Ctx, d: string, f?: Paint, s?: Paint, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.08) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };

const draw = (c: Ctx, t: number) => {
  BG(c, '#bfeadb', '#a5dfcc'); for (let i = 0; i < 20; i++) for (let j = 0; j < 11; j++) C(c, 50 + i * 100, 50 + j * 100, 7, '#ffffff44'); const K = '#1d2f4f', n = 8, s = fr(t) * n, k = Math.floor(s), f = s - k, adv = sm((f - 0.62) / 0.3), RX = 420, RY = 430, Z = 110, TYY = 760; R(c, 0, 900, W, 200, 0, '#1d2f4f'); R(c, 0, 900, W, 14, 0, '#35507e'); for (let i = 0; i < 24; i++) R(c, i * 84, 960, 48, 10, 5, '#35507e'); L(c, [[RX, RY], [RX, 900]], K, 54); L(c, [[RX, RY], [RX, 900]], '#ffffff', 38); R(c, RX - 120, 870, 240, 36, 8, '#ffffff', K, 8); const ro = -((k + adv) / n) * TAU * 1; C(c, RX + 10, RY + 16, 330, '#5fae9455'); C(c, RX, RY, 330, '#ff9a3c', K, 11); for (let i = 0; i < 9; i++) C(c, RX, RY, 300 - i * 15, undefined, i % 2 ? '#e07f24' : '#ffb869', 7); for (let i = 0; i < 8; i++) T(c, RX, RY, ro + (i * TAU) / 8, 1, () => { Q(c, 'M30 -26L150 -58A160 160 0 0 1 150 58L30 26Z', '#ffe3c2', K, 7); }); C(c, RX, RY, 48, '#ffffff', K, 9); C(c, RX, RY, 16, K);
  const tp: number[][] = []; for (let i = 0; i <= 24; i++) { const a = -0.15 + (i / 24) * 1.72; tp.push([RX + Math.cos(a) * 312, RY + Math.sin(a) * 312]); } void tp; const ty = TYY, tx0 = RX + 20; c.beginPath(); c.moveTo(RX + 312, RY + 30); c.bezierCurveTo(RX + 320, RY + 220, RX + 400, ty, RX + 520, ty); c.strokeStyle = K; c.lineWidth = 92; c.stroke(); c.strokeStyle = '#fff6e6'; c.lineWidth = 74; c.stroke(); void tx0; R(c, 900, ty - 46, 1100, 92, 0, '#fff6e6', K, 9); const PXX = 1240; for (let i = -4; i < 9; i++) { const x = PXX + (i - adv) * -Z * -1 - 0, x2 = PXX - (i - 1 + adv) * Z + 0; void x; if (x2 < 905 || x2 > W + 80) continue; const em = i <= 0 || (i === 1 && f > 0.3); R(c, x2 - 34, ty - 24, 68, 50, 6, '#d8c8a8', K, 6); C(c, x2 + Z / 2, ty - 33, 7, K); if (!em) { R(c, x2 - 27, ty - 17, 54, 36, 5, '#3a4a68', K, 4); R(c, x2 - 27, ty - 17, 12, 36, 3, '#c9d4e0'); R(c, x2 + 15, ty - 17, 12, 36, 3, '#c9d4e0'); } } L(c, [[920, ty - 50], [PXX - 74, ty - 50]], '#8fd0ff99', 10); c.beginPath(); c.moveTo(PXX - 74, ty - 50); c.bezierCurveTo(PXX - 110, ty - 120, PXX - 200, ty - 130, PXX - 260, ty - 200); c.strokeStyle = '#8fd0ffcc'; c.lineWidth = 10; c.stroke(); C(c, PXX - 262, ty - 210, 46, '#8fd0ff', K, 8); C(c, PXX - 262, ty - 210, 15, '#ffffff', K, 6);
  R(c, 1060, ty + 46, 760, 94, 10, '#ffffff', K, 9); for (let i = 0; i < 5; i++) C(c, 1120 + i * 150, ty + 93, 14, ['#ff7a5c', '#ffd04a', '#5fc49a'][i % 3], K, 6); const bx = 1560, by = 470; P(c, [[bx - 190, by + 30], [bx + 290, by + 30], [bx + 250, by - 60], [bx - 130, by - 60]], '#2f9a70', K, 9); R(c, bx - 190, by + 30, 480, 24, 4, '#1f7a56', K, 9); for (let i = 0; i < 8; i++) { const x = bx - 110 + (i % 4) * 94, y = by - 36 + Math.floor(i / 4) * 42; const dn = i < k || (i === k && f > 0.56), q = 1, fa = k === 7 ? 1 - sm((f - 0.72) / 0.26) : 1; R(c, x - 24, y - 9, 48, 22, 3, dn ? '#1d2f4f' : '#8fe0b8', undefined); c.globalAlpha = fa; if (dn && fa < 1) { c.globalAlpha = 1 - fa; R(c, x - 24, y - 9, 48, 22, 3, '#8fe0b8'); c.globalAlpha = fa; } if (dn) { R(c, x - 24 * q, y - 15, 48, 22, 4, '#3a4a68', K, 4); R(c, x - 24, y - 15, 10, 22, 2, '#c9d4e0'); R(c, x + 14, y - 15, 10, 22, 2, '#c9d4e0'); } c.globalAlpha = 1; } const tgt = [bx - 110 + (k % 4) * 94, by - 36 + Math.floor(k / 4) * 42], tg2 = [PXX, ty]; const e1 = sm((f - 0.34) / 0.2), e2 = sm((f - 0.62) / 0.34), nx = f < 0.62 ? mx(tg2[0], tgt[0], e1) : mx(tgt[0], tg2[0], e2), ny = f < 0.3 ? mx(ty - 130, ty - 18, Math.sin(cl(f / 0.3) * Math.PI * 0.5)) : f < 0.62 ? mx(ty - 18, tgt[1] - 14, e1) - 190 * Math.sin(e1 * Math.PI) : mx(tgt[1] - 14, ty - 130, e2) - 130 * Math.sin(e2 * Math.PI); R(c, 980, 60, 960, 46, 8, '#ffffff', K, 9); R(c, nx - 74, 44, 148, 84, 12, '#ff7a5c', K, 9); R(c, nx - 26, 120, 52, Math.max(10, ny - 130 - 120), 6, '#ffd04a', K, 8); R(c, nx - 46, ny - 134, 92, 74, 12, '#ffffff', K, 8); P(c, [[nx - 24, ny - 60], [nx + 24, ny - 60], [nx + 11, ny - 8], [nx - 11, ny - 8]], '#c9d4e0', K, 7); if (f > 0.3 && f < 0.57) { R(c, nx - 27, ny - 6, 54, 30, 5, '#3a4a68', K, 4); R(c, nx - 27, ny - 6, 12, 30, 3, '#c9d4e0'); R(c, nx + 15, ny - 6, 12, 30, 3, '#c9d4e0'); } GR(c, 0.05);
};

export const Z0145TapeReelFeeder: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
