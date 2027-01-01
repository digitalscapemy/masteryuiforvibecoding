import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Salamander lahir dari bara: cahaya menyapu badan, bara berkelip. Teknik: kaca warna. */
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
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, Math.max(0.01, r)); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const G = (c: Ctx, x: number, y: number, r: number, k: string, a = 1) => { const h = (v: number) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0'); c.fillStyle = RG(c, x, y, r, k + h(a), k + h(a * 0.38), k + h(a * 0.1), k + '00'); c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
const rh = mulberry32(64), GXN = 17, GYN = 10, PTS = A(GYN + 1, (j) => A(GXN + 1, (i) => [i * 120 - 60 + (j % 2) * 30 + (rh() - 0.5) * 66, j * 118 - 50 + (rh() - 0.5) * 60]));
const SPN = A(60, (i) => { const u = i / 59, x = 330 + u * 1150, y = 560 + 170 * Math.sin(u * 7.2 + 0.5) * (0.55 + 0.55 * u); return [x, y]; }), WD = (u: number) => u < 0.16 ? 46 + 42 * Math.sin((u / 0.16) * Math.PI * 0.9) : u < 0.62 ? 62 + 16 * Math.sin(((u - 0.16) / 0.46) * Math.PI) : 62 * Math.pow((1 - u) / 0.38, 0.8) + 3;

const draw = (c: Ctx, t: number) => {
  const lt = (x: number, y: number) => 0.5 + 0.5 * Math.sin(x * 0.0035 + y * 0.002 - TAU * t); BG(c, '#07080d');
  for (let j = 0; j < GYN; j++) for (let i = 0; i < GXN; i++) for (const q of [[PTS[j][i], PTS[j][i + 1], PTS[j + 1][i]], [PTS[j][i + 1], PTS[j + 1][i + 1], PTS[j + 1][i]]]) { const x = (q[0][0] + q[1][0] + q[2][0]) / 3, y = (q[0][1] + q[1][1] + q[2][1]) / 3, h = ((i * 7 + j * 11 + (q === q ? Math.floor(x) : 0)) % 10) / 10, em = cl((y - 760) / 240), fl = os(t, 2, h), base = em > 0.05 ? M(M('#a8231c', '#ff8a1e', h), '#ffe07a', em * fl * 0.9) : M(M('#14336e', '#2c6fb0', h), '#4aa3b8', cl((400 - y) / 500)); P(c, q, M(M(base, '#05070f', 0.42), M(base, '#ffffff', 0.34), lt(x, y)), '#0a0b10', 9); }
  const n = 60, sd = (s: number) => SPN.map((p, i) => { const a = SPN[Math.max(0, i - 1)], b = SPN[Math.min(n - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]), w = WD(i / 59) * s; return [p[0] - ((b[1] - a[1]) / l) * w, p[1] + ((b[0] - a[0]) / l) * w]; }), up = sd(-1), dn = sd(1);
  for (const [u, s] of [[0.24, 1], [0.24, -1], [0.56, 1], [0.56, -1]]) { const i = Math.round(u * 59), p = (s > 0 ? dn : up)[i], a = s > 0 ? 1.3 : -1.3, b = a + (u < 0.4 ? 0.7 : -0.6) * s + 0.12 * wave(t, 1, u), k = [p[0] + Math.cos(a) * 92, p[1] + Math.sin(a) * 92], e = [k[0] + Math.cos(b) * 74, k[1] + Math.sin(b) * 74]; L(c, [[p[0], p[1] - s * 26], k, e], '#0a0b10', 54); L(c, [[p[0], p[1] - s * 26], k, e], M('#e0601a', '#ffd06a', lt(k[0], k[1])), 36); for (let f = -1; f < 2; f++) { const z = [e[0] + Math.cos(b + f * 0.6) * 42, e[1] + Math.sin(b + f * 0.6) * 42]; L(c, [e, z], '#0a0b10', 24); L(c, [e, z], '#ffb23e', 10); C(c, z[0], z[1], 12, '#ffd87a', '#0a0b10', 5); } }
  G(c, 900, 600, 700, '#ff8a2a', 0.2); for (let i = 0; i < n - 1; i += 2) { const j = Math.min(n - 1, i + 2), m = lt(SPN[i][0], SPN[i][1]), h = (i % 6) / 6; P(c, [up[i], up[j], SPN[j], SPN[i]], M(M('#d8341e', '#ff8a1e', h), '#fff0a8', m * 0.72), '#0a0b10', 8); P(c, [dn[i], dn[j], SPN[j], SPN[i]], M(M('#f06a1e', '#ffb83a', h), '#fff6c8', m * 0.72), '#0a0b10', 8); }
  for (let i = 10; i < 44; i += 6) { const p = SPN[i]; C(c, p[0], p[1], 21, M('#2a7fd0', '#b8f0ff', lt(p[0], p[1])), '#0a0b10', 8); } for (const q of [up[6], dn[6]]) { C(c, mx(q[0], SPN[6][0], 0.28), mx(q[1], SPN[6][1], 0.28), 17, '#fff3b8', '#0a0b10', 8); C(c, mx(q[0], SPN[6][0], 0.28), mx(q[1], SPN[6][1], 0.28), 6, '#0a0b10'); } L(c, up, '#0a0b10', 15); L(c, dn, '#0a0b10', 15); L(c, [up[0], [SPN[0][0] - 46, SPN[0][1] + 6], dn[0]], '#0a0b10', 15); P(c, [up[0], [SPN[0][0] - 46, SPN[0][1] + 6], dn[0]], '#ff9a3a', '#0a0b10', 8);
  for (let i = 0; i < 5; i++) { const x = fr(t + i / 5) * 2700 - 600; c.fillStyle = LG(c, x, 0, x + 260, 0, '#ffffff00', '#ffffff1c', '#ffffff00'); P(c, [[x, 0], [x + 260, 0], [x + 60, H], [x - 200, H]], c.fillStyle); }
};

export const Z0043SalamanderGlass: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
