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
const ln = (c: C, p: number[][], s: string | CanvasGradient, w: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const at = (c: C, x: number, y: number, rot: number, s: number | [number, number], f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); if (typeof s === 'number') c.scale(s, s); else c.scale(s[0], s[1]); f(); c.restore(); };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(5)})`; };
const mx = (a: string, b: string, k0: number) => { const k = Math.max(0, Math.min(1, k0)), p = parseInt(a.slice(1), 16), q = parseInt(b.slice(1), 16), f = (s: number) => Math.round(((p >> s) & 255) * (1 - k) + ((q >> s) & 255) * k); return '#' + ((1 << 24) | (f(16) << 16) | (f(8) << 8) | f(0)).toString(16).slice(1); };
const leaf = (c: C, x: number, y: number, rot: number, l: number, w: number, f: string | CanvasGradient, v?: string) => at(c, x, y, rot, 1, () => { c.fillStyle = f; c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(l * 0.25, -w, l * 0.7, -w * 0.8, l, 0); c.bezierCurveTo(l * 0.7, w * 0.8, l * 0.25, w, 0, 0); c.fill(); if (v) { c.strokeStyle = v; c.lineWidth = Math.max(1, w * 0.07); c.beginPath(); c.moveTo(0, 0); c.lineTo(l * 0.92, 0); c.stroke(); } });
/** Bunga ros tampak depan, lapisan kelopak; o = darjah mekar 0..1. */
const rose = (c: C, x: number, y: number, r: number, a: string, b: string, rot = 0, o = 1) => at(c, x, y, rot, 1, () => { const L = [[1, 7, 0.4], [0.8, 6, 0.38], [0.6, 5, 0.32], [0.42, 4, 0.25], [0.25, 3, 0.17]], dk = mx(b, '#4a1420', 0.22), lt = mx(a, '#ffffff', 0.45); el(c, 0, 0, r * 0.7, r * 0.7, b); L.forEach(([k, n, q], i) => { const z = 0.62 + 0.38 * o * (1 - i * 0.05); for (let j = 0; j < n; j++) { const an = (j / n) * TAU + i * 0.62, d = r * k * 0.6 * z, px = Math.cos(an) * d, py = Math.sin(an) * d, w = r * (q + 0.05), h = w * 0.74, nx = -Math.sin(an), ny = Math.cos(an); at(c, px, py, an, 1, () => { c.beginPath(); c.moveTo(-h * 1.1, -w * 0.55); c.bezierCurveTo(-h * 0.3, -w * 1.25, h * 0.95, -w * 1.1, h, -w * 0.18); c.bezierCurveTo(h * 1.12, w * 0.3, h * 0.7, w * 1.2, -h * 1.1, w * 0.6); c.closePath(); c.fillStyle = lg(c, -h * 0.9, w * 0.5, h * 0.8, -w * 0.4, dk, [0.3, mx(b, a, 0.35)], [0.68, a], lt); c.fill(); c.strokeStyle = ca(lt, 0.9); c.lineWidth = Math.max(0.5, r * 0.018); c.beginPath(); c.moveTo(-h * 0.5, -w * 0.95); c.bezierCurveTo(h * 0.2, -w * 1.15, h * 0.95, -w, h, -w * 0.18); c.bezierCurveTo(h * 1.1, w * 0.2, h * 0.9, w * 0.7, h * 0.3, w * 0.88); c.stroke(); }); void nx; void ny; } }); c.strokeStyle = dk; c.lineWidth = r * 0.03; c.beginPath(); for (let i = 0; i < 26; i++) { const u = i / 25, q = u * 9; c.lineTo(Math.cos(q) * r * 0.15 * u, Math.sin(q) * r * 0.15 * u); } c.stroke(); });
/** Lukisan piksel: f(p) melukis segi empat pada grid gw×gh. */
const px = (c: C, s: number) => (x: number, y: number, w: number, h: number, f: string) => { c.fillStyle = f; c.fillRect(Math.round(x) * s, Math.round(y) * s, Math.round(w) * s, Math.round(h) * s); };
const clip = (c: C, d: string, f: () => void) => { c.save(); c.clip(new Path2D(d)); f(); c.restore(); };

/** Tekstil makro: bow tie satin diikat longgar dan ketat, bunga poket bergoyang di kolar tuksedo. */
const bg = (c: C) => {
  full(c, '#f4f5f8'); for (let i = 0; i < 21; i++) { const x = 560 + i * 40; c.fillStyle = lg(c, x, 0, x + 40, 0, '#c9cdd8', [0.14, '#ffffff'], [0.7, '#f3f4f8'], '#d9dce5'); c.fillRect(x, 0, 41, H); } rr(c, 918, 0, 84, H, 0, lg(c, 918, 0, 1002, 0, '#d3d7e0', [0.12, '#ffffff'], [0.88, '#f7f8fb'], '#c9cdd8')); for (let i = 0; i < 540; i++) { c.fillStyle = 'rgba(120,125,145,.035)'; c.fillRect(540, i * 2, 840, 1); }
  for (const y of [560, 760, 960]) { el(c, 964, y + 7, 22, 20, 'rgba(60,65,85,.3)'); el(c, 960, y, 21, 21, lg(c, 940, y - 20, 980, y + 20, '#fff3cf', '#c9983a', '#7a5318')); el(c, 960, y, 15, 15, rg(c, 954, y - 6, 20, '#5a5f70', '#14151c')); }
  for (const s of [-1, 1]) at(c, 960, 0, 0, [s, 1], () => { pf(c, 'M0 190L260 -30L470 -30L330 330C250 360 120 300 0 190Z', 'rgba(70,75,95,.28)'); pf(c, 'M0 170L250 -40L460 -40L320 300C240 330 120 280 0 170Z', lg(c, 0, 0, 380, 200, '#ffffff', '#f1f2f6', '#d3d7e1')); ps(c, 'M22 168C130 264 236 306 312 284L440 -20', 'rgba(150,155,175,.55)', 2.6);
    pf(c, 'M300 -40L1000 -40L1000 1100L30 1100C180 800 330 420 300 -40Z', lg(c, 200, 0, 960, 0, '#1b1d26', '#262936', '#12131a')); c.save(); c.clip(new Path2D('M300 -40L1000 -40L1000 1100L30 1100C180 800 330 420 300 -40Z')); for (let i = 0; i < 330; i++) ln(c, [[i * 7 - 900, -40], [i * 7 - 900 + 1140, 1100]], i % 2 ? 'rgba(255,255,255,.035)' : 'rgba(0,0,0,.2)', 2.2); c.restore(); const LP = 'M300 -40C330 420 190 790 30 1100L150 1100C330 860 520 620 640 420L520 360L600 250C560 120 500 40 470 -40Z'; c.save(); c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 40; c.shadowOffsetX = 14; c.shadowOffsetY = 18; pf(c, LP, '#0c0d13'); c.restore(); pf(c, LP, lg(c, 180, 200, 600, 560, '#08090d', '#3c4152', '#12131a', '#4a5064', '#0c0d12')); ps(c, 'M520 360L600 250M640 420L520 360', 'rgba(255,255,255,.16)', 3); });
};
const draw = (c: C, t: number) => {
  const o = 0.5 - 0.5 * Math.cos(TAU * t), k = 1 - 0.17 * o, dr = 26 * o, tw = 0.05 * wave(t, 2) * o;
  // tangkai kelopak & bunga poket (kanan)
  at(c, 1490, 470, 0.25 + 0.06 * wave(t, 1), 1, () => { ps(c, 'M0 40C10 110 -6 160 -16 210', '#4f7a42', 15); for (const [a, l] of [[2.5, 130], [0.7, 140], [-2.6, 120], [-0.6, 130]]) leaf(c, 0, 10, a + 0.05 * wave(t, 2, a), l, 40, lg(c, 0, -30, 0, 30, '#7fa86a', '#3f6a3a'), '#b9d6a0'); for (let i = 0; i < 14; i++) { const a = -2.9 + i * 0.2; ln(c, [[0, 0], [Math.cos(a) * 130, Math.sin(a) * 120]], '#6a8f5a', 3); el(c, Math.cos(a) * 130, Math.sin(a) * 120, 8, 8, '#ffffff'); } rose(c, 0, 0, 92, '#fff8f2', '#e2c4b2', 0.3, 0.9 + 0.1 * wave(t, 1)); rr(c, -24, 110, 32, 46, 8, '#e9e2d6'); for (let i = 0; i < 4; i++) ln(c, [[-24, 118 + i * 11], [8, 114 + i * 11]], '#bdb3a2', 3); });
  // jalur leher
  for (const s of [-1, 1]) pf(c, `M960 ${150 + dr}C${960 + s * 120} ${120 + dr * 0.6} ${960 + s * 210} 40 ${960 + s * 262} -40L${960 + s * 310} -40C${960 + s * 250} 90 ${960 + s * 130} ${190 + dr} 960 ${216 + dr}Z`, lg(c, 660, 0, 1260, 0, '#0c0d13', '#3a3f50', '#0c0d13'));
  at(c, 960, 190 + dr, tw, 1, () => { for (const s of [-1, 1]) at(c, 0, 0, s * (0.16 * o), [s * k, 1 + 0.05 * o], () => { const B1 = 'M10 -30C90 -70 210 -120 330 -110C356 -40 356 50 330 120C210 130 90 76 10 36Z'; c.save(); c.translate(6, 22); pf(c, B1, 'rgba(10,10,20,.35)'); c.restore(); at(c, 0, 14, 0.12, 0.94, () => pf(c, B1, '#07080c')); pf(c, B1, lg(c, 0, -110, 120, 130, '#14151d', '#4d5369', '#1a1c26', '#3a3f52', '#0a0b10')); clip(c, B1, () => { for (let i = 0; i < 120; i++) ln(c, [[i * 5 - 120, -130], [i * 5 - 20, 140]], i % 2 ? 'rgba(255,255,255,.045)' : 'rgba(0,0,0,.16)', 1.8); for (const [a, b] of [[-14, -62], [4, 8], [18, 70]]) { ps(c, `M12 ${a * 0.5}C90 ${b * 0.5 + 8 * wave(t, 1, a)} 170 ${b} 260 ${b * 1.25}`, 'rgba(0,0,0,.5)', 13); ps(c, `M12 ${a * 0.5 - 7}C90 ${b * 0.5 - 9 + 8 * wave(t, 1, a)} 170 ${b - 11} 250 ${b * 1.25 - 11}`, 'rgba(190,200,230,.2)', 7); } }); ps(c, B1, 'rgba(160,170,200,.22)', 2.5); });
    const K = 'M-46 -50C-20 -64 20 -64 46 -50C58 -16 58 22 46 56C20 68 -20 68 -46 56C-58 22 -58 -16 -46 -50Z'; c.save(); c.translate(4, 12); pf(c, K, 'rgba(0,0,0,.45)'); c.restore(); pf(c, K, lg(c, -50, -50, 50, 60, '#2a2d3a', '#5d647d', '#171922', '#343948')); for (const x of [-20, 4, 24]) ps(c, `M${x} -54C${x + 8} -14 ${x - 6} 20 ${x + 4} 58`, 'rgba(0,0,0,.35)', 5); });
};
export const C0465TuxedoBow: React.FC = () => <Cv draw={draw} bg={bg} />;
