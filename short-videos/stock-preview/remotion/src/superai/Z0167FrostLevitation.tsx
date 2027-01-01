import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Magnet terapung atas superkonduktor beku: terapung berputar, kabus sejuk melimpah. Teknik: makro realistik. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const mx = (a: number, b: number, u: number) => a + (b - a) * u;
const os = (t: number, k = 1, ph = 0) => 0.5 - 0.5 * Math.cos(TAU * (k * t + ph));
const fr = (x: number) => ((x % 1) + 1) % 1;
const M = (a: string, b: string, u: number) => { const v = Math.min(1, Math.max(0, u)), p = (s: string, i: number) => parseInt(s.slice(i, i + 2), 16); return '#' + [1, 3, 5].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * v).toString(16).padStart(2, '0')).join(''); };
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: number[][], f?: Paint, s?: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const E = (c: Ctx, x: number, y: number, a: number, b: number, k: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), k, 0, TAU); FS(c, f, s, w); };
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, Math.max(0.01, r)); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const G = (c: Ctx, x: number, y: number, r: number, k: string, a = 1) => { const h = (v: number) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0'); c.fillStyle = RG(c, x, y, r, k + h(a), k + h(a * 0.38), k + h(a * 0.1), k + '00'); c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.08) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };

const draw = (c: Ctx, t: number) => {
  BG(c, '#0c1018', '#161d2a', '#090c12'); const X = 700, TY = 800; G(c, X, 480, 760, '#5f9ad8', 0.28); c.fillStyle = LG(c, 0, TY, 0, H, '#2a3342', '#12161f'); c.fillRect(0, TY, W, H - TY); L(c, [[0, TY], [W, TY]], '#5a6a82', 4); const cyl = (y: number, rx: number, ry: number, h: number, k: string[], top: Paint) => { P(c, [...A(40, (i) => { const a = Math.PI - (i / 39) * Math.PI; return [X + Math.cos(a) * rx, y + Math.sin(a) * ry]; }), ...A(40, (i) => { const a = (i / 39) * Math.PI; return [X + Math.cos(a) * rx, y + h + Math.sin(a) * ry]; })], LG(c, X - rx, 0, X + rx, 0, ...k)); E(c, X, y, rx, ry, 0, top); }; cyl(TY - 30, 390, 96, 100, ['#3a4456', '#aebccf', '#5f6c82', '#2a3240'], LG(c, X - 390, 0, X + 390, 0, '#6a788e', '#dfe8f4', '#7f8da4')); cyl(TY - 116, 270, 66, 90, ['#1c2530', '#5f7088', '#dff0ff', '#4a5a70', '#1c2530'], LG(c, X - 270, TY - 180, X + 270, TY - 50, '#8fa8c4', '#f4fbff', '#a8c0d8')); for (let i = 0; i < 260; i++) { const a = i * 2.4, r = Math.sqrt((i % 130) / 130), x = X + Math.cos(a) * r * 264, y = TY - 116 + Math.sin(a) * r * 64, tw = 0.4 + 0.6 * os(t, 2, fr(i * 0.37)); T(c, x, y, i, 0.5 + (i % 5) * 0.14, () => { for (let k = 0; k < 3; k++) L(c, [[-6 * Math.cos(k * 1.047), -6 * Math.sin(k * 1.047)], [6 * Math.cos(k * 1.047), 6 * Math.sin(k * 1.047)]], `rgba(255,255,255,${tw * 0.9})`, 1.8); }); } for (let i = 0; i < 46; i++) { const a = (i / 46) * Math.PI, x = X + Math.cos(a) * 270, y = TY - 116 + Math.sin(a) * 66; L(c, [[x, y], [x, y + 12 + (i * 37) % 40]], '#eaf6ffbb', 7); }
  const by = TY - 330 + 9 * wave(t, 2); for (let k = 0; k < 7; k++) for (const d of [-1, 1]) { const w = 90 + k * 46, g = 0.2 + 0.5 * Math.pow(os(t, 2, -k / 7), 2); c.beginPath(); c.moveTo(X + d * 44, by - 46); c.bezierCurveTo(X + d * (w + 60), by - 150 - k * 18, X + d * (w + 150), by + 120, X + d * (w * 0.6 + 90), TY - 150 - k * 3); c.bezierCurveTo(X + d * (w * 0.4 + 40), TY - 180, X + d * 90, by + 110, X + d * 44, by + 46); c.strokeStyle = `rgba(120,200,255,${g * (1 - k * 0.1)})`; c.lineWidth = 3; c.stroke(); } E(c, X, TY - 118, 130, 26, 0, '#0c182888'); { const ro = TAU * t * 2, s = 88, ys = 0.34; const pt = (i: number, z: number) => [X + Math.cos(ro + i * 1.5708) * s * 1.35, by + Math.sin(ro + i * 1.5708) * s * 1.35 * ys + z]; for (let i = 0; i < 4; i++) { const m = ro + i * 1.5708 + 0.785; if (Math.sin(m) < 0) continue; const a = pt(i, -44), b = pt(i + 1, -44), l = 0.5 + 0.5 * Math.cos(m - 2.2); P(c, [a, b, [b[0], b[1] + 88], [a[0], a[1] + 88]], LG(c, a[0], a[1], b[0], b[1] + 88, M('#7a5410', '#ffeaa8', l), M('#5a3c0a', '#e0a838', l)), '#fff3c8', 3); } P(c, A(4, (i) => pt(i, -44)), LG(c, X - 110, by - 80, X + 110, by, '#fff6d0', '#f0c04a', '#ffe9a0'), '#fffbe6', 3); } G(c, X, by, 230, '#ffe9a8', 0.22);
  for (let i = 0; i < 80; i++) { const u = fr(t * (1 + (i % 2)) + i * 0.618), a = i * 2.4, dir = Math.cos(a), d = 200 + u * 620; const x = X + dir * d, fall = Math.min(1, u * 2.6), y = mx(TY - 110 + Math.sin(a) * 40, TY + 46 + ((i * 37) % 130), fall * fall) + 8 * Math.sin(u * 9 + i); G(c, x, y, 60 + u * 150, '#dff0ff', 0.2 * Math.sin(u * Math.PI)); } for (let i = 0; i < 24; i++) { const u = fr(t * 2 + i * 0.618); G(c, X - 240 + (i * 97) % 480 + 20 * Math.sin(u * 7 + i), TY - 120 - u * 150, 30 + u * 60, '#eaf6ff', 0.2 * Math.sin(u * Math.PI)); } GR(c, 0.05);
};

export const Z0167FrostLevitation: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
