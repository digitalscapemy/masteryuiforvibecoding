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
const el = (c: C, x: number, y: number, rx: number, ry: number, f: string | CanvasGradient, rot = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); c.fill(); };
const es = (c: C, x: number, y: number, rx: number, ry: number, s: string | CanvasGradient, w: number, rot = 0, a0 = 0, a1 = TAU) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, a0, a1); c.stroke(); };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number | number[], f: string | CanvasGradient) => { c.fillStyle = f; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
const rs = (c: C, x: number, y: number, w: number, h: number, r: number | number[], s: string | CanvasGradient, lw: number) => { c.strokeStyle = s; c.lineWidth = lw; c.beginPath(); c.roundRect(x, y, w, h, r); c.stroke(); };
const pg = (c: C, p: number[][], f: string | CanvasGradient, s?: string, w = 1) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); c.fillStyle = f; c.fill(); if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const ln = (c: C, p: number[][], s: string | CanvasGradient, w: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const at = (c: C, x: number, y: number, rot: number, s: number | [number, number], f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); if (typeof s === 'number') c.scale(s, s); else c.scale(s[0], s[1]); f(); c.restore(); };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(3)})`; };
const mx = (a: string, b: string, k: number) => { const p = parseInt(a.slice(1), 16), q = parseInt(b.slice(1), 16), f = (s: number) => Math.round(((p >> s) & 255) * (1 - k) + ((q >> s) & 255) * k); return '#' + ((1 << 24) | (f(16) << 16) | (f(8) << 8) | f(0)).toString(16).slice(1); };
const glow = (c: C, x: number, y: number, r: number, h: string, a: number, add = true) => { if (a <= 0 || r <= 0) return; const o = c.globalCompositeOperation; if (add) c.globalCompositeOperation = 'lighter'; c.fillStyle = rg(c, x, y, r, ca(h, a), [0.35, ca(h, a * 0.4)], [1, ca(h, 0)]); c.fillRect(x - r, y - r, 2 * r, 2 * r); c.globalCompositeOperation = o; };
const sh = (c: C, x: number, y: number, rx: number, ry: number, a: number, h = '#000000') => { c.save(); c.translate(x, y); c.scale(1, ry / rx); c.fillStyle = rg(c, 0, 0, rx, ca(h, a), [0.5, ca(h, a * 0.55)], [1, ca(h, 0)]); c.fillRect(-rx, -rx, 2 * rx, 2 * rx); c.restore(); };
const vig = (c: C, a: number, h = '#000000') => { c.fillStyle = st(c.createRadialGradient(W / 2, H / 2, H * 0.45, W / 2, H / 2, W * 0.62), [ca(h, 0), ca(h, a)]); c.fillRect(0, 0, W, H); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const arr = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
/** Hirisan sitrus tampak atas. */
const sctr = (c: C, x: number, y: number, r: number, rot: number, peel: string, pith: string, pulp: string, n = 9) => at(c, x, y, rot, 1, () => { el(c, 0, 0, r, r, peel); el(c, 0, 0, r * 0.92, r * 0.92, pith); for (let i = 0; i < n; i++) { const a = (i / n) * TAU, b = ((i + 1) / n) * TAU, m = (a + b) / 2, q = 0.07; c.fillStyle = rg(c, 0, 0, r * 0.85, mx(pulp, '#ffffff', 0.35), pulp, pulp); c.beginPath(); c.moveTo(Math.cos(m) * r * 0.09, Math.sin(m) * r * 0.09); c.lineTo(Math.cos(a + q) * r * 0.76, Math.sin(a + q) * r * 0.76); c.quadraticCurveTo(Math.cos(m) * r * 0.93, Math.sin(m) * r * 0.93, Math.cos(b - q) * r * 0.76, Math.sin(b - q) * r * 0.76); c.closePath(); c.fill(); c.strokeStyle = ca('#ffffff', 0.28); c.lineWidth = r * 0.014; for (const u of [-0.5, 0, 0.5]) { const e = m + (u * TAU) / n / 1.7; c.beginPath(); c.moveTo(Math.cos(e) * r * 0.34, Math.sin(e) * r * 0.34); c.lineTo(Math.cos(e) * r * 0.7, Math.sin(e) * r * 0.7); c.stroke(); } } });

/** Mocktail berlapis waktu senja: sirap grenadine berpusar turun melalui jus oren, ais terapung, laut berkilau. */
const GX = 1300, Y0 = 250, Y1 = 900;
const hw = (y: number) => 118 + 28 * (1 - (y - Y0) / (Y1 - Y0));
const SH = `M${GX - hw(300)} 300L${GX - 118} 880Q${GX - 116} 900 ${GX - 96} 900L${GX + 96} 900Q${GX + 116} 900 ${GX + 118} 880L${GX + hw(300)} 300Z`;
const DR = (() => { const r = mulberry32(3); return arr(120, () => { const y = 300 + r() * 560; return {x: GX + (r() * 2 - 1) * (hw(y) - 8), y, r: 1.5 + r() * r() * 6}; }); })();
const bg = (c: C) => {
  full(c, lg(c, 0, 0, 0, 660, '#3b2a6b', [0.35, '#b3487c'], [0.68, '#ff8352'], [1, '#ffd27a'])); glow(c, 760, 600, 620, '#ffcf6a', 0.75); el(c, 760, 585, 92, 92, '#fff3c4');
  for (const [x, y, w] of [[260, 230, 330], [980, 170, 420], [1650, 300, 300], [520, 370, 260]]) for (let i = 0; i < 5; i++) el(c, x + i * 34 - 60, y + i * 9, w * (0.5 - i * 0.05), 9, 'rgba(255,196,170,.16)');
  c.fillStyle = lg(c, 0, 640, 0, 930, '#ff9e62', '#a04a7c', '#33265c'); c.fillRect(0, 640, W, 300);
  pf(c, 'M1500 642C1580 590 1700 600 1770 570C1830 560 1900 590 1920 600L1920 642Z', '#6a3566');
  c.fillStyle = lg(c, 0, 880, 0, H, '#5a2f22', '#8a4a2c', '#2b1512'); c.fillRect(0, 880, W, 200); for (let i = 0; i < 26; i++) ln(c, [[0, 900 + i * 8], [700, 903 + i * 8 + Math.sin(i) * 4], [W, 900 + i * 8]], 'rgba(30,10,8,.16)', 1.5);
  sh(c, GX - 40, 912, 260, 26, 0.6); glow(c, GX - 120, 950, 300, '#ff7a3c', 0.35); vig(c, 0.3, '#1a0a20');
};
const draw = (c: C, t: number) => {
  for (let i = 0; i < 70; i++) { const y = 650 + (i / 70) ** 1.6 * 220, s = (y - 640) / 230, x = 760 + Math.sin(i * 37.7) * (60 + 260 * s), a = 0.5 + 0.5 * wave(t, 2 + (i % 3), i * 0.37); el(c, x, y, 16 + 70 * s * a, 1.5 + 4 * s, ca('#ffe7a8', 0.65 * a)); }
  c.save(); c.clip(new Path2D(SH));
  c.fillStyle = lg(c, 0, 330, 0, 900, '#ffcf3f', [0.4, '#ffa42b'], [0.66, '#ff6a2c'], [0.84, '#e22842'], [1, '#a80f38']); c.fillRect(1100, 330, 400, 600);
  for (let k = 0; k < 7; k++) { const p = fr(t + k / 7), x = GX + Math.sin(k * 2.4) * 72, a = Math.sin(Math.PI * p); c.strokeStyle = ca('#e01f3e', 0.3 * a); for (const w of [34, 18, 7]) { c.lineWidth = w; c.beginPath(); for (let i = 0; i <= 18; i++) { const u = i / 18, y = 340 + 560 * u * (0.35 + 0.65 * p), q = x + Math.sin(u * 7 + k + TAU * t) * 26 * u + Math.sin(u * 15 + k * 3 - TAU * 2 * t) * 8 * u; i ? c.lineTo(q, y) : c.moveTo(q, y); } c.stroke(); } el(c, x + Math.sin(7 + k + TAU * t) * 18, 340 + 560 * (0.35 + 0.65 * p), 38 * a, 26 * a, ca('#d4173a', 0.35 * a)); }
  const ic = [[-62, 372, 0.3, 82], [34, 360, -0.4, 90], [-12, 452, 0.9, 78], [78, 462, 0.15, 70]];
  ic.forEach(([x, y, r, s], i) => at(c, GX + x + wave(t, 1, i * 0.3) * 6, y + wave(t, 2, i * 0.27) * 7, r + wave(t, 1, i * 0.2) * 0.12, 1, () => { rr(c, -s / 2, -s / 2, s, s, 15, lg(c, -s / 2, -s / 2, s / 2, s / 2, 'rgba(255,255,255,.82)', 'rgba(255,240,200,.24)', 'rgba(255,255,255,.5)')); rs(c, -s / 2 + 4, -s / 2 + 4, s - 8, s - 8, 12, 'rgba(255,255,255,.65)', 2.5); pf(c, `M${-s * 0.3} ${s * 0.25}L${s * 0.1} ${-s * 0.1}L${s * 0.3} ${s * 0.3}Z`, 'rgba(255,255,255,.25)'); }));
  for (let i = 0; i < 34; i++) { const u = fr(t * (1 + (i % 2)) + i * 0.618), y = 880 - 540 * u; el(c, GX + Math.sin(i * 5.1) * 100 + Math.sin(u * 20 + i) * 5, y, 2 + (i % 3), 2 + (i % 3), ca('#fff6d8', 0.7 * Math.sin(Math.PI * u))); }
  c.restore();
  el(c, GX, 331, hw(330) - 3, 20, 'rgba(255,226,120,.75)'); at(c, GX + 70, 330, 0.2, 1, () => { rr(c, -9, -250, 18, 250, 8, lg(c, -9, 0, 9, 0, '#e8f6ff', '#ffffff', '#9fc3dc')); for (let i = 0; i < 9; i++) pg(c, [[-9, -240 + i * 27], [9, -250 + i * 27], [9, -238 + i * 27], [-9, -228 + i * 27]], '#e8344e'); });
  pf(c, SH, lg(c, GX - 150, 0, GX + 150, 0, 'rgba(255,255,255,.5)', [0.1, 'rgba(255,255,255,.05)'], [0.8, 'rgba(255,255,255,0)'], [0.93, 'rgba(255,255,255,.38)'], [1, 'rgba(255,255,255,.1)']));
  pf(c, `M${GX - 116} 350L${GX - 88} 350L${GX - 80} 820L${GX - 96} 820Z`, 'rgba(255,255,255,.28)'); es(c, GX, 300, hw(300), 24, 'rgba(255,255,255,.85)', 4);
  DR.forEach((d, i) => { const y = d.y + (i % 9 ? 0 : 30 * fr(t + d.x)); el(c, d.x, y, d.r, d.r * 1.15, 'rgba(255,255,255,.3)'); el(c, d.x - d.r * 0.3, y - d.r * 0.3, d.r * 0.4, d.r * 0.4, 'rgba(255,255,255,.85)'); });
  sctr(c, GX - 148, 292, 84, 0.3 + wave(t, 1) * 0.05, '#f2861d', '#ffeccb', '#ffa62e');
};
export const C0402SunriseMocktail: React.FC = () => <Cv draw={draw} bg={bg} />;
