import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Biji benih berakar jejak litar: akar tembaga memanjang, denyut mengalir. Teknik: keratan rentas. */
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
const Q = (c: Ctx, d: string, f?: Paint, s?: Paint, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, Math.max(0.01, r)); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const G = (c: Ctx, x: number, y: number, r: number, k: string, a = 1) => { const h = (v: number) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0'); c.fillStyle = RG(c, x, y, r, k + h(a), k + h(a * 0.38), k + h(a * 0.1), k + '00'); c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.08) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };
const DP = (p: number[][], u: number) => { const d = p.slice(1).map((q, i) => Math.hypot(q[0] - p[i][0], q[1] - p[i][1])); let s = Math.min(1, Math.max(0, u)) * d.reduce((a, b) => a + b, 0); for (let i = 0; i < d.length; i++) { if (s <= d[i] || i === d.length - 1) { const k = d[i] ? Math.min(1, s / d[i]) : 0; return [p[i][0] + (p[i + 1][0] - p[i][0]) * k, p[i][1] + (p[i + 1][1] - p[i][1]) * k, Math.atan2(p[i + 1][1] - p[i][1], p[i + 1][0] - p[i][0])]; } s -= d[i]; } return [p[0][0], p[0][1], 0]; };
/** Potongan laluan dari pecahan a ke b. */
const PT = (p: number[][], a: number, b: number) => { const o: number[][] = [], d = p.slice(1).map((q, i) => Math.hypot(q[0] - p[i][0], q[1] - p[i][1])), all = d.reduce((x, y) => x + y, 0); let s = 0; for (let i = 0; i < d.length; i++) { const u = (Math.max(0, a) * all - s) / d[i], v = (Math.min(1, b) * all - s) / d[i]; if (v > 0 && u < 1) { const f = (k: number) => [p[i][0] + (p[i + 1][0] - p[i][0]) * k, p[i][1] + (p[i + 1][1] - p[i][1]) * k]; if (!o.length) o.push(f(Math.max(0, u))); o.push(f(Math.min(1, v))); } s += d[i]; } return o; };
const r2 = mulberry32(14), SX = 620, SY = 520;
const ROOT: number[][][] = (() => { const o: number[][][] = []; const grow = (x: number, y: number, dx: number, n: number) => { const p = [[x, y]]; let d = dx; for (let i = 0; i < n; i++) { const l = 40 + r2() * 60, m = r2(); if (m < 0.5) y += l; else { x += d * l; y += l; } p.push([x, y]); if (i > 0 && r2() < 0.62 && n > 2) grow(x, y, r2() < 0.5 ? -1 : 1, n - 2); if (r2() < 0.3) d = -d; if (y > 985) break; } o.push(p); }; for (let i = 0; i < 7; i++) grow(SX - 60 + i * 20, SY + 50, i < 3 ? -1 : i > 3 ? 1 : 0, 7); return o; })();
const PEB = A(150, () => [r2() * W, 500 + r2() * 560, 5 + r2() * 24, r2(), r2()]);

const draw = (c: Ctx, t: number) => {
  BG(c, '#dff0e4', '#f4efd8'); G(c, 1500, 190, 620, '#fff6c9', 1);
  for (let k = 0; k < 3; k++) { const q = A(22, (i) => [i * 92, 330 + k * 38 + Math.sin(i * 0.5 + k * 2) * 26]); P(c, [[-20, 700], ...q, [1960, 700]], ['#c6dfc3', '#a9cfae', '#8bbd96'][k]); }
  const top = A(40, (i) => [i * 50 - 10, 448 + Math.sin(i * 0.7) * 8 + Math.sin(i * 1.9) * 4]);
  P(c, [...top, [W + 40, H], [-10, H]], LG(c, 0, 450, 0, H, '#6b4630', '#4b2f22', '#2b1a15'));
  L(c, top, '#4f8f4a', 22); for (let i = 0; i < 190; i++) { const x = i * 10.3, h = 14 + (i * 37) % 24; L(c, [[x, 448], [x + 5 * wave(t, 2, i / 40), 444 - h]], i % 3 ? '#5fa356' : '#3f7d3f', 4); }
  for (const p of PEB) E(c, p[0], p[1], p[2], p[2] * 0.66, p[3] * 3, M('#7c5540', '#a8876b', p[4]), undefined);
  for (let k = 0; k < 3; k++) L(c, A(30, (i) => [i * 70, 650 + k * 145 + Math.sin(i * 0.6 + k) * 16]), '#1d110d55', 5);
  const g = 0.62 + 0.38 * os(t);
  ROOT.forEach((p, i) => { const q = PT(p, 0, g); if (q.length < 2) return; L(c, q, '#1c0f0a', 17); L(c, q, '#c9743a', 9); L(c, q, '#f0a567', 3); const e = q[q.length - 1]; C(c, e[0], e[1], 14, '#c9743a', '#1c0f0a', 4); C(c, e[0], e[1], 6, '#ffe3b8'); for (let k = 0; k < 2; k++) { const u = fr(t * 2 + i * 0.13 + k / 2) * g, m = DP(p, u); G(c, m[0], m[1], 30, '#aaffb0', 0.9); C(c, m[0], m[1], 5, '#f4fff0'); } });
  const sw = 14 * wave(t, 1);
  c.beginPath(); c.moveTo(SX, SY - 20); c.bezierCurveTo(SX - 6, 400, SX + 26, 320, SX + sw, 215); c.strokeStyle = '#2f7d45'; c.lineWidth = 24; c.stroke(); c.strokeStyle = '#6fc077'; c.lineWidth = 9; c.stroke();
  for (const d of [-1, 1]) T(c, SX + sw, 220, d * (0.25 + 0.09 * wave(t, 2, d * 0.1)), 1, () => { Q(c, `M0 0C${d * 40} -110 ${d * 190} -150 ${d * 270} -110C${d * 240} -20 ${d * 110} 40 0 0Z`, LG(c, 0, -130, 0, 20, '#8fdc84', '#349156')); for (let i = 1; i < 6; i++) L(c, [[d * i * 36, -i * 17], [d * (i * 36 + 26), -i * 17 - 34], [d * (i * 36 + 50), -i * 17 - 34]], '#d8ffc9', 3); L(c, [[0, 0], [d * 240, -102]], '#d8ffc9', 4); });
  T(c, SX, SY + 10, -0.2, 1, () => { E(c, 0, 0, 104, 74, 0, RG(c, -30, -30, 150, '#ffdb9c', '#d08a46', '#7a4320'), '#3a1e0f', 5); E(c, -8, 2, 62, 40, 0.1, RG(c, 0, 0, 62, '#fff8d8', '#ffe08a', '#ffb84b')); for (let i = 0; i < 4; i++) L(c, [[-45 + i * 22, -14], [-45 + i * 22, 8], [-32 + i * 22, 20]], '#a3541e', 4); });
  GR(c, 0.06);
};

export const Z0004SeedCircuit: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
