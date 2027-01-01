import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Bentuk kad dakwat bertindih bertukar warna. Teknik: risograph. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sn = (t: number, k = 1, ph = 0) => Math.sin(TAU * (k * t + ph));
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const al = (h: string, a: number) => `rgba(${hx(h).join(',')},${cl(a)})`;
const FS = (c: Ctx, f?: Paint | null, s?: Paint | null, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], f?: Paint | null, s?: Paint | null, l = 2) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); FS(c, f, s, l); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
const CP = (c: Ctx, path: () => void, f: () => void) => { c.save(); c.beginPath(); path(); c.clip(); f(); c.restore(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };
const TX = (c: Ctx, x: number, y: number, ws: number[], k: string, h = 10, gap = 22) => ws.forEach((w, i) => R(c, x, y + i * gap, w, h, h / 2, k));
const HT = (c: Ctx, x: number, y: number, w: number, h: number, s: number, k: Paint, g: (u: number, v: number) => number) => { c.beginPath(); for (let j = 0; j * s * 0.866 < h; j++) for (let i = 0; i * s < w; i++) { const a = x + i * s + (j % 2 ? s / 2 : 0), b = y + j * s * 0.866, r = g((a - x) / w, (b - y) / h) * s * 0.56; if (r > 0.4) { c.moveTo(a + r, b); c.arc(a, b, r, 0, TAU); } } c.fillStyle = k; c.fill(); };

const IN = ['#2f6fe0', '#ff5f8f', '#ffd23f'];
const draw = (c: Ctx, t: number) => {
  BG(c, '#f7f1e3'); const s = [[560, 560, 430, 560, 0, 0], [860, 480, 520, 400, 1, 0.33], [1120, 640, 400, 500, 2, 0.66]].map((q) => ({x: q[0] + 190 * sn(t, 1, q[5]), y: q[1] + 90 * sn(t, 1, q[5] + 0.3), w: q[2], h: q[3], k: q[4], a: 0.16 * sn(t, 1, q[5] + 0.15)})), pth = (q: (typeof s)[0], dx = 0) => { const ca = Math.cos(q.a), sa = Math.sin(q.a); [[-q.w / 2, -q.h / 2], [q.w / 2, -q.h / 2], [q.w / 2, q.h / 2], [-q.w / 2, q.h / 2]].forEach((v, i) => { const x = q.x + dx + v[0] * ca - v[1] * sa, y = q.y + v[0] * sa + v[1] * ca; i ? c.lineTo(x, y) : c.moveTo(x, y); }); c.closePath(); }; const mul = (a: string, b: string) => { const p = hx(a), q = hx(b); return '#' + p.map((v, i) => Math.round((v * q[i]) / 255).toString(16).padStart(2, '0')).join(''); };
  const det = (q: (typeof s)[0], k: string) => T(c, q.x, q.y, q.a, 1, () => { const w = q.w, h = q.h; if (q.k === 0) { C(c, 0, -h * 0.17, w * 0.27, k); TX(c, -w * 0.36, h * 0.18, [w * 0.72, w * 0.5, w * 0.6], k, 20, 44); } else if (q.k === 1) { A(3, (i) => R(c, -w * 0.42, -h * 0.36 + i * h * 0.26, w * 0.2, h * 0.19, 0, k)); A(3, (i) => TX(c, -w * 0.14, -h * 0.32 + i * h * 0.26, [w * 0.5, w * 0.32], k, 16, 34)); } else { A(5, (i) => R(c, -w * 0.38 + i * w * 0.16, h * 0.34 - h * [0.3, 0.5, 0.38, 0.62, 0.44][i], w * 0.11, h * [0.3, 0.5, 0.38, 0.62, 0.44][i], 0, k)); } });
  s.forEach((q) => { c.beginPath(); pth(q, 0); c.fillStyle = IN[q.k]; c.fill(); }); const pr = (a: number, b: number) => CP(c, () => pth(s[a]), () => { c.beginPath(); pth(s[b]); c.fillStyle = mul(IN[a], IN[b]); c.fill(); }); pr(0, 1); pr(1, 2); pr(0, 2); CP(c, () => pth(s[0]), () => CP(c, () => pth(s[1]), () => { c.beginPath(); pth(s[2]); c.fillStyle = mul(mul(IN[0], IN[1]), IN[2]); c.fill(); })); s.forEach((q) => det(q, al('#f7f1e3', 0.94)));
  HT(c, 1500, 0, 420, 420, 17, IN[1], (u, v) => cl(u * 0.8 - v * 0.6, 0, 0.8)); HT(c, 0, 760, 420, 320, 17, IN[0], (u, v) => cl(v * 0.8 - u * 0.7, 0, 0.8)); for (let i = 0; i < 260; i++) { const x = (i * 739) % 1920, y = (i * 431) % 1080; C(c, x, y, 1 + (i % 3), al('#f7f1e3', 0.55)); } GR(c, 0.18);
};

export const U0094OverprintCards: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
