import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Tapak sulaiman dengan gelang saraf: denyut berlari ke lima lengan. Teknik: bioluminesen. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const os = (t: number, k = 1, ph = 0) => 0.5 - 0.5 * Math.cos(TAU * (k * t + ph));
const fr = (x: number) => ((x % 1) + 1) % 1;
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const S = (c: Ctx, p: number[][], f?: Paint, s?: Paint, w = 2) => { const n = p.length, m = (i: number) => [(p[i % n][0] + p[(i + 1) % n][0]) / 2, (p[i % n][1] + p[(i + 1) % n][1]) / 2]; c.beginPath(); c.moveTo(m(0)[0], m(0)[1]); for (let i = 1; i <= n; i++) { const q = m(i); c.quadraticCurveTo(p[i % n][0], p[i % n][1], q[0], q[1]); } c.closePath(); FS(c, f, s, w); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, Math.max(0.01, r)); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const G = (c: Ctx, x: number, y: number, r: number, k: string, a = 1) => { const h = (v: number) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0'); c.fillStyle = RG(c, x, y, r, k + h(a), k + h(a * 0.38), k + h(a * 0.1), k + '00'); c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
const rn = mulberry32(33), SDT = A(900, () => [rn() * W, rn() * H, 1 + rn() * 2.6, rn()]), SPO = A(260, () => [rn(), rn() * 2 - 1, rn(), Math.floor(rn() * 5)]);

const draw = (c: Ctx, t: number) => {
  BG(c, '#101c3e', '#16264d', '#0c1533'); const X = 700, Y = 560; for (let i = 0; i < 26; i++) { c.beginPath(); for (let x = -20; x <= W + 20; x += 40) c.lineTo(x, i * 46 + Math.sin(x * 0.006 + i * 0.9) * 16); c.strokeStyle = i % 2 ? '#22386a66' : '#0a122c88'; c.lineWidth = 15; c.stroke(); } for (const s of SDT) C(c, s[0], s[1], s[2], s[3] > 0.5 ? '#3a558a66' : '#8fb0d844'); G(c, X, Y, 760, '#2f7fa8', 0.35);
  for (let i = 0; i < 9; i++) { const q = A(12, (j) => [200 + i * 230 + j * 30 + 20 * wave(t, 1, i * 0.1 + j * 0.05), (i * 173) % 900 + 60 * Math.sin(j * 0.9 + i + TAU * t)]); L(c, q, '#8fe8ff0e', 12); }
  const ax = (k: number, v: number, n: number) => { const a0 = -Math.PI / 2 + k * (TAU / 5) + 0.12, cv = (0.34 * Math.sin(k * 2.1 + 1) + 0.13 * wave(t, 1, k * 0.2)) * v, r = v * 440, a = a0 + cv, w = (118 * Math.pow(1 - v, 0.78) + 17 * (1 - v ** 6)) * n; return [X + Math.cos(a) * r - Math.sin(a + cv) * w, Y + Math.sin(a) * r + Math.cos(a + cv) * w]; };
  const ol = (m: number) => { const p: number[][] = []; for (let k = 0; k < 5; k++) { for (let i = 5; i <= 20; i++) p.push(ax(k, (i / 20) * (m > 1 ? 1.02 : 1), -m)); for (let i = 20; i >= 5; i--) p.push(ax(k, (i / 20) * (m > 1 ? 1.02 : 1), m)); } return p; }; c.save(); c.translate(18, 26); S(c, ol(1.05), '#04081c99'); c.restore(); S(c, ol(1.16), '#ff8a6a33'); S(c, ol(1), RG(c, X, Y, 470, '#ff9a7a', '#ee6a58', '#b8405a', '#7a2a5a'), '#ffc0a0', 4);
  for (const s of SPO) { const p = ax(s[3], 0.08 + s[0] * 0.88, s[1] * 0.8); C(c, p[0], p[1], 3 + s[2] * 6, s[2] > 0.5 ? '#ffd0b0bb' : '#8a2f4e88'); } for (let k = 0; k < 5; k++) for (let i = 1; i < 15; i++) { const v = i / 15; for (const d of [-1, 1]) { const p = ax(k, v, d * 0.5); C(c, p[0], p[1], 6.5 * (1 - v * 0.5), '#ffe3cc'); } }
  for (let k = 0; k < 5; k++) { const q = A(30, (i) => ax(k, 0.13 + (i / 29) * 0.83, 0)); L(c, q, '#0b3a5a88', 15); L(c, q, '#2fb8c8', 6); for (let j = 0; j < 2; j++) { const u = fr(t * 2 + j / 2 - k * 0.1), n = Math.floor(u * 29); for (let i = 0; i < 7; i++) { const a = q[Math.max(0, n - i)], b = q[Math.max(0, n - i - 1)]; L(c, [a, b], `rgba(190,255,250,${(1 - i / 7) * Math.sin(u * Math.PI)})`, 11 - i); } G(c, q[n][0], q[n][1], 90 * Math.sin(u * Math.PI), '#7ffbf0', 0.9); } }
  const rg0 = os(t, 2); G(c, X, Y, 210, '#6ff5f0', 0.5 + 0.3 * rg0); C(c, X, Y, 60, undefined, '#0b3a5a', 20); C(c, X, Y, 60, undefined, '#aefcf5', 9); for (let k = 0; k < 5; k++) { const a = TAU * (t * 2 + k / 5); C(c, X + Math.cos(a) * 60, Y + Math.sin(a) * 60, 11, '#ffffff'); } C(c, X, Y, 17, '#7a2a5a', '#ffd0b0', 5); for (let i = 0; i < 50; i++) { const u = fr(t + i * 0.618); C(c, (i * 197) % W + 30 * Math.sin(u * 7 + i), (i * 311) % H - u * 120, 2.6 * Math.sin(u * Math.PI), '#aefcf5aa'); }
};

export const Z0064StarfishNerves: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
