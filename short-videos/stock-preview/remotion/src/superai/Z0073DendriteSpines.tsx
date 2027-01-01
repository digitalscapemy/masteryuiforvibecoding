import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Tonjolan duri dendrit bermuka bulat: duri mengembang mengecil ikut isyarat. Teknik: makro gradien. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const mx = (a: number, b: number, u: number) => a + (b - a) * u;
const os = (t: number, k = 1, ph = 0) => 0.5 - 0.5 * Math.cos(TAU * (k * t + ph));
const fr = (x: number) => ((x % 1) + 1) % 1;
const M = (a: string, b: string, u: number) => { const v = Math.min(1, Math.max(0, u)), p = (s: string, i: number) => parseInt(s.slice(i, i + 2), 16); return '#' + [1, 3, 5].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * v).toString(16).padStart(2, '0')).join(''); };
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const E = (c: Ctx, x: number, y: number, a: number, b: number, k: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), k, 0, TAU); FS(c, f, s, w); };
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, Math.max(0.01, r)); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const G = (c: Ctx, x: number, y: number, r: number, k: string, a = 1) => { const h = (v: number) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0'); c.fillStyle = RG(c, x, y, r, k + h(a), k + h(a * 0.38), k + h(a * 0.1), k + '00'); c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
const ru = mulberry32(13), SP1 = A(25, (i) => ({u: 0.02 + (i / 24) * 0.96, d: i % 2 ? 1 : -1, l: 110 + ru() * 120, r: 34 + ru() * 26, p: ru(), b: (ru() - 0.5) * 0.6})), ax0 = (u: number) => [u * 2100 - 90, 690 - 150 * Math.sin(u * 3.1 + 0.3) + 120 * u];

const draw = (c: Ctx, t: number) => {
  BG(c, '#2a0f45', '#4a1555', '#1c0a34'); G(c, 1300, 300, 900, '#d8468a', 0.35); G(c, 300, 900, 800, '#ff8a3c', 0.22); for (let i = 0; i < 24; i++) G(c, (i * 331) % W + 20 * wave(t, 1, i * 0.1), (i * 197) % H, 60 + (i * 43) % 130, i % 2 ? '#ff7ab8' : '#8a5cff', 0.14); for (let k = 0; k < 3; k++) { c.beginPath(); for (let x = -40; x <= W + 40; x += 60) c.lineTo(x, 200 + k * 330 + 70 * Math.sin(x * 0.003 + k * 2)); c.strokeStyle = '#8a3a9a33'; c.lineWidth = 40 - k * 8; c.stroke(); }
  const ln = (o: number, w: number, k: Paint) => { c.beginPath(); for (let i = 0; i <= 50; i++) { const p = ax0(i / 50); c.lineTo(p[0], p[1] + o); } c.strokeStyle = k; c.lineWidth = w; c.stroke(); }; const sp = (s: typeof SP1[0], front: boolean) => { const p = ax0(s.u), q = ax0(s.u + 0.01), n = Math.atan2(q[1] - p[1], q[0] - p[0]) + (s.d * Math.PI) / 2 + s.b + 0.06 * wave(t, 1, s.p), g = os(t, 1, s.p), rr = s.r * mx(0.7, 1.5, g), l = s.l * mx(0.85, 1.1, g), e = [p[0] + Math.cos(n) * (l + 50), p[1] + Math.sin(n) * (l + 50)], a = [p[0] + Math.cos(n) * 40, p[1] + Math.sin(n) * 40], kk = M('#c8327a', '#ff9a4a', g); G(c, e[0], e[1], rr * 2.8, '#ffb45a', 0.55 * g); const px = -Math.sin(n), py = Math.cos(n), w0 = 34, w1 = rr * 0.42; c.beginPath(); c.moveTo(a[0] + px * w0, a[1] + py * w0); c.quadraticCurveTo(a[0] + Math.cos(n) * 40 + px * w1 * 0.8, a[1] + Math.sin(n) * 40 + py * w1 * 0.8, e[0] + px * w1, e[1] + py * w1); c.lineTo(e[0] - px * w1, e[1] - py * w1); c.quadraticCurveTo(a[0] + Math.cos(n) * 40 - px * w1 * 0.8, a[1] + Math.sin(n) * 40 - py * w1 * 0.8, a[0] - px * w0, a[1] - py * w0); c.closePath(); c.fillStyle = LG(c, a[0], a[1], e[0], e[1], '#b82a78', kk); c.fill(); C(c, e[0], e[1], rr, RG(c, e[0] - rr * 0.3, e[1] - rr * 0.4, rr * 1.4, '#ffe8d0', M('#f07ab0', '#ffb86a', g), kk, '#7a1c5a')); E(c, e[0] - rr * 0.34, e[1] - rr * 0.42, rr * 0.26, rr * 0.14, -0.6, '#ffffffaa'); c.beginPath(); c.arc(e[0] + Math.cos(n) * 7, e[1] + Math.sin(n) * 7, rr + 13, n - 0.6, n + 0.6); c.strokeStyle = `rgba(255,240,190,${g})`; c.lineWidth = 7; c.stroke(); for (let k = 0; k < 4; k++) { const v = fr(t * 2 + k / 4 + s.p), m = [e[0] + Math.cos(n + (k - 1.5) * 0.4) * (rr + 90 - v * 86), e[1] + Math.sin(n + (k - 1.5) * 0.4) * (rr + 90 - v * 86)]; C(c, m[0], m[1], 6 * Math.sin(v * Math.PI) * (0.3 + g), '#fff3c0'); } void front; };
  SP1.filter((s) => s.d < 0).forEach((s) => sp(s, false)); ln(10, 150, '#4a0f3a'); ln(0, 138, '#a8246e'); ln(-14, 100, '#d8468a'); ln(-28, 56, '#f07aa8'); ln(-38, 20, '#ffc0d0'); SP1.filter((s) => s.d > 0).forEach((s) => sp(s, true)); for (let k = 0; k < 5; k++) { const u = fr(t + k / 5), p = ax0(u); G(c, p[0], p[1], 130, '#ffe0a0', 0.6 * Math.sin(u * Math.PI)); }
};

export const Z0073DendriteSpines: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
