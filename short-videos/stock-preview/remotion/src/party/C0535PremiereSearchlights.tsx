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
const es = (c: C, x: number, y: number, rx: number, ry: number, s: string | CanvasGradient, w: number, rot = 0, a0 = 0, a1 = TAU) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, a0, a1); c.stroke(); };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number | number[], f: string | CanvasGradient) => { c.fillStyle = f; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
const rs = (c: C, x: number, y: number, w: number, h: number, r: number | number[], s: string | CanvasGradient, lw: number) => { c.strokeStyle = s; c.lineWidth = lw; c.beginPath(); c.roundRect(x, y, w, h, r); c.stroke(); };
const pg = (c: C, p: number[][], f: string | CanvasGradient, s?: string, w = 1) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); c.fillStyle = f; c.fill(); if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const ln = (c: C, p: number[][], s: string | CanvasGradient, w: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const at = (c: C, x: number, y: number, rot: number, s: number | [number, number], f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); if (typeof s === 'number') c.scale(s, s); else c.scale(s[0], s[1]); f(); c.restore(); };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(5)})`; };
const glow = (c: C, x: number, y: number, r: number, h: string, a: number, add = true) => { if (a <= 0 || r <= 0) return; const o = c.globalCompositeOperation; if (add) c.globalCompositeOperation = 'lighter'; c.fillStyle = rg(c, x, y, r, ca(h, a), [0.35, ca(h, a * 0.4)], [1, ca(h, 0)]); c.fillRect(x - r, y - r, 2 * r, 2 * r); c.globalCompositeOperation = o; };
const star = (c: C, x: number, y: number, r: number, k: number, n: number, rot: number, f: string | CanvasGradient) => { c.beginPath(); for (let i = 0; i < n * 2; i++) { const a = rot - Math.PI / 2 + (i * Math.PI) / n, q = i % 2 ? r * k : r; c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.closePath(); c.fillStyle = f; c.fill(); };

/** Art deco: lampu pencari malam tayangan perdana menyapu langit bandar navy dan emas. */
const G = '#d9ab4e'; const B = (() => { const r = mulberry32(11), o: number[][] = []; for (let l = 0; l < 3; l++) { let x = -30; while (x < W) { const w = 90 + r() * 110, h = [420, 300, 190][l] * (0.6 + r() * 0.75); o.push([l, x, w, h, r()]); x += w + (l === 2 ? 14 : -6); } } return o; })();
const sky0 = (c: C, l: number, x: number, w: number, h: number, q: number) => { const f = ['#16305a', '#0f2346', '#081530'][l], y = H - h - 40, n = 3 + Math.floor(q * 2); for (let k = 0; k < n; k++) { const s = k * w * 0.12, yy = y - k * 30; rr(c, x + s, yy, w - 2 * s, H - yy, 0, f); ln(c, [[x + s, H], [x + s, yy], [x + w - s, yy], [x + w - s, H]], ca(G, [0.28, 0.45, 0.75][l]), 2.4); } const ty = y - (n - 1) * 30; if (q > 0.45) { pg(c, [[x + w / 2 - 8, ty], [x + w / 2 + 8, ty], [x + w / 2, ty - 90 - q * 50]], f, ca(G, 0.8), 2); } else { c.fillStyle = f; c.beginPath(); c.arc(x + w / 2, ty, w * 0.15, Math.PI, 0); c.fill(); es(c, x + w / 2, ty, w * 0.15, w * 0.15, ca(G, 0.7), 2, 0, Math.PI, TAU); } };
const bg = (c: C) => { full(c, lg(c, 0, 0, 0, H, '#060d22', '#0d1d40', '#274272')); for (let i = -16; i <= 16; i++) { const a = -Math.PI / 2 + i * 0.094; ln(c, [[960 + Math.cos(a) * 240, 1000 + Math.sin(a) * 240], [960 + Math.cos(a) * 1500, 1000 + Math.sin(a) * 1500]], ca(G, 0.14), i % 2 ? 2 : 4); } for (const r of [420, 436, 700, 716, 980]) es(c, 960, 1000, r, r, ca(G, 0.18), 2.5); };
const draw = (c: C, t: number) => {
  for (let i = 0; i < 90; i++) { const a = 0.3 + 0.7 * Math.max(0, wave(t, 1 + (i % 3), i * 0.37)); star(c, (i * 397) % W, (i * 211) % 620, 5, 0.3, 4, 0, ca('#f6e6c0', a * 0.8)); } const Bm = [[150, 0.32, 0.3, 0], [430, 0.1, 0.34, 0.35], [760, -0.22, 0.3, 0.7], [1150, 0.24, 0.32, 0.15], [1490, -0.1, 0.34, 0.5], [1790, -0.34, 0.3, 0.85]]; const be = (k: number) => Bm.forEach(([x, a0, am, ph], i) => { if (i % 2 !== k) return; at(c, x, 960, Math.PI + a0 + am * wave(t, 1, ph), 1, () => { c.globalCompositeOperation = 'lighter'; for (const [w0, w1, a] of [[16, 130, 0.2], [10, 74, 0.24], [5, 30, 0.28]]) { c.fillStyle = lg(c, 0, 0, 0, 1250, ca('#ffe6a8', a), [0.6, ca('#ffe6a8', a * 0.35)], ca('#ffe6a8', 0)); c.beginPath(); c.moveTo(-w0, 0); c.lineTo(w0, 0); c.lineTo(w1, 1250); c.lineTo(-w1, 1250); c.fill(); } c.globalCompositeOperation = 'source-over'; }); });
  be(0); for (let l = 0; l < 3; l++) { if (l === 1) be(1); if (l === 2) Bm.forEach(([x]) => glow(c, x, 950, 130, '#ffe0a0', 0.5)); B.forEach(([q, x, w, h, r], j) => { if (q !== l) return; sky0(c, l, x, w, h, r); const nx = Math.floor((w - 30) / 20), ny = Math.floor((h - 10) / 30); for (let a = 0; a < nx; a++) for (let b = 0; b < ny; b++) { const s = Math.sin(a * 12.9 + b * 78.2 + j * 37.7) * 43758.5, f = s - Math.floor(s); if (f < 0.45) continue; const on = f > 0.8 ? 0.5 + 0.5 * wave(t, 1 + (b % 2), f * 9) : 0.75; rr(c, x + 17 + a * 20, H - h - 22 + b * 30, 9, 17, 0, ca('#ffd98a', on * [0.3, 0.5, 0.85][l])); } }); }
  rs(c, 26, 26, W - 52, H - 52, 0, G, 5); rs(c, 42, 42, W - 84, H - 84, 0, G, 2); for (const [x, y] of [[26, 26], [W - 26, 26], [26, H - 26], [W - 26, H - 26]]) for (let k = 0; k < 3; k++) rs(c, x - 34 + k * 9, y - 34 + k * 9, 68 - k * 18, 68 - k * 18, 0, G, 3);
};
export const C0535PremiereSearchlights: React.FC = () => <Cv draw={draw} bg={bg} />;
