import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Bateri kaca diisi cahaya cair: cecair naik turun beralun, buih. Teknik: minimal kaca. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const mx = (a: number, b: number, u: number) => a + (b - a) * u;
const fr = (x: number) => ((x % 1) + 1) % 1;
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: number[][], f?: Paint, s?: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const E = (c: Ctx, x: number, y: number, a: number, b: number, k: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), k, 0, TAU); FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number, f?: Paint, s?: Paint, l = 2) => { c.beginPath(); c.roundRect(x, y, w, h, r); FS(c, f, s, l); };
const Q = (c: Ctx, d: string, f?: Paint, s?: Paint, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, Math.max(0.01, r)); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const G = (c: Ctx, x: number, y: number, r: number, k: string, a = 1) => { const h = (v: number) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0'); c.fillStyle = RG(c, x, y, r, k + h(a), k + h(a * 0.38), k + h(a * 0.1), k + '00'); c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.08) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };

const draw = (c: Ctx, t: number) => {
  BG(c, '#f4f6f4', '#e6eae6', '#d4dad6'); const X = 620, Y0 = 210, WW = 380, HH = 680; G(c, 620, 520, 900, '#ffffff', 0.9); c.fillStyle = LG(c, 0, 880, 0, H, '#dfe5e0', '#f4f6f4'); c.fillRect(0, 880, W, 200); const lv = 0.5 + 0.34 * wave(t, 1, 0.5), ly = Y0 + HH - 34 - lv * (HH - 90), gl = 0.4 + 0.6 * lv; for (const m of [1, 0.7, 0.4]) E(c, X + 40, 905, 420 * m, 50 * m, 0, `rgba(160,220,40,${0.16 * gl})`); E(c, X, 896, 210, 24, 0, '#3a4a3055'); R(c, X - 74, Y0 - 62, 148, 70, 16, LG(c, X - 74, 0, X + 74, 0, '#8f9893', '#f4f6f4', '#b8c0bb', '#6a736e'), '#5a635e', 3); const bp = () => { c.beginPath(); c.roundRect(X - WW / 2, Y0, WW, HH, 56); }; bp(); c.fillStyle = LG(c, X - WW / 2, 0, X + WW / 2, 0, '#c8d4cc99', '#ffffff66', '#ffffff99', '#b8c6bd99'); c.fill(); c.save(); c.beginPath(); c.roundRect(X - WW / 2 + 20, Y0 + 20, WW - 40, HH - 40, 40); c.clip(); const wv = (x: number, p: number, a: number) => a * Math.sin(x * 0.021 + TAU * t * 2 + p) + a * 0.5 * Math.sin(x * 0.037 - TAU * t * 3 + p * 2), su = (p: number, a: number, dy: number) => A(41, (i) => { const x = X - WW / 2 + i * (WW / 40); return [x, ly + dy + wv(x, p, a)]; }), bt = [[X + WW / 2, H], [X - WW / 2, H]]; P(c, [...su(2, 13, -14), ...bt], '#c8e85a99'); P(c, [...su(0, 15, 0), ...bt], LG(c, 0, ly, 0, Y0 + HH, '#d9f75a', '#a8e024', '#6ab81a')); L(c, su(0, 15, 0), '#f8ffd0', 7); for (let i = 0; i < 9; i++) { const x = X + Math.sin(i * 2.4) * 120, u = fr(t + i * 0.37); G(c, x + 30 * wave(t, 1, i * 0.1), mx(Y0 + HH, ly, u), 120, '#f4ffb0', 0.34 * Math.sin(u * Math.PI)); } for (let i = 0; i < 44; i++) { const u = fr(t * (2 + (i % 2)) + i * 0.618), x = X + ((i * 83) % 320) - 160 + 12 * Math.sin(u * 11 + i), y = mx(Y0 + HH - 20, ly + 10, u), r = (4 + (i % 5) * 3.2) * Math.min(1, Math.sin(u * Math.PI) * 2.5); if (r < 0.5) continue; C(c, x, y, r, '#ffffff44', '#ffffffcc', 2.5); C(c, x - r * 0.3, y - r * 0.35, r * 0.24, '#ffffff'); } c.restore(); for (let k = 1; k < 5; k++) { const y = Y0 + 20 + (k * (HH - 40)) / 5; L(c, [[X + WW / 2 - 66, y], [X + WW / 2 - 26, y]], '#ffffffcc', 5); } bp(); c.strokeStyle = '#8fa096'; c.lineWidth = 5; c.stroke(); c.beginPath(); c.roundRect(X - WW / 2 + 20, Y0 + 20, WW - 40, HH - 40, 40); c.strokeStyle = '#ffffffbb'; c.lineWidth = 4; c.stroke(); R(c, X - WW / 2 + 36, Y0 + 60, 26, HH - 190, 13, '#ffffffaa'); R(c, X - WW / 2 + 36, Y0 + HH - 104, 26, 40, 13, '#ffffff88'); R(c, X + WW / 2 - 40, Y0 + 90, 10, HH - 260, 5, '#ffffff66'); Q(c, `M${X + 26} ${Y0 + 190}L${X - 78} ${Y0 + 366}H${X - 6}L${X - 30} ${Y0 + 492}L${X + 80} ${Y0 + 306}H${X + 6}Z`, '#ffffffdd', '#7a9a3a', 5); G(c, X, Y0 + 340, 260, '#f8ffc8', 0.35 * gl); GR(c, 0.05);
};

export const Z0187LiquidBattery: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
