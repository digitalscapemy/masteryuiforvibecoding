import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {H, TAU, useT, W, wave} from '../lib';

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
const ps = (c: C, d: string, s: string | CanvasGradient, w: number) => { c.strokeStyle = s; c.lineWidth = w; c.stroke(new Path2D(d)); };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: string | CanvasGradient, rot = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); c.fill(); };
const es = (c: C, x: number, y: number, rx: number, ry: number, s: string | CanvasGradient, w: number, rot = 0, a0 = 0, a1 = TAU) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, a0, a1); c.stroke(); };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number | number[], f: string | CanvasGradient) => { c.fillStyle = f; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
const rs = (c: C, x: number, y: number, w: number, h: number, r: number | number[], s: string | CanvasGradient, lw: number) => { c.strokeStyle = s; c.lineWidth = lw; c.beginPath(); c.roundRect(x, y, w, h, r); c.stroke(); };
const ln = (c: C, p: number[][], s: string | CanvasGradient, w: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const at = (c: C, x: number, y: number, rot: number, s: number | [number, number], f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); if (typeof s === 'number') c.scale(s, s); else c.scale(s[0], s[1]); f(); c.restore(); };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(5)})`; };
const mx = (a: string, b: string, k: number) => { const p = parseInt(a.slice(1), 16), q = parseInt(b.slice(1), 16), f = (s: number) => Math.round(((p >> s) & 255) * (1 - k) + ((q >> s) & 255) * k); return '#' + ((1 << 24) | (f(16) << 16) | (f(8) << 8) | f(0)).toString(16).slice(1); };
const glow = (c: C, x: number, y: number, r: number, h: string, a: number, add = true) => { if (a <= 0 || r <= 0) return; const o = c.globalCompositeOperation; if (add) c.globalCompositeOperation = 'lighter'; c.fillStyle = rg(c, x, y, r, ca(h, a), [0.35, ca(h, a * 0.4)], [1, ca(h, 0)]); c.fillRect(x - r, y - r, 2 * r, 2 * r); c.globalCompositeOperation = o; };
const fr = (x: number) => ((x % 1) + 1) % 1;
const arr = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const clip = (c: C, d: string, f: () => void) => { c.save(); c.clip(new Path2D(d)); f(); c.restore(); };
/** Titik halftone dalam segi empat: saiz = f(x,y). */
const ht = (c: C, x0: number, y0: number, w: number, h: number, g: number, f: (x: number, y: number) => number, col: string) => { c.fillStyle = col; for (let j = 0; j * g * 0.866 <= h; j++) for (let i = 0; i * g <= w + g; i++) { const x = x0 + i * g + (j % 2 ? g / 2 : 0), y = y0 + j * g * 0.866, q = f(x, y); if (q > 0.3) { c.beginPath(); c.arc(x, y, q, 0, TAU); c.fill(); } } };

/** Gaya komik: teh tarik ditarik panjang antara dua cawan logam, buih melimpah di gerai malam. */
const K = '#17142a';
const bg = (c: C) => {
  full(c, lg(c, 0, 0, 0, H, '#1d2a66', '#34479a', '#5a5fb8')); ht(c, 0, 0, W, 700, 26, (_, y) => 9 * (1 - y / 620), '#17214f');
  for (const [x, w, h, a, b] of [[60, 330, 300, '#e0443c', '#fff3dc'], [470, 300, 250, '#2a9d8f', '#fff3dc'], [1560, 330, 290, '#f2a52a', '#fff3dc']] as [number, number, number, string, string][]) { rr(c, x + 20, 880 - h + 60, w - 40, h - 60, 0, '#2a2455'); rr(c, x + 40, 880 - h + 100, w - 80, 90, 0, '#ffcf6a'); for (let i = 0; i < 6; i++) { const q = w / 6; pf(c, `M${x + i * q} ${880 - h}L${x + q + i * q} ${880 - h}L${x + q + i * q} ${880 - h + 60}A${q / 2} 24 0 0 1 ${x + i * q} ${880 - h + 60}Z`, i % 2 ? a : b); } rs(c, x, 880 - h, w, 62, 4, K, 6); for (const s of [x + 24, x + w - 32]) rr(c, s, 880 - h + 60, 8, h, 0, K); }
  ps(c, 'M0 150C400 260 800 120 1200 190S1700 250 1920 130', K, 5); pf(c, 'M0 880L1920 880L1920 1080L0 1080Z', '#c8743a'); ln(c, [[0, 880], [W, 880]], K, 9); rr(c, 0, 886, W, 26, 0, '#f0a25c'); ht(c, 0, 930, W, 150, 24, (_, y) => (y - 920) / 18, '#a2552a');
};
const mug = (c: C, x: number, y: number, a: number, s = 1) => at(c, x, y, a, s, () => { ps(c, 'M-112 -60C-190 -60 -190 70 -104 66', K, 42); ps(c, 'M-112 -60C-190 -60 -190 70 -104 66', '#aebbd0', 24); pf(c, 'M-122 -116L122 -116L104 124C60 142 -60 142 -104 124Z', '#c9d4e6'); clip(c, 'M-122 -116L122 -116L104 124C60 142 -60 142 -104 124Z', () => { pf(c, 'M40 -120L130 -120L120 150L20 150Z', '#8a9ab8'); pf(c, 'M-90 -120L-50 -120L-46 150L-74 150Z', '#ffffff'); ht(c, 0, -110, 130, 250, 15, (X) => X / 24, '#6f7fa2'); ln(c, [[-130, -70], [130, -70]], K, 4); ln(c, [[-120, 92], [120, 92]], K, 4); }); ps(c, 'M-122 -116L122 -116L104 124C60 142 -60 142 -104 124Z', K, 9); });
const draw = (c: C, t: number) => {
  for (let i = 0; i < 13; i++) { const x = 40 + i * 152, y = 205 + 45 * Math.sin(x * 0.0052 + 2.3) - 10, g = 0.5 + 0.5 * wave(t, 3, i * 0.37); el(c, x, y + 26, 17, 21, K); el(c, x, y + 26, 12, 16, mx('#a8702a', '#fff0a8', g)); glow(c, x, y + 26, 70, '#ffd76a', 0.35 * g); }
  const h = 0.5 - 0.5 * Math.cos(TAU * 2 * t), ux = 1180 - 90 * h, uy = 420 - 190 * h, lx = 1440 + 40 * h, ly = 800, sx = ux + 150, sy = uy - 2, ex = lx - 10, ey = ly - 90;
  el(c, lx, 950, 180, 22, 'rgba(40,14,20,.45)');
  const f = (u: number) => [sx + (ex - sx) * (1 - (1 - u) ** 2.2) + Math.sin(u * 9 - TAU * 6 * t) * 5 * u, sy + 30 * u + (ey - sy - 30) * u * u], W0 = 30 - 8 * h; const P = arr(25, (i) => f(i / 24));
  ln(c, P, K, W0 * 2 + 16); ln(c, P, '#e08a3c', W0 * 2); ln(c, P.map((p) => [p[0] - W0 * 0.45, p[1] - 4]), '#ffc78a', W0 * 0.5); for (let i = 0; i < 6; i++) { const u = fr(t * 8 + i / 6), a = f(u), b = f(Math.min(1, u + 0.08)); ln(c, [a, b], '#fff0d2', 8); }
  mug(c, ux, uy, 0.98 + 0.12 * h, 1.12);
  // cawan bawah dengan buih
  const fo = (o: number, h2: string) => { for (let i = 0; i < 11; i++) { const x = lx - 118 + i * 24, r = 32 + 9 * Math.sin(i * 2.1 + TAU * t * 2) + o; el(c, x, ly - 118 - 20 * Math.sin((i / 10) * Math.PI) - 8 * h, r, r, h2); } }; fo(8, K); fo(0, '#fff0d8'); for (let i = 0; i < 8; i++) es(c, lx - 90 + i * 26, ly - 140 - 12 * Math.sin(i), 11, 10, '#e5b98a', 4, 0, 2, 5); mug(c, lx, ly, 0.02 * wave(t, 4), 1.12);
  for (let i = 0; i < 12; i++) { const u = fr(t * 3 + i / 12), a = -Math.PI / 2 + Math.sin(i * 2.3) * 1.1, x = ex + Math.cos(a) * 170 * u, y = ly - 150 + Math.sin(a) * 170 * u + 190 * u * u, s = 13 * (1 - u); el(c, x, y, s + 5, s + 5, K); el(c, x, y, s, s, i % 2 ? '#ffc78a' : '#fff0d8'); }
  for (const s of [0, 1, 2]) { const q = Math.abs(wave(t, 2, 0.25)); ln(c, [[ux - 230 - s * 26, uy + 40 + s * 20], [ux - 230 - s * 26, uy + 40 + s * 20 + 90 * q]], '#ffffff', 9); }
};
export const C0431TehTarikPull: React.FC = () => <Cv draw={draw} bg={bg} />;
