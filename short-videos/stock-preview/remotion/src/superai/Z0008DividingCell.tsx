import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Satu sel membelah jadi dua: membran menggenting dan berpisah. Teknik: mikroskop pendarfluor. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const sm = (x: number) => { const u = Math.min(1, Math.max(0, x)); return u * u * (3 - 2 * u); };
const mx = (a: number, b: number, u: number) => a + (b - a) * u;
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: number[][], f?: Paint, s?: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number, f?: Paint, s?: Paint, l = 2) => { c.beginPath(); c.roundRect(x, y, w, h, r); FS(c, f, s, l); };
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, Math.max(0.01, r)); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const G = (c: Ctx, x: number, y: number, r: number, k: string, a = 1) => { const h = (v: number) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0'); c.fillStyle = RG(c, x, y, r, k + h(a), k + h(a * 0.38), k + h(a * 0.1), k + '00'); c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
const r5 = mulberry32(52), DT = A(60, () => [r5() * TAU, Math.sqrt(r5()) * 0.86, r5(), 2 + r5() * 5]), BO = A(40, () => [r5() * W, r5() * H, 20 + r5() * 90, r5()]);

const draw = (c: Ctx, t: number) => {
  BG(c, '#07060f'); G(c, 960, 540, 1000, '#241048', 0.9);
  for (const b of BO) C(c, b[0] + 14 * wave(t, 1, b[3]), b[1] + 14 * wave(t, 1, b[3] + 0.25), b[2], b[3] > 0.5 ? '#38d07a10' : '#a24dff14');
  const u = t, b = 250, a = b * 2 * sm(u * 1.02) * 1.0, z = Math.pow(4, sm((u - 0.32) / 0.68)), cam = a * sm((u - 0.3) / 0.7);
  const tx = (x: number, y: number) => [960 + (x - cam) * z, 540 + y * z], cir = sm((u - 0.72) / 0.28);
  const lobes: number[][][] = [];
  if (a < b * 0.999) lobes.push(A(200, (i) => { const h = (i / 200) * TAU, r = Math.sqrt(a * a * Math.cos(2 * h) + Math.sqrt(Math.max(0, b ** 4 - a ** 4 * Math.sin(2 * h) ** 2))); return [Math.cos(h) * r, Math.sin(h) * r]; }));
  else for (const s of [1, -1]) { const m = 0.5 * Math.asin(Math.min(1, (b * b) / (a * a))), q: number[][] = []; for (const o of [1, -1]) for (let i = 0; i <= 60; i++) { const h = m * Math.sin(((i / 60) * 2 - 1) * Math.PI / 2) * o, k = Math.sqrt(Math.max(0, b ** 4 - a ** 4 * Math.sin(2 * h) ** 2)), r = Math.sqrt(Math.max(0, a * a * Math.cos(2 * h) + o * k)); q.push([s * r * Math.cos(h), r * Math.sin(h)]); } const R0 = b / 4; lobes.push(q.map((p) => { const d = Math.atan2(p[1], p[0] - s * a); return [mx(p[0], s * a + Math.cos(d) * R0, cir), mx(p[1], Math.sin(d) * R0, cir)]; })); }
  for (const l of lobes) { const p = l.map((q) => tx(q[0], q[1])); const mx0 = l.length === 200 ? 0 : l[0][0] > 0 ? a : -a, o = tx(mx0, 0), rad = l.length === 200 ? (b + a * 0.5) * z : (b * b / (2 * a)) * z; G(c, o[0], o[1], rad * 1.7, '#2fe08a', 0.3); P(c, p, RG(c, o[0], o[1], rad * 1.15, '#0c3a2a', '#115a3c', '#2fd685'), '#b8ffd6', 7); P(c, p, undefined, '#4dffaa44', 22); }
  const aa = Math.sqrt(a * a + b * b), bb = Math.sqrt(Math.max(0, a * a - b * b)), e0 = mx(a < b ? b * mx(1, 0.707, sm(a / b)) : (aa - bb) / 2, b / 4, cir), sp = mx(a < b ? aa - e0 : (aa + bb) / 2, a, cir);
  c.save(); c.beginPath(); lobes.forEach((l) => l.forEach((q, i) => { const p = tx(q[0], q[1]); i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]); })); c.clip();
  for (const s of a > 0 ? [1, -1] : [1]) { const o = tx(s * sp, 0), R1 = 0.36 * e0 * z; G(c, o[0], o[1], R1 * 1.8, '#c04dff', 0.5); C(c, o[0], o[1], R1, RG(c, o[0], o[1], R1, '#ffd0ff', '#c45cff', '#5a1e9c'), '#f0b8ff', 3);
    for (let i = 0; i < 12; i++) { const h = i * 2.4, d = R1 * 0.75 * Math.sqrt(((i * 5) % 12) / 12); T(c, o[0] + Math.cos(h) * d, o[1] + Math.sin(h) * d, h + 0, R1 / 90, () => { R(c, -11, -3, 22, 6, 3, '#fff2ff'); }); } 
    for (const d of DT) { const e = e0 * z * 0.92, q = 0.46 + d[1] * 0.56; C(c, o[0] + Math.cos(d[0]) * e * q, o[1] + Math.sin(d[0]) * e * q, d[3] * (e / 230), d[2] > 0.6 ? '#ffe27acc' : '#9dffcfaa'); } }
  c.restore();
  const v = c.createRadialGradient(960, 540, 460, 960, 540, 1120); v.addColorStop(0, '#00000000'); v.addColorStop(1, '#000000dd'); c.fillStyle = v; c.fillRect(0, 0, W, H);
};

export const Z0008DividingCell: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
