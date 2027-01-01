import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Bandar malam berjalan raya seperti sel saraf: lampu kenderaan mengalir ke pusat. Teknik: landskap udara. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const os = (t: number, k = 1, ph = 0) => 0.5 - 0.5 * Math.cos(TAU * (k * t + ph));
const fr = (x: number) => ((x % 1) + 1) % 1;
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const S = (c: Ctx, p: number[][], f?: Paint, s?: Paint, w = 2) => { const n = p.length, m = (i: number) => [(p[i % n][0] + p[(i + 1) % n][0]) / 2, (p[i % n][1] + p[(i + 1) % n][1]) / 2]; c.beginPath(); c.moveTo(m(0)[0], m(0)[1]); for (let i = 1; i <= n; i++) { const q = m(i); c.quadraticCurveTo(p[i % n][0], p[i % n][1], q[0], q[1]); } c.closePath(); FS(c, f, s, w); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const E = (c: Ctx, x: number, y: number, a: number, b: number, k: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), k, 0, TAU); FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number, f?: Paint, s?: Paint, l = 2) => { c.beginPath(); c.roundRect(x, y, w, h, r); FS(c, f, s, l); };
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, Math.max(0.01, r)); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const G = (c: Ctx, x: number, y: number, r: number, k: string, a = 1) => { const h = (v: number) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0'); c.fillStyle = RG(c, x, y, r, k + h(a), k + h(a * 0.38), k + h(a * 0.1), k + '00'); c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
const DP = (p: number[][], u: number) => { const d = p.slice(1).map((q, i) => Math.hypot(q[0] - p[i][0], q[1] - p[i][1])); let s = Math.min(1, Math.max(0, u)) * d.reduce((a, b) => a + b, 0); for (let i = 0; i < d.length; i++) { if (s <= d[i] || i === d.length - 1) { const k = d[i] ? Math.min(1, s / d[i]) : 0; return [p[i][0] + (p[i + 1][0] - p[i][0]) * k, p[i][1] + (p[i + 1][1] - p[i][1]) * k, Math.atan2(p[i + 1][1] - p[i][1], p[i + 1][0] - p[i][0])]; } s -= d[i]; } return [p[0][0], p[0][1], 0]; };
const rG = mulberry32(39), RDS: {p: number[][]; w: number; n: number}[] = []; const gr1 = (x: number, y: number, a: number, l: number, w: number, n: number) => { const p = [[x, y]]; for (let i = 0; i < 9; i++) { a += (rG() - 0.5) * 0.3; x += (Math.cos(a) * l) / 9; y += (Math.sin(a) * l) / 9; p.push([x, y]); } RDS.push({p, w, n}); if (n) { const k = rG() < 0.25 ? 3 : 2; for (let i = 0; i < k; i++) gr1(x, y, a + (i - (k - 1) / 2) * (0.75 + rG() * 0.35), l * (0.68 + rG() * 0.2), w * 0.66, n - 1); } }; for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU + 0.25; gr1(1180 + Math.cos(a) * 96, 540 + Math.sin(a) * 96, a, 200 + rG() * 50, 17, 4); } const SEG1 = RDS.flatMap((r) => r.p.map((q) => [q[0], q[1], r.w])), LGT = A(5200, () => { const x = rG() * W, y = rG() * H; let m = 1e9, w = 0; for (const s of SEG1) { const d = Math.hypot(s[0] - x, s[1] - y); if (d < m) { m = d; w = s[2]; } } const c0 = Math.hypot(x - 1180, y - 540); return [x, y, Math.exp(-m / (26 + w)) + 0.8 * Math.exp(-c0 / 120), rG(), rG()]; }).filter((l) => l[2] > 0.14);

const draw = (c: Ctx, t: number) => {
  BG(c, '#05070f', '#070b16', '#04060c'); for (let i = 0; i < 30; i++) G(c, (i * 397) % W, (i * 211) % H, 120 + (i * 41) % 130, i % 3 ? '#0f1c33' : '#12261f', 0.5); S(c, [[-100, 860], [200, 800], [420, 880], [560, 1010], [700, 1200], [-200, 1300]], '#081526'); G(c, 1180, 540, 620, '#ff9a3a', 0.26); G(c, 1180, 540, 260, '#ffd08a', 0.5);
  for (const l of LGT) { const s = 1.3 + l[4] * 2.5, b = l[2] * (0.75 + 0.35 * wave(t, 2, l[3])); c.fillStyle = `rgba(${l[3] > 0.86 ? '190,215,255' : l[3] > 0.5 ? '255,214,150' : '255,170,80'},${cl(b)})`; c.fillRect(l[0] - s, l[1] - s, s * 2, s * 2); } for (const r of RDS) { c.globalAlpha = 0.14; L(c, r.p, '#ff9a3a', r.w * 3); c.globalAlpha = 0.5; L(c, r.p, '#d8782a', Math.max(2, r.w)); c.globalAlpha = 0.9; L(c, r.p, '#ffe0a8', Math.max(0.8, r.w * 0.16)); c.globalAlpha = 1; }
  RDS.forEach((r, i) => { const m = Math.max(1, Math.round(r.w / 2.4)); for (let k = 0; k < m; k++) for (const d of [1, -1]) { const u = fr((t * 2 + k / m + i * 0.137)), v = d > 0 ? 1 - u : u, q = DP(r.p, v), o = r.w * 0.27 * d, x = q[0] - Math.sin(q[2]) * o, y = q[1] + Math.cos(q[2]) * o, a = Math.sin(u * Math.PI) ** 0.3; L(c, [[x - Math.cos(q[2]) * 7, y - Math.sin(q[2]) * 7], [x + Math.cos(q[2]) * 7, y + Math.sin(q[2]) * 7]], d > 0 ? `rgba(255,252,235,${a})` : `rgba(255,70,50,${a})`, 1.4 + r.w * 0.13); } });
  for (let k = 0; k < 4; k++) { const r = 42 + k * 20; C(c, 1180, 540, r, undefined, '#ffc878', 5 - k * 0.6); for (let i = 0; i < 8 + k * 4; i++) { const a = TAU * ((k % 2 ? 1 : -1) * t + i / (8 + k * 4)); C(c, 1180 + Math.cos(a) * r, 540 + Math.sin(a) * r, 2.6, '#ffffff'); } } for (let i = 0; i < 16; i++) { const a = i * 2.4, q = 10 + i * 4.6; R(c, 1180 + Math.cos(a) * q - 6, 540 + Math.sin(a) * q - 6, 12, 12, 2, '#1c2438', '#ffe0a8', 1.5); } G(c, 1180, 540, 170 + 18 * wave(t, 2), '#fff0c8', 0.4); for (let i = 0; i < 2; i++) { const u = fr(t + i * 0.5), x = -80 + u * 2080, y = 160 + i * 260 + 120 * u, b = Math.pow(os(t, 10), 8); C(c, x, y, 3, '#ffffff'); G(c, x, y, 50, '#ff5a4a', b); } for (let i = 0; i < 3; i++) { const x = fr(t + i / 3) * 2700 - 400; E(c, x, 220 + i * 290, 330, 60, 0, '#8fa8d80d'); E(c, x + 90, 200 + i * 290, 200, 44, 0, '#8fa8d80d'); }
};

export const Z0100NeuronCityNight: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
