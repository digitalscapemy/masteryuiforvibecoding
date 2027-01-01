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
const rr = (c: C, x: number, y: number, w: number, h: number, r: number | number[], f: string | CanvasGradient) => { c.fillStyle = f; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
const rs = (c: C, x: number, y: number, w: number, h: number, r: number | number[], s: string | CanvasGradient, lw: number) => { c.strokeStyle = s; c.lineWidth = lw; c.beginPath(); c.roundRect(x, y, w, h, r); c.stroke(); };
const ln = (c: C, p: number[][], s: string | CanvasGradient, w: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const at = (c: C, x: number, y: number, rot: number, s: number | [number, number], f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); if (typeof s === 'number') c.scale(s, s); else c.scale(s[0], s[1]); f(); c.restore(); };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(5)})`; };
const mx = (a: string, b: string, k0: number) => { const k = Math.max(0, Math.min(1, k0)), p = parseInt(a.slice(1), 16), q = parseInt(b.slice(1), 16), f = (s: number) => Math.round(((p >> s) & 255) * (1 - k) + ((q >> s) & 255) * k); return '#' + ((1 << 24) | (f(16) << 16) | (f(8) << 8) | f(0)).toString(16).slice(1); };
const glow = (c: C, x: number, y: number, r: number, h: string, a: number, add = true) => { if (a <= 0 || r <= 0) return; const o = c.globalCompositeOperation; if (add) c.globalCompositeOperation = 'lighter'; c.fillStyle = rg(c, x, y, r, ca(h, a), [0.35, ca(h, a * 0.4)], [1, ca(h, 0)]); c.fillRect(x - r, y - r, 2 * r, 2 * r); c.globalCompositeOperation = o; };
const vig = (c: C, a: number, h = '#000000') => { c.fillStyle = st(c.createRadialGradient(W / 2, H / 2, H * 0.45, W / 2, H / 2, W * 0.62), [ca(h, 0), ca(h, a)]); c.fillRect(0, 0, W, H); };
const spk = (c: C, x: number, y: number, r: number, h: string, a: number) => { if (a <= 0.01) return; glow(c, x, y, r * 0.7, h, a * 0.5); c.fillStyle = ca('#ffffff', a); c.beginPath(); for (let i = 0; i < 8; i++) { const q = i % 2 ? r * 0.07 : i % 4 ? r * 0.62 : r, b = (i * Math.PI) / 4 - Math.PI / 2; c.lineTo(x + Math.cos(b) * q, y + Math.sin(b) * q); } c.fill(); };
const GOLD: Stop[] = [[0, '#5e3a08'], [0.12, '#b9812a'], [0.26, '#ffe9a6'], [0.36, '#e0a93f'], [0.55, '#8a5614'], [0.72, '#d79b34'], [0.84, '#fff0bd'], [0.93, '#b27823'], [1, '#4c2e06']];

/** Dakwat: dua pen menari serentak melukis lengkung dakwat di atas dokumen, meja mahogani. */
const bg = (c: C) => { full(c, lg(c, 0, 0, W, H, '#5a2414', '#3a140a', '#4a1c0e')); const r = mulberry32(3); for (let i = 0; i < 170; i++) { const y = r() * H, a = r() * 30; ps(c, `M0 ${y}C480 ${y + a} 900 ${y - a * 1.4} 1300 ${y + a * 0.6}S1800 ${y - a} 1920 ${y + 8}`, r() > 0.5 ? 'rgba(20,4,0,.3)' : 'rgba(190,100,56,.16)', 1 + r() * 4); } at(c, 960, 620, -0.03, 1, () => { rr(c, -740, -350, 1500, 860, 8, 'rgba(0,0,0,.4)'); rr(c, -760, -370, 1500, 900, 6, lg(c, -760, -370, 740, 530, '#fffaf0', '#f3e8d2')); rs(c, -728, -338, 1436, 900, 4, '#c9a45a', 3); rs(c, -716, -326, 1412, 900, 4, '#c9a45a', 1.4); for (let i = 0; i < 3; i++) rr(c, -500, -262 + i * 30, [1000, 940, 700][i], 9, 4, '#dccfb8'); for (const s of [-1, 1]) ln(c, [[s * 350 - 250, 330], [s * 350 + 250, 330]], '#b9a98c', 3); }); };
const pen = (c: C, x: number, y: number, a: number, h: string, s: number) => { at(c, x + 46, y + 40, a, s, () => { pf(c, 'M0 0L-18 -60L-25 -560Q0 -590 25 -560L18 -60Z', 'rgba(40,16,6,.28)'); }); at(c, x, y, a, s, () => { pf(c, 'M0 0L-16 -58Q-15 -92 -12 -104L12 -104Q15 -92 16 -58Z', lg(c, -16, 0, 16, 0, '#b9812a', '#fff3c4', '#d79b34', '#8a5614')); ln(c, [[0, -4], [0, -54]], '#5e3a08', 2); el(c, 0, -58, 4, 4, '#5e3a08'); pf(c, 'M-14 -100L14 -100L21 -190L-21 -190Z', lg(c, -21, 0, 21, 0, '#0a0808', '#5a5660', '#17141a', '#000000')); const b = lg(c, -28, 0, 28, 0, mx(h, '#000000', 0.55), mx(h, '#ffffff', 0.55), h, mx(h, '#000000', 0.6)); pf(c, 'M-22 -196L22 -196C30 -300 30 -430 26 -540Q0 -566 -26 -540C-30 -430 -30 -300 -22 -196Z', b); rr(c, -24, -204, 48, 15, 4, lg(c, -24, 0, 24, 0, ...GOLD)); rr(c, -28, -380, 56, 22, 4, lg(c, -28, 0, 28, 0, ...GOLD)); el(c, 0, -552, 15, 8, '#e0a93f'); }); };
const draw = (c: C, t: number) => {
  const A = (u: number): number[] => { const q = TAU * u; return [-330 + 215 * Math.sin(q) + 46 * Math.sin(5 * q + 0.4), 190 + 92 * Math.sin(2 * q + 0.5) + 62 * Math.cos(5 * q)]; }; at(c, 960, 620, -0.03, 1, () => { for (const s of [1, -1]) { const N = 620; for (let i = 1; i < N; i++) { const a = i / N, p = A(t - a * 0.93), q = A(t - ((i - 1) / N) * 0.93), v = Math.hypot(p[0] - q[0], p[1] - q[1]), w = Math.max(2.2, 9.5 - v * 1.6), o = Math.min(1, (1 - a) * 3.2); ln(c, [[s * p[0], p[1]], [s * q[0], q[1]]], ca(s > 0 ? '#1a1a2e' : '#8a1626', o), w); } const k = A(t); el(c, s * k[0], k[1], 6, 6, s > 0 ? '#1a1a2e' : '#8a1626'); pen(c, s * k[0], k[1], s * (-0.72 + 0.07 * Math.sin(TAU * t * 5)), s > 0 ? '#22222e' : '#9a1c2c', 0.86); } });
  for (let i = 0; i < 5; i++) { const a = Math.max(0, wave(t, 2, i * 0.27)) ** 5; spk(c, [300, 1640, 560, 1380, 960][i], [300, 320, 980, 990, 190][i], 30, '#ffe9b0', a * 0.7); } vig(c, 0.4, '#140502');
};
export const C0543TwinPens: React.FC = () => <Cv draw={draw} bg={bg} />;
