import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Palam pencucuh dalam lukisan teknikal: arka menyala, garis dimensi dilukis. Teknik: blueprint. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const sm = (x: number) => { const u = Math.min(1, Math.max(0, x)); return u * u * (3 - 2 * u); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: number[][], f?: Paint, s?: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number, f?: Paint, s?: Paint, l = 2) => { c.beginPath(); c.roundRect(x, y, w, h, r); FS(c, f, s, l); };
const Q = (c: Ctx, d: string, f?: Paint, s?: Paint, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, Math.max(0.01, r)); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const G = (c: Ctx, x: number, y: number, r: number, k: string, a = 1) => { const h = (v: number) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0'); c.fillStyle = RG(c, x, y, r, k + h(a), k + h(a * 0.38), k + h(a * 0.1), k + '00'); c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };

const draw = (c: Ctx, t: number) => {
  BG(c, '#14489a', '#0e3a84'); for (let i = 0; i <= 96; i++) L(c, [[i * 20, 0], [i * 20, H]], i % 5 ? '#ffffff0c' : '#ffffff20', i % 5 ? 1 : 1.6); for (let i = 0; i <= 54; i++) L(c, [[0, i * 20], [W, i * 20]], i % 5 ? '#ffffff0c' : '#ffffff20', i % 5 ? 1 : 1.6);
  const w = '#eaf3ff', Y = 560, pr = (p: number) => sm((fr(t) - p) / 0.12) * (1 - sm((fr(t) - 0.9) / 0.07)); c.fillStyle = '#eaf3ff12';
  const top = [[170, 30], [220, 30], [220, 44], [250, 44], [250, 26], [285, 26], [285, 62], [330, 72], [350, 62], [370, 74], [390, 64], [410, 76], [430, 66], [450, 78], [470, 68], [590, 86], [610, 86], [610, 150], [770, 150], [770, 108], [830, 108], [830, 92], [1040, 92]];
  const full = [...top.map((p) => [p[0], Y - p[1]]), ...[...top].reverse().map((p) => [p[0], Y + p[1]])]; P(c, full, '#eaf3ff14', w, 5);
  for (let i = 0; i < 27; i++) { const x = 838 + i * 7.5; L(c, [[x, Y - 92], [x + 7, Y - 104], [x + 7, Y - 104]], w, 2); L(c, [[x, Y + 92], [x + 7, Y + 104]], w, 2); L(c, [[x, Y - 92], [x + 6, Y + 92]], '#eaf3ff55', 1.5); }
  L(c, [[610, Y - 50], [770, Y - 50]], w, 3); L(c, [[610, Y + 50], [770, Y + 50]], w, 3);
  P(c, [[250, Y - 12], [1090, Y - 12], [1090, Y + 12], [250, Y + 12]], '#ffd24a33', '#ffe38a', 3); P(c, [[700, Y - 46], [1060, Y - 30], [1060, Y + 30], [700, Y + 46]], undefined, w, 2.5); for (let i = 0; i < 24; i++) { const x = 706 + i * 15; L(c, [[x, Y - 42], [x + 12, Y - 16]], '#eaf3ff66', 1.6); L(c, [[x, Y + 42], [x + 12, Y + 16]], '#eaf3ff66', 1.6); }
  Q(c, `M1040 ${Y - 92}H1110C1160 ${Y - 92} 1172 ${Y - 80} 1172 ${Y - 50}V${Y + 16}H1146V${Y - 44}C1146 ${Y - 62} 1136 ${Y - 66} 1110 ${Y - 66}H1040Z`, '#eaf3ff1c', w, 4);
  c.setLineDash([26, 10, 6, 10]); c.lineDashOffset = -t * 52 * 6; L(c, [[110, Y], [1290, Y]], '#ffffff99', 2); c.setLineDash([]); c.lineDashOffset = 0;
  const s = Math.floor(fr(t) * 75), r = mulberry32(s + 40), f = 0.45 + 0.55 * r(), fire = 0.5 + 0.5 * Math.cos(TAU * t * 5); if (fire > 0.28) { G(c, 1118, Y, 210 * f, '#8fd0ff', 0.9); for (let k = 0; k < 4; k++) L(c, A(7, (i) => [1092 + i * 9, Y + (i % 6 ? (r() - 0.5) * (26 + k * 22) : 0)]), k ? '#ffe38a' : '#ffffff', k ? 2.5 : 5); } C(c, 1118, Y, 130, undefined, '#ffe38a', 3); L(c, [[1210, Y - 92], [1290, 300]], '#ffe38a', 3);
  C(c, 1480, 300, 190, '#0c3274', '#ffe38a', 4); c.save(); c.beginPath(); c.arc(1480, 300, 187, 0, TAU); c.clip(); P(c, [[1280, 250], [1400, 250], [1400, 350], [1280, 350]], '#ffd24a33', '#ffe38a', 4); P(c, [[1560, 90], [1620, 90], [1620, 380], [1560, 380]], '#eaf3ff22', w, 4); if (fire > 0.28) { G(c, 1480, 300, 180, '#8fd0ff', f); for (let k = 0; k < 5; k++) L(c, A(10, (i) => [1400 + i * 17.8, 300 + (i % 9 ? (r() - 0.5) * (50 + k * 26) : 0)]), k ? '#ffe38a' : '#ffffff', k ? 3 : 7); } c.restore();
  const dim = (x0: number, x1: number, y: number, p: number) => { const q = pr(p), m = (x0 + x1) / 2, h = ((x1 - x0) / 2) * q; if (q < 0.02) return; L(c, [[x0, y - 34 * q - (y > Y ? 0 : -34 * q)], [x0, y + 14]], w, 2); L(c, [[x1, y - 34 * q], [x1, y + 14]], w, 2); L(c, [[m - h, y], [m + h, y]], w, 2.5); if (q > 0.9) for (const [x, d] of [[x0, 1], [x1, -1]]) P(c, [[x, y], [x + d * 22, y - 7], [x + d * 22, y + 7]], w); R(c, m - 30 * q, y - 14, 60 * q, 9, 3, '#ffe38a'); };
  dim(170, 610, 790, 0.06); dim(610, 830, 790, 0.14); dim(830, 1040, 790, 0.22); dim(170, 1172, 880, 0.32);
  const q = pr(0.4); C(c, 690, Y, 210 * q, undefined, '#ffffff33', 2); for (let i = 0; i < 6; i++) { const a = i * 1.047 + 0.52; L(c, [[1480 + Math.cos(a) * 110, 790 + Math.sin(a) * 110], [1480 + Math.cos(a + 1.047) * 110, 790 + Math.sin(a + 1.047) * 110]], w, 4); } for (const z of [92, 60, 26]) C(c, 1480, 790, z, undefined, w, 2.5); T(c, 1480, 790, TAU * t, 1, () => L(c, [[-136, 0], [136, 0]], '#ffe38a88', 2)); T(c, 1480, 790, TAU * t + Math.PI / 2, 1, () => L(c, [[-136, 0], [136, 0]], '#ffe38a88', 2)); R(c, 26, 26, W - 52, H - 52, 2, undefined, '#ffffff77', 3);
};

export const Z0026SparkPlugPlan: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
