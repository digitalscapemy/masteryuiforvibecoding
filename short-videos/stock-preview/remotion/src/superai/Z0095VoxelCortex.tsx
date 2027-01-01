import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Otak dibina daripada kiub: kiub terbang masuk dan keluar. Teknik: voxel. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const sm = (x: number) => { const u = Math.min(1, Math.max(0, x)); return u * u * (3 - 2 * u); };
const mx = (a: number, b: number, u: number) => a + (b - a) * u;
const os = (t: number, k = 1, ph = 0) => 0.5 - 0.5 * Math.cos(TAU * (k * t + ph));
const M = (a: string, b: string, u: number) => { const v = Math.min(1, Math.max(0, u)), p = (s: string, i: number) => parseInt(s.slice(i, i + 2), 16); return '#' + [1, 3, 5].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * v).toString(16).padStart(2, '0')).join(''); };
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: number[][], f?: Paint, s?: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const E = (c: Ctx, x: number, y: number, a: number, b: number, k: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), k, 0, TAU); FS(c, f, s, w); };
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, Math.max(0.01, r)); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const I = (x: number, y: number, z = 0) => [OX + (x - y) * 0.866, OY + (x + y) * 0.5 - z];
const B = (c: Ctx, x: number, y: number, z: number, w: number, d: number, h: number, k: Paint[]) => { P(c, [I(x, y + d, z), I(x + w, y + d, z), I(x + w, y + d, z + h), I(x, y + d, z + h)], k[1]); P(c, [I(x + w, y, z), I(x + w, y + d, z), I(x + w, y + d, z + h), I(x + w, y, z + h)], k[2]); P(c, [I(x, y, z + h), I(x + w, y, z + h), I(x + w, y + d, z + h), I(x, y + d, z + h)], k[0]); };
const OX = 1150, OY = 640, VX = (() => { const r = mulberry32(21), o: number[][] = []; for (let x = -9; x <= 9; x++) for (let y = -7; y <= 7; y++) for (let z = -6; z <= 7; z++) { const a = (x / 9.4) ** 2 + (y / 6.9) ** 2 + (z / (z > 0 ? 7.2 : 5)) ** 2, b = ((x + 6) / 4) ** 2 + (y / 4.6) ** 2 + ((z + 4.4) / 2.7) ** 2; const ins = (X: number, Y: number, Zz: number) => (X / 9.4) ** 2 + (Y / 6.9) ** 2 + (Zz / (Zz > 0 ? 7.2 : 5)) ** 2 < 1 || ((X + 6) / 4) ** 2 + (Y / 4.6) ** 2 + ((Zz + 4.4) / 2.7) ** 2 < 1; if (!(a < 1 || b < 1)) continue; if (Math.abs(y) < 0.5 && z > 3) continue; const g = Math.sin(x * 0.9 + 1.6 * Math.sin(z * 0.7 + y * 0.3)) * Math.sin(y * 0.95 + z * 0.55), sf = !(ins(x + 1, y, z) && ins(x, y + 1, z) && ins(x, y, z + 1)); if (!sf) continue; o.push([x, y, z, r(), r(), r(), a < 1 ? (Math.abs(g) < 0.24 ? 3 : g > 0 ? 0 : 1) : 2]); } return o.sort((p, q) => p[0] + p[1] + p[2] - q[0] - q[1] - q[2]); })(), KV = [['#ffc2ae', '#f58a72', '#d9664f'], ['#e6d2f5', '#bd9adb', '#9a75bf'], ['#c2e8de', '#84c4b4', '#62a392'], ['#b5546a', '#94405a', '#7a3049']];

const draw = (c: Ctx, t: number) => {
  BG(c, '#fbfaf8', '#eceaf0'); for (let i = -12; i < 13; i++) { L(c, [I(i * 90, -1300, -210), I(i * 90, 1300, -210)], '#d8d4e044', 2); L(c, [I(-1300, i * 90, -210), I(1300, i * 90, -210)], '#d8d4e044', 2); } const sh = I(0, 0, -210), o = os(t, 1, 0.5); E(c, sh[0], sh[1], 360, 170, 0, RG(c, sh[0], sh[1], 360, '#b8aec8aa', '#b8aec800')); const S0 = 34, it: {k: number; f: () => void}[] = []; for (const v of VX) { const e = sm(o * 1.9 - 0.9 * (v[3] * 0.6 + (v[2] + 6) / 32)), a = v[4] * TAU, rr = (1 - e) * (420 + v[5] * 640), ex = Math.cos(a + (1 - e) * 1.2) * rr, ey = Math.sin(a + (1 - e) * 1.2) * rr, ez = (1 - e) * (v[3] * 640 - 180), bz = Math.pow(Math.max(0, Math.cos(TAU * (t * 2 - v[0] / 26 - v[2] / 40))), 14) * e, s = S0 * mx(0.35 + 0.4 * v[5], 0.97, e), x = v[0] * S0 + ex + (S0 - s) / 2, y = v[1] * S0 + ey + (S0 - s) / 2, z = v[2] * S0 + ez, k = KV[v[6]]; const q = I(x, y, z); if (q[0] < -60 || q[0] > W + 60 || q[1] < -60 || q[1] > H + 80) continue; it.push({k: x + y + z * 1.0001, f: () => B(c, x, y, z, s, s, s, bz > 0.05 ? k.map((m) => M(m, '#ffffff', bz * 0.75)) : k)}); } it.sort((a, b) => a.k - b.k).forEach((q) => q.f());
};

export const Z0095VoxelCortex: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
