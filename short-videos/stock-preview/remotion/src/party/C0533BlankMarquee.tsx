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
const el = (c: C, x: number, y: number, rx: number, ry: number, f: string | CanvasGradient, rot = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); c.fill(); };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number | number[], f: string | CanvasGradient) => { c.fillStyle = f; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
const pg = (c: C, p: number[][], f: string | CanvasGradient, s?: string, w = 1) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); c.fillStyle = f; c.fill(); if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const ln = (c: C, p: number[][], s: string | CanvasGradient, w: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(5)})`; };
const mx = (a: string, b: string, k0: number) => { const k = Math.max(0, Math.min(1, k0)), p = parseInt(a.slice(1), 16), q = parseInt(b.slice(1), 16), f = (s: number) => Math.round(((p >> s) & 255) * (1 - k) + ((q >> s) & 255) * k); return '#' + ((1 << 24) | (f(16) << 16) | (f(8) << 8) | f(0)).toString(16).slice(1); };
const glow = (c: C, x: number, y: number, r: number, h: string, a: number, add = true) => { if (a <= 0 || r <= 0) return; const o = c.globalCompositeOperation; if (add) c.globalCompositeOperation = 'lighter'; c.fillStyle = rg(c, x, y, r, ca(h, a), [0.35, ca(h, a * 0.4)], [1, ca(h, 0)]); c.fillRect(x - r, y - r, 2 * r, 2 * r); c.globalCompositeOperation = o; };
const grain = (c: C, a: number, seed = 5, n = 26000, dark = '#000000', light = '#ffffff') => { const r = mulberry32(seed); for (let i = 0; i < n; i++) { c.fillStyle = ca(r() > 0.5 ? light : dark, a * r()); c.fillRect(r() * W, r() * H, 1 + r() * 1.6, 1 + r() * 1.6); } };
const star = (c: C, x: number, y: number, r: number, k: number, n: number, rot: number, f: string | CanvasGradient) => { c.beginPath(); for (let i = 0; i < n * 2; i++) { const a = rot - Math.PI / 2 + (i * Math.PI) / n, q = i % 2 ? r * k : r; c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.closePath(); c.fillStyle = f; c.fill(); };
const spk = (c: C, x: number, y: number, r: number, h: string, a: number) => { if (a <= 0.01) return; glow(c, x, y, r * 0.7, h, a * 0.5); c.fillStyle = ca('#ffffff', a); c.beginPath(); for (let i = 0; i < 8; i++) { const q = i % 2 ? r * 0.07 : i % 4 ? r * 0.62 : r, b = (i * Math.PI) / 4 - Math.PI / 2; c.lineTo(x + Math.cos(b) * q, y + Math.sin(b) * q); } c.fill(); };
/** Lukisan piksel: f(p) melukis segi empat pada grid gw×gh. */
const px = (c: C, s: number) => (x: number, y: number, w: number, h: number, f: string) => { c.fillStyle = f; c.fillRect(Math.round(x) * s, Math.round(y) * s, Math.round(w) * s, Math.round(h) * s); };

/** Poster retro: papan marquee teater kosong dengan mentol mengejar di sekeliling bingkai. */
const K = '#3a1418'; const bg = (c: C) => { full(c, '#f4dcae'); for (let i = 0; i < 24; i++) { const a = (i / 24) * TAU, b = a + TAU / 48; pg(c, [[960, 560], [960 + Math.cos(a) * 1500, 560 + Math.sin(a) * 1500], [960 + Math.cos(b) * 1500, 560 + Math.sin(b) * 1500]], '#f0c97c'); } rr(c, 250, 760, 1420, 320, 0, '#8a1f28'); for (let i = 0; i < 4; i++) { const x = 480 + i * 255; rr(c, x, 800, 195, 290, [96, 96, 0, 0], K); rr(c, x + 14, 814, 167, 276, [84, 84, 0, 0], '#f7b84a'); rr(c, x + 92, 814, 10, 276, 0, K); for (const q of [0, 1]) { rr(c, x + 34 + q * 76, 880, 44, 110, 20, '#ffe3a0'); el(c, x + 84 + q * 27, 1020, 6, 15, K); } } for (const x of [290, 1510]) { rr(c, x, 820, 120, 180, 8, '#f4dcae'); rr(c, x + 14, 834, 92, 152, 4, '#2f8f86'); star(c, x + 60, 910, 36, 0.45, 5, 0, '#f4dcae'); } grain(c, 0.1, 8, 30000, '#7a3a1a'); };
const draw = (c: C, t: number) => {
  const X = 340, Y = 330, w = 1240, h = 400, bl = (x: number, y: number, i: number, r = 15) => { const b = Math.max(0, 0.5 + 0.5 * Math.cos(TAU * (i / 4 - t * 10))) ** 1.6; el(c, x, y, r + 4, r + 4, K); el(c, x, y, r, r, mx('#c9822a', '#fffbe0', b)); glow(c, x, y, r * 3.4, '#ffcf5a', 0.6 * b, true); };
  rr(c, 880, 40, 160, 330, 20, K); rr(c, 892, 52, 136, 310, 14, '#2f8f86'); star(c, 960, 190, 190, 0.46, 5, (t * TAU) / 5, K); star(c, 960, 190, 166, 0.46, 5, (t * TAU) / 5, '#f7b84a'); star(c, 960, 190, 100, 0.46, 5, (t * TAU) / 5, '#fff3cf'); for (let i = 0; i < 20; i++) { const a = (i / 20) * TAU; bl(960 + Math.cos(a) * 208, 190 + Math.sin(a) * 208 * 0.86, i, 10); }
  pg(c, [[X, Y], [X - 200, Y - 46], [X - 200, Y + h + 50], [X, Y + h]], '#7a1620', K, 12); pg(c, [[X + w, Y], [X + w + 200, Y - 46], [X + w + 200, Y + h + 50], [X + w, Y + h]], '#7a1620', K, 12); pg(c, [[X - 50, Y + 46], [X - 158, Y + 26], [X - 158, Y + h - 20], [X - 50, Y + h - 46]], '#fff3d6'); pg(c, [[X + w + 50, Y + 46], [X + w + 158, Y + 26], [X + w + 158, Y + h - 20], [X + w + 50, Y + h - 46]], '#fff3d6'); rr(c, X, Y, w, h, 16, K); rr(c, X + 11, Y + 11, w - 22, h - 22, 10, '#d8323c'); rr(c, X + 62, Y + 62, w - 124, h - 124, 8, K); rr(c, X + 70, Y + 70, w - 140, h - 140, 4, lg(c, 0, Y, 0, Y + h, '#fffaf0', '#ffeecb')); for (let i = 1; i < 3; i++) ln(c, [[X + 84, Y + 70 + i * 86.7], [X + w - 84, Y + 70 + i * 86.7]], '#e0c79a', 5);
  const sx = Math.round(w / 52 / 2) * 2, px = (w - 72) / sx, sy = 8, py = (h - 72) / sy, P: number[][] = []; for (let i = 0; i < sx; i++) P.push([X + 36 + i * px, Y + 36]); for (let i = 0; i < sy; i++) P.push([X + w - 36, Y + 36 + i * py]); for (let i = 0; i < sx; i++) P.push([X + w - 36 - i * px, Y + h - 36]); for (let i = 0; i < sy; i++) P.push([X + 36, Y + h - 36 - i * py]); P.forEach((p, i) => bl(p[0], p[1], i)); for (let i = 0; i < 16; i++) bl(X + 40 + i * ((w - 80) / 15), Y + h + 30, -i, 11);
  for (let i = 0; i < 9; i++) { const a = Math.max(0, wave(t, 2, i * 0.37)) ** 4; spk(c, 120 + ((i * 617) % 1680), i % 2 ? 90 + i * 14 : 180 + i * 10, 34, '#fff3cf', a); }
};
export const C0533BlankMarquee: React.FC = () => <Cv draw={draw} bg={bg} />;
