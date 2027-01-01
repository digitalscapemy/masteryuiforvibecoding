import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Pengubah kuasa dengan garis medan: garis medan berdenyut antara gegelung. Teknik: line art. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const os = (t: number, k = 1, ph = 0) => 0.5 - 0.5 * Math.cos(TAU * (k * t + ph));
const fr = (x: number) => ((x % 1) + 1) % 1;
const M = (a: string, b: string, u: number) => { const v = Math.min(1, Math.max(0, u)), p = (s: string, i: number) => parseInt(s.slice(i, i + 2), 16); return '#' + [1, 3, 5].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * v).toString(16).padStart(2, '0')).join(''); };
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const E = (c: Ctx, x: number, y: number, a: number, b: number, k: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), k, 0, TAU); FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number, f?: Paint, s?: Paint, l = 2) => { c.beginPath(); c.roundRect(x, y, w, h, r); FS(c, f, s, l); };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.08) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };
const DP = (p: number[][], u: number) => { const d = p.slice(1).map((q, i) => Math.hypot(q[0] - p[i][0], q[1] - p[i][1])); let s = Math.min(1, Math.max(0, u)) * d.reduce((a, b) => a + b, 0); for (let i = 0; i < d.length; i++) { if (s <= d[i] || i === d.length - 1) { const k = d[i] ? Math.min(1, s / d[i]) : 0; return [p[i][0] + (p[i + 1][0] - p[i][0]) * k, p[i][1] + (p[i + 1][1] - p[i][1]) * k, Math.atan2(p[i + 1][1] - p[i][1], p[i + 1][0] - p[i][0])]; } s -= d[i]; } return [p[0][0], p[0][1], 0]; };

const draw = (c: Ctx, t: number) => {
  BG(c, '#f8f1e0', '#f0e5cc'); const X = 720, Y = 550, K = '#22304a'; for (let k = 0; k < 9; k++) { const g = Math.pow(os(t, 2, -k / 9), 2), rx = 430 + k * 50, ry = 320 + k * 34; c.globalAlpha = 0.15 + 0.7 * g * (1 - k / 11); for (const d of [-1, 1]) { c.beginPath(); c.ellipse(X + d * 30, Y, rx, ry, 0, d > 0 ? -1.2 : Math.PI - 1.2, d > 0 ? 1.2 : Math.PI + 1.2); c.strokeStyle = '#3f7ac8'; c.lineWidth = 3 + 3 * g; c.setLineDash([26, 16]); c.lineDashOffset = -t * 42 * 12 * (d > 0 ? 1 : -1); c.stroke(); } c.setLineDash([]); c.globalAlpha = 1; } const OW = 330, OH = 300, TH = 90; c.beginPath(); c.roundRect(X - OW, Y - OH, OW * 2, OH * 2, 14); c.roundRect(X - OW + TH, Y - OH + TH, (OW - TH) * 2, (OH - TH) * 2, 8); c.fillStyle = '#ffffff'; c.fill('evenodd'); c.strokeStyle = K; c.lineWidth = 9; c.stroke(); for (let k = 1; k < 5; k++) { const q = k * 18; c.beginPath(); c.roundRect(X - OW + q, Y - OH + q, (OW - q) * 2, (OH - q) * 2, 12); c.strokeStyle = '#22304a33'; c.lineWidth = 3; c.stroke(); } const fx = [[X - OW + 45, Y - OH + 45], [X + OW - 45, Y - OH + 45], [X + OW - 45, Y + OH - 45], [X - OW + 45, Y + OH - 45], [X - OW + 45, Y - OH + 45]]; for (let k = 0; k < 22; k++) { const m = DP(fx, fr(k / 22 + t * 2)); T(c, m[0], m[1], m[2], 1, () => L(c, [[-11, -10], [6, 0], [-11, 10]], '#3f7ac8', 6)); }
  const coil = (x: number, n: number, gpp: number, ww: number, d: number, k1: string, k2: string) => { const y0 = Y - ((n - 1) * gpp) / 2; for (let i = 0; i < n; i++) { const y = y0 + i * gpp, g = Math.pow(0.5 + 0.5 * Math.cos(TAU * (i / n - t * 4 * d)), 4), yy = 6; c.beginPath(); c.moveTo(x - ww, y - yy); c.bezierCurveTo(x - ww - 26, y + yy, x + ww + 26, y + yy + 16, x + ww, y - yy + 6); c.strokeStyle = K; c.lineWidth = gpp * 0.72 + 7; c.stroke(); c.strokeStyle = M(k1, k2, g); c.lineWidth = gpp * 0.72; c.stroke(); c.beginPath(); c.moveTo(x - ww, y - yy - gpp * 0.14); c.bezierCurveTo(x - ww - 26, y + yy - gpp * 0.14, x + ww + 26, y + yy + 16 - gpp * 0.14, x + ww, y - yy + 6 - gpp * 0.14); c.strokeStyle = '#ffffff88'; c.lineWidth = gpp * 0.14; c.stroke(); } const s = d > 0 ? -1 : 1, lead = [[x + s * ww, y0 - 4], [x + s * (ww + 120), y0 - 4], [x + s * (ww + 120), y0 - 180], [x + s * (ww + 120), 60]], lead2 = [[x + s * ww, y0 + (n - 1) * gpp], [x + s * (ww + 120), y0 + (n - 1) * gpp], [x + s * (ww + 120), 1020]]; for (const q of [lead, lead2]) { L(c, q, K, 19); L(c, q, k1, 11); } for (let k = 0; k < 4; k++) { const m = DP(lead, fr((d > 0 ? 1 - fr(k / 4 + t * 4) : k / 4 + t * 4))), m2 = DP(lead2, fr((d > 0 ? k / 4 + t * 4 : 1 - fr(k / 4 + t * 4)))); for (const q of [m, m2]) { C(c, q[0], q[1], 9, '#ffffff', K, 4); } } for (let j = 0; j < 4; j++) { const yy = 120 + j * 36; E(c, x + s * (ww + 120), yy, 46 - j * 2, 14, 0, '#ffffff', K, 6); } }; coil(X - OW + 45, 8, 44, 84, 1, '#d9803a', '#ffd8a0'); coil(X + OW - 45, 15, 23, 84, -1, '#3f7ac8', '#b8dcff'); R(c, X - 230, Y + OH + 14, 460, 24, 6, '#ffffff', K, 8); for (const d of [-1, 1]) R(c, X + d * 190 - 34, Y + OH + 36, 68, 30, 5, '#ffffff', K, 8); const gy = [[1500, 340, '#d9803a', 1], [1500, 720, '#3f7ac8', 2]] as const; for (const [x, y, k, a] of gy) { L(c, [[x - 120, y], [x + 330, y]], '#22304a55', 4); L(c, A(90, (i) => [x - 120 + i * 5, y - Math.sin((i / 89) * TAU * 2 - TAU * t * 4) * 56 * a * 0.8]), k, 9); } GR(c, 0.07);
};

export const Z0168FieldTransformer: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
