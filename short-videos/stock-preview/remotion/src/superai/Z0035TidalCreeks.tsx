import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Alur pasang surut bercabang fraktal: cahaya air masuk ke cabang dan surut. Teknik: landskap udara. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sm = (x: number) => { const u = Math.min(1, Math.max(0, x)); return u * u * (3 - 2 * u); };
const os = (t: number, k = 1, ph = 0) => 0.5 - 0.5 * Math.cos(TAU * (k * t + ph));
const fr = (x: number) => ((x % 1) + 1) % 1;
const M = (a: string, b: string, u: number) => { const v = Math.min(1, Math.max(0, u)), p = (s: string, i: number) => parseInt(s.slice(i, i + 2), 16); return '#' + [1, 3, 5].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * v).toString(16).padStart(2, '0')).join(''); };
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const E = (c: Ctx, x: number, y: number, a: number, b: number, k: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), k, 0, TAU); FS(c, f, s, w); };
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
type K = {p: number[][]; d: number; w: number};
const CK: K[] = (() => { const r = mulberry32(58), o: K[] = []; const go = (x: number, y: number, a: number, l: number, d: number, w: number, n: number) => { if (n === 0 || w < 2.5) return; const p = [[x, y]]; let b = a; const k = 9; for (let i = 0; i < k; i++) { b += Math.sin(i * 1.3 + x * 0.01) * 0.24 + (r() - 0.5) * 0.3; x += (Math.cos(b) * l) / k; y += (Math.sin(b) * l) / k; p.push([x, y]); if (i > 1 && r() < 0.26) go(x, y, b + (r() < 0.5 ? -1 : 1) * (0.7 + r() * 0.5), l * (0.34 + r() * 0.3), d + (l * i) / k, w * 0.5, n - 2); } o.push({p, d, w}); go(x, y, a + (r() - 0.5) * 0.7, l * 0.8, d + l, w * 0.74, n - 1); go(x, y, a + (r() < 0.5 ? -1 : 1) * 0.75, l * 0.6, d + l, w * 0.58, n - 2); }; go(-40, 620, 0.02, 400, 0, 96, 9); go(-40, 1010, -0.25, 280, 60, 50, 7); go(-40, 190, 0.3, 300, 40, 56, 7); return o; })();

const draw = (c: Ctx, t: number) => {
  BG(c, '#8b7a63'); c.fillStyle = LG(c, 0, 0, W, 300, '#7d8a80', '#9a8468', '#b79a74', '#a58a66'); c.fillRect(0, 0, W, H);
  for (let i = 0; i < 90; i++) G(c, (i * 733) % W, (i * 421) % H, 90 + (i * 61) % 170, i % 3 ? '#6b5a46' : '#d3b98e', 0.26); for (let i = 0; i < 26; i++) G(c, 900 + (i * 197) % 1100, (i * 311) % H, 60 + (i * 41) % 130, '#7c8a4c', 0.36);
  const tide = 130 + 1550 * sm(os(t)); CK.forEach((k) => L(c, k.p, '#5a483788', k.w * 1.9 + 6)); CK.forEach((k) => L(c, k.p, '#d9c19a66', k.w * 1.35 + 5)); CK.forEach((k) => L(c, k.p, '#4b3d31', k.w * 1.05 + 1.5));
  CK.forEach((k) => { const ln = k.p.length * 1, q = cl((tide - k.d) / (ln * 34)); if (q <= 0) return; const p = PT(k.p, 0, q); if (p.length < 2) return; const e = Math.exp(-Math.max(0, tide - k.d - 200) / 420); L(c, p, M('#7fa9b8', '#f4fbff', e), k.w * (0.55 + 0.4 * q)); L(c, p, M('#b9d6de', '#ffffff', e), k.w * 0.26 * q); });
  CK.filter((k) => k.w > 20).forEach((k, i) => { for (let j = 0; j < 4; j++) { const u = fr(t * 2 + j / 4 + i * 0.13); if (k.d + u * 300 < tide) { const m = DP(k.p, u); T(c, m[0], m[1], m[2], 1, () => E(c, 0, (j - 1.5) * k.w * 0.12, 26, 2.5, 0, '#ffffffbb')); } } });
  c.fillStyle = RG(c, -120, 600, 520, '#dff2f6', '#a9cfd8cc', '#a9cfd800'); c.fillRect(0, 0, 420, H);
  for (let i = 0; i < 9; i++) { const u = fr(t + i * 0.11), x = 1650 - u * 1700 + (i % 3) * 30, y = 260 + i * 30 + 120 * u, w = 15 + 6 * wave(t, 16, i * 0.2); L(c, [[x - 9 + 34, y + 60], [x + 34, y + 54], [x + 9 + 34, y + 60]], '#2a201833', 4); L(c, [[x + 3, y - w], [x, y], [x + 3, y + w]], '#ffffff', 4.5); } GR(c, 0.1);
};

export const Z0035TidalCreeks: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
