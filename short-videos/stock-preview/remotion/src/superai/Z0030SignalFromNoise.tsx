import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Osiloskop bulat hingar jadi gelombang teratur: garis hingar bertukar sinus. Teknik: retro CRT. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const sm = (x: number) => { const u = Math.min(1, Math.max(0, x)); return u * u * (3 - 2 * u); };
const mx = (a: number, b: number, u: number) => a + (b - a) * u;
const os = (t: number, k = 1, ph = 0) => 0.5 - 0.5 * Math.cos(TAU * (k * t + ph));
const fr = (x: number) => ((x % 1) + 1) % 1;
const M = (a: string, b: string, u: number) => { const v = Math.min(1, Math.max(0, u)), p = (s: string, i: number) => parseInt(s.slice(i, i + 2), 16); return '#' + [1, 3, 5].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * v).toString(16).padStart(2, '0')).join(''); };
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, Math.max(0.01, r)); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const G = (c: Ctx, x: number, y: number, r: number, k: string, a = 1) => { const h = (v: number) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0'); c.fillStyle = RG(c, x, y, r, k + h(a), k + h(a * 0.38), k + h(a * 0.1), k + '00'); c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.08) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };
const rf = mulberry32(91), NO = A(8, () => A(260, () => rf() * 2 - 1));

const draw = (c: Ctx, t: number) => {
  BG(c, '#c9c4b4', '#a8a392'); c.fillStyle = LG(c, 0, 0, W, H, '#ffffff33', '#00000022'); c.fillRect(0, 0, W, H); for (let i = 0; i < 4; i++) { const p = [[60, 60], [1860, 60], [60, 1020], [1860, 1020]][i]; C(c, p[0], p[1], 20, RG(c, p[0] - 6, p[1] - 6, 26, '#f4f1e6', '#8b8675'), '#5f5b4e', 3); L(c, [[p[0] - 12, p[1] - 6 + i * 3], [p[0] + 12, p[1] + 6 - i * 3]], '#4a463b', 5); }
  const X = 730, Y = 540, Ra = 410; C(c, X + 10, Y + 16, Ra + 62, '#00000033'); C(c, X, Y, Ra + 62, LG(c, X - 400, Y - 400, X + 400, Y + 400, '#56554f', '#23231f')); C(c, X, Y, Ra + 20, '#0c0f0b'); C(c, X, Y, Ra, RG(c, X, Y, Ra, '#0f3a24', '#0a2a1a', '#05150d'));
  c.save(); c.beginPath(); c.arc(X, Y, Ra, 0, TAU); c.clip(); for (let i = -5; i <= 5; i++) { L(c, [[X + i * 78, Y - Ra], [X + i * 78, Y + Ra]], '#3fae6a33', 2); L(c, [[X - Ra, Y + i * 78], [X + Ra, Y + i * 78]], '#3fae6a33', 2); } for (let i = -25; i <= 25; i++) { L(c, [[X + i * 15.6, Y - 7], [X + i * 15.6, Y + 7]], '#3fae6a55', 2); L(c, [[X - 7, Y + i * 15.6], [X + 7, Y + i * 15.6]], '#3fae6a55', 2); }
  const u = fr(t + 0.15), no = 1 - sm(u / 0.42) + sm((u - 0.88) / 0.12), s = u * 40, a0 = Math.floor(s), fm = s - a0; const wv = (o: number) => A(260, (i) => { const x = (i / 259) * 2 - 1, n = mx(NO[a0 % 8][i], NO[(a0 + 1) % 8][i], fm), env = Math.cos(x * 1.35); return [X + x * Ra, Y + (Math.sin(x * 9 - TAU * t * 4) * 165 * env + Math.sin(x * 27 - TAU * t * 8) * 36 * env) * (1 - no) + n * 215 * no * env + o]; });
  const w = wv(0); L(c, w, '#4dff9a14', 46); L(c, w, '#4dff9a22', 26); L(c, w, '#5dffa555', 13); L(c, w, '#c9ffe0', 4.5); G(c, X, Y, Ra, '#4dff9a', 0.12 + 0.05 * wave(t, 3)); for (let y = 0; y < 2 * Ra; y += 6) { c.fillStyle = '#00000022'; c.fillRect(X - Ra, Y - Ra + y, 2 * Ra, 2); } c.restore();
  c.beginPath(); c.arc(X, Y, Ra - 34, 3.5, 4.5); c.strokeStyle = '#ffffff22'; c.lineWidth = 26; c.stroke(); C(c, X, Y, Ra + 20, undefined, '#6b6a62', 4);
  const kn = (x: number, y: number, r: number, a: number) => { for (let i = 0; i < 11; i++) { const h = 2.35 + i * 0.47; L(c, [[x + Math.cos(h) * (r + 12), y + Math.sin(h) * (r + 12)], [x + Math.cos(h) * (r + 23), y + Math.sin(h) * (r + 23)]], '#4a463b', 4); } C(c, x + 6, y + 9, r, '#00000044'); C(c, x, y, r, RG(c, x - r * 0.4, y - r * 0.4, r * 1.6, '#6a6860', '#2b2a26')); C(c, x, y, r * 0.66, '#3a3934', '#55534c', 3); L(c, [[x + Math.cos(a) * r * 0.3, y + Math.sin(a) * r * 0.3], [x + Math.cos(a) * r * 0.92, y + Math.sin(a) * r * 0.92]], '#f4efdd', 7); };
  kn(1390, 850, 62, 2.35 + 3.6 * (1 - no)); kn(1590, 850, 62, 4 + 0.5 * wave(t, 1)); kn(1770, 850, 40, 5); for (let i = 0; i < 3; i++) { const b = i === 0 ? no : i === 1 ? 1 - no : os(t, 4); G(c, 1390 + i * 90, 715, 60, ['#ff5a3c', '#5dff9a', '#ffc93c'][i], 0.7 * b); C(c, 1390 + i * 90, 715, 15, M('#4a3a30', ['#ff8a70', '#b8ffd4', '#ffe28a'][i], b), '#3a3730', 4); } GR(c, 0.06);
};

export const Z0030SignalFromNoise: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
