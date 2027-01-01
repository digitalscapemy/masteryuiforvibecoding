import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W} from '../lib';

/** Lengkung naga kertas melipat diri: lipatan membuka dan menutup berperingkat. Teknik: fraktal generatif. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const sm = (x: number) => { const u = Math.min(1, Math.max(0, x)); return u * u * (3 - 2 * u); };
const os = (t: number, k = 1, ph = 0) => 0.5 - 0.5 * Math.cos(TAU * (k * t + ph));
const M = (a: string, b: string, u: number) => { const v = Math.min(1, Math.max(0, u)), p = (s: string, i: number) => parseInt(s.slice(i, i + 2), 16); return '#' + [1, 3, 5].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * v).toString(16).padStart(2, '0')).join(''); };
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const ND = 12, TN = A((1 << ND) - 1, (i) => { let n = i + 1; while (!(n & 1)) n >>= 1; return (n >> 1) & 1 ? -1 : 1; }), LVL = A((1 << ND) - 1, (i) => { let n = i + 1, l = 0; while (!(n & 1)) { n >>= 1; l++; } return l; });

const draw = (c: Ctx, t: number) => {
  BG(c, '#0c1f3a', '#10294a'); for (let i = 0; i < 40; i++) for (let j = 0; j < 23; j++) C(c, 24 + i * 49, 20 + j * 49, 2, '#3a6a8a55');
  const o = os(t), an = A(ND, (l) => (Math.PI / 2) * sm(o * 1.9 - (ND - 1 - l) * 0.075)); let x = 0, y = 0, a = 0; const p = [[0, 0]]; let x0 = 0, x1 = 0, y0 = 0, y1 = 0; for (let i = 0; i < 1 << ND; i++) { x += Math.cos(a); y += Math.sin(a); p.push([x, y]); x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); if (i < TN.length) a += TN[i] * an[LVL[i]]; }
  const dx = p[p.length - 1][0], dy = p[p.length - 1][1], ro = -Math.atan2(dy, dx) + 0.0, q = p.map((z) => [z[0] * Math.cos(ro) - z[1] * Math.sin(ro), z[0] * Math.sin(ro) + z[1] * Math.cos(ro)]); let a0 = 1e9, a1 = -1e9, b0 = 1e9, b1 = -1e9; for (const z of q) { a0 = Math.min(a0, z[0]); a1 = Math.max(a1, z[0]); b0 = Math.min(b0, z[1]); b1 = Math.max(b1, z[1]); } const s = Math.min(1560 / (a1 - a0), 800 / (b1 - b0 + 0.01)), cx = (a0 + a1) / 2, cy = (b0 + b1) / 2, m = q.map((z) => [960 + (z[0] - cx) * s, 560 + (z[1] - cy) * s]); void dx; void x0; void x1; void y0; void y1;
  const w = Math.max(3.5, Math.min(16, s * 0.42)); L(c, m.map((z) => [z[0] + 5, z[1] + 9]), '#050d1c88', w); const seg = 64, n = m.length - 1; for (let i = 0; i < seg; i++) { const u = i / (seg - 1), e = m.slice(Math.floor((i * n) / seg), Math.floor(((i + 1) * n) / seg) + 1); L(c, e, M(M('#1fb5a8', '#c8f04a', u), '#ffffff', 0.9 * Math.pow(Math.max(0, Math.cos(TAU * (t * 2 - u))), 24)), w); }
  for (const e of [m[0], m[n]]) { C(c, e[0], e[1], 17, '#0c1f3a', '#ffffff', 6); C(c, e[0], e[1], 7, '#ff6a4a'); }
};

export const Z0053DragonCurve: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
