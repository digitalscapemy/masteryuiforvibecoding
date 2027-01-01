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
const rg = (c: C, x: number, y: number, r: number, ...s: Stop[]) => st(c.createRadialGradient(x, y, 0, x, y, r), s);
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(5)})`; };
const glow = (c: C, x: number, y: number, r: number, h: string, a: number, add = true) => { if (a <= 0 || r <= 0) return; const o = c.globalCompositeOperation; if (add) c.globalCompositeOperation = 'lighter'; c.fillStyle = rg(c, x, y, r, ca(h, a), [0.35, ca(h, a * 0.4)], [1, ca(h, 0)]); c.fillRect(x - r, y - r, 2 * r, 2 * r); c.globalCompositeOperation = o; };
const vig = (c: C, a: number, h = '#000000') => { c.fillStyle = st(c.createRadialGradient(W / 2, H / 2, H * 0.45, W / 2, H / 2, W * 0.62), [ca(h, 0), ca(h, a)]); c.fillRect(0, 0, W, H); };
const spk = (c: C, x: number, y: number, r: number, h: string, a: number) => { if (a <= 0.01) return; glow(c, x, y, r * 0.7, h, a * 0.5); c.fillStyle = ca('#ffffff', a); c.beginPath(); for (let i = 0; i < 8; i++) { const q = i % 2 ? r * 0.07 : i % 4 ? r * 0.62 : r, b = (i * Math.PI) / 4 - Math.PI / 2; c.lineTo(x + Math.cos(b) * q, y + Math.sin(b) * q); } c.fill(); };
/** Medan warna halus: f(x,y) → [r,g,b] atau [r,g,b,a] pada grid kecil, dibesarkan licin. */
const fld = (f: (x: number, y: number) => number[], gw = 480, gh = 270) => { const k = document.createElement('canvas'); k.width = gw; k.height = gh; const q = k.getContext('2d', {willReadFrequently: true})!, im = q.createImageData(gw, gh), d = im.data; for (let j = 0; j < gh; j++) for (let i = 0; i < gw; i++) { const v = f(((i + 0.5) / gw) * W, ((j + 0.5) / gh) * H), o = (j * gw + i) * 4; d[o] = v[0]; d[o + 1] = v[1]; d[o + 2] = v[2]; d[o + 3] = v[3] ?? 255; } q.putImageData(im, 0, 0); return k; };
const hx = (h: string) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };

/** Tekstil: lipatan satin champagne dan tembaga penuh bingkai dengan kilauan beralun. */
const CO = ['#3a170c', '#8a4526', '#c98656', '#efc79c', '#fff3df'].map(hx);
const draw = (c: C, t: number) => {
  const T = TAU * t; c.drawImage(fld((x, y) => { const X = (x / W) * TAU, v = y / H, p = X * 11 + 1.5 * Math.sin(X + v * 1.6 + T) + 0.8 * Math.sin(X * 2 - v * 2.6 - T) + 0.5 * v * Math.sin(X * 3 + T), d = Math.sin(p) + 0.36 * Math.sin(2 * p + 1 + v * 2 + 0.7 * Math.sin(X * 2 + T)), sw = 0.5 + 0.5 * Math.cos(X - T + v * 1.5), sp = Math.pow(Math.max(0, 0.5 + 0.5 * Math.sin(p - 0.55)), 9) * (0.25 + 0.75 * sw), sp2 = Math.pow(Math.max(0, 0.5 + 0.5 * Math.sin(p * 2 + 2.2)), 12) * 0.25, k = Math.max(0, Math.min(3.999, (0.42 + 0.25 * d + 0.42 * sp + sp2 * sw + 0.08 * sw - 0.1 * v) * 4)), i = Math.floor(k), f = k - i, a = CO[i], b = CO[i + 1]; return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f]; }, 640, 180), 0, 0, W, H);
  for (let i = 0; i < 26; i++) { const a = Math.max(0, wave(t, 1 + (i % 2), i * 0.381)) ** 5; spk(c, (i * 733) % W, (i * 419) % H, 26, '#ffe6c2', a * 0.8); } vig(c, 0.3, '#2a0e06');
};
export const C0531SatinPleats: React.FC = () => <Cv draw={draw} />;
