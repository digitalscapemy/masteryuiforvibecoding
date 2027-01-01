import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {H, TAU, useT, W, wave} from '../lib';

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
const rr = (c: C, x: number, y: number, w: number, h: number, r: number | number[], f: string | CanvasGradient) => { c.fillStyle = f; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
const rs = (c: C, x: number, y: number, w: number, h: number, r: number | number[], s: string | CanvasGradient, lw: number) => { c.strokeStyle = s; c.lineWidth = lw; c.beginPath(); c.roundRect(x, y, w, h, r); c.stroke(); };
const pg = (c: C, p: number[][], f: string | CanvasGradient, s?: string, w = 1) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); c.fillStyle = f; c.fill(); if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const ln = (c: C, p: number[][], s: string | CanvasGradient, w: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(5)})`; };
const mx = (a: string, b: string, k0: number) => { const k = Math.max(0, Math.min(1, k0)), p = parseInt(a.slice(1), 16), q = parseInt(b.slice(1), 16), f = (s: number) => Math.round(((p >> s) & 255) * (1 - k) + ((q >> s) & 255) * k); return '#' + ((1 << 24) | (f(16) << 16) | (f(8) << 8) | f(0)).toString(16).slice(1); };
const glow = (c: C, x: number, y: number, r: number, h: string, a: number, add = true) => { if (a <= 0 || r <= 0) return; const o = c.globalCompositeOperation; if (add) c.globalCompositeOperation = 'lighter'; c.fillStyle = rg(c, x, y, r, ca(h, a), [0.35, ca(h, a * 0.4)], [1, ca(h, 0)]); c.fillRect(x - r, y - r, 2 * r, 2 * r); c.globalCompositeOperation = o; };
const vig = (c: C, a: number, h = '#000000') => { c.fillStyle = st(c.createRadialGradient(W / 2, H / 2, H * 0.45, W / 2, H / 2, W * 0.62), [ca(h, 0), ca(h, a)]); c.fillRect(0, 0, W, H); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const beam = (c: C, x: number, y: number, ang: number, len: number, w0: number, w1: number, h: string, a: number) => { c.save(); c.globalCompositeOperation = 'lighter'; c.translate(x, y); c.rotate(ang); for (const k of [1, 0.66, 0.36]) { c.fillStyle = lg(c, 0, 0, 0, len, ca(h, a * 0.5), [0.5, ca(h, a * 0.2)], [1, ca(h, 0)]); c.beginPath(); c.moveTo(-w0 * k, 0); c.lineTo(w0 * k, 0); c.lineTo(w1 * k, len); c.lineTo(-w1 * k, len); c.fill(); } c.restore(); };
/** Medan warna halus: f(x,y) → [r,g,b] atau [r,g,b,a] pada grid kecil, dibesarkan licin. */
const fld = (f: (x: number, y: number) => number[], gw = 480, gh = 270) => { const k = document.createElement('canvas'); k.width = gw; k.height = gh; const q = k.getContext('2d', {willReadFrequently: true})!, im = q.createImageData(gw, gh), d = im.data; for (let j = 0; j < gh; j++) for (let i = 0; i < gw; i++) { const v = f(((i + 0.5) / gw) * W, ((j + 0.5) / gh) * H), o = (j * gw + i) * 4; d[o] = v[0]; d[o + 1] = v[1]; d[o + 2] = v[2]; d[o + 3] = v[3] ?? 255; } q.putImageData(im, 0, 0); return k; };

/** Dinding LED pentas pelancaran: visual piksel mengalir dengan pantulan di lantai berkilat. */
const bg = (c: C) => { full(c, '#03040c'); glow(c, 960, 400, 1000, '#1f4aff', 0.24); c.fillStyle = lg(c, 0, 760, 0, H, '#0a0e26', '#020308'); c.fillRect(0, 760, W, 320); rr(c, 176, 86, 1568, 660, 6, '#0c0f1c'); rs(c, 176, 86, 1568, 660, 6, '#2a3350', 6); for (const x of [70, 1790]) { rr(c, x, 60, 60, 730, 0, '#0c0f1c'); for (let i = 0; i < 12; i++) ln(c, [[x + 4, 70 + i * 60], [x + 56, 130 + i * 60]], '#2a3350', 5); rs(c, x, 60, 60, 730, 0, '#35405f', 6); } };
const GX = 128, GY = 52; let K: HTMLCanvasElement | null = null;
const draw = (c: C, t: number) => {
  K = fld((X0, Y0) => { const x = X0 / W, y = Y0 / H, dx = (x - 0.5) * 2.4, dy = (y - 0.5) * 1.2, r = Math.hypot(dx, dy), a = Math.atan2(dy, dx); const w = Math.sin(r * 11 - TAU * 2 * t + 1.6 * Math.sin(a * 3 + TAU * t)), v = Math.sin(x * 9 + 3 * Math.sin(y * 5 + TAU * t) - TAU * t), b = Math.max(0, w) ** 1.5, o = Math.max(0, v) ** 4, q = Math.exp(-((r - 1.25 * fr(t * 2)) ** 2) * 60) * (1 - fr(t * 2)) * Math.min(1, fr(t * 2) * 7); return [12 + 40 * b + 255 * o + 190 * q, 18 + 130 * b + 110 * o + 220 * q, 46 + 205 * b + 20 * o + 255 * q]; }, GX, GY);
  const kc = K.getContext('2d', {willReadFrequently: true})!, d = kc.getImageData(0, 0, GX, GY).data, X0 = 188, Y0 = 98, cw = 1544 / GX, ch = 636 / GY; for (let j = 0; j < GY; j++) for (let i = 0; i < GX; i++) { const o = (j * GX + i) * 4; c.fillStyle = `rgb(${d[o]},${d[o + 1]},${d[o + 2]})`; c.fillRect(X0 + i * cw + 1, Y0 + j * ch + 1, cw - 2.4, ch - 2.4); } c.fillStyle = 'rgba(0,0,0,.5)'; for (let i = 1; i < 8; i++) c.fillRect(X0 + (i * 1544) / 8 - 1, Y0, 2, 636); for (let i = 1; i < 4; i++) c.fillRect(X0, Y0 + (i * 636) / 4 - 1, 1544, 2);
  // pentas & pantulan
  c.save(); c.globalAlpha = 0.34; c.translate(0, 1560); c.scale(1, -1); c.imageSmoothingEnabled = true; c.drawImage(K, X0, 480, 1544, 300); c.restore(); c.fillStyle = lg(c, 0, 780, 0, H, 'rgba(3,4,12,.1)', 'rgba(3,4,12,.94)'); c.fillRect(0, 780, W, 300); pg(c, [[150, 770], [1770, 770], [1880, 850], [40, 850]], lg(c, 0, 770, 0, 850, '#26304f', '#121a33')); rr(c, 40, 850, 1840, 34, 0, '#0c1226'); for (let i = 0; i < 46; i++) { const k = Math.max(0, Math.sin(TAU * (i / 23 - t * 2))) ** 3; rr(c, 48 + i * 40, 860, 32, 13, 4, mx('#16225a', '#7fd0ff', k)); if (k > 0.3) glow(c, 64 + i * 40, 866, 46, '#3f9aff', 0.5 * k); } const bm = (x: number, a: number, h: string) => beam(c, x, 30, a, 1000, 10, 110, h, 0.3); for (let i = 0; i < 4; i++) { bm(110 + i * 90, -0.28 - 0.12 * wave(t, 1, i * 0.2), i % 2 ? '#ff8a3a' : '#5fb0ff'); bm(W - 110 - i * 90, 0.28 + 0.12 * wave(t, 1, i * 0.2), i % 2 ? '#ff8a3a' : '#5fb0ff'); } vig(c, 0.35);
};
export const C0508LedWallStage: React.FC = () => <Cv draw={draw} bg={bg} />;
