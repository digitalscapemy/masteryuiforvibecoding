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
const pf = (c: C, d: string, f: string | CanvasGradient) => { c.fillStyle = f; c.fill(new Path2D(d)); };
const ps = (c: C, d: string, s: string | CanvasGradient, w: number) => { c.strokeStyle = s; c.lineWidth = w; c.stroke(new Path2D(d)); };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: string | CanvasGradient, rot = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); c.fill(); };
const es = (c: C, x: number, y: number, rx: number, ry: number, s: string | CanvasGradient, w: number, rot = 0, a0 = 0, a1 = TAU) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, a0, a1); c.stroke(); };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number | number[], f: string | CanvasGradient) => { c.fillStyle = f; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
const ln = (c: C, p: number[][], s: string | CanvasGradient, w: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const at = (c: C, x: number, y: number, rot: number, s: number | [number, number], f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); if (typeof s === 'number') c.scale(s, s); else c.scale(s[0], s[1]); f(); c.restore(); };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(5)})`; };
const mx = (a: string, b: string, k: number) => { const p = parseInt(a.slice(1), 16), q = parseInt(b.slice(1), 16), f = (s: number) => Math.round(((p >> s) & 255) * (1 - k) + ((q >> s) & 255) * k); return '#' + ((1 << 24) | (f(16) << 16) | (f(8) << 8) | f(0)).toString(16).slice(1); };
const glow = (c: C, x: number, y: number, r: number, h: string, a: number, add = true) => { if (a <= 0 || r <= 0) return; const o = c.globalCompositeOperation; if (add) c.globalCompositeOperation = 'lighter'; c.fillStyle = rg(c, x, y, r, ca(h, a), [0.35, ca(h, a * 0.4)], [1, ca(h, 0)]); c.fillRect(x - r, y - r, 2 * r, 2 * r); c.globalCompositeOperation = o; };
const sh = (c: C, x: number, y: number, rx: number, ry: number, a: number, h = '#000000') => { c.save(); c.translate(x, y); c.scale(1, ry / rx); c.fillStyle = rg(c, 0, 0, rx, ca(h, a), [0.5, ca(h, a * 0.55)], [1, ca(h, 0)]); c.fillRect(-rx, -rx, 2 * rx, 2 * rx); c.restore(); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const arr = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
/** Kepingan hingar lembut (awan/kabus/asap) sebagai sprit. */
const puff = (r: number, h: string, a: number) => mk((c) => { c.fillStyle = rg(c, r, r, r, ca(h, a), [0.4, ca(h, a * 0.55)], [0.75, ca(h, a * 0.12)], [1, ca(h, 0)]); c.fillRect(0, 0, 2 * r, 2 * r); }, 2 * r, 2 * r, 1);
const clip = (c: C, d: string, f: () => void) => { c.save(); c.clip(new Path2D(d)); f(); c.restore(); };

/** Dapur barbeku bulat dari atas: sosej bergolek, daging dan sayur atas gril, bara menyala dan asap. */
const X = 1260, Y = 545;
const CO = (() => { const r = mulberry32(5); return arr(150, () => { const a = r() * TAU, d = Math.sqrt(r()) * 400; return {x: X + Math.cos(a) * d, y: Y + Math.sin(a) * d, s: 24 + r() * 22, p: r(), a: r() * 3, k: 1 + Math.floor(r() * 3)}; }); })();
const bg = (c: C) => {
  for (let i = 0; i < 10; i++) { c.fillStyle = lg(c, 0, i * 110, 0, i * 110 + 108, mx('#8a5a3a', '#b37a4e', ((i * 3) % 5) / 5), '#7a4c30'); c.fillRect(0, i * 110, W, 108); c.fillStyle = '#3a2216'; c.fillRect(0, i * 110 + 106, W, 5); for (let k = 0; k < 9; k++) ps(c, `M${-50} ${i * 110 + 10 + k * 11}C${500 + k * 40} ${i * 110 + 4 + k * 12} ${1200} ${i * 110 + 18 + k * 10} ${W} ${i * 110 + 8 + k * 11}`, 'rgba(60,30,14,.2)', 2); }
  sh(c, X + 50, Y + 64, 560, 540, 0.75); el(c, X, Y, 486, 486, rg(c, X - 180, Y - 190, 760, '#e0533c', '#a5261c', '#5e120e')); el(c, X, Y, 452, 452, '#2a1410'); el(c, X, Y, 440, 440, '#1a0e0c'); for (const a of [0.6, 2.54]) at(c, X + Math.cos(a) * 500, Y + Math.sin(a) * 500, a, 1, () => rr(c, -16, -66, 44, 132, 16, '#3a2a24'));
};
const sau = (c: C, x: number, y: number, rot: number, p: number, L = 120) => at(c, x, y, rot, 1, () => { el(c, 8, 16, L + 6, 34, 'rgba(0,0,0,.42)'); rr(c, -L, -31, 2 * L, 62, 31, lg(c, 0, -31, 0, 31, '#e58a4e', '#b4512a', '#5f2312')); c.save(); c.beginPath(); c.roundRect(-L, -31, 2 * L, 62, 31); c.clip(); for (let k = 0; k < 3; k++) { const a = TAU * (p + k / 3), z = Math.cos(a); if (z > 0) for (let i = -2; i < 3; i++) { const y0 = Math.sin(a) * 30; ln(c, [[i * L * 0.38 - 20, y0 - 12 * z], [i * L * 0.38 + 20, y0 + 12 * z]], `rgba(50,16,8,${0.8 * z})`, 10 * z + 2); } } c.restore(); rr(c, -L + 22, -23, 2 * L - 60, 9, 5, 'rgba(255,225,180,.6)'); });
let SM: HTMLCanvasElement | null = null;
const draw = (c: C, t: number) => {
  SM ??= puff(150, '#e8e2dc', 0.3);
  c.save(); c.beginPath(); c.arc(X, Y, 440, 0, TAU); c.clip(); for (const q of CO) { const g = 0.5 + 0.5 * wave(t, q.k, q.p); at(c, q.x, q.y, q.a, 1, () => { rr(c, -q.s, -q.s * 0.7, 2 * q.s, 1.4 * q.s, 12, mx('#3a1a12', '#e0461a', g)); rr(c, -q.s * 0.7, -q.s * 0.45, 1.4 * q.s, 0.8 * q.s, 9, mx('#6a2412', '#ffb63a', g * g)); }); } glow(c, X, Y, 460, '#ff5a1a', 0.28); c.restore();
  c.save(); c.beginPath(); c.arc(X, Y, 438, 0, TAU); c.clip(); for (let i = -11; i < 12; i++) { ln(c, [[X + i * 39, Y - 450], [X + i * 39, Y + 450]], '#15100f', 11); ln(c, [[X + i * 39 - 2.5, Y - 450], [X + i * 39 - 2.5, Y + 450]], '#8d8784', 3.5); } for (const y of [-200, 200]) ln(c, [[X - 450, Y + y], [X + 450, Y + y]], '#4a4442', 12); c.restore(); es(c, X, Y, 440, 440, '#6a6260', 10);
  [[-210, -250, 0.1], [-250, -165, 0.06], [-215, -80, -0.04]].forEach(([x, y, r], i) => sau(c, X + x + wave(t, 1, i * 0.2) * 9, Y + y, r, t * (i % 2 ? -1 : 1) + i * 0.2));
  const stk = (x: number, y: number, r: number, s: number) => at(c, X + x, Y + y, r, s, () => { pf(c, 'M-112 20C-130 -60 -60 -104 20 -90C100 -84 136 -30 110 40C90 96 10 100 -40 84C-80 74 -106 60 -112 20Z', 'rgba(0,0,0,.45)'); c.translate(-7, -12); const S0 = 'M-112 20C-130 -60 -60 -104 20 -90C100 -84 136 -30 110 40C90 96 10 100 -40 84C-80 74 -106 60 -112 20Z'; pf(c, S0, '#e9c3a0'); c.save(); c.scale(0.9, 0.88); pf(c, S0, rg(c, -30, -30, 160, '#a5512f', '#7a3018', '#54200f')); clip(c, S0, () => { for (let i = -4; i < 5; i++) ln(c, [[i * 36 - 60, -110], [i * 36 + 60, 110]], 'rgba(40,12,6,.75)', 11); }); c.restore(); el(c, 10, -6, 20, 14, '#f4dcbc'); el(c, -38, -50, 36, 10, 'rgba(255,220,180,.3)', -0.3); });
  stk(160, -190, 0.3, 1.12); stk(70, 235, -0.5, 1.02);
  [[260, 60], [330, -10], [320, 120]].forEach(([x, y], i) => { const px0 = X + x, py = Y + y; el(c, px0 + 7, py + 12, 50, 50, 'rgba(0,0,0,.4)'); el(c, px0, py, 50, 50, '#c8281e'); el(c, px0, py, 42, 42, '#ec5b40'); for (let k = 0; k < 4; k++) el(c, px0 + 21 * Math.cos(k * 1.57 + i), py + 21 * Math.sin(k * 1.57 + i), 12, 8, '#ffb27a', k * 1.57 + i); ln(c, [[px0 - 30, py - 20], [px0 + 20, py + 32]], 'rgba(60,16,8,.5)', 7); });
  [[-250, 60, '#f2b61f', 0.5], [-330, 20, '#3f9a3c', -0.4], [-180, 130, '#d8342a', 1.1], [-270, 170, '#3f9a3c', 0.2], [-120, 40, '#f2b61f', 2]].forEach(([x, y, h, r]) => at(c, X + +x, Y + +y, +r, 1, () => { es(c, 6, 10, 48, 36, 'rgba(0,0,0,.4)', 20); es(c, 0, 0, 48, 36, h as string, 20); es(c, 0, -3, 50, 38, 'rgba(255,255,255,.35)', 4, 0, 3.5, 5.4); }));
  for (let i = 0; i < 24; i++) { const u = fr(t * (1 + (i % 2)) + i * 0.618), a = i * 2.4, d = 120 + (i * 61) % 270; el(c, X + Math.cos(a) * d + Math.sin(u * 7 + i) * 40, Y + Math.sin(a) * d - 120 * u, 5 * (1 - u) + 1, 5 * (1 - u) + 1, ca('#ffb84a', Math.sin(Math.PI * u))); }
  for (let i = 0; i < 12; i++) { const u = fr(t + i / 12), s = 150 + 330 * u, x = X + Math.sin(i * 2.6) * 250 - 330 * u, y = Y + Math.cos(i * 1.9) * 220 - 260 * u; c.globalAlpha = Math.sin(Math.PI * u) * 0.75; c.drawImage(SM, x - s, y - s, 2 * s, 2 * s); } c.globalAlpha = 1;
};
export const C0414BarbecueKettle: React.FC = () => <Cv draw={draw} bg={bg} />;
