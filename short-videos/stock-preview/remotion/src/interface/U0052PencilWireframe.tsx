import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Pensel melukis wireframe halaman lalu dipadam. Teknik: lakaran pensel. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
type Pt = number[];
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const sn = (t: number, k = 1, ph = 0) => Math.sin(TAU * (k * t + ph));
const sm = (x: number, a = 0, b = 1) => { const u = cl((x - a) / (b - a)); return u * u * (3 - 2 * u); };
const lp = (a: number, b: number, u: number) => a + (b - a) * u;
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const al = (h: string, a: number) => `rgba(${hx(h).join(',')},${cl(a)})`;
const FS = (c: Ctx, f?: Paint | null, s?: Paint | null, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: Pt[], f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: Pt[], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const SM = (c: Ctx, p: Pt[], closed: boolean, f?: Paint | null, s?: Paint | null, w = 2) => { const n = p.length, m = (a: Pt, b: Pt) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; c.beginPath(); if (closed) { const q = m(p[n - 1], p[0]); c.moveTo(q[0], q[1]); p.forEach((v, i) => { const e = m(v, p[(i + 1) % n]); c.quadraticCurveTo(v[0], v[1], e[0], e[1]); }); c.closePath(); } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) { const e = i === n - 2 ? p[n - 1] : m(p[i], p[i + 1]); c.quadraticCurveTo(p[i][0], p[i][1], e[0], e[1]); } } FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], f?: Paint | null, s?: Paint | null, l = 2) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); FS(c, f, s, l); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => ks(c.createRadialGradient(x, y, 0, x, y, r), k);
const GL = (c: Ctx, x: number, y: number, r: number, h: string, a = 0.5) => { c.fillStyle = RG(c, x, y, r, al(h, a), al(h, a * 0.35), al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
const OP = (c: Ctx, a: number, f: () => void) => { if (a <= 0.003) return; const o = c.globalAlpha; c.globalAlpha = o * cl(a); f(); c.globalAlpha = o; };
const SH = (c: Ctx, x: number, y: number, w: number, h: number, r: number, b: number, a = 0.25, k = '#000000') => { const n = 18; for (let i = 0; i < n; i++) { const q = b * (1 - (2 * i) / (n - 1)); R(c, x - q, y - q, w + q * 2, h + q * 2, Math.max(0, r + q), al(k, (a / n) * 1.35)); } };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };
const SK = (c: Ctx, p: Pt[], k: Paint, w = 3, sd = 1, j = 4) => { for (let n = 0; n < 2; n++) { const q = mulberry32(sd * 17 + n), o: Pt[] = []; for (let i = 0; i < p.length - 1; i++) { const d = Math.hypot(p[i + 1][0] - p[i][0], p[i + 1][1] - p[i][1]), m = Math.max(1, Math.round(d / 70)); for (let s = i ? 1 : 0; s <= m; s++) o.push([lp(p[i][0], p[i + 1][0], s / m) + (q() - 0.5) * j, lp(p[i][1], p[i + 1][1], s / m) + (q() - 0.5) * j]); } L(c, o, k, w * (n ? 0.6 : 1)); } };

const box = (x: number, y: number, w: number, h: number) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y]], ln = (x: number, y: number, w: number) => [[x, y], [x + w, y]];
const ST0: Pt[][] = [box(300, 150, 780, 800), ln(300, 222, 780), box(330, 172, 60, 28), ln(760, 186, 70), ln(850, 186, 70), box(950, 168, 100, 36), ln(340, 290, 320), ln(340, 325, 260), ln(340, 366, 290), box(340, 400, 130, 46), box(710, 260, 330, 210), [[710, 260], [1040, 470]], [[1040, 260], [710, 470]], box(340, 530, 210, 170), box(585, 530, 210, 170), box(830, 530, 210, 170), ln(340, 730, 170), ln(585, 730, 170), ln(830, 730, 170), ln(340, 758, 120), ln(585, 758, 120), ln(830, 758, 120), ln(300, 840, 780), ln(340, 880, 150), ln(340, 908, 110), ln(880, 890, 160)];
const LN = ST0.map((s) => s.slice(1).reduce((a, p, i) => a + Math.hypot(p[0] - s[i][0], p[1] - s[i][1]), 0) + 140), TT = LN.reduce((a, b) => a + b, 0);
const cut = (s: Pt[], d: number) => { const o = [s[0]]; for (let i = 1; i < s.length; i++) { const l = Math.hypot(s[i][0] - s[i - 1][0], s[i][1] - s[i - 1][1]); if (d <= 0) break; const u = Math.min(1, d / l); o.push([lp(s[i - 1][0], s[i][0], u), lp(s[i - 1][1], s[i][1], u)]); d -= l; } return o; };
const draw = (c: Ctx, t: number) => {
  c.fillStyle = LG(c, 0, 0, W, H, '#c99a6b', '#b27f50', '#96653b'); c.fillRect(0, 0, W, H); A(30, (i) => SM(c, A(12, (k) => [k * 180 - 40, i * 38 + Math.sin(k * 0.8 + i * 0.5) * 9]), false, null, al('#5d3517', 0.12), 5)); GL(c, 300, 60, 1200, '#fff0d8', 0.4);
  SH(c, 190, 70, 1040, 960, 20, 44, 0.42, '#3a1d08'); R(c, 176, 56, 1060, 966, 22, '#2f5d8a'); R(c, 196, 50, 1030, 960, 14, '#fbf7ec'); R(c, 196, 50, 1030, 960, 14, LG(c, 196, 0, 420, 0, al('#8a7a58', 0.3), al('#8a7a58', 0))); c.fillStyle = al('#8796a8', 0.45); for (let j = 0; j < 30; j++) for (let i = 0; i < 31; i++) { c.beginPath(); c.arc(260 + i * 31, 82 + j * 31, 2, 0, TAU); c.fill(); } A(15, (i) => { C(c, 222, 96 + i * 62, 10, '#6a5330'); SM(c, [[222, 96 + i * 62], [190, 76 + i * 62], [160, 96 + i * 62], [188, 110 + i * 62]], false, null, '#cfd6dd', 8); });
  const u = fr(t), g = sm(u, 0.02, 0.1) * 0 + cl((u - 0.02) / 0.74), fd = 1 - sm(u, 0.84, 0.96); let d = g * TT, tip = [1500, 760], on = false; ST0.forEach((s, i) => { if (d > 0) { const q = cut(s, d); OP(c, fd, () => { SK(c, q, al('#3c4048', 0.85), i === 0 ? 5 : 4, i + 3, 5); }); if (i === 13 || i === 14 || i === 15) OP(c, fd * cl((d - LN[i]) / 300), () => A(7, (k) => SK(c, [[s[0][0] + 14 + k * 26, s[0][1] + 158], [s[0][0] + 40 + k * 26, s[0][1] + 14]], al('#3f7cc4', 0.5), 7, i * 9 + k, 6))); if (i === 9) OP(c, fd * cl((d - LN[i]) / 300), () => A(6, (k) => SK(c, [[346 + k * 20, 440], [364 + k * 20, 406]], al('#e0663f', 0.6), 7, k + 50, 5))); if (d < LN[i]) { on = true; const L0 = LN[i] - 140, e = q[q.length - 1]; if (d <= L0) tip = e; else { const nx = ST0[i + 1] ? ST0[i + 1][0] : [1500, 760], v = (d - L0) / 140; tip = [lp(e[0], nx[0], v), lp(e[1], nx[1], v) - 24 * Math.sin(Math.PI * v)]; } } } d -= LN[i]; });
  const rs = [1400, 720]; if (!on) tip = u < 0.5 ? [lp(rs[0], ST0[0][0][0], sm(u, 0, 0.02)), lp(rs[1], ST0[0][0][1], sm(u, 0, 0.02))] : rs; if (!on && u >= 0.76) { const e = ST0[ST0.length - 1][1], v = sm(u, 0.76, 0.83); tip = [lp(e[0], rs[0], v), lp(e[1], rs[1], v)]; } const wb = on ? 0.03 * sn(t, 40) : 0;
  const pc = (ox: number, oy: number, sh: boolean) => T(c, tip[0] + ox, tip[1] + oy, -0.72 + wb, 1, () => { const s = (k: string) => (sh ? al('#3a2a18', 0.22) : k); P(c, [[0, 0], [62, -20], [62, 20]], s('#f0cfa0')); if (!sh) P(c, [[0, 0], [20, -6.500], [20, 6.500]], '#33363c'); c.fillStyle = s('#f5b52e'); c.fillRect(60, -21, 480, 42); if (!sh) { c.fillStyle = '#ffd265'; c.fillRect(60, -21, 480, 13); c.fillStyle = '#d4901a'; c.fillRect(60, 9, 480, 12); } R(c, 540, -22, 46, 44, 3, s('#c4ccd4')); R(c, 584, -22, 52, 44, [0, 16, 16, 0], s('#ef7c8b')); }); pc(26, 40, true); pc(0, 0, false); R(c, 1500, 900, 150, 84, 14, al('#3a1d08', 0.3)); R(c, 1492, 890, 150, 84, 14, '#f7f3ee'); R(c, 1492, 890, 62, 84, [14, 0, 0, 14], '#5b8fd0'); GR(c, 0.07);
};

export const U0052PencilWireframe: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, (t + 0.8) % 1);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
