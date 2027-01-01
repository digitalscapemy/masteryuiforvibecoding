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
const ps = (c: C, d: string, s: string | CanvasGradient, w: number) => { c.strokeStyle = s; c.lineWidth = w; c.stroke(new Path2D(d)); };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: string | CanvasGradient, rot = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); c.fill(); };
const es = (c: C, x: number, y: number, rx: number, ry: number, s: string | CanvasGradient, w: number, rot = 0, a0 = 0, a1 = TAU) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, a0, a1); c.stroke(); };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number | number[], f: string | CanvasGradient) => { c.fillStyle = f; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
const rs = (c: C, x: number, y: number, w: number, h: number, r: number | number[], s: string | CanvasGradient, lw: number) => { c.strokeStyle = s; c.lineWidth = lw; c.beginPath(); c.roundRect(x, y, w, h, r); c.stroke(); };
const pg = (c: C, p: number[][], f: string | CanvasGradient, s?: string, w = 1) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); c.fillStyle = f; c.fill(); if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const at = (c: C, x: number, y: number, rot: number, s: number | [number, number], f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); if (typeof s === 'number') c.scale(s, s); else c.scale(s[0], s[1]); f(); c.restore(); };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(3)})`; };
const mx = (a: string, b: string, k: number) => { const p = parseInt(a.slice(1), 16), q = parseInt(b.slice(1), 16), f = (s: number) => Math.round(((p >> s) & 255) * (1 - k) + ((q >> s) & 255) * k); return '#' + ((1 << 24) | (f(16) << 16) | (f(8) << 8) | f(0)).toString(16).slice(1); };
const grain = (c: C, a: number, seed = 5, n = 26000, dark = '#000000', light = '#ffffff') => { const r = mulberry32(seed); for (let i = 0; i < n; i++) { c.fillStyle = ca(r() > 0.5 ? light : dark, a * r()); c.fillRect(r() * W, r() * H, 1 + r() * 1.6, 1 + r() * 1.6); } };
const fr = (x: number) => ((x % 1) + 1) % 1;
const arr = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const leaf = (c: C, x: number, y: number, rot: number, l: number, w: number, f: string | CanvasGradient, v?: string) => at(c, x, y, rot, 1, () => { c.fillStyle = f; c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(l * 0.25, -w, l * 0.7, -w * 0.8, l, 0); c.bezierCurveTo(l * 0.7, w * 0.8, l * 0.25, w, 0, 0); c.fill(); if (v) { c.strokeStyle = v; c.lineWidth = Math.max(1, w * 0.07); c.beginPath(); c.moveTo(0, 0); c.lineTo(l * 0.92, 0); c.stroke(); } });
/** Hirisan sitrus tampak atas. */
const sctr = (c: C, x: number, y: number, r: number, rot: number, peel: string, pith: string, pulp: string, n = 9) => at(c, x, y, rot, 1, () => { el(c, 0, 0, r, r, peel); el(c, 0, 0, r * 0.92, r * 0.92, pith); for (let i = 0; i < n; i++) { const a = (i / n) * TAU, b = ((i + 1) / n) * TAU, m = (a + b) / 2, q = 0.07; c.fillStyle = rg(c, 0, 0, r * 0.85, mx(pulp, '#ffffff', 0.35), pulp, pulp); c.beginPath(); c.moveTo(Math.cos(m) * r * 0.09, Math.sin(m) * r * 0.09); c.lineTo(Math.cos(a + q) * r * 0.76, Math.sin(a + q) * r * 0.76); c.quadraticCurveTo(Math.cos(m) * r * 0.93, Math.sin(m) * r * 0.93, Math.cos(b - q) * r * 0.76, Math.sin(b - q) * r * 0.76); c.closePath(); c.fill(); c.strokeStyle = ca('#ffffff', 0.28); c.lineWidth = r * 0.014; for (const u of [-0.5, 0, 0.5]) { const e = m + (u * TAU) / n / 1.7; c.beginPath(); c.moveTo(Math.cos(e) * r * 0.34, Math.sin(e) * r * 0.34); c.lineTo(Math.cos(e) * r * 0.7, Math.sin(e) * r * 0.7); c.stroke(); } } });

/** Cat air: gelas mojito dengan pudina dan limau, pigmen hijau merebak di kertas dan buih naik. */
const GX = 660;
const wash = (c: C, x: number, y: number, R: number, h: string, a: number, seed: number, sq = 1) => { const r = mulberry32(seed), o = arr(9, () => [r() * TAU, 2 + Math.floor(r() * 5), r()]); for (let k = 0; k < 12; k++) { c.fillStyle = ca(h, a); c.beginPath(); for (let i = 0; i <= 90; i++) { const q = (i / 90) * TAU; let m = 1 - k * 0.035; o.forEach(([p, f, w]) => (m += (Math.sin(q * f + p + k * 0.5 * w) * 0.07 * w))); c.lineTo(x + Math.cos(q) * R * m, y + Math.sin(q) * R * m * sq); } c.fill(); } };
const bg = (c: C) => {
  full(c, '#fbfaf3'); wash(c, 640, 560, 480, '#8fd0a0', 0.03, 3, 0.95); wash(c, 900, 330, 260, '#d9e86a', 0.035, 9); wash(c, 340, 820, 240, '#5fbf9c', 0.035, 14, 0.7); wash(c, 1660, 930, 190, '#a7dcae', 0.03, 22, 0.6); wash(c, 1560, 150, 130, '#d9e86a', 0.03, 28, 0.7);
  const r = mulberry32(5); for (let i = 0; i < 90; i++) { const a = r() * TAU, d = 380 + r() * 330, q = r() * r() * 11; el(c, GX + Math.cos(a) * d, 560 + Math.sin(a) * d * 0.75, q, q, ca(r() > 0.4 ? '#58b07a' : '#c6d94a', 0.3)); } grain(c, 0.07, 4, 40000, '#9a9a80');
};
const SHP = `M${GX - 150} 240L${GX - 124} 900Q${GX - 122} 922 ${GX - 96} 922L${GX + 96} 922Q${GX + 122} 922 ${GX + 124} 900L${GX + 150} 240Z`;
let L: HTMLCanvasElement | null = null;
const draw = (c: C, t: number) => {
  L ??= mk((k) => { wash(k, 200, 200, 190, '#3fae74', 0.05, 41); }, 400, 400, 1);
  for (let i = 0; i < 5; i++) { const u = fr(t + i / 5), s = 120 + 330 * u, a = Math.sin(Math.PI * u) * 0.5, q = [[330, 330], [980, 700], [400, 860], [930, 260], [650, 520]][i]; c.globalAlpha = a; c.drawImage(L, q[0] - s / 2, q[1] - s / 2, s, s); } c.globalAlpha = 1;
  c.save(); c.clip(new Path2D(SHP)); c.fillStyle = lg(c, 0, 330, 0, 920, 'rgba(226,240,160,.75)', 'rgba(150,214,140,.72)', 'rgba(60,160,110,.8)'); c.fillRect(400, 330 + wave(t, 2) * 3, 520, 700);
  for (let k = 0; k < 4; k++) { c.fillStyle = `rgba(40,140,90,.09)`; c.beginPath(); c.moveTo(400, 950); for (let i = 0; i <= 20; i++) c.lineTo(480 + i * 18, 560 + k * 80 + Math.sin(i * 0.7 + k + TAU * t) * 26); c.lineTo(900, 950); c.fill(); }
  [[-60, 400, 0.3], [50, 430, -0.5], [-20, 560, 0.8], [70, 640, 0.2], [-70, 720, -0.3]].forEach(([x, y, r], i) => at(c, GX + x, y + wave(t, 1, i * 0.2) * 8, r + wave(t, 1, i * 0.3) * 0.08, 1, () => { rr(c, -46, -46, 92, 92, 16, 'rgba(255,255,255,.4)'); pg(c, [[-34, 30], [-30, -34], [10, -30]], 'rgba(255,255,255,.45)'); rs(c, -46, -46, 92, 92, 16, 'rgba(60,140,110,.35)', 3); }));
  [[-70, 520, 62], [60, 540, 66], [-10, 800, 74], [84, 850, 52]].forEach(([x, y, r], i) => { c.globalAlpha = 0.9; sctr(c, GX + x + wave(t, 1, i * 0.3) * 6, y, r, i + wave(t, 1, i * 0.25) * 0.25, '#6cae3a', '#f0f6d2', '#b7d95e', 8); c.globalAlpha = 1; });
  for (let i = 0; i < 11; i++) { const y = 440 + ((i * 83) % 430), x = GX + Math.sin(i * 2.7) * 92, r = i * 1.9 + wave(t, 1, i * 0.17) * 0.3; for (const [d, h] of [[0, '#2f9a58'], [0.14, '#57b56c']] as [number, string][]) leaf(c, x + d * 20, y, r + d, 74, 24, ca(h, 0.62), ca('#135c34', 0.5)); }
  for (let i = 0; i < 40; i++) { const u = fr(t * (1 + (i % 2)) + i * 0.618), y = 900 - 560 * u; es(c, GX + Math.sin(i * 3.3) * 112 + Math.sin(u * 16 + i) * 5, y, 3 + (i % 4), 3 + (i % 4), ca('#ffffff', 0.9 * Math.sin(Math.PI * u)), 2); } c.restore();
  ps(c, SHP, 'rgba(40,110,90,.5)', 5); ps(c, `M${GX - 126} 300L${GX - 106} 850`, 'rgba(255,255,255,.75)', 12); es(c, GX, 240, 150, 22, 'rgba(40,110,90,.55)', 5);
  at(c, GX + 46, 300, 0.17 + wave(t, 1) * 0.012, 1, () => rr(c, -10, -230, 20, 320, 8, 'rgba(70,150,120,.5)'));
  for (let i = 0; i < 9; i++) { const a = -Math.PI / 2 + (i - 4) * 0.34 + wave(t, 1, i * 0.1) * 0.09; for (const [d, h, o] of [[0, '#3da45f', 0.7], [0.08, '#1f7f48', 0.35]] as [number, string, number][]) leaf(c, GX - 58, 262, a + d, 128 - Math.abs(i - 4) * 9, 34, ca(h, o), ca('#0f5a32', 0.45)); }
};
export const C0407MojitoGlass: React.FC = () => <Cv draw={draw} bg={bg} />;
