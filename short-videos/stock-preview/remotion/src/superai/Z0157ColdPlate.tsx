import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W, wave} from '../lib';

/** Plat sejuk bersaluran mikro: cecair biru jadi merah berliku. Teknik: makro lutsinar. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mx = (a: number, b: number, u: number) => a + (b - a) * u;
const os = (t: number, k = 1, ph = 0) => 0.5 - 0.5 * Math.cos(TAU * (k * t + ph));
const fr = (x: number) => ((x % 1) + 1) % 1;
const M = (a: string, b: string, u: number) => { const v = Math.min(1, Math.max(0, u)), p = (s: string, i: number) => parseInt(s.slice(i, i + 2), 16); return '#' + [1, 3, 5].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * v).toString(16).padStart(2, '0')).join(''); };
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: number[][], f?: Paint, s?: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number, f?: Paint, s?: Paint, l = 2) => { c.beginPath(); c.roundRect(x, y, w, h, r); FS(c, f, s, l); };
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, Math.max(0.01, r)); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const G = (c: Ctx, x: number, y: number, r: number, k: string, a = 1) => { const h = (v: number) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0'); c.fillStyle = RG(c, x, y, r, k + h(a), k + h(a * 0.38), k + h(a * 0.1), k + '00'); c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
const DP = (p: number[][], u: number) => { const d = p.slice(1).map((q, i) => Math.hypot(q[0] - p[i][0], q[1] - p[i][1])); let s = Math.min(1, Math.max(0, u)) * d.reduce((a, b) => a + b, 0); for (let i = 0; i < d.length; i++) { if (s <= d[i] || i === d.length - 1) { const k = d[i] ? Math.min(1, s / d[i]) : 0; return [p[i][0] + (p[i + 1][0] - p[i][0]) * k, p[i][1] + (p[i + 1][1] - p[i][1]) * k, Math.atan2(p[i + 1][1] - p[i][1], p[i + 1][0] - p[i][0])]; } s -= d[i]; } return [p[0][0], p[0][1], 0]; };

const draw = (c: Ctx, t: number) => {
  BG(c, '#e8edf2', '#d3dce5', '#bfcbd7'); G(c, 500, 200, 1000, '#ffffff', 0.9); const X0 = 190, Y0 = 130, PW2 = 1060, PH = 820; R(c, X0 + 24, Y0 + 36, PW2, PH, 50, '#6f839a55'); R(c, X0, Y0, PW2, PH, 50, LG(c, X0, Y0, X0 + PW2, Y0 + PH, '#c98a5a', '#f0bc8c', '#a86a3e')); R(c, X0 + 16, Y0 + 16, PW2 - 32, PH - 32, 40, LG(c, X0, Y0, X0 + PW2, Y0 + PH, '#e0a878', '#b87c4e')); const pa: number[][] = [], nL = 9, gp = 72, yt = Y0 + 120, xl = X0 + 170, xr = X0 + PW2 - 170; pa.push([X0 - 260, yt]); for (let i = 0; i < nL; i++) { const y = yt + i * gp, l = i % 2 === 0; const a = l ? xl : xr, b = l ? xr : xl; pa.push([a, y]); for (let k = 1; k < 10; k++) { pa.push([mx(a, b, k / 10), y]); } pa.push([b, y]); if (i < nL - 1) for (let k = 1; k < 9; k++) { const h = -Math.PI / 2 + (k / 9) * Math.PI; pa.push([b + (l ? 1 : -1) * Math.cos(h) * (gp / 2), y + gp / 2 + Math.sin(h) * (gp / 2)]); } } pa.push([W + 60, yt + (nL - 1) * gp]); const TL = pa.slice(1).reduce((s, q, i) => s + Math.hypot(q[0] - pa[i][0], q[1] - pa[i][1]), 0); R(c, X0 - 290, yt - 34, 320, 68, 20, '#5a6b7c'); R(c, X0 - 290, yt - 28, 320, 20, 10, '#c9d6e2'); R(c, X0 + PW2 - 30, yt + (nL - 1) * gp - 34, 800, 68, 20, '#5a6b7c'); R(c, X0 + PW2 - 30, yt + (nL - 1) * gp - 28, 800, 20, 10, '#c9d6e2');
  L(c, pa, '#6a3a1c88', 58); L(c, pa, '#fff6ee66', 52); let ac = 0; const KT = (u: number) => u < 0.5 ? M('#2f8ff0', '#9a6ad8', u * 2) : M('#9a6ad8', '#ff4a3a', u * 2 - 1); const ht = (x: number, y: number) => Math.exp(-(((x - 720) / 260) ** 2) - (((y - 540) / 210) ** 2)); for (let i = 0; i < pa.length - 1; i++) { const l = Math.hypot(pa[i + 1][0] - pa[i][0], pa[i + 1][1] - pa[i][1]), u = ac / TL; ac += l; L(c, [pa[i], pa[i + 1]], KT(cl(u * 0.9 + 0.12 * ht(pa[i][0], pa[i][1]) * (1 + 0.5 * wave(t, 1)))), 42); } L(c, pa.map((p) => [p[0] - 2, p[1] - 12]), '#ffffff66', 6); for (let k = 0; k < 90; k++) { const u = fr(k / 90 + t * 1), m = DP(pa, u), o = ((k * 7) % 9 - 4) * 3.2; C(c, m[0] - Math.sin(m[2]) * o, m[1] + Math.cos(m[2]) * o, 3.5 + (k % 4) * 1.6, '#ffffffbb'); } const cx = 720, cy = yt + 4 * gp, cs = 210; const g = os(t, 1); G(c, cx, cy, 460, '#ff6a3a', 0.28 + 0.2 * g); R(c, cx - cs, cy - cs, cs * 2, cs * 2, 16, '#ff7a4a1f', '#ffffffaa', 5); for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) R(c, cx - 180 + i * 76, cy - 180 + j * 76, 56, 56, 6, undefined, `rgba(255,255,255,${0.16 + 0.5 * Math.pow(os(t, 2, (i + j) * 0.1), 3)})`, 4); R(c, X0 + 16, Y0 + 16, PW2 - 32, PH - 32, 40, LG(c, X0, Y0, X0 + PW2, Y0 + PH, '#ffffff66', '#ffffff08', '#ffffff2a', '#ffffff00'), '#ffffffcc', 4); P(c, [[X0 + 120, Y0 + 24], [X0 + 300, Y0 + 24], [X0 + 30, Y0 + 420], [X0 + 24, Y0 + 180]], '#ffffff22'); for (const [x, y] of [[X0 + 60, Y0 + 60], [X0 + PW2 - 60, Y0 + 60], [X0 + 60, Y0 + PH - 60], [X0 + PW2 - 60, Y0 + PH - 60]]) { C(c, x, y, 26, LG(c, x - 20, y - 20, x + 20, y + 20, '#ffffff', '#8a98a8'), '#5a6b7c', 4); P(c, A(6, (i) => [x + Math.cos(i * 1.047) * 12, y + Math.sin(i * 1.047) * 12]), '#4a5868'); }
};

export const Z0157ColdPlate: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
