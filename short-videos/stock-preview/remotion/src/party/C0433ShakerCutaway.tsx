import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

type C = CanvasRenderingContext2D;
const mk = (f: (c: C) => void, w = W, h = H, s = 2) => { const k = document.createElement('canvas'); k.width = w * s; k.height = h * s; const c = k.getContext('2d', {willReadFrequently: true})!; c.scale(s, s); f(c); return k; };
const Cv: React.FC<{draw: (c: C, t: number) => void; bg?: (c: C) => void}> = ({draw, bg}) => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null), base = useMemo(() => (bg ? mk(bg) : null), [bg]);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true, alpha: false})! as C;
    c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
    if (base) c.drawImage(base, 0, 0);
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.save(); draw(c, t); c.restore();
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />;
};
type Stop = string | [number, string];
const st = (g: CanvasGradient, s: Stop[]) => { s.forEach((q, i) => (typeof q === 'string' ? g.addColorStop(s.length > 1 ? i / (s.length - 1) : 0, q) : g.addColorStop(q[0], q[1]))); return g; };
const rg = (c: C, x: number, y: number, r: number, ...s: Stop[]) => st(c.createRadialGradient(x, y, 0, x, y, r), s);
const full = (c: C, f: string | CanvasGradient) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const pf = (c: C, d: string, f: string | CanvasGradient) => { c.fillStyle = f; c.fill(new Path2D(d)); };
const ps = (c: C, d: string, s: string | CanvasGradient, w: number) => { c.strokeStyle = s; c.lineWidth = w; c.stroke(new Path2D(d)); };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: string | CanvasGradient, rot = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); c.fill(); };
const es = (c: C, x: number, y: number, rx: number, ry: number, s: string | CanvasGradient, w: number, rot = 0, a0 = 0, a1 = TAU) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, a0, a1); c.stroke(); };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number | number[], f: string | CanvasGradient) => { c.fillStyle = f; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
const rs = (c: C, x: number, y: number, w: number, h: number, r: number | number[], s: string | CanvasGradient, lw: number) => { c.strokeStyle = s; c.lineWidth = lw; c.beginPath(); c.roundRect(x, y, w, h, r); c.stroke(); };
const pg = (c: C, p: number[][], f: string | CanvasGradient, s?: string, w = 1) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); c.fillStyle = f; c.fill(); if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const ln = (c: C, p: number[][], s: string | CanvasGradient, w: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const at = (c: C, x: number, y: number, rot: number, s: number | [number, number], f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); if (typeof s === 'number') c.scale(s, s); else c.scale(s[0], s[1]); f(); c.restore(); };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(5)})`; };
const grain = (c: C, a: number, seed = 5, n = 26000, dark = '#000000', light = '#ffffff') => { const r = mulberry32(seed); for (let i = 0; i < n; i++) { c.fillStyle = ca(r() > 0.5 ? light : dark, a * r()); c.fillRect(r() * W, r() * H, 1 + r() * 1.6, 1 + r() * 1.6); } };
const fr = (x: number) => ((x % 1) + 1) % 1;
const arr = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const clip = (c: C, d: string, f: () => void) => { c.save(); c.clip(new Path2D(d)); f(); c.restore(); };

/** Blueprint: keratan shaker koktel yang bergoncang dengan ais melantun di dalam. */
const L1 = '#eaf4ff', L2 = 'rgba(200,225,255,.55)';
const bg = (c: C) => { full(c, rg(c, 700, 500, 1400, '#2461b8', '#1a4d9c', '#103878')); for (let i = 0; i < 97; i++) ln(c, [[i * 20, 0], [i * 20, H]], `rgba(190,220,255,${i % 5 ? 0.07 : 0.17})`, i % 5 ? 1 : 1.6); for (let i = 0; i < 55; i++) ln(c, [[0, i * 20], [W, i * 20]], `rgba(190,220,255,${i % 5 ? 0.07 : 0.17})`, i % 5 ? 1 : 1.6); rs(c, 40, 40, W - 80, H - 80, 0, L2, 3); rs(c, 52, 52, W - 104, H - 104, 0, L2, 1.5); grain(c, 0.05, 3); };
const X = 640, CUT = 'M-150 350L-176 -120C-176 -160 -140 -190 -112 -212L-96 -300C-92 -330 -70 -350 -56 -352L-52 -410C-50 -430 50 -430 52 -410L56 -352C70 -350 92 -330 96 -300L112 -212C140 -190 176 -160 176 -120L150 350C120 372 -120 372 -150 350Z';
const IC = (() => { const r = mulberry32(6); return arr(9, () => ({x: (r() - 0.5) * 190, y: r(), a: r() * 6, k: 3 + Math.floor(r() * 3), s: 62 + r() * 26, p: r()})); })();
const dash = (c: C, p: number[][], w = 2) => { c.setLineDash([14, 10]); ln(c, p, L2, w); c.setLineDash([]); };
const draw = (c: C, t: number) => {
  const sy = 46 * wave(t, 6), tl = 0.12 * wave(t, 3);
  dash(c, [[X, 90], [X, 1000]]); dash(c, [[200, 560], [1120, 560]]); for (const s of [-1, 1]) c.setLineDash([]), ps(c, `M${X + s * 250} ${400 + 40}C${X + s * 290} ${520} ${X + s * 290} ${600} ${X + s * 250} ${680}`, L2, 4), pg(c, [[X + s * 250, 420], [X + s * 236, 452], [X + s * 268, 448]], L1), pg(c, [[X + s * 250, 700], [X + s * 236, 668], [X + s * 268, 672]], L1);
  at(c, X, 560 + sy, tl, 1, () => {
    pf(c, CUT, 'rgba(210,232,255,.1)'); clip(c, CUT, () => { const lv = -40; c.beginPath(); c.moveTo(-220, 400); for (let i = 0; i <= 22; i++) c.lineTo(-220 + i * 20, lv - sy * 1.3 * (0.4 + 0.6 * Math.sin(i * 0.3)) + 24 * Math.sin(i * 0.8 + TAU * t * 6)); c.lineTo(220, 400); c.fillStyle = 'rgba(140,205,255,.3)'; c.fill(); c.strokeStyle = L1; c.lineWidth = 3; c.stroke(); for (let i = 0; i < 18; i++) ln(c, [[-220 + i * 28, 400], [-120 + i * 28, 60]], 'rgba(200,230,255,.12)', 2);
      IC.forEach((q) => { const u = Math.abs(Math.sin(Math.PI * (t * q.k + q.p))), y = 270 - 380 * u * (0.5 + 0.5 * q.y) - sy * 0.6, x = q.x + 46 * wave(t, q.k, q.p); at(c, x, y, q.a + TAU * t * (q.y > 0.5 ? 1 : -1), 1, () => { rr(c, -q.s / 2, -q.s / 2, q.s, q.s, 9, 'rgba(235,246,255,.3)'); rs(c, -q.s / 2, -q.s / 2, q.s, q.s, 9, L1, 4); rs(c, -q.s / 2 + 11, -q.s / 2 + 11, q.s - 22, q.s - 22, 6, L2, 2); ln(c, [[-q.s / 2 + 3, -q.s / 2 + 3], [-q.s / 2 + 12, -q.s / 2 + 12]], L2, 2); }); });
      for (let i = 0; i < 26; i++) { const u = fr(t * 4 + i * 0.618); el(c, Math.sin(i * 4) * 130, 330 - 420 * u, 4, 4, ca('#ffffff', 0.7 * Math.sin(Math.PI * u))); } });
    c.save(); c.scale(1.07, 1.03); ps(c, CUT, L1, 5); c.restore(); ps(c, CUT, L1, 3); for (let i = 0; i < 23; i++) for (const s of [-1, 1]) { const y = -120 + i * 20, x = s * (176 - ((y + 120) / 470) * 26); ln(c, [[x, y + 12], [x + s * 12, y]], L1, 2); }
    ps(c, 'M-114 -212L114 -212M-98 -300L98 -300M-58 -352L58 -352', L1, 4); for (let i = 0; i < 9; i++) el(c, -72 + i * 18, -250, 4, 4, L1); for (let i = 0; i < 8; i++) el(c, -63 + i * 18, -272, 4, 4, L1);
  });
  // garis ukuran dan perincian
  for (const [y0, y1, x] of [[140, 930, 250], [350, 930, 320]]) { ln(c, [[x, y0], [x, y1]], L2, 2.5); for (const y of [y0, y1]) { ln(c, [[x - 20, y], [x + 20, y]], L1, 3); pg(c, [[x, y], [x - 7, y + (y === y0 ? 18 : -18)], [x + 7, y + (y === y0 ? 18 : -18)]], L1); } }
  ln(c, [[464, 1010], [816, 1010]], L2, 2.5); for (const x of [464, 816]) ln(c, [[x, 992], [x, 1028]], L1, 3);
  for (const [x, y, k] of [[1060, 250, 0], [1120, 820, 1]]) { ln(c, [[k ? 790 : 740, k ? 760 : 310], [x - 92, y]], L2, 2.5); es(c, x, y, 92, 92, L1, 3.5); es(c, x, y, 102, 102, L2, 1.5); for (let i = 0; i < 24; i++) { const a = (i / 24 + t / 6) * TAU; ln(c, [[x + Math.cos(a) * 102, y + Math.sin(a) * 102], [x + Math.cos(a) * 112, y + Math.sin(a) * 112]], L2, 2); } if (!k) { for (let i = 0; i < 19; i++) { const r = i === 0 ? 0 : i < 7 ? 30 : 60, a = (i / (i < 7 ? 6 : 12) + t / 6) * TAU; el(c, x + Math.cos(a) * r, y + Math.sin(a) * r, 8, 8, L1); } } else at(c, x, y, TAU * t / 2, 1, () => { rs(c, -38, -38, 76, 76, 9, L1, 4); rs(c, -24, -24, 48, 48, 6, L2, 2); for (const [a, b] of [[-38, -38], [38, -38], [38, 38], [-38, 38]]) ln(c, [[a, b], [a * 0.63, b * 0.63]], L2, 2); }); }
};
export const C0433ShakerCutaway: React.FC = () => <Cv draw={draw} bg={bg} />;
