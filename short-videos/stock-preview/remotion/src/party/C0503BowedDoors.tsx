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
const rr = (c: C, x: number, y: number, w: number, h: number, r: number | number[], f: string | CanvasGradient) => { c.fillStyle = f; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
const rs = (c: C, x: number, y: number, w: number, h: number, r: number | number[], s: string | CanvasGradient, lw: number) => { c.strokeStyle = s; c.lineWidth = lw; c.beginPath(); c.roundRect(x, y, w, h, r); c.stroke(); };
const pg = (c: C, p: number[][], f: string | CanvasGradient, s?: string, w = 1) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); c.fillStyle = f; c.fill(); if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const at = (c: C, x: number, y: number, rot: number, s: number | [number, number], f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); if (typeof s === 'number') c.scale(s, s); else c.scale(s[0], s[1]); f(); c.restore(); };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(5)})`; };
const sh = (c: C, x: number, y: number, rx: number, ry: number, a: number, h = '#000000') => { c.save(); c.translate(x, y); c.scale(1, ry / rx); c.fillStyle = rg(c, 0, 0, rx, ca(h, a), [0.5, ca(h, a * 0.55)], [1, ca(h, 0)]); c.fillRect(-rx, -rx, 2 * rx, 2 * rx); c.restore(); };
const sm = (a: number, b: number, x: number) => { const k = Math.max(0, Math.min(1, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
/** Naik di a..b, turun di c..d (0..1..0). */
const ud = (t: number, a: number, b: number, c: number, d: number) => sm(a, b, t) * (1 - sm(c, d, t));
const arr = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
/** Jasad putaran tampak depan: prof [jejari, y]; col = gradien melintang; ry = nisbah elips. */
const lathe = (c: C, x: number, prof: number[][], col: Stop[], ry = 0.16) => {
  const R = Math.max(...prof.map((p) => p[0])), a = prof[0], z = prof[prof.length - 1];
  c.beginPath(); c.moveTo(x - a[0], a[1]); prof.forEach((p) => c.lineTo(x - p[0], p[1])); c.ellipse(x, z[1], z[0], z[0] * ry, 0, Math.PI, 0, true); [...prof].reverse().forEach((p) => c.lineTo(x + p[0], p[1])); c.closePath();
  c.fillStyle = lg(c, x - R, 0, x + R, 0, ...col); c.fill();
};
const leaf = (c: C, x: number, y: number, rot: number, l: number, w: number, f: string | CanvasGradient, v?: string) => at(c, x, y, rot, 1, () => { c.fillStyle = f; c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(l * 0.25, -w, l * 0.7, -w * 0.8, l, 0); c.bezierCurveTo(l * 0.7, w * 0.8, l * 0.25, w, 0, 0); c.fill(); if (v) { c.strokeStyle = v; c.lineWidth = Math.max(1, w * 0.07); c.beginPath(); c.moveTo(0, 0); c.lineTo(l * 0.92, 0); c.stroke(); } });

/** Pintu emas berikat reben merah gergasi: simpulan terurai, pintu terbuka dan cahaya melimpah keluar. */
const X = 960; const bg = (c: C) => { full(c, lg(c, 0, 0, 0, 880, '#efe9e0', '#ddd3c6')); for (const s of [0, 1]) for (let i = 0; i < 3; i++) { const x = s ? 1410 + i * 190 : 130 + i * 190; rr(c, x, 150, 120, 620, 6, 'rgba(255,255,255,.4)'); rs(c, x, 150, 120, 620, 6, 'rgba(150,130,100,.3)', 4); rs(c, x + 14, 166, 92, 588, 4, 'rgba(150,130,100,.2)', 2.5); } c.fillStyle = lg(c, 0, 880, 0, H, '#c9bba8', '#96866f'); c.fillRect(0, 880, W, 200); rr(c, 560, 60, 800, 824, [30, 30, 0, 0], lg(c, 560, 0, 1360, 0, '#fffdf8', '#e0d6c6', '#fffdf8', '#cfc2ae')); rr(c, 600, 96, 720, 788, [16, 16, 0, 0], '#6a4a1c'); for (const x of [470, 1450]) { sh(c, x, 890, 80, 14, 0.4, '#4a3a20'); lathe(c, x, [[40, 790], [56, 888]], ['#a89a86', '#ffffff', '#c4b7a4', '#8f8270'], 0.2); for (let k = 0; k < 4; k++) el(c, x, 760 - k * 100, 74 - k * 12, 66 - k * 8, rg(c, x - 24, 730 - k * 100, 110, '#8fbf72', '#4f8a4a', '#2f5a34')); } };
const draw = (c: C, t0: number) => {
  const t = fr(t0), un = ud(t, 0.1, 0.34, 0.76, 0.94), op = ud(t, 0.3, 0.56, 0.66, 0.84), dw = 352, k = Math.cos(op * 1.32), sk = Math.sin(op * 1.32);
  c.save(); c.beginPath(); c.rect(608, 104, 704, 780); c.clip(); c.fillStyle = lg(c, 0, 104, 0, 884, '#fffdf2', '#ffedb8', '#ffd98a'); c.fillRect(608, 104, 704, 780); c.restore(); if (op > 0.01) { c.save(); c.globalCompositeOperation = 'lighter'; for (let i = 0; i < 16; i++) { const a = -Math.PI / 2 + (i - 7.5) * 0.24 + 0.04 * wave(t0, 1, i * 0.13), w = 0.05 + 0.03 * (i % 2); c.fillStyle = rg(c, X, 560, 1150, ca('#fff0c0', 0.3 * op), ca('#ffcf70', 0)); c.beginPath(); c.moveTo(X, 560); c.arc(X, 560, 1150, a - w, a + w); c.fill(); } c.fillStyle = lg(c, 0, 880, 0, H, ca('#ffe7a8', 0.65 * op), ca('#ffe7a8', 0)); c.beginPath(); c.moveTo(640, 884); c.lineTo(1280, 884); c.lineTo(1560, H); c.lineTo(360, H); c.fill(); c.restore(); }
  for (const s of [-1, 1]) { const x0 = X + s * dw, x1 = x0 - s * dw * k, d = 62 * sk, P = (u: number, v: number) => [x0 + (x1 - x0) * u, 104 - d * u + (780 + 2 * d * u) * v]; pg(c, [P(0, 0), P(1, 0), P(1, 1), P(0, 1)], lg(c, Math.min(x0, x1), 0, Math.max(x0, x1) + 1, 0, '#a8741e', '#ffe7a0', '#d9a43c', '#8f5e14')); for (const [a, b] of [[0.06, 0.3], [0.35, 0.62], [0.67, 0.94]]) { pg(c, [P(0.14, a), P(0.86, a), P(0.86, b), P(0.14, b)], 'rgba(90,54,8,.5)'); pg(c, [P(0.16, a + 0.008), P(0.85, a + 0.008), P(0.85, b - 0.004), P(0.16, b - 0.004)], lg(c, x0, 104, x1, 884, '#e0ac48', '#fff0b8', '#c08a2c')); const m = P(0.5, (a + b) / 2); at(c, m[0], m[1], 0, [Math.max(0.05, k), 1], () => { for (let i = 0; i < 8; i++) leaf(c, 0, 0, i * 0.785, 58, 13, '#a8741e'); el(c, 0, 0, 12, 12, '#fff0b8'); }); } const hb = P(0.9, 0.5); rr(c, hb[0] - 7 * Math.max(0.3, k), hb[1] - 70, 14 * Math.max(0.3, k), 140, 7, '#fff6d6'); c.fillStyle = `rgba(60,30,0,${0.34 * op})`; pg(c, [P(0, 0), P(1, 0), P(1, 1), P(0, 1)], `rgba(60,30,0,${0.3 * op})`); }
  // reben: jalur tegak + melintang terbelah, gelung mengecil
  const R: Stop[] = ['#8f0f20', [0.25, '#e8304a'], [0.5, '#ff6a78'], [0.75, '#d9203a'], '#7a0a1a'], g = 1 - un, by = 470 + 30 * un; for (const s of [-1, 1]) { const len = 420 * (1 - sm(0.1, 0.9, un)); if (len > 4) { pg(c, [[X + s * (420 - len), by - 46], [X + s * 420, 424], [X + s * 420, 516], [X + s * (420 - len), by + 46]], lg(c, 0, 424, 0, 516, ...R)); } } if (g > 0.02) { pg(c, [[X - 44, 104], [X + 44, 104], [X + 44, 104 + (by - 104) * 1], [X - 44, by]], lg(c, X - 44, 0, X + 44, 0, ...R)); }
  if (g < 0.999) for (const s of [-1, 1]) for (let j = 0; j < 2; j++) { const u = un, P = arr(15, (i) => { const q = i / 14; return [X + s * (60 + 430 * u * q + 60 * Math.sin(q * 6 + TAU * t0 * 2 + j)), by + (j ? 120 : -20) + 900 * u * u * (0.25 + 0.75 * q) - 190 * Math.sin(Math.PI * q) * u + 26 * Math.sin(q * 9 - TAU * t0 * 3 + j * 2)]; }); const al = 1 - sm(0.86, 1, u); if (al > 0) for (let i = 0; i < 14; i++) { const w = 40 * (0.4 + 0.6 * Math.abs(Math.sin(i * 0.7 + TAU * t0 * 2))); c.globalAlpha = al; pg(c, [[P[i][0], P[i][1] - w], [P[i + 1][0] + s * 2, P[i + 1][1] - w], [P[i + 1][0] + s * 2, P[i + 1][1] + w], [P[i][0], P[i][1] + w]], i % 3 ? '#d9203a' : '#ff5f70'); c.globalAlpha = 1; } }
  if (g > 0.02) { const S = 0.25 + 0.75 * g, b = 1 + 0.015 * wave(t0, 2); at(c, X, by, 0.02 * wave(t0, 1), S * b, () => { for (const s of [-1, 1]) { pf(c, `M0 10C${s * 50} 130 ${s * 90} 230 ${s * 150} 340L${s * 96} 322L${s * 58} 366C${s * 30} 230 ${s * 4} 120 0 10Z`, lg(c, 0, 0, s * 150, 300, '#a8122a', '#f0485c', '#8f0f20')); pf(c, `M0 0C${s * 70} -170 ${s * 330} -200 ${s * 340} -30C${s * 340} 110 ${s * 110} 120 0 0Z`, lg(c, 0, -140, s * 300, 90, '#b9142c', '#ff6a78', '#c91c36', '#7a0a1a')); pf(c, `M${s * 34} -6C${s * 100} -110 ${s * 262} -120 ${s * 262} -28C${s * 258} 52 ${s * 110} 62 ${s * 34} -6Z`, 'rgba(90,4,20,.62)'); ps(c, `M${s * 30} -40C${s * 110} -150 ${s * 250} -170 ${s * 316} -70`, 'rgba(255,214,214,.5)', 9); } rr(c, -56, -58, 112, 116, 30, lg(c, -56, -58, 56, 58, '#ff7a86', '#d9203a', '#8f0f20')); for (const q of [-22, 0, 22]) ps(c, `M${q} -50C${q + 8} -14 ${q - 6} 20 ${q + 4} 52`, 'rgba(110,6,24,.4)', 6); }); }
  for (let i = 0; i < 46; i++) { const u = fr(t0 * (1 + (i % 2)) + i * 0.618), a = op * Math.sin(Math.PI * u); at(c, X + Math.sin(i * 2.4) * 640 * (0.3 + u), 820 - 800 * u + ((i * 37) % 120), u * 9 + i, 1, () => rr(c, -10, -6, 20, 12, 3, ca(['#f2b63a', '#e8304a', '#ffffff'][i % 3], a))); }
};
export const C0503BowedDoors: React.FC = () => <Cv draw={draw} bg={bg} />;
