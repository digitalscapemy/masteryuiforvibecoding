import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W} from '../lib';

/** Lengan robot memindahkan wafer dari kotak: lengan memanjang, pusing, letak. Teknik: flat mekanikal. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sm = (x: number) => { const u = Math.min(1, Math.max(0, x)); return u * u * (3 - 2 * u); };
const mx = (a: number, b: number, u: number) => a + (b - a) * u;
const fr = (x: number) => ((x % 1) + 1) % 1;
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const E = (c: Ctx, x: number, y: number, a: number, b: number, k: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), k, 0, TAU); FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number, f?: Paint, s?: Paint, l = 2) => { c.beginPath(); c.roundRect(x, y, w, h, r); FS(c, f, s, l); };
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, Math.max(0.01, r)); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const G = (c: Ctx, x: number, y: number, r: number, k: string, a = 1) => { const h = (v: number) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0'); c.fillStyle = RG(c, x, y, r, k + h(a), k + h(a * 0.38), k + h(a * 0.1), k + '00'); c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };

const draw = (c: Ctx, t: number) => {
  BG(c, '#eaf2f8', '#d8e6f1'); for (let i = 0; i < 9; i++) { R(c, i * 240 - 40, 0, 210, 74, 6, '#ffffff'); R(c, i * 240 - 20, 14, 170, 44, 5, '#ffe9a0'); G(c, i * 240 + 65, 90, 260, '#ffe9a0', 0.3); } R(c, 0, 920, W, 200, 0, '#b9cbdb'); for (let i = 0; i < 24; i++) for (let j = 0; j < 2; j++) R(c, i * 84 + (j % 2) * 42, 944 + j * 58, 44, 26, 13, '#a5bacd'); const K = '#1f3a5a'; R(c, 120, 800, 330, 120, 10, '#3f78b8', K, 7); R(c, 150, 372, 270, 428, 16, '#cfe3f4', K, 7); R(c, 170, 390, 230, 392, 8, '#8fb8dc'); R(c, 1480, 800, 330, 120, 10, '#3f78b8', K, 7); R(c, 1560, 742, 170, 58, 6, '#8fa6bd', K, 6);
  const s = fr(t) * 4, k = Math.floor(s), f = s - k, w = (x: number, y: number, r = 104) => { E(c, x, y + 5, r, 11, 0, '#3a2f6a'); E(c, x, y, r, 11, 0, LG(c, x - r, 0, x + r, 0, '#b8a4f0', '#f0e8ff', '#8fc8f0', '#c8b4f8'), '#3a2f6a', 3); }; const SL = [0, 1, 2, 3].map((i) => 450 + i * 84); for (let i = 0; i < 4; i++) { L(c, [[172, SL[i] + 15], [214, SL[i] + 15]], K, 6); L(c, [[356, SL[i] + 15], [398, SL[i] + 15]], K, 6); } const pick = 0.2, mvv = sm((f - 0.24) / 0.3), plc = 0.58, bk = sm((f - 0.68) / 0.28), ps = f < 0.24 ? sm(f / 0.18) : 1; SL.forEach((y, i) => { const gone = i === k && f > pick ? 1 : 0, back = i < k || (i === k && gone) ? 1 : 0; if (!back) w(285, y); else { const re = sm((s - i - 1.25) * 3); if (re > 0) { c.globalAlpha = re; w(285, y); c.globalAlpha = 1; } } });
  const sy = SL[k], hx = f < 0.24 ? mx(560, 300, ps) : f < 0.68 ? mx(300, 1645, mvv) : mx(1645, 560, bk), hy = (f < 0.24 ? sy + 13 : f < 0.68 ? mx(sy + 13, 728, sm((f - 0.34) / 0.24)) - 60 * Math.sin(mvv * Math.PI) : mx(728, SL[(k + 1) % 4] + 13, bk)) - (f > 0.16 && f < 0.34 ? 9 : 0) * 1; const bx = 960, by = 860, dr = hx > 960 ? 1 : -1, ht = [hx - dr * 190 * Math.min(1, Math.abs(hx - 960) / 260), hy]; if (f > plc) { c.globalAlpha = 1 - sm((f - 0.9) * 10); w(1645, 734); const sc = fr(f * 6); L(c, [[1545 + sc * 200, 560], [1545 + sc * 200, 728]], '#ff5a4a55', 24); L(c, [[1545 + sc * 200, 560], [1545 + sc * 200, 728]], '#ff5a4a', 5); c.globalAlpha = 1; } R(c, 1530, 500, 230, 64, 12, '#ffd04a', K, 7); R(c, 1725, 520, 24, 300, 6, '#8fa6bd', K, 6);
  R(c, bx - 120, by + 20, 240, 50, 10, K); R(c, bx - 74, by - 110, 148, 140, 14, '#3f78b8', K, 7); const a1 = [bx, by - 110], d = Math.min(660, Math.hypot(ht[0] - a1[0], ht[1] - a1[1])), L1 = 350, L2 = 350, q = Math.acos(cl((d / 2) / L1, -1, 1)), b = Math.atan2(ht[1] - a1[1], ht[0] - a1[0]) - q * dr, el = [a1[0] + Math.cos(b) * L1, a1[1] + Math.sin(b) * L1]; void L2; for (const [p0, p1, kk] of [[a1, el, '#ffd04a'], [el, ht, '#ffffff']] as const) { L(c, [p0, p1], K, 62); L(c, [p0, p1], kk, 48); L(c, [[p0[0], p0[1] - 12], [p1[0], p1[1] - 12]], '#ffffff88', 8); } for (const p of [a1, el]) { C(c, p[0], p[1], 42, '#3f78b8', K, 7); C(c, p[0], p[1], 15, '#ffffff'); } C(c, ht[0], ht[1], 27, '#3f78b8', K, 7); R(c, Math.min(ht[0], hx + dr * 70), hy - 6, Math.abs(hx + dr * 70 - ht[0]), 13, 5, '#5a7088', K, 4); if (f > pick && f < plc) w(hx, hy - 12);
};

export const Z0123WaferHandler: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
