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
const full = (c: C, f: string | CanvasGradient) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const ps = (c: C, d: string, s: string | CanvasGradient, w: number) => { c.strokeStyle = s; c.lineWidth = w; c.stroke(new Path2D(d)); };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: string | CanvasGradient, rot = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); c.fill(); };
const es = (c: C, x: number, y: number, rx: number, ry: number, s: string | CanvasGradient, w: number, rot = 0, a0 = 0, a1 = TAU) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, a0, a1); c.stroke(); };
const rs = (c: C, x: number, y: number, w: number, h: number, r: number | number[], s: string | CanvasGradient, lw: number) => { c.strokeStyle = s; c.lineWidth = lw; c.beginPath(); c.roundRect(x, y, w, h, r); c.stroke(); };
const pg = (c: C, p: number[][], f: string | CanvasGradient, s?: string, w = 1) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); c.fillStyle = f; c.fill(); if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const ln = (c: C, p: number[][], s: string | CanvasGradient, w: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const at = (c: C, x: number, y: number, rot: number, s: number | [number, number], f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); if (typeof s === 'number') c.scale(s, s); else c.scale(s[0], s[1]); f(); c.restore(); };
const sm = (a: number, b: number, x: number) => { const k = Math.max(0, Math.min(1, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
/** Naik di a..b, turun di c..d (0..1..0). */
const ud = (t: number, a: number, b: number, c: number, d: number) => sm(a, b, t) * (1 - sm(c, d, t));
const star = (c: C, x: number, y: number, r: number, k: number, n: number, rot: number, f: string | CanvasGradient) => { c.beginPath(); for (let i = 0; i < n * 2; i++) { const a = rot - Math.PI / 2 + (i * Math.PI) / n, q = i % 2 ? r * k : r; c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.closePath(); c.fillStyle = f; c.fill(); };
/** Jasad putaran tampak depan: prof [jejari, y]; col = gradien melintang; ry = nisbah elips. */
const lathe = (c: C, x: number, prof: number[][], col: Stop[], ry = 0.16) => {
  const R = Math.max(...prof.map((p) => p[0])), a = prof[0], z = prof[prof.length - 1];
  c.beginPath(); c.moveTo(x - a[0], a[1]); prof.forEach((p) => c.lineTo(x - p[0], p[1])); c.ellipse(x, z[1], z[0], z[0] * ry, 0, Math.PI, 0, true); [...prof].reverse().forEach((p) => c.lineTo(x + p[0], p[1])); c.closePath();
  c.fillStyle = lg(c, x - R, 0, x + R, 0, ...col); c.fill();
};
/** Licinkan profil (Catmull-Rom). */
const crv = (p: number[][], n = 10) => { const o: number[][] = []; for (let i = 0; i < p.length - 1; i++) { const a = p[Math.max(0, i - 1)], b = p[i], d = p[i + 1], e = p[Math.min(p.length - 1, i + 2)]; for (let k = 0; k < n; k++) { const u = k / n; o.push(b.map((_, j) => 0.5 * (2 * b[j] + (d[j] - a[j]) * u + (2 * a[j] - 5 * b[j] + 4 * d[j] - e[j]) * u * u + (3 * b[j] - a[j] - 3 * d[j] + e[j]) * u * u * u))); } } o.push(p[p.length - 1]); return o; };
const GOLD: Stop[] = [[0, '#5e3a08'], [0.12, '#b9812a'], [0.26, '#ffe9a6'], [0.36, '#e0a93f'], [0.55, '#8a5614'], [0.72, '#d79b34'], [0.84, '#fff0bd'], [0.93, '#b27823'], [1, '#4c2e06']];
const SILV: Stop[] = [[0, '#3b434d'], [0.13, '#9aa5b0'], [0.27, '#ffffff'], [0.38, '#bcc6cf'], [0.56, '#5d6873'], [0.73, '#aab5bf'], [0.85, '#f4f8fb'], [0.94, '#87929d'], [1, '#2f363f']];

/** Pandangan terurai: bahagian piala terapung berpisah dan bercantum semula di atas kertas teknikal. */
const bg = (c: C) => { full(c, '#f7f9fc'); for (let i = 0; i <= 96; i++) ln(c, [[i * 20, 0], [i * 20, H]], i % 5 ? 'rgba(80,130,200,.1)' : 'rgba(80,130,200,.24)', i % 5 ? 1 : 1.6); for (let i = 0; i <= 54; i++) ln(c, [[0, i * 20], [W, i * 20]], i % 5 ? 'rgba(80,130,200,.1)' : 'rgba(80,130,200,.24)', i % 5 ? 1 : 1.6); rs(c, 30, 30, W - 60, H - 60, 0, '#3a6fb4', 4); };
const draw = (c: C, t0: number) => {
  const t = fr(t0 + 0.3), X = 640, e = ud(t, 0.06, 0.34, 0.6, 0.88), B = '#3a6fb4'; c.setLineDash([22, 9, 5, 9]); ln(c, [[X, 40], [X, 1040]], B, 2.6); c.setLineDash([]); const Yc = 540, off = (k: number) => k * 62 * e, al = (1 - e) * 0; void al; type Pt = [number, number, () => void]; const S0 = 1, parts: Pt[] = []; const LA = (p: number[][], m: Stop[], y: number, top?: [number, string]) => { const q = p.map(([r, v]) => [r * S0, v + y]); lathe(c, X, q, m, 0.15); if (top) { el(c, X, q[0][1], q[0][0], q[0][0] * 0.15, top[1]); } const n = q.length - 1; c.strokeStyle = '#5e3a08'; c.lineWidth = 2; c.beginPath(); q.forEach((a, i) => (i ? c.lineTo(X - a[0], a[1]) : c.moveTo(X - a[0], a[1]))); c.stroke(); c.beginPath(); q.forEach((a, i) => (i ? c.lineTo(X + a[0], a[1]) : c.moveTo(X + a[0], a[1]))); c.stroke(); es(c, X, q[n][1], q[n][0], q[n][0] * 0.15, '#5e3a08', 2, 0, 0, Math.PI); if (top) es(c, X, q[0][1], q[0][0], q[0][0] * 0.15, '#5e3a08', 2); };
  const Y = (b: number, k: number) => b + off(k); parts.push([4, 0, () => { LA([[150, 0], [156, 8], [156, 58]], [[0, '#1c232c'], [0.25, '#8a96a6'], [0.4, '#3a4452'], [0.8, '#6f7c8c'], [1, '#141a22']], Y(820, 2.2), [0, '#4a5664']); }]); parts.push([3, 0, () => LA([[104, 0], [124, 14], [124, 44]], GOLD, Y(775, 1.5), [0, '#e0b45a'])]); parts.push([2, 0, () => LA(crv([[26, 0], [30, 24], [62, 60], [98, 78], [104, 92]], 6), GOLD, Y(684, 0.85), [0, '#e0b45a'])]); parts.push([1, 0, () => LA(crv([[24, 0], [20, 26], [44, 44], [44, 62], [20, 80], [24, 104]], 6), SILV, Y(580, 0.3), [0, '#dfe6ec'])]); parts.push([0, 0, () => LA(crv([[146, 0], [148, 20], [136, 110], [96, 200], [40, 246], [26, 262]], 7), GOLD, Y(318, -0.7), [0, '#8a5614'])]); parts.reverse(); const sx = 120 * e; for (const s of [-1, 1]) { const x = X + s * sx, y = off(-0.7); ps(c, `M${x + s * 138} ${370 + y}C${x + s * 246} ${352 + y} ${x + s * 244} ${500 + y} ${x + s * 104} ${510 + y}`, '#5e3a08', 27); ps(c, `M${x + s * 138} ${370 + y}C${x + s * 246} ${352 + y} ${x + s * 244} ${500 + y} ${x + s * 104} ${510 + y}`, lg(c, x + s * 100, 0, x + s * 240, 0, ...GOLD), 22); if (e > 0.02) { c.setLineDash([9, 9]); for (const v of [370, 510]) ln(c, [[X + s * (v === 370 ? 142 : 108), v + y], [x + s * (v === 370 ? 138 : 104), v + y]], B, 2.4); c.setLineDash([]); } } parts.forEach((p) => p[2]()); const yb = 318 + off(-0.7); es(c, X, yb, 146, 22, '#fff0c0', 5); star(c, X, yb + 92 - 0, 46, 0.46, 5, 0, '#5e3a08'); star(c, X, yb + 90, 42, 0.46, 5, 0, '#fff0c0'); const ly = off(-1.9); LA([[40, 0], [150, 16], [150, 28]], GOLD, 286 + ly); LA(crv([[3, -58], [15, -44], [15, -26], [7, -12], [12, 0], [40, 8]], 5), GOLD, 286 + ly); el(c, X - 5, 250 + ly, 5, 7, 'rgba(255,255,255,.8)');
  if (e > 0.02) { const L: [number, number, number][] = [[285 + ly, 150, 0], [yb + 60, 140, 1], [Y(620, 0.3), 46, 2], [Y(740, 0.85), 96, 3], [Y(800, 1.5), 126, 4], [Y(850, 2.2), 158, 5]]; L.forEach(([y, r, i]) => { const a = sm(0.3, 1, e), x1 = X + 300 + (i % 2) * 34; c.globalAlpha = a; ln(c, [[X + r * 0.8 + (i === 1 ? 0 : 0), y], [x1, y - 24], [x1 + 60, y - 24]], B, 2.6); el(c, X + r * 0.8, y, 5, 5, B); es(c, x1 + 90, y - 24, 29, 29, B, 3); for (let k = 0; k < i + 1; k++) { const q = (k / (i + 1)) * TAU - Math.PI / 2, R = i ? 14 : 0; el(c, x1 + 90 + Math.cos(q) * R, y - 24 + Math.sin(q) * R, 4.4, 4.4, B); } c.globalAlpha = 1; }); } for (const [y, r] of [[200, 0.5], [960, 0.3]] as [number, number][]) { at(c, 1700, y, TAU * t0 * (r > 0.4 ? 1 : -1), 1, () => { es(c, 0, 0, 62, 62, B, 2.6); es(c, 0, 0, 40, 40, 'rgba(58,111,180,.5)', 2); for (let k = 0; k < 12; k++) ln(c, [[Math.cos(k * 0.5236) * 62, Math.sin(k * 0.5236) * 62], [Math.cos(k * 0.5236) * 74, Math.sin(k * 0.5236) * 74]], B, 4); ln(c, [[-84, 0], [84, 0]], 'rgba(58,111,180,.6)', 1.6); ln(c, [[0, -84], [0, 84]], 'rgba(58,111,180,.6)', 1.6); }); } const sl = 90 + 900 * (0.5 - 0.5 * Math.cos(TAU * t0)); ln(c, [[120, sl], [1120, sl]], 'rgba(58,111,180,.55)', 2); pg(c, [[108, sl - 11], [128, sl], [108, sl + 11]], B);
};
export const C0585TrophyExploded: React.FC = () => <Cv draw={draw} bg={bg} />;
