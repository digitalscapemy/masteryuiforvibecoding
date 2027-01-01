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
const ps = (c: C, d: string, s: string | CanvasGradient, w: number) => { c.strokeStyle = s; c.lineWidth = w; c.stroke(new Path2D(d)); };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: string | CanvasGradient, rot = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); c.fill(); };
const es = (c: C, x: number, y: number, rx: number, ry: number, s: string | CanvasGradient, w: number, rot = 0, a0 = 0, a1 = TAU) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, a0, a1); c.stroke(); };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number | number[], f: string | CanvasGradient) => { c.fillStyle = f; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
const pg = (c: C, p: number[][], f: string | CanvasGradient, s?: string, w = 1) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); c.fillStyle = f; c.fill(); if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const ln = (c: C, p: number[][], s: string | CanvasGradient, w: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const at = (c: C, x: number, y: number, rot: number, s: number | [number, number], f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); if (typeof s === 'number') c.scale(s, s); else c.scale(s[0], s[1]); f(); c.restore(); };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(5)})`; };
const glow = (c: C, x: number, y: number, r: number, h: string, a: number, add = true) => { if (a <= 0 || r <= 0) return; const o = c.globalCompositeOperation; if (add) c.globalCompositeOperation = 'lighter'; c.fillStyle = rg(c, x, y, r, ca(h, a), [0.35, ca(h, a * 0.4)], [1, ca(h, 0)]); c.fillRect(x - r, y - r, 2 * r, 2 * r); c.globalCompositeOperation = o; };
const fr = (x: number) => ((x % 1) + 1) % 1;
const leaf = (c: C, x: number, y: number, rot: number, l: number, w: number, f: string | CanvasGradient, v?: string) => at(c, x, y, rot, 1, () => { c.fillStyle = f; c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(l * 0.25, -w, l * 0.7, -w * 0.8, l, 0); c.bezierCurveTo(l * 0.7, w * 0.8, l * 0.25, w, 0, 0); c.fill(); if (v) { c.strokeStyle = v; c.lineWidth = Math.max(1, w * 0.07); c.beginPath(); c.moveTo(0, 0); c.lineTo(l * 0.92, 0); c.stroke(); } });
const hx = (h: string) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };

/** Siluet berlapis: kereta kuda labu berlari di hutan bercahaya bulan. */
const bg = (c: C) => { full(c, lg(c, 0, 0, 0, H, '#0f1f4a', '#274a86', '#6a8fc4', '#a8c0e0')); const r = mulberry32(6); for (let i = 0; i < 130; i++) el(c, r() * W, r() * 520, 1 + r() * 2.2, 1 + r() * 2.2, 'rgba(255,255,255,.75)'); glow(c, 620, 330, 560, '#dfeaff', 0.5); el(c, 620, 330, 170, 170, rg(c, 560, 280, 240, '#ffffff', '#eaf0fb', '#c9d6ee')); for (const [x, y, q] of [[560, 300, 30], [680, 380, 40], [650, 260, 18], [540, 400, 20]]) el(c, x, y, q, q * 0.9, 'rgba(160,180,215,.35)'); };
const draw = (c: C, t: number) => {
  const rep = (P: number, sp: number, f: (x: number, i: number) => void) => { const o = P * sp * t; for (let i = Math.floor(o / P) - 1; i < (o + W) / P + 1; i++) f(i * P - o, ((i % 8) + 8) % 8); };
  const pine = (x: number, y: number, h: number, f: string) => { for (let k = 0; k < 4; k++) pg(c, [[x, y - h + k * h * 0.2], [x - h * (0.13 + k * 0.05), y - h * 0.58 + k * h * 0.19], [x + h * (0.13 + k * 0.05), y - h * 0.58 + k * h * 0.19]], f); rr(c, x - h * 0.02, y - h * 0.06, h * 0.04, h * 0.1, 0, f); };
  rep(960, 1, (x) => { pf(c, `M${x} 840C${x + 200} 640 ${x + 380} 660 ${x + 520} 740C${x + 680} 640 ${x + 840} 680 ${x + 960} 840L${x + 960} 1080L${x} 1080Z`, '#5a7db4'); for (const [d, h] of [[150, 190], [260, 230], [620, 210], [740, 170]]) pine(x + d, 790, h, '#5a7db4'); });
  for (let i = 0; i < 4; i++) { const y = 740 + i * 30; c.fillStyle = lg(c, 0, y - 40, 0, y + 50, 'rgba(210,225,250,0)', 'rgba(210,225,250,.22)', 'rgba(210,225,250,0)'); c.fillRect(0, y - 40, W, 90); }
  rep(640, 3, (x) => { for (const [d, h] of [[60, 330], [190, 260], [330, 380], [480, 290], [570, 220]]) pine(x + d, 890, h, '#34568f'); }); rr(c, 0, 880, W, 200, 0, '#22406f');
  const st = TAU * t * 8, bo = 6 * Math.sin(st * 2), K = '#0d1b3d', X = 1180, Y = 940;
  glow(c, X - 190, 760, 330, '#ffd98a', 0.34);
  // kereta labu
  at(c, X - 190, Y - 150 + bo * 0.6, 0.008 * Math.sin(st), 1, () => { for (const k of [-1, 1]) for (const [a, b] of [[175, 130], [120, 150], [62, 160]]) ps(c, `M0 -${b}C${k * a * 1.35} -${b * 0.95} ${k * a * 1.35} ${b * 0.5} 0 ${b * 0.62}`, K, 15); pf(c, 'M0 -160C-250 -160 -260 80 -110 100L110 100C260 80 250 -160 0 -160Z', 'rgba(13,27,61,.55)'); rr(c, -74, -92, 148, 128, 40, '#ffdf98'); glow(c, 0, -30, 150, '#ffd98a', 0.5); rr(c, -6, -92, 12, 190, 0, K); pf(c, 'M-74 -50C-50 -50 -46 0 -70 36L-74 36ZM74 -50C50 -50 46 0 70 36L74 36Z', '#e0788a'); pf(c, 'M-12 -158C-20 -200 10 -214 30 -226C22 -200 20 -180 14 -158Z', K); ps(c, 'M20 -190C60 -214 90 -190 74 -170C60 -156 48 -176 62 -182', K, 6); ps(c, 'M-130 96C-60 124 60 124 130 96', K, 13); ps(c, 'M130 96C200 96 230 60 250 30', K, 11); rr(c, 196, 14, 74, 12, 5, K); for (const s of [-1, 1]) { rr(c, s * 150 - 12, -70, 24, 36, 5, K); rr(c, s * 150 - 7, -64, 14, 24, 3, '#ffe9b0'); } });
  for (const [dx, r] of [[-318, 92], [-34, 74]]) at(c, X + dx, Y - r + 6, TAU * t * 4, 1, () => { es(c, 0, 0, r, r, K, 11); es(c, 0, 0, r * 0.72, r * 0.72, K, 4); for (let i = 0; i < 10; i++) ln(c, [[0, 0], [Math.cos((i / 10) * TAU) * r, Math.sin((i / 10) * TAU) * r]], K, 6); el(c, 0, 0, 14, 14, K); });
  // kuda
  const hx = X + 330, hy = Y - 218 + bo; ln(c, [[X + 30, Y - 130], [hx + 60, hy + 40]], K, 7); const leg = (x: number, y: number, ph: number, fr0: boolean, f: string) => { const a = Math.sin(st + ph) * 0.55, kn = Math.max(0, Math.cos(st + ph)) * (fr0 ? 1.1 : 0.9), L1 = 104, L2 = 112, kx = x + Math.sin(a) * L1, ky = y + Math.cos(a) * L1, b = a + (fr0 ? -kn : -kn * 0.8) + (fr0 ? 0 : 0.18), fx = kx + Math.sin(b) * L2, fy = ky + Math.cos(b) * L2; c.strokeStyle = f; ln(c, [[x, y - 10], [kx, ky]], f, 30); ln(c, [[kx, ky], [fx, fy]], f, 16); pg(c, [[fx - 11, fy - 10], [fx + 9, fy - 10], [fx + 20, fy + 9], [fx - 12, fy + 9]], f); };
  leg(hx - 92, hy + 40, Math.PI, false, '#1a2f5c'); leg(hx + 100, hy + 40, 0, true, '#1a2f5c');
  pf(c, `M${hx - 140} ${hy - 10}C${hx - 150} ${hy - 76} ${hx - 60} ${hy - 84} ${hx} ${hy - 70}C${hx + 60} ${hy - 60} ${hx + 90} ${hy - 90} ${hx + 120} ${hy - 150}C${hx + 136} ${hy - 196} ${hx + 160} ${hy - 226} ${hx + 184} ${hy - 236}L${hx + 190} ${hy - 262}L${hx + 206} ${hy - 236}C${hx + 236} ${hy - 226} ${hx + 262} ${hy - 184} ${hx + 276} ${hy - 160}C${hx + 280} ${hy - 138} ${hx + 250} ${hy - 130} ${hx + 236} ${hy - 146}C${hx + 220} ${hy - 160} ${hx + 204} ${hy - 160} ${hx + 196} ${hy - 150}C${hx + 176} ${hy - 90} ${hx + 180} ${hy - 30} ${hx + 150} ${hy + 30}C${hx + 110} ${hy + 76} ${hx + 20} ${hy + 46} ${hx - 40} ${hy + 60}C${hx - 110} ${hy + 76} ${hx - 140} ${hy + 40} ${hx - 140} ${hy - 10}Z`, K); for (let i = 0; i < 8; i++) { const u = i / 7, x = hx + 186 - 90 * u, y = hy - 240 + 170 * u; ps(c, `M${x} ${y}Q${x - 30} ${y + 4 + 9 * Math.sin(st + i)} ${x - 50 - 9 * Math.sin(st + i * 0.7)} ${y + 32}`, K, 13); } for (let i = 0; i < 6; i++) ps(c, `M${hx - 136} ${hy - 30}C${hx - 190} ${hy - 50 + i * 6} ${hx - 210 - 14 * Math.sin(st + i * 0.5)} ${hy + 20 + i * 6} ${hx - 194 - 22 * Math.sin(st + i * 0.5)} ${hy + 90 + i * 8}`, K, 10); for (let i = 0; i < 3; i++) leaf(c, hx + 192, hy - 250, -1.9 + i * 0.3 + 0.1 * Math.sin(st), 66, 14, '#e0788a');
  leg(hx - 84, hy + 40, 0, false, K); leg(hx + 112, hy + 40, Math.PI, true, K);
  rr(c, 0, 944, W, 136, 0, '#14284f'); rep(480, 6, (x) => { for (const [d, h] of [[20, 90], [60, 130], [120, 70], [260, 110], [300, 150], [400, 80]]) ps(c, `M${x + d} 1080Q${x + d + 6} ${1080 - h * 0.6} ${x + d + 26} ${1080 - h}`, '#091431', 12); el(c, x + 200, 1080, 90, 46, '#091431'); });
  for (let i = 0; i < 26; i++) { const u = fr(t + i * 0.618), x = W + 60 - ((i * 257 + 2100 * u) % 2040), y = 620 + ((i * 97) % 380) + 24 * wave(t, 2, i * 0.3), a = (0.4 + 0.6 * Math.abs(wave(t, 3, i * 0.21))) * Math.sin(Math.PI * Math.min(1, Math.max(0, x / W))); glow(c, x, y, 36, '#ffe58a', 0.8 * a); el(c, x, y, 3.5, 3.5, ca('#fff8d0', a)); }
};
export const C0458HorseCarriage: React.FC = () => <Cv draw={draw} bg={bg} />;
