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
const full = (c: C, f: string | CanvasGradient) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const pf = (c: C, d: string, f: string | CanvasGradient) => { c.fillStyle = f; c.fill(new Path2D(d)); };
const ps = (c: C, d: string, s: string | CanvasGradient, w: number) => { c.strokeStyle = s; c.lineWidth = w; c.stroke(new Path2D(d)); };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: string | CanvasGradient, rot = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); c.fill(); };
const es = (c: C, x: number, y: number, rx: number, ry: number, s: string | CanvasGradient, w: number, rot = 0, a0 = 0, a1 = TAU) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, a0, a1); c.stroke(); };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number | number[], f: string | CanvasGradient) => { c.fillStyle = f; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
const pg = (c: C, p: number[][], f: string | CanvasGradient, s?: string, w = 1) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); c.fillStyle = f; c.fill(); if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const ln = (c: C, p: number[][], s: string | CanvasGradient, w: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const at = (c: C, x: number, y: number, rot: number, s: number | [number, number], f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); if (typeof s === 'number') c.scale(s, s); else c.scale(s[0], s[1]); f(); c.restore(); };
const sm = (a: number, b: number, x: number) => { const k = Math.max(0, Math.min(1, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const arr = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const leaf = (c: C, x: number, y: number, rot: number, l: number, w: number, f: string | CanvasGradient, v?: string) => at(c, x, y, rot, 1, () => { c.fillStyle = f; c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(l * 0.25, -w, l * 0.7, -w * 0.8, l, 0); c.bezierCurveTo(l * 0.7, w * 0.8, l * 0.25, w, 0, 0); c.fill(); if (v) { c.strokeStyle = v; c.lineWidth = Math.max(1, w * 0.07); c.beginPath(); c.moveTo(0, 0); c.lineTo(l * 0.92, 0); c.stroke(); } });
/** Titik halftone dalam segi empat: saiz = f(x,y). */
const ht = (c: C, x0: number, y0: number, w: number, h: number, g: number, f: (x: number, y: number) => number, col: string) => { c.fillStyle = col; for (let j = 0; j * g * 0.866 <= h; j++) for (let i = 0; i * g <= w + g; i++) { const x = x0 + i * g + (j % 2 ? g / 2 : 0), y = y0 + j * g * 0.866, q = f(x, y); if (q > 0.3) { c.beginPath(); c.arc(x, y, q, 0, TAU); c.fill(); } } };

/** Risograf: papan bunga tahniah di atas kaki kayu, bunga mekar bergilir dan reben beralun. */
const PK = '#f5567a', GN = '#1f8a62', YL = '#ffc92e'; const bg = (c: C) => { full(c, '#fbf3e4'); c.globalCompositeOperation = 'multiply'; rr(c, 0, 860, W, 220, 0, '#f9c9d0'); ht(c, 0, 866, W, 214, 26, (_, y) => (y - 850) / 22, PK); ht(c, 0, 0, W, 560, 30, (x, y) => Math.max(0, 9 - Math.hypot((x - 960) / 1.6, y + 60) / 70), YL); for (let i = 0; i < 5; i++) rr(c, 60 + i * 380, 60, 280, 800, [140, 140, 0, 0], i % 2 ? '#fdeab4' : '#d6ecdc'); c.globalCompositeOperation = 'source-over'; };
const fl = (c: C, x: number, y: number, r: number, o: number, h: string, n: number, rot: number) => { for (const [dx, f] of [[5, GN], [0, h]] as [number, string][]) { if (dx) { c.globalAlpha = 0.35; } for (let i = 0; i < n; i++) { const a = rot + (i / n) * TAU, q = r * 0.55 * o; el(c, x + dx + Math.cos(a) * q, y + dx + Math.sin(a) * q, r * 0.5 * o, r * 0.34 * o, f, a); } c.globalAlpha = 1; } el(c, x, y, r * 0.3, r * 0.3, h === YL ? PK : YL); for (let i = 0; i < 5; i++) el(c, x + Math.cos(i * 1.257) * r * 0.15, y + Math.sin(i * 1.257) * r * 0.15, 2.6, 2.6, GN); };
const stand = (c: C, x: number, y: number, s: number, t: number, ph: number, v: number) => at(c, x, y, 0, s, () => { c.save(); c.globalCompositeOperation = 'multiply'; for (const d of [-1, 1]) { ln(c, [[d * 40, 120], [d * 128, 560]], '#e0a84a', 21); ln(c, [[d * 44 + 4, 124], [d * 132, 564]], GN, 3); } ln(c, [[0, 120], [0, 530]], '#e0a84a', 16); ln(c, [[-100, 400], [100, 400]], '#e0a84a', 16); for (let i = 0; i < 34; i++) { const a = (i / 34) * TAU, q = 232 + 20 * (i % 2); leaf(c, Math.cos(a) * 176, Math.sin(a) * 176, a + 0.3 * (i % 2 ? 1 : -1) + 0.07 * wave(t, 2, i * 0.1), q - 138, 27, i % 2 ? GN : '#5fb58a'); } c.restore(); el(c, 0, 0, 128, 128, '#fffaf0'); es(c, 3, 3, 122, 122, PK, 4); for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU, o = 0.5 + 0.5 * sm(-0.9, 0.5, wave(t, 2, -i / 12 + ph)); fl(c, Math.cos(a) * 180, Math.sin(a) * 180, 62, o, [PK, YL, '#fffaf0', PK, '#ff9a6a', YL][(i + v) % 6], i % 2 ? 6 : 8, 0.3 * wave(t, 1, i * 0.1)); } for (const d of [-1, 1]) { const P = (u: number, w: number) => [d * (14 + u * 86) + 17 * u * wave(t, 2, ph + u * 0.5 + (d > 0 ? 0.2 : 0)) + w * (0.8 + 0.3 * u), 216 + u * 270]; const A = [...arr(13, (i) => P(i / 12, -25)), P(1.06, 0), ...arr(13, (i) => P(1 - i / 12, 25))]; pg(c, A.map((p) => [p[0] + 6, p[1] + 5]), 'rgba(31,138,98,.35)'); pg(c, A, v % 2 ? YL : PK); ln(c, arr(13, (i) => P(i / 12, 14)), '#fffaf0', 4); } for (const d of [-1, 1]) { pf(c, `M0 216C${d * 40} 150 ${d * 130} 160 ${d * 124} 214C${d * 130} 268 ${d * 40} 272 0 216Z`, v % 2 ? YL : PK); ps(c, `M${d * 16} 216C${d * 50} 196 ${d * 80} 196 ${d * 96} 212`, '#fffaf0', 5); } el(c, 0, 216, 25, 23, v % 2 ? '#e0a020' : '#c9305a'); });
const draw = (c: C, t: number) => { stand(c, 960, 270, 0.78, t, 0.5, 1); stand(c, 590, 320, 0.94, t, 0.25, 2); stand(c, 1330, 320, 0.94, t, 0.75, 4); stand(c, 230, 380, 1.12, t, 0, 3); stand(c, 1690, 380, 1.12, t, 0.5, 5); for (let i = 0; i < 30; i++) { const u = fr(t + i * 0.618), x = ((i * 433) % W) + 60 * Math.sin(u * 7 + i); at(c, x, -30 + 1140 * u, u * TAU * 2 + i, [1, 0.45 + 0.55 * Math.abs(Math.cos(u * 11 + i))], () => el(c, 0, 0, 15, 9, [PK, YL, GN][i % 3])); } };
export const C0547FlowerStands: React.FC = () => <Cv draw={draw} bg={bg} />;
