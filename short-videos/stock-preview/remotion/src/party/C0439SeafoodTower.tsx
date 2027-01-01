import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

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
const glow = (c: C, x: number, y: number, r: number, h: string, a: number, add = true) => { if (a <= 0 || r <= 0) return; const o = c.globalCompositeOperation; if (add) c.globalCompositeOperation = 'lighter'; c.fillStyle = rg(c, x, y, r, ca(h, a), [0.35, ca(h, a * 0.4)], [1, ca(h, 0)]); c.fillRect(x - r, y - r, 2 * r, 2 * r); c.globalCompositeOperation = o; };
const grain = (c: C, a: number, seed = 5, n = 26000, dark = '#000000', light = '#ffffff') => { const r = mulberry32(seed); for (let i = 0; i < n; i++) { c.fillStyle = ca(r() > 0.5 ? light : dark, a * r()); c.fillRect(r() * W, r() * H, 1 + r() * 1.6, 1 + r() * 1.6); } };
const fr = (x: number) => ((x % 1) + 1) % 1;
const arr = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));

/** Ukiran vintaj: menara makanan laut bertingkat berputar atas ais dengan ketam, tiram dan udang. */
const K = '#3a2416', CO = '#e0705a', PP = '#f3e6ca', X = 620;
const hat = (c: C, x: number, y: number, w: number, h: number, n: number, sl = 0.3, a = 1) => { for (let i = 0; i < n; i++) { const q = x + (i / (n - 1)) * w; ln(c, [[q, y], [q - h * sl, y + h]], ca(K, a), 1.2 + 2 * (i / n)); } };
const bg = (c: C) => { full(c, rg(c, 800, 480, 1300, '#f9efd8', PP, '#dfc69a')); grain(c, 0.12, 4, 40000, '#7a5228'); const r = mulberry32(6); for (let i = 0; i < 9; i++) glow(c, r() * W, r() * H, 200 + r() * 200, '#a87a40', 0.05, false); rs(c, 46, 46, W - 92, H - 92, 0, K, 4); rs(c, 60, 60, W - 120, H - 120, 0, K, 1.6); for (const [x, y, a, b] of [[60, 60, 1, 1], [1860, 60, -1, 1], [60, 1020, 1, -1], [1860, 1020, -1, -1]]) at(c, x, y, 0, [a, b], () => { ps(c, 'M0 130C60 120 120 60 130 0M0 90C40 84 84 40 90 0M20 20C60 20 90 50 60 80C40 96 20 76 36 60', K, 3); el(c, 46, 46, 6, 6, CO); }); for (let i = 0; i < 46; i++) ln(c, [[170 + i * 20, 956], [150 + i * 20 - 30, 1000]], ca(K, 0.45), 1.6); };
type F = (c: C) => void;
const OY: F = (c) => { pf(c, 'M-44 6C-50 -24 -16 -38 10 -32C44 -26 52 10 28 20C4 30 -36 26 -44 6Z', '#fdf6e4'); ps(c, 'M-44 6C-50 -24 -16 -38 10 -32C44 -26 52 10 28 20C4 30 -36 26 -44 6Z', K, 3.4); ps(c, 'M-32 2C-34 -18 -8 -26 10 -22C32 -18 36 4 20 10C0 18 -28 14 -32 2Z', K, 1.8); pf(c, 'M-18 0C-16 -14 12 -16 18 -4C14 8 -12 10 -18 0Z', '#d9c3a0'); hat(c, -30, 8, 50, 12, 9); el(c, 4, -6, 5, 4, '#fff'); };
const SP: F = (c) => { ps(c, 'M-26 24C-44 -30 30 -50 36 -4', K, 27); ps(c, 'M-26 24C-44 -30 30 -50 36 -4', CO, 20); for (let i = 0; i < 6; i++) { const a = 2.6 + i * 0.52; ln(c, [[2 + Math.cos(a) * 20, -6 + Math.sin(a) * 18], [2 + Math.cos(a) * 42, -6 + Math.sin(a) * 34]], K, 2.4); } pg(c, [[28, -2], [48, 16], [30, 18]], CO, K, 2.5); };
const CR: F = (c) => { for (const s of [-1, 1]) { for (let i = 0; i < 3; i++) ps(c, `M${s * 40} ${-4 + i * 8}C${s * 74} ${-26 + i * 10} ${s * 84} ${-6 + i * 12} ${s * 88} ${18 + i * 8}`, K, 7 - i); ps(c, `M${s * 42} -20C${s * 66} -44 ${s * 70} -58 ${s * 60} -74`, K, 11); pf(c, `M${s * 60} -66C${s * 36} -84 ${s * 46} -116 ${s * 70} -112L${s * 62} -92L${s * 84} -104C${s * 96} -84 ${s * 82} -62 ${s * 60} -66Z`, CO); ps(c, `M${s * 60} -66C${s * 36} -84 ${s * 46} -116 ${s * 70} -112L${s * 62} -92L${s * 84} -104C${s * 96} -84 ${s * 82} -62 ${s * 60} -66Z`, K, 3); ln(c, [[s * 12, -34], [s * 14, -50]], K, 4); el(c, s * 14, -52, 5, 5, K); } pf(c, 'M-54 -6C-54 -44 54 -44 54 -6C50 26 -50 26 -54 -6Z', CO); ps(c, 'M-54 -6C-54 -44 54 -44 54 -6C50 26 -50 26 -54 -6Z', K, 3.6); hat(c, -36, 2, 76, 15, 14); for (const x of [-22, 0, 22]) el(c, x, -18, 4, 3, K); };
const LM: F = (c) => { c.beginPath(); c.arc(0, 0, 34, Math.PI, 0); c.closePath(); c.fillStyle = '#fbf0c8'; c.fill(); c.strokeStyle = K; c.lineWidth = 3.4; c.stroke(); for (let i = 1; i < 6; i++) ln(c, [[0, -3], [Math.cos(Math.PI + (i / 6) * Math.PI) * 26, Math.sin(Math.PI + (i / 6) * Math.PI) * 26]], K, 2); es(c, 0, 0, 27, 27, K, 1.6, 0, Math.PI, 0); };
const draw = (c: C, t: number) => {
  const tier = (y: number, R: number, n: number, dir: number, kinds: F[], sc: number) => {
    const ry = R * 0.2; const P = arr(n, (i) => { const a = (i / n + (dir * t * kinds.length) / n) * TAU; return {a, i, z: Math.sin(a)}; }).sort((a, b) => a.z - b.z);
    const ic = (b: boolean) => { for (let i = 0; i < 30; i++) { const a = (i / 30) * TAU, z = Math.sin(a); if (z < 0 !== b) continue; const x = X + Math.cos(a) * R * 0.9, yy = y - 4 + z * ry * 0.9, s = 17 + ((i * 7) % 9); pg(c, [[x - s, yy], [x - s * 0.5, yy - s], [x + s * 0.7, yy - s * 0.9], [x + s, yy + 3], [x, yy + s * 0.5]], '#fffaf0', K, 2); ln(c, [[x - s * 0.4, yy - s * 0.8], [x, yy + s * 0.4]], K, 1.4); } };
    el(c, X, y + 13, R, ry, K); el(c, X, y, R, ry, '#fdf6e4'); es(c, X, y, R, ry, K, 4.5); ic(true); P.filter((p) => p.z < 0).forEach((p) => at(c, X + Math.cos(p.a) * R * 0.7, y - 20 + p.z * ry * 0.7, 0, sc * 0.9, () => kinds[p.i % kinds.length](c)));
    return () => { P.filter((p) => p.z >= 0).forEach((p) => at(c, X + Math.cos(p.a) * R * 0.7, y - 16 + p.z * ry * 0.7, 0, sc * 1.06, () => kinds[p.i % kinds.length](c))); ic(false); c.beginPath(); c.ellipse(X, y, R, ry, 0, 0, Math.PI); c.strokeStyle = K; c.lineWidth = 4.5; c.stroke(); for (let i = 0; i < 50; i++) { const a = (i / 49) * Math.PI; ln(c, [[X + Math.cos(a) * R, y + Math.sin(a) * ry + 2], [X + Math.cos(a) * R * 0.995, y + Math.sin(a) * ry + 13]], K, 1.6); } };
  };
  const pole = (a: number, b: number) => { rr(c, X - 9, a, 18, b - a, 4, '#fdf6e4'); rs(c, X - 9, a, 18, b - a, 4, K, 3); for (let i = 0; i < (b - a) / 9; i++) ln(c, [[X + 1, a + i * 9], [X + 8, a + i * 9 + 4]], K, 1.6); };
  pf(c, `M${X - 60} 880C${X - 40} 930 ${X - 130} 940 ${X - 170} 960L${X + 170} 960C${X + 130} 940 ${X + 40} 930 ${X + 60} 880Z`, '#fdf6e4'); ps(c, `M${X - 60} 880C${X - 40} 930 ${X - 130} 940 ${X - 170} 960L${X + 170} 960C${X + 130} 940 ${X + 40} 930 ${X + 60} 880Z`, K, 4); hat(c, X + 10, 900, 120, 54, 16, -0.4);
  const a = tier(850, 430, 12, 1, [CR, OY, SP, LM], 1.1); pole(570, 850); a(); const b = tier(590, 310, 9, -1, [OY, SP, LM], 1.02); pole(350, 590); b(); const d = tier(370, 200, 6, 1, [SP, OY], 0.98); pole(190, 370); d(); es(c, X, 166, 26, 28, K, 9); es(c, X, 166, 26, 28, '#fdf6e4', 4);
  for (let i = 0; i < 8; i++) { const u = fr(t + i / 8), x = X + 330 * Math.cos(i * 2.3), y = 800 - 560 * u; ps(c, `M${x - 40} ${y}c20 -18 40 14 60 -2s34 -8 40 2`, ca(K, 0.4 * Math.sin(Math.PI * u)), 2.6); }
};
export const C0439SeafoodTower: React.FC = () => <Cv draw={draw} bg={bg} />;
