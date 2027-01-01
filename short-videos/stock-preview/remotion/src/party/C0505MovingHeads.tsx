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
const ps = (c: C, d: string, s: string | CanvasGradient, w: number) => { c.strokeStyle = s; c.lineWidth = w; c.stroke(new Path2D(d)); };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: string | CanvasGradient, rot = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); c.fill(); };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number | number[], f: string | CanvasGradient) => { c.fillStyle = f; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
const ln = (c: C, p: number[][], s: string | CanvasGradient, w: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const at = (c: C, x: number, y: number, rot: number, s: number | [number, number], f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); if (typeof s === 'number') c.scale(s, s); else c.scale(s[0], s[1]); f(); c.restore(); };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(5)})`; };
const mx = (a: string, b: string, k0: number) => { const k = Math.max(0, Math.min(1, k0)), p = parseInt(a.slice(1), 16), q = parseInt(b.slice(1), 16), f = (s: number) => Math.round(((p >> s) & 255) * (1 - k) + ((q >> s) & 255) * k); return '#' + ((1 << 24) | (f(16) << 16) | (f(8) << 8) | f(0)).toString(16).slice(1); };
const glow = (c: C, x: number, y: number, r: number, h: string, a: number, add = true) => { if (a <= 0 || r <= 0) return; const o = c.globalCompositeOperation; if (add) c.globalCompositeOperation = 'lighter'; c.fillStyle = rg(c, x, y, r, ca(h, a), [0.35, ca(h, a * 0.4)], [1, ca(h, 0)]); c.fillRect(x - r, y - r, 2 * r, 2 * r); c.globalCompositeOperation = o; };
const vig = (c: C, a: number, h = '#000000') => { c.fillStyle = st(c.createRadialGradient(W / 2, H / 2, H * 0.45, W / 2, H / 2, W * 0.62), [ca(h, 0), ca(h, a)]); c.fillRect(0, 0, W, H); };
const sm = (a: number, b: number, x: number) => { const k = Math.max(0, Math.min(1, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const arr = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const beam = (c: C, x: number, y: number, ang: number, len: number, w0: number, w1: number, h: string, a: number) => { c.save(); c.globalCompositeOperation = 'lighter'; c.translate(x, y); c.rotate(ang); for (const k of [1, 0.66, 0.36]) { c.fillStyle = lg(c, 0, 0, 0, len, ca(h, a * 0.5), [0.5, ca(h, a * 0.2)], [1, ca(h, 0)]); c.beginPath(); c.moveTo(-w0 * k, 0); c.lineTo(w0 * k, 0); c.lineTo(w1 * k, len); c.lineTo(-w1 * k, len); c.fill(); } c.restore(); };
/** Kepingan hingar lembut (awan/kabus/asap) sebagai sprit. */
const puff = (r: number, h: string, a: number) => mk((c) => { c.fillStyle = rg(c, r, r, r, ca(h, a), [0.4, ca(h, a * 0.55)], [0.75, ca(h, a * 0.12)], [1, ca(h, 0)]); c.fillRect(0, 0, 2 * r, 2 * r); }, 2 * r, 2 * r, 1);

/** Volumetrik: deretan lampu moving head menyapu bersilang, warna bertukar ungu ke cyan ke magenta. */
const bg = (c: C) => { full(c, lg(c, 0, 0, 0, H, '#05030f', '#0c0826', '#160e36')); rr(c, 0, 910, W, 170, 0, lg(c, 0, 910, 0, H, '#1a1238', '#06040f')); for (const y of [88, 150]) { rr(c, 0, y, W, 11, 0, '#3a3a4a'); rr(c, 0, y, W, 3, 0, '#8a8aa0'); } for (let i = 0; i < 33; i++) ln(c, [[i * 60, i % 2 ? 94 : 156], [i * 60 + 60, i % 2 ? 156 : 94]], '#33334a', 7); };
const hue = (t: number, k: number) => { const q = fr(t + k) * 3, H3 = ['#8a4aff', '#2fd6ff', '#ff3fb0'], i = Math.floor(q) % 3; return mx(H3[i], H3[(i + 1) % 3], sm(0, 1, q - Math.floor(q))); };
let FG: HTMLCanvasElement | null = null;
const draw = (c: C, t: number) => {
  FG ??= puff(260, '#ffffff', 0.2); const n = 8, L = arr(n, (i) => ({x: 130 + i * 237, a: 0.72 * wave(t, 2, i / 8) * 0.8 + 0.18 * wave(t, 1, i * 0.25), h: hue(t, i * 0.06)})); for (let i = 0; i < 9; i++) { const x = ((i * 300 + W * t) % (W + 600)) - 300, y = 560 + 180 * Math.sin(i * 2.1) + 30 * wave(t, 1, i * 0.2); c.globalAlpha = 0.28; c.drawImage(FG, x - 420, y - 190, 840, 380); } c.globalAlpha = 1;
  for (const q of L) { beam(c, q.x + Math.sin(q.a) * -36, 214 + Math.cos(q.a) * 36, q.a, 1160, 15, 128, q.h, 0.62); beam(c, q.x + Math.sin(q.a) * -36, 214 + Math.cos(q.a) * 36, q.a, 1000, 5, 40, '#ffffff', 0.34); const gx = q.x - Math.tan(q.a) * 760; c.save(); c.translate(gx, 990); c.scale(1, 0.2); glow(c, 0, 0, 260, q.h, 0.75); glow(c, 0, 0, 110, '#ffffff', 0.5); c.restore(); }
  for (let i = 0; i < 5; i++) { const x = 250 + i * 355, a = Math.PI + 0.5 * wave(t, 2, i / 5 + 0.3); beam(c, x, 930, a, 1000, 11, 84, hue(t, 0.4 + i * 0.05), 0.4); rr(c, x - 40, 950, 80, 30, 7, '#15151f'); at(c, x, 938, a, 1, () => { rr(c, -26, -14, 52, 50, 11, lg(c, -26, 0, 26, 0, '#1a1a26', '#55556c', '#14141e')); el(c, 0, 34, 20, 7, '#ffffff'); }); }
  for (const q of L) { rr(c, q.x - 34, 156, 68, 26, 5, '#20202c'); ps(c, `M${q.x - 38} 180L${q.x - 38} 222M${q.x + 38} 180L${q.x + 38} 222M${q.x - 38} 182L${q.x + 38} 182`, '#3c3c50', 9); at(c, q.x, 214, q.a, 1, () => { rr(c, -28, -32, 56, 66, 13, lg(c, -28, 0, 28, 0, '#16161f', '#66667e', '#16161f')); for (let k = 0; k < 3; k++) ln(c, [[-20, -22 + k * 7], [20, -22 + k * 7]], 'rgba(0,0,0,.4)', 2.4); el(c, 0, 34, 25, 8, q.h); el(c, 0, 34, 17, 5, '#ffffff'); }); glow(c, q.x - Math.sin(q.a) * 36, 214 + Math.cos(q.a) * 36, 90, q.h, 0.8); }
  for (let i = 0; i < 70; i++) { const u = fr(t + i * 0.618); el(c, ((i * 277) % W) + 30 * Math.sin(u * 6 + i), 900 - 720 * u, 2, 2, `rgba(255,255,255,${0.55 * Math.sin(Math.PI * u)})`); } vig(c, 0.5);
};
export const C0505MovingHeads: React.FC = () => <Cv draw={draw} bg={bg} />;
