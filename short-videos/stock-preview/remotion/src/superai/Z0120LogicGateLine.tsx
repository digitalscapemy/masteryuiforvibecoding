import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W, wave} from '../lib';

/** Litar get logik bersambung: denyut melalui bentuk get. Teknik: line art. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const fr = (x: number) => ((x % 1) + 1) % 1;
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number, f?: Paint, s?: Paint, l = 2) => { c.beginPath(); c.roundRect(x, y, w, h, r); FS(c, f, s, l); };
const Q = (c: Ctx, d: string, f?: Paint, s?: Paint, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
const DP = (p: number[][], u: number) => { const d = p.slice(1).map((q, i) => Math.hypot(q[0] - p[i][0], q[1] - p[i][1])); let s = Math.min(1, Math.max(0, u)) * d.reduce((a, b) => a + b, 0); for (let i = 0; i < d.length; i++) { if (s <= d[i] || i === d.length - 1) { const k = d[i] ? Math.min(1, s / d[i]) : 0; return [p[i][0] + (p[i + 1][0] - p[i][0]) * k, p[i][1] + (p[i + 1][1] - p[i][1]) * k, Math.atan2(p[i + 1][1] - p[i][1], p[i + 1][0] - p[i][0])]; } s -= d[i]; } return [p[0][0], p[0][1], 0]; };

const draw = (c: Ctx, t: number) => {
  BG(c, '#ffffff', '#f6f6f4'); for (let i = 0; i < 49; i++) for (let j = 0; j < 28; j++) C(c, i * 40, j * 40, 1.6, '#d8d8d4'); const IN = [[0, 2, 0.5], [0.25, 1, 0.5], [0.1, 3, 0.5], [0.4, 2, 0.5]], sg = (i: number, x: number) => { const s = IN[i], u = fr(t * s[1] * 1 - x * s[1] * 0.00022 + s[0]); return u < s[2] ? 1 : 0; }, v = (i: number) => (x: number) => sg(i, x), AN = (a: (x: number) => number, b: (x: number) => number) => (x: number) => a(x) & b(x), OR = (a: (x: number) => number, b: (x: number) => number) => (x: number) => a(x) | b(x), XR = (a: (x: number) => number, b: (x: number) => number) => (x: number) => a(x) ^ b(x), NT = (a: (x: number) => number) => (x: number) => 1 - a(x); const I4 = [v(0), v(1), v(2), v(3)], g1 = AN(I4[0], I4[1]), g2 = XR(I4[2], I4[3]), g3 = OR(g1, g2), g4 = NT(g2), g5 = AN(g3, g4);
  const wire = (p: number[][], f: (x: number) => number) => { L(c, p, '#1c1c1e', 5); const l = p.slice(1).reduce((s, q, i) => s + Math.hypot(q[0] - p[i][0], q[1] - p[i][1]), 0), n = Math.ceil(l / 9); for (let i = 0; i < n; i++) { const a = DP(p, i / n), b = DP(p, (i + 1) / n); if (f(a[0])) L(c, [a, b], '#e8352b', 9); } }; wire([[60, 330], [420, 330]], I4[0]); wire([[60, 430], [420, 430]], I4[1]); wire([[60, 700], [420, 700]], I4[2]); wire([[60, 800], [420, 800]], I4[3]); wire([[560, 380], [760, 380], [760, 470], [900, 470]], g1); wire([[570, 750], [690, 750], [690, 570], [900, 570]], g2); wire([[690, 750], [900, 750]], g2); wire([[1040, 520], [1220, 520], [1220, 590], [1340, 590]], g3); wire([[1040, 750], [1220, 750], [1220, 690], [1340, 690]], g4); wire([[1480, 640], [1700, 640]], g5); C(c, 690, 750, 10, '#1c1c1e');
  const gt = (x: number, y: number, k: string, f: (x: number) => number) => { const on = f(x + 120); T(c, x, y, 0, 1, () => { const F = on ? '#ffe3e0' : '#ffffff', K = '#1c1c1e'; if (k === 'and') Q(c, 'M-60 -76H4C52 -76 80 -40 80 0C80 40 52 76 4 76H-60Z', F, K, 9); else if (k === 'or' || k === 'xor') { Q(c, 'M-66 -76C-14 -76 50 -62 82 0C50 62 -14 76 -66 76C-34 30 -34 -30 -66 -76Z', F, K, 9); if (k === 'xor') Q(c, 'M-88 -76C-56 -30 -56 30 -88 76', undefined, K, 9); } else { Q(c, 'M-60 -66L56 0L-60 66Z', F, K, 9); C(c, 72, 0, 15, F, K, 8); } const s = 0.5 + 0.5 * wave(t, 2); void s; C(c, k === 'not' ? -26 : 0, 0, 13, on ? '#e8352b' : '#d8d8d4'); }); }; gt(480, 380, 'and', g1); gt(486, 750, 'xor', g2); gt(960, 520, 'or', g3); gt(960, 750, 'not', g4); gt(1400, 640, 'and', g5); I4.forEach((f, i) => { const y = [330, 430, 700, 800][i], on = f(60); R(c, 24, y - 26, 52, 52, 12, on ? '#e8352b' : '#ffffff', '#1c1c1e', 7); }); const on = g5(1700); if (on) { for (let i = 0; i < 10; i++) { const a = (i / 10) * TAU; L(c, [[1750 + Math.cos(a) * 66, 640 + Math.sin(a) * 66], [1750 + Math.cos(a) * 92, 640 + Math.sin(a) * 92]], '#e8352b', 8); } } C(c, 1750, 640, 46, on ? '#e8352b' : '#ffffff', '#1c1c1e', 9); C(c, 1736, 624, 10, '#ffffff');
};

export const Z0120LogicGateLine: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
