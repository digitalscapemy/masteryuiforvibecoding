import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Telefon diangkat ke langit, buruj haiwan menyala dalam skrin. Teknik: lukisan malam. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
type Pt = number[];
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const os = (t: number, k = 1, ph = 0) => 0.5 - 0.5 * Math.cos(TAU * (k * t + ph));
const sn = (t: number, k = 1, ph = 0) => Math.sin(TAU * (k * t + ph));
const sm = (x: number, a = 0, b = 1) => { const u = cl((x - a) / (b - a)); return u * u * (3 - 2 * u); };
const lp = (a: number, b: number, u: number) => a + (b - a) * u;
const kf = (t: number, k: number[][]) => { let q = fr(t), i = -1; k.forEach((v, j) => { if (v[0] <= q) i = j; }); if (i < 0) { i = k.length - 1; q += 1; } const e = i === k.length - 1, b = k[e ? 0 : i + 1]; return lp(k[i][1], b[1], sm(q, k[i][0], b[0] + (e ? 1 : 0))); };
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const al = (h: string, a: number) => `rgba(${hx(h).join(',')},${cl(a)})`;
const FS = (c: Ctx, f?: Paint | null, s?: Paint | null, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: Pt[], f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: Pt[], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], f?: Paint | null, s?: Paint | null, l = 2) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); FS(c, f, s, l); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const EL = (c: Ctx, x: number, y: number, a: number, b: number, f?: Paint | null, s?: Paint | null, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), rot, 0, TAU); FS(c, f, s, w); };
const AR = (c: Ctx, x: number, y: number, r: number, a0: number, a1: number, s: Paint, w: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a0, a1); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const PA = (c: Ctx, d: string, f?: Paint | null, s?: Paint | null, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => ks(c.createRadialGradient(x, y, 0, x, y, r), k);
const GL = (c: Ctx, x: number, y: number, r: number, h: string, a = 0.5) => { c.fillStyle = RG(c, x, y, r, al(h, a), al(h, a * 0.35), al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
const OP = (c: Ctx, a: number, f: () => void) => { if (a <= 0.003) return; const o = c.globalAlpha; c.globalAlpha = o * cl(a); f(); c.globalAlpha = o; };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };
const ST = (x: number, y: number, r: number, n = 5, q = 0.45, rot = -Math.PI / 2) => A(n * 2, (i) => { const a = rot + (i * Math.PI) / n, k = i % 2 ? r * q : r; return [x + Math.cos(a) * k, y + Math.sin(a) * k]; });

const r0 = mulberry32(27), SS = A(420, () => [r0() * TAU, 60 + Math.sqrt(r0()) * 1500, 0.8 + r0() * 2.6, r0()]), CB: {p: Pt[]; e: number[][]; o: string}[] = [{p: [[-120, -10], [-70, -60], [0, -66], [70, -44], [120, 0], [150, 34], [88, 62], [60, 116], [0, 46], [-60, 62], [-76, 120], [-150, -44]], e: [[11, 0], [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [4, 6], [6, 7], [6, 8], [8, 9], [9, 10], [9, 0]], o: 'M-164-50C-150-90-110-96-70-78C-20-96 60-84 120-30C160-10 170 30 150 50C120 56 110 60 100 76L80 132H46L30 76C0 66-30 70-52 84L-62 134H-96L-88 60C-120 40-160 0-164-50Z'}, {p: [[0, -120], [10, -60], [0, 0], [-10, 60], [-20, 130], [-90, -30], [-160, -70], [90, -20], [160, -50]], e: [[0, 1], [1, 2], [2, 3], [3, 4], [2, 5], [5, 6], [2, 7], [7, 8]], o: 'M0-140C16-110 20-80 16-50C60-60 130-90 190-70C150-20 80 10 30 20C20 70 10 120-20 150C-40 110-30 60-22 20C-80 10-150-30-190-90C-120-90-60-60-16-48C-20-90-16-120 0-140Z'}, {p: [[-130, 40], [-80, 0], [-10, -20], [60, -10], [110, -50], [136, -100], [90, -96], [70, 60], [10, 50], [-50, 60], [-150, 90]], e: [[10, 0], [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [4, 6], [3, 7], [7, 8], [8, 9], [9, 1]], o: 'M-170 100C-160 50-130 10-90-10C-40-40 20-40 70-26C80-60 80-100 76-120L104-96L140-124C140-90 150-70 168-50C150-30 130-20 116-10C110 30 100 60 84 90H56L52 50C20 46-20 50-40 56L-58 92H-86L-84 46C-110 50-140 70-170 100Z'}];
const sky = (c: Ctx, t: number) => { c.fillStyle = LG(c, 0, 0, 0, H, '#0a0f33', '#1a2358', '#3a3f7f'); c.fillRect(0, 0, W, H); T(c, 760, 300, -0.5, 1, () => { A(12, (i) => EL(c, -900 + i * 170, 30 * Math.sin(i * 1.7), 230, 90 + 30 * Math.sin(i), al(i % 3 ? '#8f8fe0' : '#e0a8d0', 0.07))); }); const X = 760, Y = 300; SS.forEach((s) => { const a = s[0] + t * TAU / 6 * 0 + 0.1 * Math.sin(TAU * t); const x = X + Math.cos(a) * s[1], y = Y + Math.sin(a) * s[1]; C(c, x, y, s[2] * (0.7 + 0.5 * os(t, 3, s[3])), al(s[3] > 0.8 ? '#ffe0a8' : '#ffffff', 0.45 + 0.5 * s[3])); }); };
const draw = (c: Ctx, t: number) => {
  sky(c, t); const X = 1180, Y = 410; P(c, [[-20, H], [-20, 860], [300, 800], [640, 850], [1000, 790], [1400, 860], [1940, 780], [1940, H]], '#121a3f'); A(30, (i) => { const x = i * 68 - 20, h = 50 + (i * 41) % 70, y = 850 - 20 * Math.sin(i * 0.9); P(c, [[x - 24, y], [x, y - h], [x + 24, y]], '#0e1534'); }); P(c, [[-20, H + 10], [-20, 960], [500, 910], [1100, 950], [1940, 900], [1940, H + 10]], '#0a0f28'); for (const [x, y] of [[1030, 1010], [1190, 1030], [1340, 1005]]) { L(c, [[1180, 690], [x, y]], '#05081a', 22); L(c, [[1180, 690], [x, y]], '#2c3566', 12); } R(c, 1140, 640, 80, 70, 14, '#2c3566'); const rt = -0.08 + 0.05 * sn(t), pw = 800, ph = 440; T(c, X, Y, rt, 1, () => { R(c, -pw / 2 - 22 + 10, -ph / 2 - 22 + 20, pw + 44, ph + 44, 64, al('#000000', 0.45)); R(c, -pw / 2 - 22, -ph / 2 - 22, pw + 44, ph + 44, 64, LG(c, -400, -240, 400, 240, '#5a66a8', '#1a2048')); c.save(); c.beginPath(); c.roundRect(-pw / 2, -ph / 2, pw, ph, 44); c.clip(); T(c, 0, 0, -rt, 1.25, () => { c.translate(-X, -Y); sky(c, t); c.fillStyle = al('#2f4fb0', 0.22); c.fillRect(0, 0, W, H); }); CB.forEach((b, i) => { const g = kf(t, [[fr(i / 3 - 0.07), 0], [fr(i / 3 + 0.02), 1], [fr(i / 3 + 0.3), 1], [fr(i / 3 + 0.39), 0]].sort((p, q) => p[0] - q[0])), ox = [-235, 30, 250][i], oy = [30, -10, 40][i]; T(c, ox, oy + 6 * sn(t, 1, i * 0.3), 0, 0.92, () => { if (g > 0.01) { OP(c, g, () => { PA(c, b.o, al('#ffd98a', 0.13), al('#ffd98a', 0.45), 3); }); b.e.forEach((e, k) => { const v = cl(g * 1.6 - k * 0.05); if (v > 0) { const p = b.p[e[0]], q = b.p[e[1]]; L(c, [p, [lp(p[0], q[0], v), lp(p[1], q[1], v)]], '#ffd98a', 4); } }); } b.p.forEach((p, k) => { const s = 4 + 5 * g; if (g > 0.1) GL(c, p[0], p[1], 30, '#ffe6b0', 0.6 * g); P(c, ST(p[0], p[1], s * 1.9, 4, 0.35), g > 0.1 ? '#fff6dc' : al('#ffffff', 0.85)); void k; }); }); }); A(2, (i) => { const r = 150 + i * 60; AR(c, 0, 0, r, t * TAU * (i ? -1 : 1), t * TAU * (i ? -1 : 1) + 1.2, al('#8fb0ff', 0.45), 3); }); for (const a of [-1, 1]) for (const b of [-1, 1]) L(c, [[a * 360, b * 150], [a * 360, b * 184], [a * 320, b * 184]], al('#ffffff', 0.75), 5); R(c, -60, 176, 120, 12, 6, al('#ffd98a', 0.9)); c.restore(); }); A(22, (i) => { const x = i * 92; PA(c, `M${x - 8} 1085Q${x} ${1020 - (i % 3) * 16} ${x + 10 + 9 * sn(t, 1, i * 0.1)} ${990 - (i % 4) * 14}Q${x + 8} 1040 ${x + 12} 1085Z`, '#141c42'); }); GR(c, 0.09);
};

export const U0174StarFinderApp: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
