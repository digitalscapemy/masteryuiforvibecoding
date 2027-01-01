import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Nukleus membelah berantai: neutron kena, belahan merebak berganda. Teknik: infografik bulat. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sm = (x: number) => { const u = Math.min(1, Math.max(0, x)); return u * u * (3 - 2 * u); };
const mx = (a: number, b: number, u: number) => a + (b - a) * u;
const fr = (x: number) => ((x % 1) + 1) % 1;
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const rj = mulberry32(95), CL = A(19, (i) => { const a = i * 2.4, d = Math.sqrt(i / 19); return [Math.cos(a) * d, Math.sin(a) * d, i % 2]; }); const LV = [[[260, 560]], [[620, 340], [620, 780]], [[1010, 200], [1010, 450], [1010, 670], [1010, 920]], A(8, (i) => [1420, 122 + i * 119.5]), A(16, (i) => [1800, 92 + i * 60])];

const draw = (c: Ctx, t: number) => {
  BG(c, '#fbf1de'); for (let i = 0; i < 46; i++) for (let j = 0; j < 27; j++) C(c, 20 + i * 42, 10 + j * 42, 2.4, '#e5d3b2'); void rj; const nuc = (x: number, y: number, r: number, sh = 0, q = CL) => { for (const p of q) C(c, x + p[0] * r + sh * wave(t, 30, p[0]) * 3, y + p[1] * r + sh * wave(t, 30, p[1] + 0.3) * 3, r * 0.27, p[2] ? '#e5482f' : '#2f5fa8', '#fbf1de', r * 0.05); };
  const neu = (x: number, y: number, r: number, a: number) => { L(c, [[x - Math.cos(a) * r * 5, y - Math.sin(a) * r * 5], [x, y]], '#f2b13a88', r * 1.1); C(c, x, y, r, '#f2b13a', '#1f2c47', 3); }; const T0 = [0.06, 0.22, 0.38, 0.54, 0.7], u = fr(t + 0.9), fade = 1 - sm((u - 0.9) / 0.06), born = sm((u - 0.965) / 0.035) + (u < 0.9 ? 1 : 0);
  c.globalAlpha = 1; for (let l = 0; l < 4; l++) LV[l].forEach((p, i) => { for (const k of [0, 1]) { const e = LV[l + 1][i * 2 + k]; L(c, [p, e], '#c9ad7a', 5); } });
  { const q = cl(u / T0[0]); if (q < 1 && u < 0.5) neu(mx(-60, 220, q), 560, 15, 0); }
  LV.forEach((lv, l) => lv.forEach((p, i) => { const r = [112, 88, 64, 42, 27][l], v = u - T0[l], f = l === 4 ? 0 : cl(v / 0.3); if (v < 0 || l === 4) { const b = u > 0.9 ? sm((u - 0.965) / 0.035) : 1; if (b > 0.02 && (v < 0 || l < 4 || u < 0.9 || u > 0.96)) nuc(p[0], p[1], r * b * (l === 4 && v > 0 && u < 0.9 ? 1 + 0.25 * Math.exp(-v * 18) : 1), v > -0.03 ? 1 : 0); if (l === 4 && v > 0 && u < 0.93) { const z = cl(v / 0.1); C(c, p[0], p[1], r * (1 + z * 1.4), undefined, `rgba(229,72,47,${1 - z})`, 5); } } else { const al = u > 0.9 ? fade : 1, d = 1 - Math.pow(1 - f, 3); if (v < 0.09) { const z = v / 0.09; C(c, p[0], p[1], r * (1 + z * 2.2), undefined, `rgba(229,72,47,${1 - z})`, 12 * (1 - z) + 1); for (let k = 0; k < 10; k++) { const a = k * 0.628; L(c, [[p[0] + Math.cos(a) * r * (1.1 + z), p[1] + Math.sin(a) * r * (1.1 + z)], [p[0] + Math.cos(a) * r * (1.4 + z * 1.5), p[1] + Math.sin(a) * r * (1.4 + z * 1.5)]], `rgba(242,177,58,${1 - z})`, 7); } } if (al > 0.02 && u < 0.965) { c.globalAlpha = al; for (const k of [-1, 1]) nuc(p[0] + d * r * 0.55, p[1] + k * d * r * 1.05, r * 0.68, 0, CL.slice(0, 10)); c.globalAlpha = 1; } else if (u >= 0.965) nuc(p[0], p[1], r * sm((u - 0.965) / 0.035)); if (v < 0.16) for (const k of [0, 1]) { const e = LV[l + 1][i * 2 + k], a = Math.atan2(e[1] - p[1], e[0] - p[0]), z = v / 0.16; neu(mx(p[0], e[0], z), mx(p[1], e[1], z), [20, 17, 13, 9][l], a); } } })); void born;
};

export const Z0048FissionCascade: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
