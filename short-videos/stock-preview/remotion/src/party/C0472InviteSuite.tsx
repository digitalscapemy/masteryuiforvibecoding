import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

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
const ln = (c: C, p: number[][], s: string | CanvasGradient, w: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const at = (c: C, x: number, y: number, rot: number, s: number | [number, number], f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); if (typeof s === 'number') c.scale(s, s); else c.scale(s[0], s[1]); f(); c.restore(); };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(5)})`; };
const glow = (c: C, x: number, y: number, r: number, h: string, a: number, add = true) => { if (a <= 0 || r <= 0) return; const o = c.globalCompositeOperation; if (add) c.globalCompositeOperation = 'lighter'; c.fillStyle = rg(c, x, y, r, ca(h, a), [0.35, ca(h, a * 0.4)], [1, ca(h, 0)]); c.fillRect(x - r, y - r, 2 * r, 2 * r); c.globalCompositeOperation = o; };
const grain = (c: C, a: number, seed = 5, n = 26000, dark = '#000000', light = '#ffffff') => { const r = mulberry32(seed); for (let i = 0; i < n; i++) { c.fillStyle = ca(r() > 0.5 ? light : dark, a * r()); c.fillRect(r() * W, r() * H, 1 + r() * 1.6, 1 + r() * 1.6); } };
const sm = (a: number, b: number, x: number) => { const k = Math.max(0, Math.min(1, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
/** Naik di a..b, turun di c..d (0..1..0). */
const ud = (t: number, a: number, b: number, c: number, d: number) => sm(a, b, t) * (1 - sm(c, d, t));
const arr = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const spk = (c: C, x: number, y: number, r: number, h: string, a: number) => { if (a <= 0.01) return; glow(c, x, y, r * 0.7, h, a * 0.5); c.fillStyle = ca('#ffffff', a); c.beginPath(); for (let i = 0; i < 8; i++) { const q = i % 2 ? r * 0.07 : i % 4 ? r * 0.62 : r, b = (i * Math.PI) / 4 - Math.PI / 2; c.lineTo(x + Math.cos(b) * q, y + Math.sin(b) * q); } c.fill(); };
/** Licinkan profil (Catmull-Rom). */
const crv = (p: number[][], n = 10) => { const o: number[][] = []; for (let i = 0; i < p.length - 1; i++) { const a = p[Math.max(0, i - 1)], b = p[i], d = p[i + 1], e = p[Math.min(p.length - 1, i + 2)]; for (let k = 0; k < n; k++) { const u = k / n; o.push(b.map((_, j) => 0.5 * (2 * b[j] + (d[j] - a[j]) * u + (2 * a[j] - 5 * b[j] + 4 * d[j] - e[j]) * u * u + (3 * b[j] - a[j] - 3 * d[j] + e[j]) * u * u * u))); } } o.push(p[p.length - 1]); return o; };
const leaf = (c: C, x: number, y: number, rot: number, l: number, w: number, f: string | CanvasGradient, v?: string) => at(c, x, y, rot, 1, () => { c.fillStyle = f; c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(l * 0.25, -w, l * 0.7, -w * 0.8, l, 0); c.bezierCurveTo(l * 0.7, w * 0.8, l * 0.25, w, 0, 0); c.fill(); if (v) { c.strokeStyle = v; c.lineWidth = Math.max(1, w * 0.07); c.beginPath(); c.moveTo(0, 0); c.lineTo(l * 0.92, 0); c.stroke(); } });

/** Art nouveau: kad jemputan menggelongsor keluar dari sampul sementara sulur bunga tumbuh di bingkai. */
const GD = '#b8893a';
const bg = (c: C) => { full(c, lg(c, 0, 0, W, H, '#5f6b45', '#4c5838', '#3a4630')); grain(c, 0.06, 3, 30000); for (let i = 0; i < 20; i++) { ps(c, `M${i * 110 - 60} -20C${i * 110 + 60} 300 ${i * 110 - 160} 700 ${i * 110 - 20} 1100`, 'rgba(210,190,120,.05)', 16); } };
const fl = (c: C, x: number, y: number, r: number, a: number, h: string, h2: string) => at(c, x, y, a, 1, () => { for (let i = 0; i < 5; i++) at(c, 0, 0, (i / 5) * TAU, 1, () => { pf(c, `M0 0C${-r * 0.7} ${-r * 0.3} ${-r * 0.6} ${-r * 1.1} 0 ${-r * 0.92}C${r * 0.6} ${-r * 1.1} ${r * 0.7} ${-r * 0.3} 0 0Z`, h); ps(c, `M0 0C${-r * 0.7} ${-r * 0.3} ${-r * 0.6} ${-r * 1.1} 0 ${-r * 0.92}C${r * 0.6} ${-r * 1.1} ${r * 0.7} ${-r * 0.3} 0 0Z`, h2, Math.max(1, r * 0.05)); ln(c, [[0, -r * 0.2], [0, -r * 0.7]], h2, Math.max(1, r * 0.04)); }); el(c, 0, 0, r * 0.2, r * 0.2, '#f2c65a'); });
const vine = (c: C, k: number, t: number, sx: number, sy: number, X: number, Y: number, s: number) => at(c, X, Y, 0, [sx * s, sy * s], () => { const P = crv([[0, 0], [90, -30], [150, -110], [110, -190], [40, -170], [60, -110], [140, -130], [230, -220], [340, -230], [400, -170], [350, -120], [300, -160], [350, -220], [470, -270], [600, -250]], 9), m = Math.max(2, Math.floor(P.length * k)); for (const [w, h] of [[13, '#2f3a22'], [8, GD]] as [number, string][]) for (let i = 1; i < m; i++) ln(c, [P[i - 1], P[i]], h, w * (1 - (0.7 * i) / P.length)); for (let i = 6; i < m; i += 9) { const q = sm(0, 1, (m - i) / 14), a = Math.atan2(P[i][1] - P[i - 1][1], P[i][0] - P[i - 1][0]) + (i % 2 ? 1 : -1) * 0.9 + 0.06 * wave(t, 2, i * 0.03); leaf(c, P[i][0], P[i][1], a, 62 * q, 20 * q, i % 2 ? '#8fa05a' : '#b9c27a', '#4c5838'); } [[32, 46], [62, 58], [104, 50]].forEach(([i, r], j) => { const q = sm(0, 1, (m - i) / 16); if (q > 0) fl(c, P[i][0], P[i][1], r * q, 0.2 * wave(t, 1, j * 0.3) + j, ['#f2b08a', '#f7d2b4', '#e8906a'][j], '#a8552f'); }); });
const card = (c: C, x: number, y: number, a: number, w: number, h: number, k: number) => at(c, x, y, a, 1, () => { c.fillStyle = 'rgba(20,24,10,.14)'; for (const o of [18, 11, 6]) { c.beginPath(); c.roundRect(-w / 2 + o * 0.7, -h / 2 + o, w, h, 8); c.fill(); } rr(c, -w / 2, -h / 2, w, h, 6, lg(c, -w / 2, -h / 2, w / 2, h / 2, '#fffaf0', '#f6ead2')); rs(c, -w / 2 + 16, -h / 2 + 16, w - 32, h - 32, 4, GD, 3.5); rs(c, -w / 2 + 25, -h / 2 + 25, w - 50, h - 50, 3, GD, 1.4); if (k === 0) { ps(c, `M${-w * 0.3} ${-h * 0.34}C${-w * 0.1} ${-h * 0.44} ${w * 0.1} ${-h * 0.24} ${w * 0.3} ${-h * 0.34}M${-w * 0.3} ${h * 0.34}C${-w * 0.1} ${h * 0.24} ${w * 0.1} ${h * 0.44} ${w * 0.3} ${h * 0.34}`, GD, 4); fl(c, 0, -h * 0.34, 32, 0, '#f2b08a', '#a8552f'); fl(c, 0, h * 0.34, 32, 0.6, '#f7d2b4', '#a8552f'); } else { fl(c, -w / 2 + 62, -h / 2 + 58, 26, 0.3, '#f7d2b4', '#a8552f'); for (let i = 0; i < 3; i++) leaf(c, -w / 2 + 84, -h / 2 + 62, -0.3 + i * 0.5, 54, 13, '#8fa05a'); } });
const draw = (c: C, t0: number) => {
  const t = fr(t0 + 0.5), X = 690, Y = 560, g = ud(t, 0.02, 0.4, 0.82, 0.98), o = (i: number) => ud(t, 0.06 + i * 0.07, 0.26 + i * 0.07, 0.72 + i * 0.03, 0.9 + i * 0.02);
  vine(c, g, t0, 1, 1, 20, 1060, 1.02); vine(c, g, t0, 1, -1, 20, 20, 1.02); vine(c, g, t0, -1, 1, 1900, 1060, 1.02); vine(c, g, t0, -1, -1, 1900, 20, 1.02);
  // sampul belakang, kad, sampul hadapan
  at(c, X, Y + 130, -0.06, 1, () => { rr(c, -300, -210, 620, 430, 8, 'rgba(20,24,10,.35)'); rr(c, -310, -222, 620, 430, 6, '#d9a37a'); pf(c, 'M-310 -222L0 -470L310 -222Z', '#e8b48c'); pf(c, 'M-276 -222L0 -442L276 -222Z', '#8fa05a'); for (let i = 0; i < 9; i++) ps(c, `M${-240 + i * 60} -222Q${-210 + i * 60} ${-262 - 30 * (4 - Math.abs(i - 4))} ${-180 + i * 60} -222`, '#c9cf8a', 3); });
  card(c, X + 170 * o(2), Y + 60 - 120 * o(2), -0.06 + 0.26 * o(2), 380, 270, 1); card(c, X - 180 * o(1), Y + 90 - 260 * o(1), -0.06 - 0.16 * o(1), 420, 300, 1); card(c, X + 20 * o(0), Y + 100 - 300 * o(0), -0.06 + 0.05 * o(0), 470, 380, 0);
  at(c, X, Y + 130, -0.06, 1, () => { pf(c, 'M-310 -222L-310 208L310 208L310 -222L0 40Z', lg(c, 0, -222, 0, 208, '#f2c6a0', '#e0a67c')); pf(c, 'M-310 208L0 -30L310 208Z', lg(c, 0, -30, 0, 208, '#f6d2b0', '#e8b48c')); ps(c, 'M-310 208L0 -30L310 208', 'rgba(140,80,40,.35)', 3); ps(c, 'M-310 -222L0 40L310 -222', 'rgba(140,80,40,.35)', 3); el(c, 5, 8, 56, 54, 'rgba(60,20,10,.35)'); pg(c, arr(40, (i) => { const a = (i / 40) * TAU, r = 52 + 4 * Math.sin(i * 1.7) + 3 * Math.sin(i * 3.1); return [Math.cos(a) * r, Math.sin(a) * r]; }), '#a8432f'); el(c, 0, 0, 38, 38, '#c25a42'); fl(c, 0, 0, 28, 0, '#d9745a', '#8f3220'); });
  for (let i = 0; i < 9; i++) spk(c, 200 + ((i * 397) % 1600), 120 + ((i * 251) % 860), 32, '#ffe2a0', g * pulse(fr(t0 * 2), i / 9, 0.05));
};
export const C0472InviteSuite: React.FC = () => <Cv draw={draw} bg={bg} />;
