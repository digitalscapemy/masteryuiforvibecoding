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
const ps = (c: C, d: string, s: string | CanvasGradient, w: number) => { c.strokeStyle = s; c.lineWidth = w; c.stroke(new Path2D(d)); };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: string | CanvasGradient, rot = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); c.fill(); };
const es = (c: C, x: number, y: number, rx: number, ry: number, s: string | CanvasGradient, w: number, rot = 0, a0 = 0, a1 = TAU) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, a0, a1); c.stroke(); };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number | number[], f: string | CanvasGradient) => { c.fillStyle = f; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
const ln = (c: C, p: number[][], s: string | CanvasGradient, w: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const at = (c: C, x: number, y: number, rot: number, s: number | [number, number], f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); if (typeof s === 'number') c.scale(s, s); else c.scale(s[0], s[1]); f(); c.restore(); };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(5)})`; };
const glow = (c: C, x: number, y: number, r: number, h: string, a: number, add = true) => { if (a <= 0 || r <= 0) return; const o = c.globalCompositeOperation; if (add) c.globalCompositeOperation = 'lighter'; c.fillStyle = rg(c, x, y, r, ca(h, a), [0.35, ca(h, a * 0.4)], [1, ca(h, 0)]); c.fillRect(x - r, y - r, 2 * r, 2 * r); c.globalCompositeOperation = o; };
const sh = (c: C, x: number, y: number, rx: number, ry: number, a: number, h = '#000000') => { c.save(); c.translate(x, y); c.scale(1, ry / rx); c.fillStyle = rg(c, 0, 0, rx, ca(h, a), [0.5, ca(h, a * 0.55)], [1, ca(h, 0)]); c.fillRect(-rx, -rx, 2 * rx, 2 * rx); c.restore(); };
const vig = (c: C, a: number, h = '#000000') => { c.fillStyle = st(c.createRadialGradient(W / 2, H / 2, H * 0.45, W / 2, H / 2, W * 0.62), [ca(h, 0), ca(h, a)]); c.fillRect(0, 0, W, H); };
const sm = (a: number, b: number, x: number) => { const k = Math.max(0, Math.min(1, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const star = (c: C, x: number, y: number, r: number, k: number, n: number, rot: number, f: string | CanvasGradient) => { c.beginPath(); for (let i = 0; i < n * 2; i++) { const a = rot - Math.PI / 2 + (i * Math.PI) / n, q = i % 2 ? r * k : r; c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.closePath(); c.fillStyle = f; c.fill(); };
const GOLD: Stop[] = [[0, '#5e3a08'], [0.12, '#b9812a'], [0.26, '#ffe9a6'], [0.36, '#e0a93f'], [0.55, '#8a5614'], [0.72, '#d79b34'], [0.84, '#fff0bd'], [0.93, '#b27823'], [1, '#4c2e06']];
const leaf = (c: C, x: number, y: number, rot: number, l: number, w: number, f: string | CanvasGradient, v?: string) => at(c, x, y, rot, 1, () => { c.fillStyle = f; c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(l * 0.25, -w, l * 0.7, -w * 0.8, l, 0); c.bezierCurveTo(l * 0.7, w * 0.8, l * 0.25, w, 0, 0); c.fill(); if (v) { c.strokeStyle = v; c.lineWidth = Math.max(1, w * 0.07); c.beginPath(); c.moveTo(0, 0); c.lineTo(l * 0.92, 0); c.stroke(); } });

/** Ukiran kayu: pemukul berayun memukul gong gangsa, gelombang bunyi merebak di pendopo. */
const X = 1260, Y = 560, R = 250; const bg = (c: C) => { full(c, lg(c, 0, 0, W, H, '#5a2a1a', '#7c3c22', '#3a1810')); const r = mulberry32(6); for (let i = 0; i < 130; i++) { const y = i * 8.6; ps(c, `M-20 ${y}C400 ${y + 14 * (r() - 0.5)} 900 ${y + 20 * (r() - 0.5)} 1940 ${y + 6 * (r() - 0.5)}`, r() > 0.5 ? 'rgba(20,6,2,.17)' : 'rgba(255,190,130,.055)', 2 + r() * 4); } glow(c, X, Y, 760, '#ffae5a', 0.34); rr(c, 0, 960, W, 120, 0, lg(c, 0, 960, 0, H, '#3a1a0e', '#1a0a05')); rr(c, 0, 956, W, 8, 0, '#a86a3a'); vig(c, 0.45, '#140603'); };
const carv = (c: C, d: string, h: string, w: number) => { c.save(); c.translate(3, 4); ps(c, d, 'rgba(20,6,2,.8)', w); c.restore(); ps(c, d, h, w); c.save(); c.translate(-1.5, -2); ps(c, d, 'rgba(255,214,160,.45)', w * 0.35); c.restore(); };
const draw = (c: C, t0: number) => {
  const t = fr(t0 + 0.42), TH = 0.25, hit = t - TH, v = hit > 0 ? Math.exp(-hit * 5) * (1 - sm(0.9, 1, t)) : 0, sh1 = 9 * v * Math.sin(hit * TAU * 24), sw = 0.05 * v * Math.sin(hit * TAU * 4);
  // rangka
  sh(c, X, 985, 470, 36, 0.6, '#0a0301'); const wd: Stop[] = ['#3a1a0c', '#9a5a30', '#c98a52', '#7c4222', '#2c1208']; for (const s of [-1, 1]) { rr(c, X + s * 370 - 29, 190, 58, 790, 8, lg(c, X + s * 370 - 29, 0, X + s * 370 + 29, 0, ...wd)); rr(c, X + s * 370 - 90, 936, 180, 44, 14, lg(c, 0, 936, 0, 980, '#b9763f', '#4a2412')); for (let i = 0; i < 9; i++) carv(c, `M${X + s * 370 - 15} ${260 + i * 72}c10 -22 30 -22 30 0c0 20 -24 20 -24 4`, '#5a2c14', 6); pf(c, `M${X + s * 370 - 34} 190C${X + s * 370 - 30} 140 ${X + s * 370 + 30} 140 ${X + s * 370 + 34} 190Z`, '#c98a52'); el(c, X + s * 370, 142, 17, 17, lg(c, X + s * 370 - 17, 0, X + s * 370 + 17, 0, ...GOLD)); } const tp = `M${X - 470} 236C${X - 430} 200 ${X - 250} 210 ${X - 160} 176C${X - 90} 150 ${X - 50} 110 ${X} 96C${X + 50} 110 ${X + 90} 150 ${X + 160} 176C${X + 250} 210 ${X + 430} 200 ${X + 470} 236C${X + 430} 262 ${X - 430} 262 ${X - 470} 236Z`; pf(c, tp, lg(c, 0, 96, 0, 262, '#c98a52', '#8a4e28', '#4a2412')); for (const s of [-1, 1]) for (let i = 0; i < 4; i++) carv(c, `M${X + s * (70 + i * 86)} ${206 + i * 4}c${s * 10} -40 ${s * 56} -40 ${s * 54} -8c0 22 ${s * -34} 22 ${s * -30} 0`, '#4a2412', 7); el(c, X, 180, 34, 34, lg(c, X - 34, 146, X + 34, 214, '#fff0b8', '#c98f2e', '#6a420e')); star(c, X, 180, 22, 0.42, 8, 0, '#7a4c10');
  // gong
  at(c, X, 250, sw, 1, () => { for (const s of [-1, 1]) { ln(c, [[s * 96, 0], [s * 120, 94]], '#2c1208', 15); ln(c, [[s * 96, 0], [s * 120, 94]], '#c9303a', 9); } c.translate(sh1, Y - 250); el(c, 20, 26, R + 4, R + 4, 'rgba(10,3,1,.55)'); el(c, 0, 0, R, R, lg(c, -R, -R, R, R, '#f2c46a', '#8a5420', '#3f2208', '#b9782e')); for (const [q, a, b] of [[R - 14, '#5a340f', '#e9b45a'], [R - 30, '#c98f3a', '#6a3e12'], [172, '#4f2c0c', '#e0a84c'], [160, '#d99f42', '#7a4a16'], [92, '#4f2c0c', '#f2c46a'], [80, '#f6d483', '#a86a22']] as [number, string, string][]) el(c, 0, 0, q, q, lg(c, -q, -q, q, q, b, a, b)); el(c, 0, 0, 74, 74, rg(c, -24, -28, 104, '#fff3c4', '#dca548', '#7a4a16')); for (let i = 0; i < 24; i++) { const a = (i / 24) * TAU; at(c, Math.cos(a) * 196, Math.sin(a) * 196, a, 1, () => carv(c, 'M-16 0c6 -14 26 -14 26 0c0 12 -16 12 -14 0', '#6a3e12', 4)); } for (let i = 0; i < 16; i++) { const a = (i / 16) * TAU; leaf(c, Math.cos(a) * 100, Math.sin(a) * 100, a, 50, 9, 'rgba(90,50,14,.5)'); } const g = TAU * 0.6 + 0.5 * wave(t0, 1); es(c, 0, 0, 212, 212, 'rgba(255,246,210,.34)', 54, 0, g, g + 0.5); es(c, 0, 0, 120, 120, 'rgba(255,246,210,.24)', 40, 0, g + 2.9, g + 3.3); });
  for (let j = 0; j < 7; j++) { const q = hit * 1.7 - j * 0.085; if (q > 0 && q < 1) { es(c, X, Y, 90 + 860 * q, 90 + 860 * q, ca('#ffdf9a', 0.55 * (1 - q) ** 1.5), 14 * (1 - q) + 2); } } glow(c, X, Y, 420, '#ffdf9a', 0.75 * v);
  // pemukul: bandul dari atas-kiri
  const ph = t < TH ? sm(0, 1, t / TH) : 1 - sm(0, 0.62, (t - TH) / (1 - TH)) * 1.0, sg = t < TH ? -0.86 + 0.86 * (1 - Math.cos((t / TH) * Math.PI / 2)) : -0.86 * sm(0, 1, (t - TH) / 0.5) * (1 - 0.0); void ph; at(c, X - 330, -60, -sg * 1.0 + 0.0, 1, () => { for (const d of [-26, 26]) ln(c, [[d, 0], [d, 600]], '#d9b070', 7); at(c, 0, 620, 0, 1, () => { rr(c, -230, -23, 420, 46, 18, lg(c, 0, -23, 0, 23, '#d99a5c', '#8a4e28', '#4a2412')); for (let i = 0; i < 5; i++) rr(c, -210 + i * 20, -25, 9, 50, 3, '#c9303a'); rr(c, 150, -50, 104, 100, 34, lg(c, 0, -50, 0, 50, '#e8505a', '#a81c2c', '#5f0c18')); for (let i = 0; i < 6; i++) ln(c, [[160 + i * 16, -46], [170 + i * 15, 46]], 'rgba(60,4,12,.4)', 4); for (const d of [-26, 26]) rr(c, d - 10, -30, 20, 60, 5, '#d9b070'); }); });
};
export const C0514CeremonialGong: React.FC = () => <Cv draw={draw} bg={bg} />;
