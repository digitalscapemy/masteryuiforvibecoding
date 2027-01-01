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
const full = (c: C, f: string | CanvasGradient) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const pf = (c: C, d: string, f: string | CanvasGradient) => { c.fillStyle = f; c.fill(new Path2D(d)); };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: string | CanvasGradient, rot = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); c.fill(); };
const pg = (c: C, p: number[][], f: string | CanvasGradient, s?: string, w = 1) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); c.fillStyle = f; c.fill(); if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const ln = (c: C, p: number[][], s: string | CanvasGradient, w: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const at = (c: C, x: number, y: number, rot: number, s: number | [number, number], f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); if (typeof s === 'number') c.scale(s, s); else c.scale(s[0], s[1]); f(); c.restore(); };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(5)})`; };
const grain = (c: C, a: number, seed = 5, n = 26000, dark = '#000000', light = '#ffffff') => { const r = mulberry32(seed); for (let i = 0; i < n; i++) { c.fillStyle = ca(r() > 0.5 ? light : dark, a * r()); c.fillRect(r() * W, r() * H, 1 + r() * 1.6, 1 + r() * 1.6); } };
const fr = (x: number) => ((x % 1) + 1) % 1;
const arr = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const star = (c: C, x: number, y: number, r: number, k: number, n: number, rot: number, f: string | CanvasGradient) => { c.beginPath(); for (let i = 0; i < n * 2; i++) { const a = rot - Math.PI / 2 + (i * Math.PI) / n, q = i % 2 ? r * k : r; c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.closePath(); c.fillStyle = f; c.fill(); };

/** Papercut: perahu kertas belayar di laut yang terbina daripada halaman buku beralun. */
const bg = (c: C) => { full(c, lg(c, 0, 0, 0, 760, '#9fd0e8', '#d4ebf0', '#fbefd8')); for (let i = 5; i > 0; i--) { el(c, 1420, 300, 90 + i * 74, 90 + i * 74, `rgba(255,246,214,${0.16})`); } grain(c, 0.05, 3, 24000, '#8a7a5a'); };
const draw = (c: C, t: number) => {
  at(c, 1420, 300, TAU * t / 12 * 2, 1, () => { star(c, 7, 11, 168, 0.8, 24, 0, 'rgba(120,80,30,.2)'); star(c, 0, 0, 168, 0.8, 24, 0, '#f7b84a'); el(c, 0, 0, 112, 112, '#ffd678'); el(c, 0, 0, 88, 88, '#ffe29a'); }); const cl = (x: number, y: number, s: number) => { const d = 'M-170 36C-214 36 -214 -12 -176 -18C-170 -66 -106 -76 -84 -44C-60 -104 30 -108 48 -54C84 -76 134 -58 134 -20C186 -24 196 36 146 36Z'; at(c, x + 7, y + 12, 0, s, () => pf(c, d, 'rgba(70,90,110,.24)')); at(c, x, y, 0, s, () => { pf(c, d, '#fffdf4'); for (let i = 0; i < 2; i++) ln(c, [[-120 + i * 20, 4 + i * 16], [70 + i * 40, 4 + i * 16]], 'rgba(120,120,130,.25)', 4); }); for (const q of [-60, 60]) ln(c, [[x + q * s, 0], [x + q * s, y - 50 * s]], 'rgba(120,110,90,.35)', 2.4); }; for (let i = 0; i < 4; i++) cl(-260 + 2460 * fr(t + i / 4), 150 + (i % 2) * 120, 0.85);
  const wy = (x: number, l: number) => 560 + l * 84 + 46 * Math.sin((x / W) * TAU * (2 + (l % 2)) + (l % 2 ? -1 : 1) * TAU * t * 2 + l * 1.7) + 17 * Math.sin((x / W) * TAU * 5 - (l % 2 ? -1 : 1) * TAU * t * 2 + l); const lay = (l: number) => { let d = `M-10 ${H + 40}`; for (let x = -10; x <= W + 10; x += 16) d += `L${x} ${wy(x, l)}`; d += `L${W + 10} ${H + 40}Z`; c.save(); c.translate(0, -11); pf(c, d, 'rgba(60,40,20,.17)'); c.restore(); const h = l % 2 ? ['#6fa8c9', '#5a94b8', '#467fa4'][(l - 1) / 2] ?? '#467fa4' : ['#fff6de', '#fbecc8', '#f5e0b4'][l / 2] ?? '#f5e0b4'; pf(c, d, h); ln(c, arr(121, (i) => [i * 16, wy(i * 16, l) + 4]), 'rgba(255,255,255,.75)', 5); for (let k = 1; k < 5; k++) { const y0 = 24 + k * 21; for (let s = 0; s < 7; s++) { const x0 = s * 280 + ((k * 67 + l * 90) % 130) - 40, len = 130 + ((s * 53 + k * 31) % 90); ln(c, arr(12, (i) => { const x = x0 + (i / 11) * len; return [x, wy(x, l) + y0]; }), l % 2 ? 'rgba(255,255,255,.26)' : 'rgba(110,90,70,.3)', 4); } } };
  lay(0); lay(1); const bx = 760 + 70 * wave(t, 1), sl = (wy(bx + 60, 2) - wy(bx - 60, 2)) / 120, by = wy(bx, 2) - 14; at(c, bx, by, Math.atan(sl) * 0.9 + 0.03 * wave(t, 2), 1.25, () => { const f = (o: boolean) => { const g = (h: string) => (o ? 'rgba(60,40,20,.25)' : h); pg(c, [[0, -236], [0, -40], [-112, -40]], g('#f4efe2')); pg(c, [[0, -236], [0, -40], [112, -40]], g('#ffffff')); pg(c, [[-190, -66], [0, -36], [190, -66], [116, 50], [-116, 50]], g('#e0503f')); if (!o) { pg(c, [[-190, -66], [0, -36], [-116, 50]], '#f0705a'); pg(c, [[0, -36], [116, 50], [-116, 50]], '#d8452f'); pg(c, [[-190, -66], [-112, -40], [-60, -24], [0, -36]], '#ff8a70'); for (let i = 0; i < 5; i++) ln(c, [[14, -170 + i * 26], [26 + i * 13, -170 + i * 26]], 'rgba(110,110,130,.3)', 4); pg(c, [[0, -236], [0, -290], [66 + 7 * wave(t, 6), -268 + 5 * wave(t, 6, 0.2)]], '#ffcf4a'); ln(c, [[0, -228], [0, -292]], '#8a5a3a', 5); } else pg(c, [[0, -236], [0, -290], [66, -268]], 'rgba(60,40,20,.25)'); }; c.save(); c.translate(8, 12); f(true); c.restore(); f(false); }); for (let l = 2; l < 6; l++) lay(l); for (let i = 0; i < 3; i++) { const u = fr(t * 2 + i / 3), x = 1180 + i * 250, y = wy(x, 3) - 190 * 4 * u * (1 - u) + 60 * (u > 0.5 ? 0 : 0) + 30, a = -1 + 2 * u; if (u > 0.02 && u < 0.98) { at(c, x - 90 + 180 * u, y, a, 1, () => { c.save(); c.globalAlpha = Math.min(1, Math.sin(Math.PI * u) * 4); pf(c, 'M-52 0C-20 -34 34 -30 56 0C34 26 -20 28 -52 0Z', '#3f7fa4'); pg(c, [[-44, 0], [-84, -26], [-76, 0], [-84, 26]], '#3f7fa4'); pf(c, 'M-30 6C0 22 34 20 50 4Z', '#a8d4e4'); el(c, 34, -7, 5, 5, '#ffffff'); c.restore(); }); } } lay(6);
};
export const C0588BookSeaBoat: React.FC = () => <Cv draw={draw} bg={bg} />;
