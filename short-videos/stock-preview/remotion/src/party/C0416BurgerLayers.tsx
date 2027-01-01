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
const lg = (c: C, x0: number, y0: number, x1: number, y1: number, ...s: Stop[]) => st(c.createLinearGradient(x0, y0, x1, y1), s);
const rg = (c: C, x: number, y: number, r: number, ...s: Stop[]) => st(c.createRadialGradient(x, y, 0, x, y, r), s);
const full = (c: C, f: string | CanvasGradient) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const pf = (c: C, d: string, f: string | CanvasGradient) => { c.fillStyle = f; c.fill(new Path2D(d)); };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: string | CanvasGradient, rot = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); c.fill(); };
const es = (c: C, x: number, y: number, rx: number, ry: number, s: string | CanvasGradient, w: number, rot = 0, a0 = 0, a1 = TAU) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, a0, a1); c.stroke(); };
const pg = (c: C, p: number[][], f: string | CanvasGradient, s?: string, w = 1) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); c.fillStyle = f; c.fill(); if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const ln = (c: C, p: number[][], s: string | CanvasGradient, w: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const at = (c: C, x: number, y: number, rot: number, s: number | [number, number], f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); if (typeof s === 'number') c.scale(s, s); else c.scale(s[0], s[1]); f(); c.restore(); };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(5)})`; };
const sh = (c: C, x: number, y: number, rx: number, ry: number, a: number, h = '#000000') => { c.save(); c.translate(x, y); c.scale(1, ry / rx); c.fillStyle = rg(c, 0, 0, rx, ca(h, a), [0.5, ca(h, a * 0.55)], [1, ca(h, 0)]); c.fillRect(-rx, -rx, 2 * rx, 2 * rx); c.restore(); };
const sm = (a: number, b: number, x: number) => { const k = Math.max(0, Math.min(1, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const arr = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));

/** Pandangan terurai: lapisan burger terapung terpisah kemudian bercantum kembali. */
const X = 1260;
const bg = (c: C) => { full(c, rg(c, X, 500, 1300, '#ffe27a', '#ffc93a', '#f5a81c')); el(c, X, 520, 440, 440, 'rgba(255,255,255,.16)'); el(c, X, 520, 340, 340, 'rgba(255,255,255,.14)'); };
const wob = (n: number, rx: number, ry: number, a: number, f: number, ph: number) => arr(n + 1, (i) => { const q = (i / n) * TAU, k = 1 + a * Math.sin(q * f + ph); return [Math.cos(q) * rx * k, Math.sin(q) * ry * k + 7 * Math.sin(q * f * 0.5 + ph) * (Math.sin(q) > -0.2 ? 1 : 0.4)]; });
const draw = (c: C, t: number) => {
  const s = 0.5 - 0.5 * Math.cos(TAU * t), e = 0.12 + 0.88 * sm(0.08, 0.92, s), Y = (k: number) => 560 + (k - 3) * (36 + 76 * e) + wave(t, 2, k * 0.14) * 6 * e, R = (k: number) => wave(t, 1, k * 0.21) * 0.035 * e;
  sh(c, X, 985, 330 - 60 * e, 34, 0.45 - 0.15 * e, '#7a3a00'); for (let i = 0; i < 2; i++) for (let k = 0; k < 24; k++) el(c, X + (i ? 300 : -300), Y(0) + (k / 23) * (Y(6) - Y(0)), 3, 3, ca('#a8580a', 0.55 * e));
  const L = (k: number, f: () => void) => at(c, X, Y(k), R(k), 1, f);
  L(6, () => { pf(c, 'M-250 0C-250 62 -214 92 -150 94L150 94C214 92 250 62 250 0Z', lg(c, 0, 0, 0, 94, '#dd8f3c', '#b9661f')); el(c, 0, 0, 250, 50, '#f8dba4'); el(c, 0, 0, 236, 43, rg(c, -40, -8, 240, '#fff1cd', '#f3cd8c')); for (let i = 0; i < 40; i++) el(c, Math.cos(i * 2.4) * 210 * Math.sqrt((i + 1) / 41), Math.sin(i * 2.4) * 36 * Math.sqrt((i + 1) / 41), 5, 2, 'rgba(190,130,60,.4)'); });
  L(5, () => { for (const [x, y, r] of [[-96, 4, 112], [98, -2, 116], [4, 16, 108]]) { es(c, x, y + 7, r, r * 0.26, '#8d3a86', 15); es(c, x, y, r, r * 0.26, '#f3dcf2', 13); es(c, x, y, r * 0.66, r * 0.17, '#e6bfe4', 9); es(c, x, y, r * 0.36, r * 0.09, '#f3dcf2', 7); } });
  L(4, () => { pg(c, wob(80, 262, 58, 0.018, 13, 0.4).map(([x, y]) => [x, y + 42]), '#43200f'); c.fillStyle = '#5c2c17'; c.beginPath(); c.rect(-258, 0, 516, 42); c.fill(); pg(c, wob(80, 262, 54, 0.02, 11, 0), rg(c, -60, -14, 300, '#98532e', '#6e3519', '#532511')); const r = mulberry32(3); for (let i = 0; i < 70; i++) { const a = r() * TAU, d = Math.sqrt(r()); el(c, Math.cos(a) * 240 * d, Math.sin(a) * 46 * d, 5 + r() * 12, 2 + r() * 4, r() > 0.5 ? 'rgba(30,10,4,.35)' : 'rgba(214,140,86,.35)'); } for (let i = -3; i < 4; i++) ln(c, [[i * 62 - 34, -44 + Math.abs(i) * 4], [i * 62 + 34, 44 - Math.abs(i) * 4]], 'rgba(36,12,5,.55)', 12); });
  L(3, () => { const m = 26 * (1 - e) + 16; pg(c, [[-276, 8], [0, -54], [276, 8], [30, 64], [22, 64 + m], [0, 70 + m], [-16, 64]], '#ffb61e'); for (const [x, y] of [[-150, 40], [140, 42]]) pf(c, `M${x - 26} ${y - 8}C${x - 20} ${y + m} ${x + 20} ${y + m} ${x + 26} ${y - 8}Z`, '#ffb61e'); pg(c, [[-276, 2], [0, -58], [276, 2], [0, 62]], lg(c, -276, 0, 276, 0, '#ffd75a', '#ffc12e', '#ffda66')); for (const [x, y, r] of [[-90, 4, 17], [60, -18, 12], [96, 16, 19], [-10, 30, 11]]) { el(c, x, y, r, r * 0.34, '#e59a10'); el(c, x, y + 2, r * 0.8, r * 0.22, '#ffcf4a'); } });
  L(2, () => { for (const [x, y, q] of [[-118, -4, 0], [122, -6, 1], [4, 14, 2]]) { el(c, x, y + 20, 128, 36, '#b3221c'); el(c, x, y, 128, 36, '#e0402f'); el(c, x, y, 112, 30, '#f2644a'); for (let i = 0; i < 6; i++) { const a = (i / 6) * TAU + q; el(c, x + Math.cos(a) * 66, y + Math.sin(a) * 17, 27, 7.5, '#ffb08a', Math.sin(a) * 0.3); for (const d of [-9, 6]) el(c, x + Math.cos(a) * 66 + d, y + Math.sin(a) * 17, 4, 2, '#fff0c0'); } el(c, x, y, 18, 5, '#ffd3b8'); } });
  L(1, () => { pg(c, wob(120, 272, 54, 0.05, 15, 0).map(([x, y]) => [x, y + 20 + 12 * Math.sin(x * 0.09)]), '#3f8f2f'); pg(c, wob(120, 268, 48, 0.06, 13, 1), rg(c, 0, -10, 280, '#c9ec7a', '#8ccf45', '#5bae33')); for (let i = 0; i < 16; i++) { const a = (i / 16) * TAU; ln(c, [[0, 0], [Math.cos(a) * 130, Math.sin(a) * 20 + 3], [Math.cos(a + 0.05) * 236, Math.sin(a + 0.05) * 40]], 'rgba(236,255,190,.7)', 3); } });
  L(0, () => { el(c, 0, 22, 250, 46, '#e9b871'); pf(c, 'M-254 22C-262 -60 -180 -150 0 -152C180 -150 262 -60 254 22C240 44 -240 44 -254 22Z', rg(c, -80, -90, 380, '#ffc978', '#e89a42', '#b9611d')); el(c, -96, -92, 78, 26, 'rgba(255,255,255,.35)', -0.45); const r = mulberry32(17); for (let i = 0; i < 46; i++) { const a = r() * Math.PI, d = Math.sqrt(r()) * 0.86, x = -Math.cos(a) * 236 * d, y = -4 - Math.sin(a) * 138 * d; at(c, x, y, x * 0.005 + (r() - 0.5), 1, () => { el(c, 1, 3, 10, 6, 'rgba(120,60,10,.4)'); el(c, 0, 0, 10, 5.6, '#fff3d2'); }); } });
  for (let i = 0; i < 9; i++) { const a = i * 2.3; el(c, X + Math.cos(a) * 390, 520 + Math.sin(a) * 330 + wave(t, 1, i * 0.3) * 18, 5 + (i % 3) * 3, 5 + (i % 3) * 3, 'rgba(255,255,255,.7)'); }
};
export const C0416BurgerLayers: React.FC = () => <Cv draw={draw} bg={bg} />;
