import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Jambatan tali merentas dua tebing saraf: papan muncul satu demi satu. Teknik: papercut. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sm = (x: number) => { const u = Math.min(1, Math.max(0, x)); return u * u * (3 - 2 * u); };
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
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.08) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };

const draw = (c: Ctx, t: number) => {
  BG(c, '#ffe3c2', '#ffc9a0', '#f2a48a'); C(c, 960, 360, 190, '#fff2d8'); G(c, 960, 360, 430, '#fff2d8', 0.5); const lay = (p: number[][], k: string) => { P(c, p.map((q) => [q[0] + 8, q[1] - 10]), '#2a0f2022'); P(c, p, k); }; const mt = (y: number, s: number, k: string, a: number) => lay([[-20, H + 20], ...A(33, (i) => [i * 62 - 20, y - a * Math.abs(Math.sin(i * 0.37 + s)) - a * 0.35 * Math.abs(Math.sin(i * 0.9 + s * 2))]), [W + 40, H + 20]], k); mt(700, 1, '#e8a08a', 210); mt(790, 2.4, '#c97a7a', 200); mt(900, 4, '#a85f70', 170); const fog = (y: number, v: number, k: string) => { for (let i = 0; i < 6; i++) { const x = fr(i / 6 + t * v) * 2700 - 380; E(c, x, y + (i % 3) * 20, 300, 34, 0, k); } }; fog(760, 1, '#ffe9d833'); fog(880, -1, '#ffe9d83a');
  const clf = (d: number) => { const m = (x: number) => (d > 0 ? x : W - x); lay([[m(-40), 560], [m(200), 540], [m(420), 552], [m(520), 580], [m(500), 700], [m(540), 800], [m(470), 930], [m(520), 1100], [m(-40), 1100]], '#2f6f74'); lay([[m(-40), 600], [m(180), 590], [m(390), 600], [m(460), 640], [m(430), 780], [m(470), 880], [m(400), 1100], [m(-40), 1100]], '#245a62'); lay([[m(-40), 690], [m(160), 680], [m(330), 720], [m(300), 860], [m(350), 1100], [m(-40), 1100]], '#1a444e'); L(c, [[m(0), 548], [m(200), 532], [m(420), 546], [m(515), 576]], '#7fc0a0', 15); for (const [x, y, s] of [[90, 545, 1.2], [200, 536, 0.9], [290, 542, 1.05]]) { R(c, m(x) - 6 * s, y - 50 * s, 12 * s, 54 * s, 3, '#5a2f3a'); for (let i = 0; i < 3; i++) { const w = (62 - i * 15) * s, b = y - (34 + i * 42) * s; P(c, [[m(x) - w, b], [m(x) + 5 * wave(t, 1, x / 300), b - 76 * s], [m(x) + w, b]], ['#2f7f74', '#3f9484', '#57ab94'][i]); } } }; clf(1); clf(-1);
  const N = 26, xA = 500, xB = 1420, cat = (u: number, s: number, o: number) => [mx(xA, xB, u), 572 + o + s * 4 * u * (1 - u) + 5 * Math.sin(TAU * t * 2 + u * 6) * Math.sin(u * Math.PI)], up = fr(t + 0.2), bl = up < 0.62 ? sm(up / 0.62) * (N + 2) : up < 0.84 ? N + 2 : (N + 2) * (1 - sm((up - 0.84) / 0.16)); for (const x of [xA - 6, xB + 6]) { R(c, x - 13, 420, 26, 176, 5, '#5a2f3a'); R(c, x - 19, 412, 38, 16, 6, '#7a4450'); }
  L(c, A(50, (i) => cat(i / 49, 130, -140)), '#4a2430', 8); for (let i = 0; i < N; i++) { const u = (i + 0.5) / N, q = i % 2 ? N - 1 - (i - 1) / 2 : i / 2, v = cl(bl - Math.floor(q) * 1, 0, 1), ord = Math.min(i, N - 1 - i) * 2 + (i > N / 2 ? 1 : 0), e = cl(bl - ord); void v; if (e <= 0) continue; const p = cat(u, 130, 8), dr = (1 - sm(e)) * -130; L(c, [[p[0], p[1] + 2], cat(u, 130, -140)], `rgba(74,36,48,${e})`, 4); c.globalAlpha = Math.min(1, e * 2); T(c, p[0], p[1] + dr, Math.atan2(cat(u + 0.02, 130, 8)[1] - p[1], 18) + (1 - e) * 0.6, 1, () => { R(c, -16, -7, 32, 17, 3, '#8a4a3a'); R(c, -16, -9, 32, 11, 3, i % 2 ? '#e8b080' : '#d99a6a'); }); c.globalAlpha = 1; } L(c, A(50, (i) => cat(i / 49, 130, 15)), '#4a2430', 7); L(c, A(50, (i) => cat(i / 49, 130, -128)), '#6f3a48', 8);
  const full = sm((bl - N) / 2); for (let k = 0; k < 7; k++) { const u = fr(t * 3 + k / 7), p = cat(u, 130, -26); G(c, p[0], p[1], 70, '#fff3b0', full * Math.sin(u * Math.PI)); C(c, p[0], p[1], 8 * full * Math.sin(u * Math.PI), '#ffffff'); } fog(1020, 1, '#ffe9d866'); for (let i = 0; i < 5; i++) { const x = fr(t + i * 0.07) * 2300 - 190, y = 200 + i * 26, w = 13 * wave(t, 12, i * 0.2); Q(c, `M${x - 24} ${y - w}Q${x - 8} ${y - 5} ${x} ${y + 5}Q${x + 8} ${y - 5} ${x + 24} ${y - w}`, undefined, '#8a4a5a', 5); } GR(c, 0.1);
};

export const Z0083SynapseBridge: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
