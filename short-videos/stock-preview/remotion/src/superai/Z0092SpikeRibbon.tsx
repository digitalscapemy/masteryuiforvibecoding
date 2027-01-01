import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W} from '../lib';

/** Potensi tindakan sebagai reben berkilat: puncak reben bergerak. Teknik: reben 3D. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const M = (a: string, b: string, u: number) => { const v = Math.min(1, Math.max(0, u)), p = (s: string, i: number) => parseInt(s.slice(i, i + 2), 16); return '#' + [1, 3, 5].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * v).toString(16).padStart(2, '0')).join(''); };
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: number[][], f?: Paint, s?: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, Math.max(0.01, r)); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const G = (c: Ctx, x: number, y: number, r: number, k: string, a = 1) => { const h = (v: number) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0'); c.fillStyle = RG(c, x, y, r, k + h(a), k + h(a * 0.38), k + h(a * 0.1), k + '00'); c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };

const draw = (c: Ctx, t: number) => {
  BG(c, '#fbf1f4', '#f1e2ea', '#e2ccd8'); G(c, 500, 150, 1100, '#ffffff', 0.9); const SPW = (x: number) => { const q = x; return Math.exp(-(((q - 0.0) / 0.055) ** 2)) * 1 - 0.34 * Math.exp(-(((q - 0.13) / 0.06) ** 2)) + 0.07 * Math.exp(-(((q + 0.12) / 0.05) ** 2)); }; const N = 420; for (const b of [[700, 0.5, 0.62, 0.35, 2], [620, 0, 1, 1, 1]] as const) { const [Y, ph, sc, al, v] = b; c.globalAlpha = al; const sp = (u: number) => { let h = 0; for (let k = -1; k < 3; k++) h += SPW((u * 1.3 - 0.15 - ((t * v + ph) % 1) * 0.65 - k * 0.65)); return h; }; const pt = A(N + 1, (i) => { const u = i / N, x = -140 + u * 2200, h = sp(u), tw = 0.55 + 0.35 * Math.sin(u * 5 - TAU * t) + h * 0.5; return {x, y: Y - h * 400 * sc + 16 * Math.sin(u * 7 - TAU * t), w: (44 + 24 * Math.cos(tw)) * sc, sk: 74 * sc * Math.sin(tw), h}; }); P(c, [...pt.map((p) => [p.x, p.y + 190 * sc + p.h * 160 * sc]), ...pt.slice().reverse().map((p) => [p.x, p.y + 230 * sc + p.h * 200 * sc])], '#b88aa01c');
  const E1 = pt.map((p) => [p.x - p.sk * 0.5, p.y - p.w]), E2 = pt.map((p) => [p.x + p.sk * 0.5, p.y + p.w]); for (let i = 0; i < N; i++) { const dx = E1[i + 1][0] - E1[i][0] + E2[i + 1][0] - E2[i][0], dy = E1[i + 1][1] - E1[i][1] + E2[i + 1][1] - E2[i][1], a = Math.atan2(dy, dx), l = 0.5 + 0.5 * Math.cos(a * 2.1 + 0.6), gs = Math.pow(0.5 + 0.5 * Math.cos(a * 3 - 1.1), 10), k = M(M('#b8336a', '#ff9fc4', l), '#ffffff', gs * 0.85), q = [E1[i], E1[i + 1], E2[i + 1], E2[i]]; const lg = LG(c, E1[i][0], E1[i][1], E2[i][0], E2[i][1], M(k, '#ffffff', 0.5), k, M(k, '#7a1c46', 0.35), M(k, '#ffd6e6', 0.3)); P(c, q, lg, lg, 1.6); } L(c, E1, '#ffffff', 5 * sc); L(c, E2, '#d8d2dc', 9 * sc); L(c, E2.map((p) => [p[0], p[1] - 2]), '#ffffff', 3 * sc); } c.globalAlpha = 1; for (let i = 0; i < 12; i++) { const u = fr(t + i * 0.618), x = 120 + (i * 331) % 1700; C(c, x, 980 - u * 820, (7 + (i % 4) * 5) * Math.sin(u * Math.PI), RG(c, x - 4, 975 - u * 820, 22, '#ffffff', '#f4b8d0', '#c98aa8')); }
};

export const Z0092SpikeRibbon: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
