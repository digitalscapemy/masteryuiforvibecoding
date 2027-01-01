import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Logam cair mengisi acuan sfera: tuangan mengalir, acuan menyala. Teknik: realistik gradien. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const os = (t: number, k = 1, ph = 0) => 0.5 - 0.5 * Math.cos(TAU * (k * t + ph));
const fr = (x: number) => ((x % 1) + 1) % 1;
const M = (a: string, b: string, u: number) => { const v = Math.min(1, Math.max(0, u)), p = (s: string, i: number) => parseInt(s.slice(i, i + 2), 16); return '#' + [1, 3, 5].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * v).toString(16).padStart(2, '0')).join(''); };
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
  BG(c, '#120b0a', '#1c100c', '#0a0605'); const X = 760, Y = 760, lv = 0.3 + 0.62 * os(t), fl = 0.85 + 0.15 * wave(t, 5); G(c, X, Y - 100, 1000, '#b8430f', 0.38 * fl); G(c, 560, 250, 620, '#ff8a2a', 0.3);
  for (let i = 0; i < 9; i++) P(c, [[i * 240 - 60, 0], [i * 240 - 10, 0], [i * 240 - 10, H], [i * 240 - 60, H]], '#00000044'); c.fillStyle = LG(c, 0, 930, 0, H, '#3a1a0e', '#0a0504'); c.fillRect(0, 930, W, 150); E(c, X, 965, 560, 42, 0, '#ff7a1c33');
  T(c, 560, 250, 0.52 + 0.1 * os(t), 1, () => { L(c, [[-260, -60], [-700, -150]], '#1c1614', 46); L(c, [[-260, -60], [-700, -150]], '#4a3d38', 12); Q(c, 'M-170 -160H170L128 150C120 190 -120 190 -128 150Z', LG(c, -170, 0, 170, 0, '#241a17', '#6a5148', '#2b1f1b', '#120c0a'), '#0a0605', 5); E(c, 0, -160, 170, 42, 0, '#2b1f1b', '#7a5a4a', 6); E(c, 14, -152, 142, 30, 0, RG(c, 40, -150, 160, '#fffbe0', '#ffc44a', '#f2681a')); for (const y of [-90, 60]) R(c, -160 + Math.abs(y) * 0.1, y, 320 - Math.abs(y) * 0.2, 20, 6, '#3d2d27', '#0a0605', 2); });
  const ra = 0.52 + 0.1 * os(t), px = 560 + 163 * Math.cos(ra) + 150 * Math.sin(ra), py = 250 + 163 * Math.sin(ra) - 150 * Math.cos(ra) + 8, st = (w: number, k: Paint) => { const a: number[][] = [], b: number[][] = []; for (let i = 0; i <= 24; i++) { const u = i / 24, x = px + (X - px) * Math.sin(u * 1.57), y = py + u * (Y - 215 - py), q = w * (1 - 0.4 * u) * (1 + 0.12 * Math.sin(u * 12 - TAU * t * 8)); a.push([x - q, y]); b.unshift([x + q, y]); } P(c, [...a, ...b], k); }; for (const [w, a] of [[90, '12'], [60, '1e'], [38, '44']] as const) st(w, '#ff7a1c' + a); st(20, LG(c, 0, py, 0, Y, '#ffcf5a', '#ffae2e')); st(8, '#fffbe6');
  Q(c, `M${X - 330} ${Y - 190}H${X + 330}V${Y + 200}H${X - 330}Z`, LG(c, X - 330, 0, X + 330, 0, '#3a2c27', '#7a6156', '#4a3932', '#1f1613'), '#0c0706', 6); for (let i = 0; i < 9; i++) for (const d of [-1, 1]) C(c, X + d * 300, Y - 160 + i * 42, 6, '#15100e');
  C(c, X, Y, 172, '#0d0706'); c.save(); c.beginPath(); c.arc(X, Y, 166, 0, TAU); c.clip(); const ly = Y + 166 - 332 * lv; P(c, [...A(24, (i) => [X - 176 + i * 16, ly + 7 * Math.sin(i * 0.8 + TAU * t * 3)]), [X + 200, Y + 200], [X - 200, Y + 200]], RG(c, X, ly + 40, 330, '#fffbe0', '#ffd25a', '#ff8a1e', '#c93a0a')); for (let i = 0; i < 14; i++) { const u = fr(t * 2 + i * 0.618); E(c, X - 130 + (i * 71) % 260, Y + 160 - u * 332 * lv, 15 * Math.sin(u * Math.PI), 9 * Math.sin(u * Math.PI), 0, '#fff6c899'); } c.restore();
  C(c, X, Y, 169, undefined, M('#7a2c0c', '#ffb44a', lv), 9); P(c, [[X - 54, Y - 192], [X + 54, Y - 192], [X + 30, Y - 150], [X - 30, Y - 150]], '#ff9a2e'); G(c, X, Y, 420, '#ff8a2a', 0.5 * lv * fl); G(c, X, ly, 170, '#fff0b0', 0.5); c.beginPath(); c.arc(X - 10, Y - 10, 128, 3.5, 4.4); c.strokeStyle = '#ffffff33'; c.lineWidth = 12; c.stroke();
  for (let i = 0; i < 90; i++) { const u = fr(t * (2 + (i % 2)) + i * 0.618), a = -Math.PI / 2 + ((i * 37) % 100 - 50) / 34, v = 220 + (i * 91) % 420, x = X + Math.cos(a) * v * u, y = Y - 195 + Math.sin(a) * v * u + 520 * u * u, q = 1 - u; L(c, [[x, y], [x - Math.cos(a) * 20 * q, y - (Math.sin(a) + 2 * u) * 20 * q]], M('#ff6a14', '#fff3b8', q), 4 * q + 0.5); } GR(c, 0.05);
};

export const Z0028MoldCasting: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
