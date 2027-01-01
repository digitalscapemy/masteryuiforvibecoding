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
const es = (c: C, x: number, y: number, rx: number, ry: number, s: string | CanvasGradient, w: number, rot = 0, a0 = 0, a1 = TAU) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, a0, a1); c.stroke(); };
const pg = (c: C, p: number[][], f: string | CanvasGradient, s?: string, w = 1) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); c.fillStyle = f; c.fill(); if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const ln = (c: C, p: number[][], s: string | CanvasGradient, w: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const at = (c: C, x: number, y: number, rot: number, s: number | [number, number], f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); if (typeof s === 'number') c.scale(s, s); else c.scale(s[0], s[1]); f(); c.restore(); };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(3)})`; };
const glow = (c: C, x: number, y: number, r: number, h: string, a: number, add = true) => { if (a <= 0 || r <= 0) return; const o = c.globalCompositeOperation; if (add) c.globalCompositeOperation = 'lighter'; c.fillStyle = rg(c, x, y, r, ca(h, a), [0.35, ca(h, a * 0.4)], [1, ca(h, 0)]); c.fillRect(x - r, y - r, 2 * r, 2 * r); c.globalCompositeOperation = o; };
const grain = (c: C, a: number, seed = 5, n = 26000, dark = '#000000', light = '#ffffff') => { const r = mulberry32(seed); for (let i = 0; i < n; i++) { c.fillStyle = ca(r() > 0.5 ? light : dark, a * r()); c.fillRect(r() * W, r() * H, 1 + r() * 1.6, 1 + r() * 1.6); } };
const fr = (x: number) => ((x % 1) + 1) % 1;
const spk = (c: C, x: number, y: number, r: number, h: string, a: number) => { if (a <= 0.01) return; glow(c, x, y, r * 0.7, h, a * 0.5); c.fillStyle = ca('#ffffff', a); c.beginPath(); for (let i = 0; i < 8; i++) { const q = i % 2 ? r * 0.07 : i % 4 ? r * 0.62 : r, b = (i * Math.PI) / 4 - Math.PI / 2; c.lineTo(x + Math.cos(b) * q, y + Math.sin(b) * q); } c.fill(); };

/** Poster art deco: gelas martini emas, lidi zaitun berputar dan sinar kipas berputar di belakang. */
const G1 = '#e9c46a', G2 = '#a97b2c', IV = '#f8efd6', CX = 640;
const bg = (c: C) => { full(c, lg(c, 0, 0, W, H, '#06382f', '#0a5a49', '#042a24')); grain(c, 0.05, 2); };
const draw = (c: C, t: number) => {
  c.save(); c.beginPath(); c.arc(CX, 520, 430, 0, TAU); c.clip(); c.fillStyle = '#073f35'; c.fillRect(0, 0, 1200, H);
  for (let i = 0; i < 48; i++) { const a = ((i + t * 4) / 48) * TAU, w = TAU / 48 / (i % 2 ? 5 : 2.2); pg(c, [[CX, 520], [CX + 460 * Math.cos(a - w), 520 + 460 * Math.sin(a - w)], [CX + 460 * Math.cos(a + w), 520 + 460 * Math.sin(a + w)]], i % 2 ? '#c9983f' : '#0e7560'); }
  c.restore(); [430, 446, 470].forEach((r, i) => es(c, CX, 520, r, r, i === 1 ? G2 : G1, [9, 3, 5][i]));
  for (let i = 0; i < 32; i++) { const a = ((i - t * 2) / 32) * TAU; el(c, CX + 458 * Math.cos(a), 520 + 458 * Math.sin(a), 5, 5, IV); }
  // gelas
  const g = lg(c, CX - 250, 0, CX + 250, 0, '#fff4cf', '#e2b552', '#fdf0c0', '#a7772a');
  pf(c, `M${CX - 236} 300L${CX} 590L${CX + 236} 300Z`, 'rgba(6,48,40,.82)');
  const ty = 352 + wave(t, 2) * 3; c.save(); c.clip(new Path2D(`M${CX - 236} 300L${CX} 590L${CX + 236} 300Z`)); pf(c, `M0 ${ty}Q${CX - 120} ${ty + 9 * wave(t, 2, 0.2)} ${CX} ${ty}T1300 ${ty}L1300 700L0 700Z`, lg(c, 0, 350, 0, 590, '#d9efb4', '#7fbf7a', '#2f8a66')); for (let i = 0; i < 6; i++) pg(c, [[CX + i * 44, 300], [CX + i * 44 + 16, 300], [CX + 8, 600], [CX, 600]], 'rgba(255,255,255,.12)'); c.restore();
  ps(c, `M${CX - 236} 300L${CX} 590L${CX + 236} 300Z`, g, 9); ps(c, `M${CX} 590L${CX} 850`, g, 12); [[0, 12], [14, 7], [26, 5]].forEach(([y, w]) => ps(c, `M${CX - 130 + y * 2.4} ${856 - y}L${CX + 130 - y * 2.4} ${856 - y}`, g, w)); [620, 640, 656].forEach((y, i) => el(c, CX, y, 20 - i * 4, 7, G1));
  // lidi zaitun berputar mengelilingi paksi
  const a = TAU * t, L = 190 * Math.cos(a), dz = Math.sin(a); const A = [CX - L, 262 - 18 * dz], B = [CX + L * 0.62, 452 + 14 * dz]; ln(c, [A, B], IV, 6); el(c, A[0], A[1], 13, 13, G1); el(c, A[0], A[1], 6, 6, '#8c1d2c');
  [0.52, 0.72, 0.92].sort((p, q) => (dz > 0 ? p - q : q - p)).forEach((u) => { const x = A[0] + (B[0] - A[0]) * u, y = A[1] + (B[1] - A[1]) * u; el(c, x, y, 34, 29, rg(c, x - 10, y - 10, 46, '#d5dc7a', '#8a9b35', '#4b5a1c'), 0.5); const p = Math.cos(a + 0.9); el(c, x + 26 * p, y - 5, 10 * Math.abs(Math.sin(a + 0.9)) + 2, 10, '#c5392f'); });
  // hiasan sudut kanan
  for (const [X, Y, sx, sy] of [[1850, 70, -1, 1], [1850, 1010, -1, -1]] as number[][]) at(c, X, Y, 0, [sx, sy], () => { for (let i = 0; i < 5; i++) { ln(c, [[i * 26, 0], [i * 26, 210 - i * 36], [0, 210 - i * 36]].map((q) => [q[0], q[1]]), i % 2 ? G2 : G1, 4); } for (let i = 0; i < 7; i++) { const q = (i / 6) * (Math.PI / 2); ln(c, [[130, 130], [130 + 90 * Math.cos(q), 130 + 90 * Math.sin(q)]], G1, 3); } });
  ln(c, [[1180, 70], [1560, 70]], G2, 4); ln(c, [[1180, 1010], [1560, 1010]], G2, 4);
  for (let i = 0; i < 9; i++) spk(c, CX + Math.cos(i * 2.2) * 380, 520 + Math.sin(i * 3.1) * 330, 40, '#ffe9a8', pulse(fr(t * 2), i / 9, 0.05));
};
export const C0403MartiniDeco: React.FC = () => <Cv draw={draw} bg={bg} />;
