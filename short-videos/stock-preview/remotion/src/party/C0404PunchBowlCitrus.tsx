import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {H, TAU, useT, W} from '../lib';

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
const el = (c: C, x: number, y: number, rx: number, ry: number, f: string | CanvasGradient, rot = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); c.fill(); };
const es = (c: C, x: number, y: number, rx: number, ry: number, s: string | CanvasGradient, w: number, rot = 0, a0 = 0, a1 = TAU) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, a0, a1); c.stroke(); };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number | number[], f: string | CanvasGradient) => { c.fillStyle = f; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
const rs = (c: C, x: number, y: number, w: number, h: number, r: number | number[], s: string | CanvasGradient, lw: number) => { c.strokeStyle = s; c.lineWidth = lw; c.beginPath(); c.roundRect(x, y, w, h, r); c.stroke(); };
const pg = (c: C, p: number[][], f: string | CanvasGradient, s?: string, w = 1) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); c.fillStyle = f; c.fill(); if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const ln = (c: C, p: number[][], s: string | CanvasGradient, w: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const at = (c: C, x: number, y: number, rot: number, s: number | [number, number], f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); if (typeof s === 'number') c.scale(s, s); else c.scale(s[0], s[1]); f(); c.restore(); };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(3)})`; };
const mx = (a: string, b: string, k: number) => { const p = parseInt(a.slice(1), 16), q = parseInt(b.slice(1), 16), f = (s: number) => Math.round(((p >> s) & 255) * (1 - k) + ((q >> s) & 255) * k); return '#' + ((1 << 24) | (f(16) << 16) | (f(8) << 8) | f(0)).toString(16).slice(1); };
const sh = (c: C, x: number, y: number, rx: number, ry: number, a: number, h = '#000000') => { c.save(); c.translate(x, y); c.scale(1, ry / rx); c.fillStyle = rg(c, 0, 0, rx, ca(h, a), [0.5, ca(h, a * 0.55)], [1, ca(h, 0)]); c.fillRect(-rx, -rx, 2 * rx, 2 * rx); c.restore(); };
const leaf = (c: C, x: number, y: number, rot: number, l: number, w: number, f: string | CanvasGradient, v?: string) => at(c, x, y, rot, 1, () => { c.fillStyle = f; c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(l * 0.25, -w, l * 0.7, -w * 0.8, l, 0); c.bezierCurveTo(l * 0.7, w * 0.8, l * 0.25, w, 0, 0); c.fill(); if (v) { c.strokeStyle = v; c.lineWidth = Math.max(1, w * 0.07); c.beginPath(); c.moveTo(0, 0); c.lineTo(l * 0.92, 0); c.stroke(); } });
/** Hirisan sitrus tampak atas. */
const sctr = (c: C, x: number, y: number, r: number, rot: number, peel: string, pith: string, pulp: string, n = 9) => at(c, x, y, rot, 1, () => { el(c, 0, 0, r, r, peel); el(c, 0, 0, r * 0.92, r * 0.92, pith); for (let i = 0; i < n; i++) { const a = (i / n) * TAU, b = ((i + 1) / n) * TAU, m = (a + b) / 2, q = 0.07; c.fillStyle = rg(c, 0, 0, r * 0.85, mx(pulp, '#ffffff', 0.35), pulp, pulp); c.beginPath(); c.moveTo(Math.cos(m) * r * 0.09, Math.sin(m) * r * 0.09); c.lineTo(Math.cos(a + q) * r * 0.76, Math.sin(a + q) * r * 0.76); c.quadraticCurveTo(Math.cos(m) * r * 0.93, Math.sin(m) * r * 0.93, Math.cos(b - q) * r * 0.76, Math.sin(b - q) * r * 0.76); c.closePath(); c.fill(); c.strokeStyle = ca('#ffffff', 0.28); c.lineWidth = r * 0.014; for (const u of [-0.5, 0, 0.5]) { const e = m + (u * TAU) / n / 1.7; c.beginPath(); c.moveTo(Math.cos(e) * r * 0.34, Math.sin(e) * r * 0.34); c.lineTo(Math.cos(e) * r * 0.7, Math.sin(e) * r * 0.7); c.stroke(); } } });

/** Mangkuk punch kristal dari atas: hirisan sitrus berpusing, senduk mengacau, cawan kecil di sekeliling. */
const X = 690, Y = 560;
const FR = [[150, 0.02, 78, 0], [150, 0.36, 70, 1], [158, 0.69, 82, 2], [275, 0.12, 84, 1], [268, 0.31, 74, 0], [282, 0.5, 80, 2], [270, 0.68, 76, 0], [280, 0.88, 82, 1]];
const PC = [['#ee7d15', '#fff0d2', '#ffa12c'], ['#f2c21c', '#fffbe0', '#ffe05a'], ['#5fa22a', '#f2fbdc', '#a8d654']];
const bg = (c: C) => {
  full(c, lg(c, 0, 0, W, H, '#f6eee0', '#eadfcb')); for (let i = 0; i < 480; i++) { c.fillStyle = i % 2 ? 'rgba(150,120,80,.05)' : 'rgba(255,255,255,.16)'; c.fillRect(i * 4, 0, 1.6, H); if (i < 270) c.fillRect(0, i * 4, W, 1.6); }
  for (const [x, y] of [[1260, 850], [1420, 940], [1120, 150]]) { sh(c, x + 14, y + 18, 110, 104, 0.35, '#4a2a18'); el(c, x, y, 84, 84, 'rgba(255,255,255,.75)'); el(c, x, y, 70, 70, rg(c, x - 20, y - 20, 90, '#ff6a5c', '#c8143a')); es(c, x, y, 77, 77, 'rgba(255,255,255,.95)', 5); es(c, x, y, 84, 84, 'rgba(150,140,140,.5)', 2); pf(c, `M${x + 82} ${y - 20}C${x + 130} ${y - 34} ${x + 130} ${y + 34} ${x + 82} ${y + 20}L${x + 82} ${y + 8}C${x + 110} ${y + 14} ${x + 110} ${y - 14} ${x + 82} ${y - 8}Z`, 'rgba(255,255,255,.9)'); el(c, x - 24, y - 26, 22, 10, 'rgba(255,255,255,.5)', -0.7); }
  sh(c, X + 34, Y + 46, 520, 505, 0.5, '#4a2a18');
  for (let i = 0; i < 36; i++) { const a = (i / 36) * TAU, b = ((i + 1) / 36) * TAU, m = (a + b) / 2; pg(c, [[X + 415 * Math.cos(a), Y + 415 * Math.sin(a)], [X + 462 * Math.cos(m), Y + 462 * Math.sin(m)], [X + 415 * Math.cos(b), Y + 415 * Math.sin(b)], [X + 350 * Math.cos(m), Y + 350 * Math.sin(m)]], lg(c, X - 400, Y - 400, X + 400, Y + 400, i % 2 ? '#ffffff' : '#dfe9ee', i % 2 ? '#b9cad3' : '#f5fbfd'), 'rgba(130,150,160,.5)', 1.5); }
  es(c, X, Y, 404, 404, 'rgba(255,255,255,.9)', 22); es(c, X, Y, 390, 390, 'rgba(120,20,40,.35)', 6);
  el(c, X, Y, 388, 388, rg(c, X - 90, Y - 110, 520, '#ff5a4c', '#d9183c', '#8d0b2c'));
};
const draw = (c: C, t: number) => {
  c.save(); c.beginPath(); c.arc(X, Y, 387, 0, TAU); c.clip();
  for (let k = 0; k < 5; k++) { const a = TAU * (t + k / 5); c.strokeStyle = 'rgba(255,170,150,.28)'; c.lineWidth = 9; c.beginPath(); for (let i = 0; i < 30; i++) { const u = i / 29, q = a + u * 2.2; c.lineTo(X + Math.cos(q) * (70 + 300 * u), Y + Math.sin(q) * (70 + 300 * u)); } c.stroke(); }
  FR.forEach(([r, p, s, k], i) => { const a = TAU * (p + t), x = X + r * Math.cos(a), y = Y + r * Math.sin(a), q = PC[k]; sh(c, x + 10, y + 14, s * 1.15, s * 1.12, 0.5, '#5a0018'); sctr(c, x, y, s, TAU * (p * 3 + (i % 2 ? -t : 0)), q[0], q[1], q[2]); });
  for (let i = 0; i < 9; i++) { const a = TAU * (i / 9 + t) + 0.3, r = 215 + 30 * Math.sin(i * 2), x = X + r * Math.cos(a), y = Y + r * Math.sin(a); if (i % 3) at(c, x, y, i + TAU * t, 1, () => { rr(c, -26, -26, 52, 52, 11, 'rgba(255,255,255,.34)'); rs(c, -22, -22, 44, 44, 9, 'rgba(255,255,255,.7)', 2.5); pg(c, [[-14, 12], [8, -12], [16, 14]], 'rgba(255,255,255,.35)'); }); else for (const d of [-0.7, 0.2, 1.1]) leaf(c, x, y, a + d, 62, 26, lg(c, 0, -20, 0, 20, '#4fae4a', '#1f7a38'), '#b9e6a0'); }
  for (let i = 0; i < 40; i++) { const a = TAU * (i * 0.618 + t), r = 40 + ((i * 53) % 330); el(c, X + r * Math.cos(a), Y + r * Math.sin(a), 3, 3, 'rgba(255,220,210,.7)'); }
  c.restore();
  const a = TAU * t - 0.6, lx = X + 110 * Math.cos(a), ly = Y + 110 * Math.sin(a), hx = X + 560 * Math.cos(-0.72) + 70 * Math.cos(a), hy = Y + 560 * Math.sin(-0.72) + 70 * Math.sin(a); ln(c, [[lx + 14, ly + 20], [hx + 30, hy + 44]], 'rgba(60,10,20,.25)', 22);
  ln(c, [[lx, ly], [hx, hy]], '#8d99a3', 22); ln(c, [[lx, ly], [hx, hy]], '#eef4f8', 9); el(c, hx, hy, 22, 22, '#cfd9e0'); el(c, lx, ly, 74, 74, rg(c, lx - 24, ly - 26, 110, '#ffffff', '#b6c2cb', '#77838d')); el(c, lx + 3, ly + 4, 60, 60, rg(c, lx - 20, ly - 20, 84, '#ff7365', '#b9123a')); el(c, lx - 20, ly - 24, 20, 9, 'rgba(255,255,255,.65)', -0.7);
  c.save(); c.beginPath(); c.arc(X, Y, 387, 0, TAU); c.clip(); el(c, X - 170, Y - 250, 170, 44, 'rgba(255,255,255,.16)', -0.6); c.restore();
};
export const C0404PunchBowlCitrus: React.FC = () => <Cv draw={draw} bg={bg} />;
