import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Carta kapur dilukis dan dipadam di papan hijau. Teknik: kapur. */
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
const L = (c: Ctx, p: Pt[], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], f?: Paint | null, s?: Paint | null, l = 2) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); FS(c, f, s, l); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const EL = (c: Ctx, x: number, y: number, a: number, b: number, f?: Paint | null, s?: Paint | null, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), rot, 0, TAU); FS(c, f, s, w); };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
const CP = (c: Ctx, path: () => void, f: () => void) => { c.save(); c.beginPath(); path(); c.clip(); f(); c.restore(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };

const r0 = mulberry32(72), DS = A(700, () => [r0() - 0.5, r0() - 0.5, r0(), r0()]);
const ck = (c: Ctx, p: Pt[], k: string, w: number, sd: number, a = 0.85) => { for (let i = 0; i < p.length - 1; i++) { const d = Math.hypot(p[i + 1][0] - p[i][0], p[i + 1][1] - p[i][1]), n = Math.max(1, Math.round(d / 5)); for (let s = 0; s < n; s++) { const q = DS[(s * 7 + i * 31 + sd * 53) % 700], u = (s + 0.5) / n, x = lp(p[i][0], p[i + 1][0], u), y = lp(p[i][1], p[i + 1][1], u); c.fillStyle = al(k, a * (0.45 + 0.55 * q[2])); c.fillRect(x + q[0] * w * 0.9 - w * 0.3, y + q[1] * w * 0.9 - w * 0.3, w * (0.4 + q[3] * 0.5), w * (0.4 + q[2] * 0.5)); } } L(c, p, al(k, a * 0.4), w * 0.75); };
const BH = [150, 220, 190, 300, 360, 470], LNP = [[300, 720], [455, 640], [610, 670], [765, 540], [920, 470], [1090, 300]];
const draw = (c: Ctx, t: number) => {
  c.fillStyle = '#7a4a26'; c.fillRect(0, 0, W, H); A(12, (i) => L(c, [[0, 8 + i * 4], [W, 8 + i * 4]], al('#3a1f0c', 0.15), 2)); R(c, 46, 46, W - 92, H - 130, 8, '#3a2210'); R(c, 58, 58, W - 116, H - 154, 4, LG(c, 0, 0, W, H, '#2f6650', '#275745', '#1e4536')); CP(c, () => c.rect(58, 58, W - 116, H - 154), () => { A(16, (i) => T(c, 200 + ((i * 331) % 1600), 160 + ((i * 197) % 740), i, 1, () => { EL(c, 0, 0, 260, 70, al('#dff0e6', 0.022)); EL(c, 60, 20, 190, 40, al('#dff0e6', 0.022)); })); });
  const u = fr(t), wp = sm(u, 0.84, 0.97), wx = lp(1420, 120, wp), vis = (f: () => void) => { if (wp <= 0) f(); else CP(c, () => c.rect(0, 0, wx, H), f); }; vis(() => { const a = sm(u, 0.02, 0.1), ax = cl(a * 2), ay = cl(a * 2 - 1); if (ax > 0) ck(c, [[220, 180 + 0], [220, lp(180, 820, ax)]], '#f4f4ea', 8, 1); if (ay > 0) ck(c, [[220, 820], [lp(220, 1300, ay), 820]], '#f4f4ea', 8, 2); BH.forEach((h, i) => { const g = sm(u, 0.1 + i * 0.065, 0.17 + i * 0.065), x = 260 + i * 165; if (g > 0) { const k = ['#f4f4ea', '#f7d774', '#f4f4ea', '#8fd0e6', '#f4f4ea', '#f79a86'][i], pr = [[x, 816], [x, 816 - h], [x + 104, 816 - h], [x + 104, 816]]; let d = g * (h * 2 + 104); const o: Pt[] = [pr[0]]; for (let s = 1; s < 4 && d > 0; s++) { const l = Math.hypot(pr[s][0] - pr[s - 1][0], pr[s][1] - pr[s - 1][1]), v = Math.min(1, d / l); o.push([lp(pr[s - 1][0], pr[s][0], v), lp(pr[s - 1][1], pr[s][1], v)]); d -= l; } ck(c, o, k, 8, i + 4); if (g > 0.6) { const m = (g - 0.6) / 0.4; CP(c, () => c.rect(x + 4, 816 - h, 98, h), () => A(Math.ceil(((h + 100) / 26) * m), (q) => ck(c, [[x, 816 - q * 26], [x + 110, 816 - q * 26 - 90]], k, 6, q + i * 9, 0.42))); } } }); const g = sm(u, 0.52, 0.72) * 5; if (g > 0) { const o: Pt[] = [LNP[0]]; for (let s = 1; s < 6; s++) { const v = cl(g - s + 1); if (v > 0) o.push([lp(LNP[s - 1][0], LNP[s][0], v), lp(LNP[s - 1][1] - 90, LNP[s][1] - 90, v)]); } o[0] = [LNP[0][0], LNP[0][1] - 90]; ck(c, o, '#f7d774', 11, 30); o.slice(0, -1).forEach((p) => C(c, p[0], p[1], 11, al('#f7d774', 0.9))); if (g > 4.9) ck(c, [[1040, 218], [1092, 208], [1096, 262]], '#f7d774', 11, 33); } });
  if (wp > 0 && wp < 1) { A(40, (i) => { const v = fr(i * 0.37 + u * 30), x = wx + 30 + ((i * 47) % 200), y = 200 + ((i * 83) % 640) + v * 60; C(c, x, y, 2 + (i % 4), al('#f4f4ea', 0.35 * (1 - v))); }); const ey = 500 + 290 * Math.sin(u * 90); R(c, wx - 40 + 8, ey - 90 + 14, 96, 190, 12, al('#0e2a20', 0.4)); R(c, wx - 40, ey - 90, 96, 190, 12, '#c98a4f'); R(c, wx - 26, ey - 76, 68, 162, 8, '#3a3a44'); } A(24, (i) => { const v = fr(t + i * 0.137), x = 260 + ((i * 97) % 1100); C(c, x + 14 * sn(t, 1, i * 0.1), 840 + v * 120, 1.5 + (i % 3), al('#ffffff', 0.22 * (1 - v))); });
  R(c, 40, H - 84, W - 80, 30, 6, LG(c, 0, H - 84, 0, H - 54, '#a8693a', '#6b3f1c')); [['#f4f4ea', 1340], ['#f7d774', 1440], ['#8fd0e6', 1530]].forEach(([k, x]) => R(c, x as number, H - 100, 76, 17, 8, k as string)); R(c, 1650, H - 122, 150, 40, 8, '#c98a4f'); R(c, 1656, H - 94, 138, 14, 4, '#3a3a44'); GR(c, 0.1);
};

export const U0136ChalkboardChart: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, (t + 0.79) % 1);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
