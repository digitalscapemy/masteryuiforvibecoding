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
const rg = (c: C, x: number, y: number, r: number, ...s: Stop[]) => st(c.createRadialGradient(x, y, 0, x, y, r), s);
const full = (c: C, f: string | CanvasGradient) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const pf = (c: C, d: string, f: string | CanvasGradient) => { c.fillStyle = f; c.fill(new Path2D(d)); };
const ps = (c: C, d: string, s: string | CanvasGradient, w: number) => { c.strokeStyle = s; c.lineWidth = w; c.stroke(new Path2D(d)); };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: string | CanvasGradient, rot = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); c.fill(); };
const es = (c: C, x: number, y: number, rx: number, ry: number, s: string | CanvasGradient, w: number, rot = 0, a0 = 0, a1 = TAU) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, a0, a1); c.stroke(); };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number | number[], f: string | CanvasGradient) => { c.fillStyle = f; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
const ln = (c: C, p: number[][], s: string | CanvasGradient, w: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const at = (c: C, x: number, y: number, rot: number, s: number | [number, number], f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); if (typeof s === 'number') c.scale(s, s); else c.scale(s[0], s[1]); f(); c.restore(); };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(5)})`; };
const mx = (a: string, b: string, k: number) => { const p = parseInt(a.slice(1), 16), q = parseInt(b.slice(1), 16), f = (s: number) => Math.round(((p >> s) & 255) * (1 - k) + ((q >> s) & 255) * k); return '#' + ((1 << 24) | (f(16) << 16) | (f(8) << 8) | f(0)).toString(16).slice(1); };
const glow = (c: C, x: number, y: number, r: number, h: string, a: number, add = true) => { if (a <= 0 || r <= 0) return; const o = c.globalCompositeOperation; if (add) c.globalCompositeOperation = 'lighter'; c.fillStyle = rg(c, x, y, r, ca(h, a), [0.35, ca(h, a * 0.4)], [1, ca(h, 0)]); c.fillRect(x - r, y - r, 2 * r, 2 * r); c.globalCompositeOperation = o; };
const fr = (x: number) => ((x % 1) + 1) % 1;

/** Gouache: separuh roda raclette dipanaskan, keju cair mengalir turun ke atas kentang di kabin salji. */
const dry = (c: C, x: number, y: number, w: number, h: number, a: string, n: number, seed: number) => { const r = mulberry32(seed); for (let i = 0; i < n; i++) { const X = x + r() * w, Y = y + r() * h, l = 40 + r() * 130; ln(c, [[X, Y], [X + l, Y + (r() - 0.5) * 7]], ca(a, 0.05 + r() * 0.12), 3 + r() * 12); } };
const bg = (c: C) => {
  full(c, '#8c4a2f'); for (let i = 0; i < 9; i++) { rr(c, 0, i * 104, W, 100, 0, mx('#8f4c30', '#a8603c', ((i * 2) % 5) / 5)); rr(c, 0, i * 104 + 98, W, 6, 0, '#5c2c1e'); } dry(c, -60, 0, W, 860, '#c98a5a', 420, 3); dry(c, -60, 0, W, 860, '#54281c', 260, 4);
  rr(c, 170, 110, 520, 470, 10, '#4a2418'); rr(c, 192, 132, 476, 426, 4, '#3f6a98'); pf(c, 'M192 470L300 330L380 410L480 280L600 420L668 360L668 558L192 558Z', '#e9f1f6'); pf(c, 'M480 280L530 350L492 340L460 372L430 346Z', '#ffffff'); pf(c, 'M192 500C300 470 500 500 668 470L668 558L192 558Z', '#c9dbe8'); for (const x of [240, 290, 600]) pf(c, `M${x} 420L${x + 34} 520L${x - 34} 520Z`, '#24504e');
  rr(c, 0, 880, W, 200, 0, '#d9a066'); rr(c, 0, 880, W, 16, 0, '#f2c48c'); dry(c, -80, 890, W + 60, 180, '#a8683a', 260, 7); dry(c, -80, 890, W + 60, 180, '#ffe0ae', 120, 8);
};
const X = 1290;
const draw = (c: C, t: number) => {
  c.save(); c.beginPath(); c.rect(192, 132, 476, 426); c.clip(); for (let i = 0; i < 60; i++) { const u = fr(t * (1 + (i % 2)) + i * 0.618); el(c, 192 + ((i * 137) % 490) + Math.sin(u * 6 + i) * 16, 120 + 450 * u, 3 + (i % 4), 3 + (i % 4), '#fff'); } c.restore(); rr(c, 422, 132, 16, 426, 0, '#4a2418'); rr(c, 192, 340, 476, 16, 0, '#4a2418');
  glow(c, X - 60, 330, 620, '#ff9a3a', 0.35 + 0.04 * wave(t, 5));
  // kaki + pemanas
  rr(c, X + 292, 150, 34, 720, 8, '#39434f'); rr(c, X + 200, 850, 220, 34, 12, '#2c343e'); rr(c, X - 290, 164, 620, 62, 20, '#39434f'); rr(c, X - 270, 210, 480, 22, 10, mx('#ff6a2a', '#ffd06a', 0.5 + 0.4 * wave(t, 4))); dry(c, X - 280, 170, 480, 30, '#8a98a6', 26, 5);
  // separuh roda keju (muka potongan condong)
  at(c, X - 20, 470, -0.12, 1, () => {
    pf(c, 'M-330 -60C-330 -170 230 -190 290 -70L290 60C230 180 -330 170 -330 70Z', '#a8642c'); pf(c, 'M-330 -60C-330 -170 230 -190 290 -70C230 20 -330 40 -330 -60Z', '#ffd765'); dry(c, -300, -110, 460, 90, '#fff3b0', 40, 11); pf(c, 'M-330 -40C-320 40 220 30 290 -60L290 60C230 180 -330 170 -330 70Z', '#c9823a'); dry(c, -310, 30, 500, 90, '#8a4a1e', 50, 12); dry(c, -310, 20, 480, 60, '#f0b060', 30, 13);
    const b = '#fff0a0'; for (let i = 0; i < 9; i++) { const x = -230 + i * 54, q = 0.5 + 0.5 * wave(t, 2, i * 0.27); el(c, x, -80 + 16 * Math.sin(i * 2), 20 + 12 * q, 8 + 5 * q, ca(b, 0.8)); es(c, x, -80 + 16 * Math.sin(i * 2), 20 + 12 * q, 8 + 5 * q, '#e59a1e', 2.5); }
  });
  // keju mengalir
  const dr = (x: number, y0: number, y1: number, w: number, ph: number) => { const f = (s: number, y: number) => x + s * w * (0.55 + 0.45 * Math.cos((y - y0) * 0.012 + ph) * 0.6 + 0.25 * Math.exp(-(y - y0) / 40)) + Math.sin(y * 0.011 - TAU * t * 2 + ph) * 7; c.beginPath(); for (let i = 0; i <= 20; i++) c.lineTo(f(-1, y0 + ((y1 - y0) * i) / 20), y0 + ((y1 - y0) * i) / 20); for (let i = 20; i >= 0; i--) c.lineTo(f(1, y0 + ((y1 - y0) * i) / 20), y0 + ((y1 - y0) * i) / 20); c.closePath(); c.fillStyle = '#ffc93e'; c.fill(); for (let k = 0; k < 4; k++) { const u = fr(t * 2 + k / 4 + ph), y = y0 + (y1 - y0) * u; ln(c, [[f(-0.3, y), y], [f(-0.3, Math.min(y1, y + 46)), Math.min(y1, y + 46)]], ca('#fff3b4', 0.9 * Math.sin(Math.PI * u)), 11); } };
  el(c, X - 150, 900, 400, 46, '#7a3f24'); el(c, X - 150, 880, 390, 50, '#e9eef0'); el(c, X - 150, 872, 340, 38, '#c5d2d8');
  [[-330, 842, 62], [-210, 826, 74], [-70, 836, 70], [30, 852, 56], [-140, 862, 64]].forEach(([x, y, r]) => { el(c, X + x, y, r * 1.1, r * 0.74, '#d98f3a'); el(c, X + x - 8, y - 9, r * 0.9, r * 0.52, '#f4bf62'); el(c, X + x - 18, y - 20, r * 0.4, r * 0.15, '#ffe2a0'); });
  dr(X - 236, 500, 826, 34, 0); dr(X - 160, 520, 832, 46, 1.6); dr(X - 80, 530, 836, 26, 3.1); pf(c, `M${X - 330} 812C${X - 330} 770 ${X - 250} 780 ${X - 160} 782C${X - 60} 776 ${X + 20} 790 ${X + 30} 826C${X + 20} ${862 + 5 * wave(t, 2)} ${X - 20} 836 ${X - 60} ${872 + 5 * wave(t, 2, 0.3)}C${X - 90} 850 ${X - 150} 850 ${X - 190} ${884 + 6 * wave(t, 2, 0.6)}C${X - 220} 846 ${X - 310} 870 ${X - 330} 812Z`, '#ffc93e'); dry(c, X - 300, 792, 220, 26, '#fff6c4', 16, 21); pf(c, `M${X - 290} 470C${X - 180} 500 ${X - 90} 500 ${X + 10} 470L${X - 30} 556L${X - 110} 540L${X - 200} 560L${X - 262} 540Z`, '#ffc93e');
  for (const [x, y, a] of [[130, 860, 0.3], [170, 874, -0.2]]) at(c, X + x, y, a, 1, () => { pf(c, 'M-50 0C-44 -26 40 -26 52 0C40 24 -44 24 -50 0Z', '#5f8f3a'); for (let i = 0; i < 5; i++) el(c, -30 + i * 15, -6, 4, 3, '#a8c96a'); });
  for (let i = 0; i < 6; i++) { const u = fr(t * 2 + i / 6); ps(c, `M${X - 330 + i * 76} ${770 - u * 130}c-22 -24 22 -44 0 -70`, ca('#fff4e0', 0.45 * Math.sin(Math.PI * u)), 13); }
};
export const C0420RacletteMelt: React.FC = () => <Cv draw={draw} bg={bg} />;
