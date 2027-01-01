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
const pg = (c: C, p: number[][], f: string | CanvasGradient, s?: string, w = 1) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); c.fillStyle = f; c.fill(); if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const ln = (c: C, p: number[][], s: string | CanvasGradient, w: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const at = (c: C, x: number, y: number, rot: number, s: number | [number, number], f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); if (typeof s === 'number') c.scale(s, s); else c.scale(s[0], s[1]); f(); c.restore(); };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(5)})`; };
const mx = (a: string, b: string, k: number) => { const p = parseInt(a.slice(1), 16), q = parseInt(b.slice(1), 16), f = (s: number) => Math.round(((p >> s) & 255) * (1 - k) + ((q >> s) & 255) * k); return '#' + ((1 << 24) | (f(16) << 16) | (f(8) << 8) | f(0)).toString(16).slice(1); };
const sm = (a: number, b: number, x: number) => { const k = Math.max(0, Math.min(1, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
/** Naik di a..b, turun di c..d (0..1..0). */
const ud = (t: number, a: number, b: number, c: number, d: number) => sm(a, b, t) * (1 - sm(c, d, t));
const arr = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const iso = (cx: number, cy: number, s: number) => (x: number, y: number, z: number) => [cx + (x - y) * 0.866 * s, cy + (x + y) * 0.5 * s - z * s];
/** Kotak isometrik: top, kiri (y maks), kanan (x maks). */
const box = (c: C, I: (x: number, y: number, z: number) => number[], x: number, y: number, z: number, w: number, d: number, h: number, a: string, b: string, e: string) => { pg(c, [I(x, y + d, z), I(x + w, y + d, z), I(x + w, y + d, z + h), I(x, y + d, z + h)], b, b, 0.6); pg(c, [I(x + w, y, z), I(x + w, y + d, z), I(x + w, y + d, z + h), I(x + w, y, z + h)], e, e, 0.6); pg(c, [I(x, y, z + h), I(x + w, y, z + h), I(x + w, y + d, z + h), I(x, y + d, z + h)], a, a, 0.6); };
/** Hirisan sitrus tampak atas. */
const sctr = (c: C, x: number, y: number, r: number, rot: number, peel: string, pith: string, pulp: string, n = 9) => at(c, x, y, rot, 1, () => { el(c, 0, 0, r, r, peel); el(c, 0, 0, r * 0.92, r * 0.92, pith); for (let i = 0; i < n; i++) { const a = (i / n) * TAU, b = ((i + 1) / n) * TAU, m = (a + b) / 2, q = 0.07; c.fillStyle = rg(c, 0, 0, r * 0.85, mx(pulp, '#ffffff', 0.35), pulp, pulp); c.beginPath(); c.moveTo(Math.cos(m) * r * 0.09, Math.sin(m) * r * 0.09); c.lineTo(Math.cos(a + q) * r * 0.76, Math.sin(a + q) * r * 0.76); c.quadraticCurveTo(Math.cos(m) * r * 0.93, Math.sin(m) * r * 0.93, Math.cos(b - q) * r * 0.76, Math.sin(b - q) * r * 0.76); c.closePath(); c.fill(); c.strokeStyle = ca('#ffffff', 0.28); c.lineWidth = r * 0.014; for (const u of [-0.5, 0, 0.5]) { const e = m + (u * TAU) / n / 1.7; c.beginPath(); c.moveTo(Math.cos(e) * r * 0.34, Math.sin(e) * r * 0.34); c.lineTo(Math.cos(e) * r * 0.7, Math.sin(e) * r * 0.7); c.stroke(); } } });

/** Isometrik: mesin jus sejuk tiga tangki, bilah berputar dan jus beralun, cawan beratur di kaunter. */
const I = iso(1180, 560, 86);
const bg = (c: C) => { full(c, lg(c, 0, 0, W, H, '#fff1da', '#ffdcc0')); pg(c, [I(-4.4, -2.6, -2.2), I(5.4, -2.6, -2.2), I(5.4, 4.6, -2.2), I(-4.4, 4.6, -2.2)], 'rgba(190,110,70,.16)'); box(c, I, -3.6, -1.4, -2.2, 7.6, 3.6, 2.2, '#fffaf2', '#e8957a', '#d27a62'); box(c, I, -3.7, -1.5, 0, 7.8, 3.8, 0.16, '#ffffff', '#f3d9c8', '#e2bfae'); for (let i = 0; i < 6; i++) { const x = -3.6 + i * 1.27; pg(c, [I(x + 0.12, 2.2, -1.95), I(x + 1.12, 2.2, -1.95), I(x + 1.12, 2.2, -0.3), I(x + 0.12, 2.2, -0.3)], '#f2ab92'); } };
const J = [['#8a4fd0', '#b88af0', '#5f2fa0'], ['#ff9a1f', '#ffc46a', '#db720a'], ['#8fd13a', '#c6f07a', '#62a31c']];
const face = (c: C, x: number, t: number, k: number) => {
  const [a, b, d] = J[k], z0 = 1.25, z1 = 3.5, y0 = -0.75, y1 = 0.85, w = 1.7, lv = (u: number) => 3.0 + 0.09 * Math.sin(u * 5 + TAU * 2 * t + k) + 0.04 * Math.sin(u * 9 - TAU * 3 * t);
  box(c, I, x, y0, 0.16, w, 2.3, 0.22, '#dfe5ea', '#b4bec8', '#98a4b0'); box(c, I, x, y0, 0.38, w, 1.15, 0.87, '#f3f6f8', '#cfd7de', '#aeb9c4');
  const fr0 = arr(13, (i) => I(x + (w * i) / 12, y1, lv(i / 12))), rt = arr(13, (i) => I(x + w, y1 - ((y1 - y0) * i) / 12, lv(1 + i / 12)));
  pg(c, [I(x, y0, z1), I(x + w, y0, z1), I(x + w, y1, z1), I(x, y1, z1)], 'rgba(255,255,255,.35)');
  pg(c, [I(x, y1, z0), I(x + w, y1, z0), ...[...fr0].reverse()], lg(c, 0, I(x, y1, z1)[1], 0, I(x, y1, z0)[1], b, a)); pg(c, [I(x + w, y1, z0), I(x + w, y0, z0), ...[...rt].reverse()], lg(c, 0, I(x, y1, z1)[1], 0, I(x, y1, z0)[1], a, d)); pg(c, [...fr0, ...rt, I(x, y0, lv(2))], mx(b, '#ffffff', 0.45));
  const m = I(x + w / 2, y1, 2.1), an = TAU * (t * 2 + k / 3); for (let i = 0; i < 4; i++) { const q = an + (i * Math.PI) / 2, px0 = Math.cos(q) * 56, pz = Math.sin(q) * 62; c.globalAlpha = 0.75; pg(c, [[m[0], m[1]], [m[0] + px0 * 0.9 - 8, m[1] + px0 * 0.5 - pz], [m[0] + px0 * 0.9 + 14, m[1] + px0 * 0.5 - pz + 16]], '#ffffff'); c.globalAlpha = 1; } el(c, m[0], m[1], 11, 13, '#eef3f6');
  for (let i = 0; i < 9; i++) { const u = fr(t * (1 + (i % 2)) + i * 0.37 + k * 0.2), p = I(x + 0.2 + ((i * 0.53) % 1.3), y1, z0 + 0.1 + u * 1.55); el(c, p[0], p[1], 5, 5, ca('#ffffff', 0.7 * Math.sin(Math.PI * u))); }
  pg(c, [I(x, y1, z0), I(x + w, y1, z0), I(x + w, y1, z1), I(x, y1, z1)], 'rgba(255,255,255,.12)', 'rgba(255,255,255,.95)', 3.5); pg(c, [I(x + w, y1, z0), I(x + w, y0, z0), I(x + w, y0, z1), I(x + w, y1, z1)], 'rgba(255,255,255,.05)', 'rgba(255,255,255,.9)', 3.5); pg(c, [I(x + 0.14, y1, 1.5), I(x + 0.3, y1, 1.5), I(x + 0.3, y1, 3.3), I(x + 0.14, y1, 3.3)], 'rgba(255,255,255,.45)');
  box(c, I, x - 0.04, y0 - 0.04, z1, w + 0.08, y1 - y0 + 0.08, 0.2, a, mx(a, '#ffffff', 0.2), d); const tp = I(x + w / 2, 0.62, 0.95); rr(c, tp[0] - 9, tp[1] - 22, 18, 46, 7, '#3c4652'); el(c, tp[0], tp[1] - 26, 15, 11, a);
  const po = ud(fr(t - k / 3), 0.1, 0.14, 0.36, 0.4), cu = I(x + w / 2, 0.95, 0.38), fl = sm(0.12, 0.38, fr(t - k / 3)) * (1 - sm(0.82, 0.95, fr(t - k / 3))); if (po > 0.02) { ln(c, [[tp[0], tp[1] + 20], [cu[0], cu[1] - 20]], a, 10 * po); ln(c, [[tp[0] - 2, tp[1] + 20], [cu[0] - 2, cu[1] - 20]], b, 3 * po); }
  pf(c, `M${cu[0] - 27} ${cu[1] - 62}L${cu[0] - 20} ${cu[1]}A20 10 0 0 0 ${cu[0] + 20} ${cu[1]}L${cu[0] + 27} ${cu[1] - 62}Z`, 'rgba(255,255,255,.75)'); if (fl > 0.02) { const h = 50 * fl, q = 20 + 6 * fl; pf(c, `M${cu[0] - q} ${cu[1] - h}L${cu[0] - 19} ${cu[1] - 2}A19 9 0 0 0 ${cu[0] + 19} ${cu[1] - 2}L${cu[0] + q} ${cu[1] - h}Z`, a); el(c, cu[0], cu[1] - h, q, q * 0.46, b); } es(c, cu[0], cu[1] - 62, 27, 12, '#ffffff', 3.5);
};
const draw = (c: C, t: number) => { for (let k = 0; k < 3; k++) face(c, -2.9 + k * 2.05, t, k); for (let i = 0; i < 5; i++) { const p = I(3.35, 1.2, 0.16 + i * 0.24); pf(c, `M${p[0] - 30} ${p[1] - 50}L${p[0] - 23} ${p[1]}A23 11 0 0 0 ${p[0] + 23} ${p[1]}L${p[0] + 30} ${p[1] - 50}Z`, i % 2 ? '#ffffff' : '#ff8f6a'); es(c, p[0], p[1] - 50, 30, 13, '#f3d9c8', 4); el(c, p[0], p[1] - 50, 28, 12, '#fff6ee'); } for (const [x, y, k] of [[-3.1, 1.6, 0], [-2.5, 1.9, 1], [-3.2, 1.1, 2]]) { const p = I(x, y, 0.3); el(c, p[0], p[1] + 12, 30, 14, 'rgba(120,60,30,.2)'); sctr(c, p[0], p[1], 27, k + TAU * t * 0, ['#8a4fd0', '#f2861d', '#6cae3a'][k], '#fff6e0', ['#c9a0f5', '#ffb040', '#b9e260'][k], 8); } };
export const C0435JuiceDispenser: React.FC = () => <Cv draw={draw} bg={bg} />;
