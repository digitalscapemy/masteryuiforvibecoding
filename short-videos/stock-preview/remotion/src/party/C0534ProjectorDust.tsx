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
const rs = (c: C, x: number, y: number, w: number, h: number, r: number | number[], s: string | CanvasGradient, lw: number) => { c.strokeStyle = s; c.lineWidth = lw; c.beginPath(); c.roundRect(x, y, w, h, r); c.stroke(); };
const pg = (c: C, p: number[][], f: string | CanvasGradient, s?: string, w = 1) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); c.fillStyle = f; c.fill(); if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const ln = (c: C, p: number[][], s: string | CanvasGradient, w: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const at = (c: C, x: number, y: number, rot: number, s: number | [number, number], f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); if (typeof s === 'number') c.scale(s, s); else c.scale(s[0], s[1]); f(); c.restore(); };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(5)})`; };
const glow = (c: C, x: number, y: number, r: number, h: string, a: number, add = true) => { if (a <= 0 || r <= 0) return; const o = c.globalCompositeOperation; if (add) c.globalCompositeOperation = 'lighter'; c.fillStyle = rg(c, x, y, r, ca(h, a), [0.35, ca(h, a * 0.4)], [1, ca(h, 0)]); c.fillRect(x - r, y - r, 2 * r, 2 * r); c.globalCompositeOperation = o; };
const vig = (c: C, a: number, h = '#000000') => { c.fillStyle = st(c.createRadialGradient(W / 2, H / 2, H * 0.45, W / 2, H / 2, W * 0.62), [ca(h, 0), ca(h, a)]); c.fillRect(0, 0, W, H); };
const fr = (x: number) => ((x % 1) + 1) % 1;

/** Gradien fotorealistik: projektor filem lama memancar dalam dewan gelap, habuk berkilau. */
const bg = (c: C) => { full(c, lg(c, 0, 0, W, H, '#0f0a07', '#1c130c', '#0a0705')); glow(c, 560, 560, 700, '#5a3a1c', 0.35); rr(c, 0, 900, 760, 180, 0, lg(c, 0, 900, 0, H, '#3a2413', '#150c06')); rr(c, 0, 896, 772, 20, 6, lg(c, 0, 896, 0, 916, '#8a5a30', '#4a2c14')); };
const reel = (c: C, x: number, y: number, r: number, a: number, fill: number) => { el(c, x + 8, y + 8, r, r, 'rgba(0,0,0,.5)'); el(c, x, y, r, r, lg(c, x - r, y - r, x + r, y + r, '#8d8a84', '#3a3733', '#6f6b65')); el(c, x, y, r * fill, r * fill, '#17100b'); for (let k = 0; k < 7; k++) es(c, x, y, r * (0.3 + (fill - 0.3) * (k / 7)), r * (0.3 + (fill - 0.3) * (k / 7)), 'rgba(150,110,70,.22)', 1.5); at(c, x, y, a, 1, () => { for (let k = 0; k < 5; k++) at(c, 0, 0, (k / 5) * TAU, 1, () => { pf(c, `M${-r * 0.1} ${-r * 0.16}L${-r * 0.17} ${-r * 0.9}L${r * 0.17} ${-r * 0.9}L${r * 0.1} ${-r * 0.16}Z`, '#8f8a82'); ps(c, `M${-r * 0.08} ${-r * 0.2}L${-r * 0.14} ${-r * 0.88}`, '#d8d2c6', 3); el(c, 0, -r * 0.62, r * 0.05, r * 0.05, '#2a2622'); }); }); es(c, x, y, r * 0.95, r * 0.95, '#a8a299', r * 0.1); es(c, x - 2, y - 2, r * 0.97, r * 0.97, '#e8e1d2', 3, 0, 3.3, 5.2); el(c, x, y, r * 0.17, r * 0.17, rg(c, x - 5, y - 6, r * 0.22, '#f2ecdf', '#8a847a', '#35312c')); el(c, x, y, r * 0.05, r * 0.05, '#17130f'); };
const draw = (c: C, t: number) => {
  const X = 610, Y = 640, fk = 0.9 + 0.06 * wave(t, 20) + 0.04 * wave(t, 13, 0.3); c.save(); c.globalCompositeOperation = 'lighter'; for (let i = 0; i < 9; i++) { const a = (i - 4) / 4, y1 = Y - 120 + a * 300 + 24 * wave(t, 1, i * 0.21), w = 130 + 50 * wave(t, 1, i * 0.37); pg(c, [[X, Y - 9 + a * 10], [X, Y + 9 + a * 10], [W, y1 + w], [W, y1 - w]], lg(c, X, 0, W, 0, ca('#ffe9c0', 0.19 * fk), [0.5, ca('#ffdca0', 0.08 * fk)], ca('#ffd08a', 0.035 * fk))); } c.restore();
  const r = mulberry32(4); for (let i = 0; i < 340; i++) { const q = r(), sp = 1 + Math.floor(r() * 2), ph = r(), v = r() * 2 - 1, z = r(), u = 0.04 + 0.96 * fr(q + 0), x = X + 1310 * u + 46 * wave(t, 1, ph) + 16 * wave(t, 2, ph * 3), y = Y - 120 * u + v * u * 420 + 50 * wave(t, 1, ph + 0.25) + 10 * wave(t, 3, ph), inb = Math.max(0, 1 - Math.abs(v)) ** 0.6, tw = 0.35 + 0.65 * Math.max(0, wave(t, sp * 2, ph)) ** 2, s = 1 + 2.6 * z; el(c, x, y, s, s, ca('#fff0cf', inb * tw * 0.95)); if (z > 0.86) glow(c, x, y, 30, '#ffdba0', inb * tw * 0.7); }
  rr(c, 300, 860, 250, 40, 8, lg(c, 0, 860, 0, 900, '#4a443c', '#17130f')); rr(c, 380, 760, 90, 110, 4, lg(c, 380, 0, 470, 0, '#2a2622', '#7a746a', '#1f1b17')); reel(c, 250, 250, 168, TAU * t * 2, 0.62 + 0.16 * Math.cos(TAU * t)); reel(c, 560, 290, 150, TAU * t * 2, 0.62 - 0.16 * Math.cos(TAU * t)); ps(c, 'M330 330L360 540', '#2a1a0e', 11); ps(c, 'M520 400L470 540', '#2a1a0e', 11); ln(c, [[250, 250], [400, 560]], '#3a352f', 26); ln(c, [[560, 290], [440, 560]], '#3a352f', 26); ln(c, [[246, 250], [396, 560]], '#8a847a', 5); el(c, 250, 250, 20, 20, '#d8d2c6'); el(c, 560, 290, 20, 20, '#d8d2c6');
  rr(c, 250, 520, 290, 250, 24, lg(c, 0, 520, 0, 770, '#7f7a70', '#4a463f', '#23201c')); rr(c, 250, 520, 290, 16, 10, 'rgba(255,246,226,.35)'); rr(c, 282, 560, 130, 170, 14, '#24201c'); rs(c, 282, 560, 130, 170, 14, '#8a847a', 4); at(c, 347, 645, TAU * t * 4, 1, () => { el(c, 0, 0, 46, 46, '#6f6a61'); for (let k = 0; k < 8; k++) at(c, 0, 0, (k / 8) * TAU, 1, () => rr(c, -6, -54, 12, 20, 2, '#a8a296')); el(c, 0, 0, 15, 15, '#1a1613'); }); for (let k = 0; k < 6; k++) rr(c, 432, 572 + k * 24, 84, 10, 5, '#15110e'); for (let k = 0; k < 5; k++) { rr(c, 436, 574 + k * 24, 76, 5, 3, ca('#ffb45a', 0.55 * fk)); } rr(c, 536, 596, 40, 92, 6, lg(c, 0, 596, 0, 688, '#8a847a', '#e8e1d2', '#3a3630')); rr(c, 572, 608, 44, 68, 8, lg(c, 0, 608, 0, 676, '#3a3630', '#a8a296', '#1f1b17')); el(c, 616, Y, 9, 30, '#fffbe9'); glow(c, 618, Y, 170, '#ffe3ae', 0.95 * fk); el(c, 480, 740, 13, 13, '#c9402e'); glow(c, 480, 740, 40, '#ff5a3a', 0.4 + 0.3 * wave(t, 4));
  for (let i = 0; i < 6; i++) { const x = 790 + i * 210; rr(c, x, 970 + (i % 2) * 6, 176, 160, [60, 60, 0, 0], '#0d0705'); ps(c, `M${x + 4} ${1040}C${x + 4} 978 ${x + 30} 971 ${x + 88} 971C${x + 146} 971 ${x + 172} 978 ${x + 172} 1040`, ca('#a8743e', 0.45 + 0.15 * wave(t, 1, i * 0.2)), 3); } vig(c, 0.35);
};
export const C0534ProjectorDust: React.FC = () => <Cv draw={draw} bg={bg} />;
