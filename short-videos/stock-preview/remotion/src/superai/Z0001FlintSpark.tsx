import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Dua batu api berlaga: batu bertembung, percikan jadi bintang. Teknik: linocut. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const os = (t: number, k = 1, ph = 0) => 0.5 - 0.5 * Math.cos(TAU * (k * t + ph));
const fr = (x: number) => ((x % 1) + 1) % 1;
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: number[][], f?: Paint, s?: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number, f?: Paint, s?: Paint, l = 2) => { c.beginPath(); c.roundRect(x, y, w, h, r); FS(c, f, s, l); };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.08) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };
const r0 = mulberry32(5);
const ROCK = A(13, (i) => { const a = (i / 13) * TAU, r = 205 + r0() * 75; return [Math.cos(a) * r * 1.15, Math.sin(a) * r * 0.8]; });
const SP = A(90, () => ({a: -Math.PI / 2 + (r0() - 0.5) * 2.5, v: 240 + r0() * 620, s: 5 + r0() * 15, d: r0() * 0.25, k: r0()}));
const ST = A(46, (i) => ({x: 90 + ((i * 397) % 1740), y: 50 + r0() * 430, s: 6 + r0() * 15, p: r0()}));
const star = (c: Ctx, x: number, y: number, s: number, f: string) => P(c, A(8, (i) => { const q = i % 2 ? s * 0.26 : s, a = (i / 8) * TAU; return [x + Math.cos(a) * q, y + Math.sin(a) * q]; }), f);

const draw = (c: Ctx, t: number) => {
  BG(c, '#15120f');
  for (let i = 0; i < 15; i++) { const r = 560 + i * 62; c.setLineDash([60 + (i * 37) % 90, 16 + (i * 13) % 22]); c.beginPath(); c.ellipse(960, 1010, r * 1.25, r, 0, Math.PI, TAU); c.strokeStyle = '#f2e6cf'; c.lineWidth = 3 + (i % 3) * 3; c.globalAlpha = 0.16 + i * 0.022; c.stroke(); }
  c.setLineDash([]); c.globalAlpha = 1;
  for (const s of ST) star(c, s.x, s.y, s.s * (0.55 + 0.6 * os(t, 2, s.p * 0.5 + 0.2)), '#f2e6cf');
  const gap = 150 * Math.abs(Math.sin(TAU * (t + 0.06))), u = fr(t * 2 + 0.12), hit = Math.exp(-u * 9) + Math.exp(-(1 - u) * 70);
  for (let i = 0; i < 26; i++) { const a = -Math.PI * (i + 0.5) / 26, q = 130 + 330 * hit * (i % 2 ? 1 : 0.68); L(c, [[960 + Math.cos(a) * 90, 690 + Math.sin(a) * 90], [960 + Math.cos(a) * q, 690 + Math.sin(a) * q]], '#ff8a2b', 9 * hit + 0.5); }
  R(c, 0, 905, W, 200, 0, '#f2e6cf');
  for (let i = 0; i < 70; i++) L(c, [[i * 29 - 20, 925 + (i * 17) % 130], [i * 29 + 60, 921 + (i * 17) % 130]], '#15120f', 5);
  for (const d of [-1, 1]) T(c, 960 + d * (262 + gap), 720 - gap * 0.35, d * (0.12 + gap * 0.0016), 1, () => {
    P(c, ROCK.map((p) => [p[0] * d, p[1]]), '#f2e6cf', '#15120f', 14);
    c.save(); c.beginPath(); ROCK.forEach((p) => c.lineTo(p[0] * d * 0.93, p[1] * 0.93)); c.clip();
    for (let i = 0; i < 22; i++) { const x = d * (270 - i * 23); L(c, [[x, -230 + i * 7], [x - d * (30 + i * 2), 40 + (i * 31) % 190]], '#15120f', 3 + i * 0.55); }
    P(c, [[-d * 300, -40], [-d * 70, -70], [-d * 120, 120], [-d * 300, 130]], '#ff8a2b'); c.restore();
  });
  for (const s of SP) { const q = cl((u - s.d * 0.3) / 0.9); if (q <= 0 || q >= 1) continue; const x = 960 + Math.cos(s.a) * s.v * q, y = 690 + Math.sin(s.a) * s.v * q * (1 - 0.25 * q) ; star(c, x, y, s.s * Math.sin(q * Math.PI) * 1.5, s.k < 0.55 ? '#ff8a2b' : '#f2e6cf'); }
  GR(c, 0.1);
};

export const Z0001FlintSpark: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
