import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Unggun api berbentuk poligon: lidah api bertukar, percikan naik. Teknik: low-poly. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const os = (t: number, k = 1, ph = 0) => 0.5 - 0.5 * Math.cos(TAU * (k * t + ph));
const fr = (x: number) => ((x % 1) + 1) % 1;
const M = (a: string, b: string, u: number) => { const v = Math.min(1, Math.max(0, u)), p = (s: string, i: number) => parseInt(s.slice(i, i + 2), 16); return '#' + [1, 3, 5].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * v).toString(16).padStart(2, '0')).join(''); };
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: number[][], f?: Paint, s?: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const E = (c: Ctx, x: number, y: number, a: number, b: number, k: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), k, 0, TAU); FS(c, f, s, w); };
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, Math.max(0.01, r)); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const G = (c: Ctx, x: number, y: number, r: number, k: string, a = 1) => { const h = (v: number) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0'); c.fillStyle = RG(c, x, y, r, k + h(a), k + h(a * 0.38), k + h(a * 0.1), k + '00'); c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
const re = mulberry32(37), ST = A(150, () => [re() * W, re() * 620, 1 + re() * 2.4, re()]);
const pine = (c: Ctx, x: number, y: number, s: number, k: string[]) => { for (let i = 0; i < 4; i++) { const w = (150 - i * 30) * s, b = y - i * 78 * s, tp = b - 150 * s; P(c, [[x - w, b], [x, tp], [x + w * 0.15, b + 12 * s]], k[0]); P(c, [[x + w, b], [x, tp], [x + w * 0.15, b + 12 * s]], k[1]); P(c, [[x, tp], [x - w * 0.45, b - 82 * s], [x - w * 0.1, b - 92 * s]], k[2]); } };

const draw = (c: Ctx, t: number) => {
  BG(c, '#0b1338', '#1b2c63', '#3b4f8c'); for (const s of ST) P(c, [[s[0] - s[2] * 1.6, s[1]], [s[0], s[1] - s[2] * 1.6], [s[0] + s[2] * 1.6, s[1]], [s[0], s[1] + s[2] * 1.6]], `rgba(235,242,255,${0.35 + 0.6 * os(t, 2, s[3])})`);
  const M1 = [[-50, 800], [180, 470], [400, 660], [640, 390], [900, 680], [1120, 520], [1380, 720], [1640, 430], [1980, 760]]; for (let i = 0; i < M1.length; i++) { const p = M1[i]; if (i % 2 === 1) { P(c, [[p[0], p[1]], M1[i - 1], [p[0] - 40, 860]], '#4a5f9f'); P(c, [[p[0], p[1]], M1[i + 1] ?? [2000, 800], [p[0] - 40, 860]], '#2d3e7a'); P(c, [[p[0], p[1]], [p[0] - 62, p[1] + 92], [p[0] - 14, p[1] + 72], [p[0] + 18, p[1] + 110], [p[0] + 52, p[1] + 70]], '#dfe9ff'); } }
  const fx = 960, fy = 850, fk = 0.85 + 0.15 * wave(t, 6) * wave(t, 1); for (let i = 0; i < 26; i++) { const x = i * 84 - 60, y = 790 + Math.sin(i * 1.3) * 16, w = Math.exp(-Math.abs(x - fx) / 420) * fk; P(c, [[x, y], [x + 84, 790 + Math.sin((i + 1) * 1.3) * 16], [x + 50, 930]], M(i % 2 ? '#8ea4d8' : '#a4b8e6', '#ffc27a', w)); P(c, [[x, y], [x + 50, 930], [x - 34, 930]], M(i % 2 ? '#7f95cc' : '#96abdd', '#ffae62', w)); P(c, [[x - 34, 930], [x + 50, 930], [x + 10, H + 10]], M('#7186c0', '#f59a55', w * 0.9)); P(c, [[x + 50, 930], [x + 94, H + 10], [x + 10, H + 10]], M('#6478b2', '#e88a4c', w * 0.9)); }
  [[120, 900, 1.15], [330, 850, 0.8], [1620, 860, 0.85], [1810, 920, 1.25]].forEach((p) => pine(c, p[0], p[1], p[2], p[0] < fx ? ['#1d3a55', '#2f5f73', '#e6efff'] : ['#2f5f73', '#1d3a55', '#e6efff']));
  G(c, fx, fy - 120, 620, '#ff9a3c', 0.55 * fk); E(c, fx, fy + 52, 230, 40, 0, '#3a2c4a88'); for (let i = 0; i < 9; i++) { const a = (i / 9) * TAU, x = fx + Math.cos(a) * 195, y = fy + 44 + Math.sin(a) * 42; P(c, [[x - 36, y + 18], [x - 24, y - 18], [x + 8, y - 26], [x + 36, y - 2], [x + 28, y + 20]], M('#4a4f74', '#c98a68', 0.5 - 0.5 * Math.sin(a))); P(c, [[x - 24, y - 18], [x + 8, y - 26], [x + 2, y]], '#d8c0b8'); }
  for (const [a, l] of [[0.32, 180], [-0.32, 180], [0.08, 150]]) T(c, fx, fy + 20, a, 1, () => { P(c, [[-l, -18], [l, -18], [l, 4], [-l, 4]], '#8a5436'); P(c, [[-l, 4], [l, 4], [l, 22], [-l, 22]], '#57311f'); P(c, [[l, -18], [l + 16, 0], [l, 22]], '#e0a877'); });
  const flame = (w: number, h: number, k: string[], s: number) => { const pt = A(11, (i) => { const u = i / 10, e = Math.sin(u * Math.PI), sp = i % 2 ? 1 : 0.58; return [fx + (u - 0.5) * 2 * w * (0.5 + 0.6 * e) + 16 * wave(t, 3 + (i % 3), i * 0.17 + s) * e, fy + 6 - h * Math.pow(e, 1.2) * sp * (1 + 0.16 * wave(t, 4 + (i % 2), i * 0.31 + s))]; }); for (let i = 0; i < 10; i++) P(c, [pt[i], pt[i + 1], [fx + (i - 4.5) * w * 0.05, fy + 10]], k[i % k.length], k[i % k.length], 1); }; flame(170, 400, ['#f2542a', '#ff7a2e', '#e03c22'], 0); flame(122, 295, ['#ffa02e', '#ffb940', '#ff8a26'], 0.4); flame(72, 180, ['#fff0a0', '#ffe066', '#fffbe0'], 0.7);
  for (let i = 0; i < 46; i++) { const u = fr(t * (1 + (i % 2)) + i * 0.618), x = fx + Math.sin(u * 6 + i * 2) * 50 + ((i * 47) % 200 - 100) * u * 4.6, y = fy - 200 - u * 640, s = (11 - 6 * u) * Math.min(1, u * 8) * Math.min(1, (1 - u) * 5); P(c, [[x, y - s], [x + s * 0.8, y + s * 0.6], [x - s * 0.8, y + s * 0.6]], M('#ffb13a', '#f3f6ff', u * 1.3)); }
};

export const Z0029PolygonCampfire: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
