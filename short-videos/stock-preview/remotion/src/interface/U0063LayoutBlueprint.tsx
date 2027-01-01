import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Pelan lantai rumah yang jadi layout halaman. Teknik: blueprint. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
type Pt = number[];
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const sm = (x: number, a = 0, b = 1) => { const u = cl((x - a) / (b - a)); return u * u * (3 - 2 * u); };
const lp = (a: number, b: number, u: number) => a + (b - a) * u;
const kf = (t: number, k: number[][]) => { let q = fr(t), i = -1; k.forEach((v, j) => { if (v[0] <= q) i = j; }); if (i < 0) { i = k.length - 1; q += 1; } const e = i === k.length - 1, b = k[e ? 0 : i + 1]; return lp(k[i][1], b[1], sm(q, k[i][0], b[0] + (e ? 1 : 0))); };
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const al = (h: string, a: number) => `rgba(${hx(h).join(',')},${cl(a)})`;
const FS = (c: Ctx, f?: Paint | null, s?: Paint | null, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: Pt[], f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: Pt[], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], f?: Paint | null, s?: Paint | null, l = 2) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); FS(c, f, s, l); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const AR = (c: Ctx, x: number, y: number, r: number, a0: number, a1: number, s: Paint, w: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a0, a1); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
const OP = (c: Ctx, a: number, f: () => void) => { if (a <= 0.003) return; const o = c.globalAlpha; c.globalAlpha = o * cl(a); f(); c.globalAlpha = o; };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };
const TX = (c: Ctx, x: number, y: number, ws: number[], k: string, h = 10, gap = 22) => ws.forEach((w, i) => R(c, x, y + i * gap, w, h, h / 2, k));

const A0 = [[140, 130, 420, 330], [560, 130, 380, 200], [940, 130, 260, 330], [140, 460, 300, 470], [440, 330, 500, 300], [440, 630, 400, 300], [840, 630, 360, 300]], B0 = [[140, 130, 1060, 90], [140, 220, 620, 280], [760, 220, 440, 280], [140, 500, 250, 430], [390, 500, 405, 215], [390, 715, 405, 215], [795, 500, 405, 430]];
const draw = (c: Ctx, t: number) => {
  BG(c, '#17418c', '#0f2f6b'); A(65, (i) => L(c, [[i * 30, 0], [i * 30, H]], al('#ffffff', i % 4 ? 0.045 : 0.11), 1.5)); A(37, (i) => L(c, [[0, i * 30], [W, i * 30]], al('#ffffff', i % 4 ? 0.045 : 0.11), 1.5)); const m = kf(t, [[0.08, 0], [0.36, 1], [0.58, 1], [0.86, 0]]), z = A0.map((a, i) => a.map((v, k) => lp(v, B0[i][k], sm(m, i * 0.03, 0.8 + i * 0.03)))), hs = 1 - sm(m, 0.05, 0.3), pg = sm(m, 0.72, 0.98);
  R(c, 140, 130, 1060, 800, 0, al('#ffffff', 0.05)); z.forEach((q) => { const [x, y, w, h] = q; R(c, x, y, w, h, 0, null, al('#ffffff', 0.95), lp(13, 5, pg)); if (pg < 1) R(c, x, y, w, h, 0, null, al('#17418c', 1 - pg), 5); });
  const door = (x: number, y: number, r: number, a0: number, s: number) => OP(c, hs, () => { L(c, [[x, y], [x + Math.cos(a0) * r, y + Math.sin(a0) * r]], '#ffffff', 4); c.setLineDash([8, 7]); AR(c, x, y, r, Math.min(a0, a0 + s), Math.max(a0, a0 + s), al('#ffffff', 0.6), 3); c.setLineDash([]); }); door(400, 460, 80, -Math.PI / 2, Math.PI / 2); door(700, 330, 76, Math.PI / 2, -Math.PI / 2); door(440, 780, 84, 0, Math.PI / 2); door(840, 740, 76, 0, -Math.PI / 2);
  OP(c, hs, () => { R(c, 180, 170, 170, 210, 14, null, '#ffffff', 3.5); R(c, 192, 182, 66, 44, 10, null, '#ffffff', 3); R(c, 272, 182, 66, 44, 10, null, '#ffffff', 3); L(c, [[180, 250], [350, 250]], '#ffffff', 3); R(c, 980, 170, 180, 90, 40, null, '#ffffff', 3.5); C(c, 1120, 215, 12, null, '#ffffff', 3); C(c, 690, 480, 70, null, '#ffffff', 3.5); A(4, (i) => { const a = i * Math.PI / 2; R(c, 690 + Math.cos(a) * 108 - 24, 480 + Math.sin(a) * 108 - 24, 48, 48, 10, null, '#ffffff', 3); }); A(8, (i) => L(c, [[190 + i * 28, 700], [190 + i * 28, 890]], '#ffffff', 3)); R(c, 900, 690, 90, 190, 16, null, '#ffffff', 3.5); R(c, 480, 850, 320, 54, 6, null, '#ffffff', 3.5); });
  OP(c, pg, () => { C(c, 190, 175, 22, '#ffd84d'); A(4, (i) => R(c, 780 + i * 100, 168, 70, 14, 7, al('#ffffff', 0.8))); TX(c, 190, 280, [400, 330], '#ffffff', 26, 48); R(c, 190, 400, 170, 54, 27, '#ffd84d'); L(c, [[760, 220], [1200, 500]], al('#ffffff', 0.35), 3); L(c, [[1200, 220], [760, 500]], al('#ffffff', 0.35), 3); A(7, (i) => R(c, 176, 544 + i * 52, 150 - (i % 3) * 30, 13, 6, al('#ffffff', 0.7))); [[390, 500], [390, 715]].forEach(([x, y]) => { R(c, x + 30, y + 30, 110, 150, 10, null, al('#ffffff', 0.7), 3); TX(c, x + 166, y + 48, [190, 150, 170], al('#ffffff', 0.6), 12, 32); }); A(5, (i) => R(c, 840 + i * 64, 860 - (70 + (i * 83) % 170) * pg, 42, (70 + (i * 83) % 170) * pg, 4, al('#ffffff', 0.55))); });
  const dm = (x0: number, x1: number, y: number) => { L(c, [[x0, y], [x1, y]], '#ffd84d', 3); for (const [x, d] of [[x0, 1], [x1, -1]]) { L(c, [[x - 10, y + 10], [x + 10, y - 10]], '#ffd84d', 4); L(c, [[x, y - 26], [x, y + 16]], al('#ffd84d', 0.5), 2); void d; } }; dm(z[4][0], z[4][0] + z[4][2], 980); dm(140, z[4][0], 980); L(c, [[1260, z[1][1]], [1260, z[1][1] + z[1][3]]], '#ffd84d', 3); for (const y of [z[1][1], z[1][1] + z[1][3]]) L(c, [[1250, y + 10], [1270, y - 10]], '#ffd84d', 4); C(c, 1640, 250, 80, null, al('#ffffff', 0.5), 3); P(c, [[1640, 150], [1664, 250], [1640, 235], [1616, 250]], '#ffffff'); L(c, [[1640, 250], [1640, 340]], al('#ffffff', 0.5), 3); GR(c, 0.06);
};

export const U0063LayoutBlueprint: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
