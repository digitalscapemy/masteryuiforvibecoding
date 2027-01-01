import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W, wave} from '../lib';

/** Polip obor-obor melepaskan anak: cakera bergetar lalu berenang naik. Teknik: bioluminesen. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const sm = (x: number) => { const u = Math.min(1, Math.max(0, x)); return u * u * (3 - 2 * u); };
const mx = (a: number, b: number, u: number) => a + (b - a) * u;
const os = (t: number, k = 1, ph = 0) => 0.5 - 0.5 * Math.cos(TAU * (k * t + ph));
const fr = (x: number) => ((x % 1) + 1) % 1;
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const S = (c: Ctx, p: number[][], f?: Paint, s?: Paint, w = 2) => { const n = p.length, m = (i: number) => [(p[i % n][0] + p[(i + 1) % n][0]) / 2, (p[i % n][1] + p[(i + 1) % n][1]) / 2]; c.beginPath(); c.moveTo(m(0)[0], m(0)[1]); for (let i = 1; i <= n; i++) { const q = m(i); c.quadraticCurveTo(p[i % n][0], p[i % n][1], q[0], q[1]); } c.closePath(); FS(c, f, s, w); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const E = (c: Ctx, x: number, y: number, a: number, b: number, k: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), k, 0, TAU); FS(c, f, s, w); };
const Q = (c: Ctx, d: string, f?: Paint, s?: Paint, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, Math.max(0.01, r)); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const G = (c: Ctx, x: number, y: number, r: number, k: string, a = 1) => { const h = (v: number) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0'); c.fillStyle = RG(c, x, y, r, k + h(a), k + h(a * 0.38), k + h(a * 0.1), k + '00'); c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
const eph = (c: Ctx, x: number, y: number, r: number, p: number, a: number, k: string, v: number) => { const w = r * (0.78 + 0.3 * p), gg = sm(v * 6), h = r * (1.06 - 0.28 * p) * mx(0.16, 1, gg), m = r * 0.3 * mx(0.5, 1, gg); G(c, x, y, r * 2.6, k, 0.34); T(c, x, y, a, 1, () => {
  for (let i = 0; i < 9; i++) { const z = (i - 4) / 4; L(c, A(16, (j) => { const u = j / 15; return [z * w * (0.92 - 0.25 * u) + Math.sin(u * 7 - v * TAU * 12 + i) * r * 0.16 * u, m + gg * u * r * (1.5 + (i % 2) * 0.5)]; }), i % 2 ? k + '99' : '#ffffff66', r * 0.035); }
  for (let i = -1; i < 2; i++) { const q = A(12, (j) => { const u = j / 11; return [i * r * 0.2 + Math.sin(u * 6 - v * TAU * 12 + i * 2) * r * 0.13 * u, r * 0.1 + gg * u * r * 1.15]; }); for (let j = 0; j < 11; j++) L(c, [q[j], q[j + 1]], '#ffe9ffaa', r * 0.17 * (1 - j / 12)); }
  Q(c, `M${-w} ${m}C${-w * 1.06} ${-h * 0.75} ${-w * 0.5} ${-h} 0 ${-h}C${w * 0.5} ${-h} ${w * 1.06} ${-h * 0.75} ${w} ${m}C${w * 0.5} ${m * 0.45} ${-w * 0.5} ${m * 0.45} ${-w} ${m}Z`, RG(c, -r * 0.2, -r * 0.45, r * 1.5, '#ffffffdd', k + 'bb', k + '44'), '#ffffffbb', 2.5); for (let i = 0; i < 4; i++) { const q = (i - 1.5) * w * 0.3; E(c, q, -h * 0.34, w * 0.12, w * 0.17, q * 0.006, '#ffffff77', k, 2); } for (let i = 0; i < 9; i++) { const z = (i - 4) / 4; C(c, z * w * 0.96, m - (1 - z * z) * m * 0.42, r * 0.07, '#fff6c8'); } E(c, -w * 0.42, -h * 0.55, w * 0.2, h * 0.09, -0.7, '#ffffffbb'); }); };

const draw = (c: Ctx, t: number) => {
  BG(c, '#150a38', '#0c1644', '#050a22'); G(c, 560, 200, 900, '#3a2a9a', 0.5); for (let i = 0; i < 5; i++) { c.fillStyle = LG(c, 0, 0, 0, 900, '#7a8aff1a', '#7a8aff00'); c.beginPath(); c.moveTo(260 + i * 190, -10); c.lineTo(340 + i * 190, -10); c.lineTo(240 + i * 260 + 50 * wave(t, 1, i * 0.2), 980); c.lineTo(40 + i * 250 + 50 * wave(t, 1, i * 0.2), 980); c.fill(); }
  S(c, [[-200, 980], [260, 900], [620, 960], [1000, 930], [1500, 1000], [2200, 960], [2200, 1400], [-200, 1400]], '#0a0c2c'); S(c, [[-200, 1040], [300, 960], [640, 990], [1100, 1010], [1700, 1030], [2200, 1000], [2200, 1400], [-200, 1400]], '#121442');
  const col = ['#c07aff', '#5fe0e8', '#ff8fd0'];
  for (const [bx, by, s, ph, ck] of [[560, 975, 1, 0, 0], [860, 995, 0.66, 0.45, 1], [300, 965, 0.58, 0.22, 2]]) { const u = fr(t * 2 + ph), sw = 10 * wave(t, 1, ph), n = 7, k = col[ck]; L(c, [[bx, by], [bx + sw * 0.4, by - 70 * s]], '#8a7ad0', 20 * s); for (let i = 0; i <= n; i++) { c.globalAlpha = i === n ? 1 - sm(u * 2.5) : 1; const q = i + u - 1, w = (44 + Math.max(0, q) * 9.5) * s * (i === 0 ? sm(u) : 1), y = by - 70 * s - Math.max(0, q + (i === 0 ? 1 - u : 0)) * 27 * s, pu = 1 + 0.07 * wave(0, 1, q * 3) * (q / n); if (q < n) { E(c, bx + sw * (0.4 + q * 0.09), y, w * pu, 15 * s, 0, RG(c, bx, y, w * 1.2, '#ffffffcc', k + 'cc', k + '55'), '#ffffff88', 2); for (let j = -3; j < 4; j++) Q(c, `M${bx + sw + j * w * 0.3 - 7 * s} ${y}l${7 * s} ${15 * s}l${7 * s} ${-15 * s}Z`, k + '99'); } } c.globalAlpha = 1; }
  for (let b = 0; b < 3; b++) { const [bx, by, s, ph, ck] = [[560, 975, 1, 0, 0], [860, 995, 0.66, 0.45, 1], [300, 965, 0.58, 0.22, 2]][b]; for (let i = 0; i < 4; i++) { const v = (i + fr(t * 2 + ph)) / 4, pu = Math.pow(os(v, 12), 1.4), rise = v * 1020 + 9 * wave(v, 12, 0.2), x = bx + (ck === 1 ? 1 : ck === 2 ? -0.35 : 0.5) * v * 330 + 46 * Math.sin(v * 7 + ck), y = by - (70 + 27 * 6) * s - rise * (0.9 + 0.15 * s); c.globalAlpha = sm(v * 11); eph(c, x, y, (88 + v * 26) * s * mx(1.02, 1, v), mx(1, pu, sm(v * 6)), 0.3 * Math.sin(v * 7 + 1) * sm(v * 5), col[ck], v); c.globalAlpha = 1; } }
  for (let i = 0; i < 90; i++) { const u = fr(t + i * 0.618); C(c, (i * 197) % W + 24 * Math.sin(u * 7 + i), 1080 - u * 1100, 1.2 + (i % 4) * 0.9, `rgba(190,220,255,${0.55 * Math.sin(u * Math.PI)})`); }
};

export const Z0047EphyraBuds: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
