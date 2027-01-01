import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W, wave} from '../lib';

/** Kumbang skarab membawa cip emas: sayap membuka, cip berkilau. Teknik: art deco. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const sm = (x: number) => { const u = Math.min(1, Math.max(0, x)); return u * u * (3 - 2 * u); };
const mx = (a: number, b: number, u: number) => a + (b - a) * u;
const os = (t: number, k = 1, ph = 0) => 0.5 - 0.5 * Math.cos(TAU * (k * t + ph));
const M = (a: string, b: string, u: number) => { const v = Math.min(1, Math.max(0, u)), p = (s: string, i: number) => parseInt(s.slice(i, i + 2), 16); return '#' + [1, 3, 5].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * v).toString(16).padStart(2, '0')).join(''); };
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: number[][], f?: Paint, s?: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number, f?: Paint, s?: Paint, l = 2) => { c.beginPath(); c.roundRect(x, y, w, h, r); FS(c, f, s, l); };
const Q = (c: Ctx, d: string, f?: Paint, s?: Paint, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, Math.max(0.01, r)); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const G = (c: Ctx, x: number, y: number, r: number, k: string, a = 1) => { const h = (v: number) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0'); c.fillStyle = RG(c, x, y, r, k + h(a), k + h(a * 0.38), k + h(a * 0.1), k + '00'); c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };

const draw = (c: Ctx, t: number) => {
  BG(c, '#0c0d14', '#12141f', '#08090e'); const X = 960, Y = 590; for (let i = 0; i < 36; i++) { const a = -Math.PI / 2 + (i - 17.5) * 0.09; P(c, [[X, 1180], [X + Math.cos(a - 0.018) * 1500, 1180 + Math.sin(a - 0.018) * 1500], [X + Math.cos(a + 0.018) * 1500, 1180 + Math.sin(a + 0.018) * 1500]], i % 2 ? '#c9a04a12' : '#c9a04a22'); } for (const d of [26, 42]) R(c, d, d, W - 2 * d, H - 2 * d, 0, undefined, '#c9a04a', d === 26 ? 5 : 2); for (const sx of [-1, 1]) for (const sy of [-1, 1]) for (let k = 0; k < 4; k++) L(c, [[X + sx * (900 - k * 20), Y - 50 + sy * (380 - k * 18)], [X + sx * (900 - k * 20), Y - 50 + sy * (480 - k * 20)], [X + sx * (800 - k * 20), Y - 50 + sy * (480 - k * 20)]], '#c9a04a', 3); const gd = LG(c, X - 400, 200, X + 400, 1000, '#fff3c0', '#d9a840', '#8a6218', '#f2d078'), o = sm(os(t)), K = '#1a1206';
  for (const d of [-1, 1]) { const wg = (a: number, l: number, n: number, k: string[]) => T(c, X + d * 40, Y - 60, d * a, 1, () => { for (let i = n - 1; i >= 0; i--) { const u = i / (n - 1), h = (-0.55 + u * 0.95), w = l * (1 - 0.2 * Math.abs(u - 0.35)), ex = d * Math.cos(h) * w, ey = Math.sin(h) * w, nx = -Math.sin(h) * 36 * d, ny = Math.cos(h) * 36; Q(c, `M0 0L${ex * 0.92 + nx} ${ey * 0.92 + ny}Q${ex * 1.05} ${ey * 1.05} ${ex * 0.92 - nx} ${ey * 0.92 - ny}Z`, k[i % k.length], '#d9a840', 4); C(c, ex * 0.86, ey * 0.86, 12, gd, K, 2); } }); if (o > 0.02) { wg(mx(1.25, 0.2, o), mx(260, 690, o), 9, ['#1f4fa8', '#2f74d8', '#163a80']); wg(mx(1.3, 0.34, o), mx(200, 440, o), 8, ['#2fa89a', '#1f7a72']); } }
  for (const d of [-1, 1]) for (const [y0, a, l] of [[-120, -0.9, 150], [-10, 0.1, 170], [90, 0.75, 170]]) { const wv = 0.06 * wave(t, 2, a), k0 = [X + d * 120, Y + y0], k1 = [k0[0] + d * Math.cos(a + wv) * l * 0.6, k0[1] + Math.sin(a + wv) * l * 0.6], k2 = [k1[0] + d * Math.cos(a + 0.9 + wv) * l * 0.55, k1[1] + Math.sin(a + 0.9 + wv) * l * 0.55]; L(c, [k0, k1, k2], K, 30); L(c, [k0, k1, k2], '#d9a840', 20); L(c, [k0, k1, k2], '#fff3c0', 5); } const bd = [X, Y + 30]; for (const d of [-1, 1]) T(c, X + d * 6, Y - 110, -d * 0.62 * o, 1, () => { const el = `M0 0C${d * 110} -20 ${d * 168} 60 ${d * 162} 170C${d * 156} 270 ${d * 90} 330 ${d * 6} 340C${d * 30} 220 ${d * 30} 100 0 0Z`; Q(c, el, LG(c, 0, 0, d * 170, 300, '#4a90f0', '#1f4fa8', '#0f2a66'), '#d9a840', 8); for (let i = 1; i < 5; i++) Q(c, `M${d * (i * 30)} ${8 + i * 6}C${d * (20 + i * 32)} 120 ${d * (16 + i * 30)} 230 ${d * (10 + i * 22)} ${326 - i * 16}`, undefined, '#d9a84099', 4); Q(c, `M${d * 60} 30C${d * 110} 50 ${d * 130} 110 ${d * 128} 170`, undefined, '#bfe0ff88', 11); }); Q(c, `M${X - 150} ${Y - 110}C${X - 150} ${Y - 200} ${X + 150} ${Y - 200} ${X + 150} ${Y - 110}C${X + 90} ${Y - 84} ${X - 90} ${Y - 84} ${X - 150} ${Y - 110}Z`, '#2fa89a', '#d9a840', 8); for (let i = -3; i < 4; i++) L(c, [[X + i * 36, Y - 160 + Math.abs(i) * 7], [X + i * 40, Y - 98]], '#d9a840', 4); Q(c, `M${X - 90} ${Y - 186}C${X - 80} ${Y - 250} ${X + 80} ${Y - 250} ${X + 90} ${Y - 186}C${X + 40} ${Y - 172} ${X - 40} ${Y - 172} ${X - 90} ${Y - 186}Z`, '#1f4fa8', '#d9a840', 8); void bd;
  for (const d of [-1, 1]) { C(c, X + d * 64, Y - 206, 13, '#fff3c0', K, 3); const q = [[X + d * 74, Y - 226], [X + d * 130, Y - 290], [X + d * 96, Y - 366]]; L(c, q, K, 26); L(c, q, '#d9a840', 17); } const cy = Y - 400 + 7 * wave(t, 2); G(c, X, cy, 250, '#ffe08a', 0.5 + 0.2 * wave(t, 2)); for (let i = 0; i < 6; i++) for (const s of [-1, 1]) { R(c, X - 66 + i * 23, cy + s * 76 - 11, 11, 22, 2, gd, K, 2); R(c, X + s * 76 - 11, cy - 66 + i * 23, 22, 11, 2, gd, K, 2); } R(c, X - 70, cy - 70, 140, 140, 12, gd, K, 5); R(c, X - 44, cy - 44, 88, 88, 6, '#12141f', '#fff3c0', 4); for (let i = 0; i < 3; i++) { const g = os(t, 3, -i * 0.2); R(c, X - 30 + i * 9, cy - 30 + i * 9, 60 - i * 18, 60 - i * 18, 4, undefined, M('#8a6218', '#fff6d0', g), 5); }
};

export const Z0131ScarabChip: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
