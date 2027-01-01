import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Sambungan kawasan otak sebagai lengkung bertindih: lengkung menyala bergilir. Teknik: visualisasi data. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const os = (t: number, k = 1, ph = 0) => 0.5 - 0.5 * Math.cos(TAU * (k * t + ph));
const fr = (x: number) => ((x % 1) + 1) % 1;
const M = (a: string, b: string, u: number) => { const v = Math.min(1, Math.max(0, u)), p = (s: string, i: number) => parseInt(s.slice(i, i + 2), 16); return '#' + [1, 3, 5].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * v).toString(16).padStart(2, '0')).join(''); };
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number, f?: Paint, s?: Paint, l = 2) => { c.beginPath(); c.roundRect(x, y, w, h, r); FS(c, f, s, l); };
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, Math.max(0.01, r)); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const G = (c: Ctx, x: number, y: number, r: number, k: string, a = 1) => { const h = (v: number) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0'); c.fillStyle = RG(c, x, y, r, k + h(a), k + h(a * 0.38), k + h(a * 0.1), k + '00'); c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
const NA = 64, rw = mulberry32(88), AR = A(150, () => { const a = Math.floor(rw() * NA), b = Math.min(NA - 1, Math.max(0, a + Math.round((rw() - 0.5) * (rw() < 0.5 ? 26 : 110)))); return [Math.min(a, b), Math.max(a, b), rw(), rw()]; }).filter((a) => a[1] - a[0] > 2), KC = ['#ff6b6b', '#ffa94d', '#ffe066', '#69db7c', '#4dd4d4', '#5c9dff', '#b084ff', '#ff85c8'], col8 = (i: number) => KC[Math.floor((i / NA) * 8)], DG = A(NA, (i) => AR.filter((a) => a[0] === i || a[1] === i).length);

const draw = (c: Ctx, t: number) => {
  BG(c, '#0a1330', '#0e1a40', '#0a1230'); const X = (i: number) => 150 + (i / (NA - 1)) * 1620, Y = 850; G(c, 960, Y, 900, '#2f4a9a', 0.3); const act = (a: number[]) => Math.pow(os(t, 1, a[2]), 6); for (const a of [...AR].sort((p, q) => act(p) - act(q))) { const g = act(a), r = (X(a[1]) - X(a[0])) / 2, cx = X(a[0]) + r, ry = Math.min(690, r * 1.02); const k = LG(c, cx - r, 0, cx + r, 0, M(col8(a[0]), '#ffffff', g * 0.35), M(col8(a[1]), '#ffffff', g * 0.35)); c.globalAlpha = 0.2 + 0.8 * g; c.beginPath(); c.ellipse(cx, Y, r, ry, 0, Math.PI, TAU); c.strokeStyle = k; c.lineWidth = 1.8 + a[3] * 2.4 + 4 * g; c.stroke(); c.globalAlpha = 1; if (g > 0.05) { const u = fr(t * 3 + a[3]), h = Math.PI + u * Math.PI, x = cx + Math.cos(h) * r, y = Y + Math.sin(h) * ry; G(c, x, y, 46, '#ffffff', 0.8 * g); C(c, x, y, 6.5 * g, '#ffffff'); } }
  for (let i = 0; i < NA; i++) { const g = AR.reduce((s, a) => s + (a[0] === i || a[1] === i ? act(a) : 0), 0), r = 5 + DG[i] * 1.1, h = 18 + DG[i] * 7 + 22 * Math.min(2, g); R(c, X(i) - 7, Y + 26, 14, h, 5, LG(c, 0, Y + 26, 0, Y + 26 + h, col8(i), col8(i) + '33')); C(c, X(i), Y, r + 3 * Math.min(1, g), M(col8(i), '#ffffff', Math.min(0.8, g)), '#0a1330', 3); } for (let k = 0; k < 8; k++) R(c, X(k * 8) - 9, Y + 176, X(k * 8 + 7) - X(k * 8) + 18, 7, 3, KC[k]);
};

export const Z0076ConnectomeArcs: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
