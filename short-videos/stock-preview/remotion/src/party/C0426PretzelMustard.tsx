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
const full = (c: C, f: string | CanvasGradient) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const pf = (c: C, d: string, f: string | CanvasGradient) => { c.fillStyle = f; c.fill(new Path2D(d)); };
const ps = (c: C, d: string, s: string | CanvasGradient, w: number) => { c.strokeStyle = s; c.lineWidth = w; c.stroke(new Path2D(d)); };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: string | CanvasGradient, rot = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); c.fill(); };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number | number[], f: string | CanvasGradient) => { c.fillStyle = f; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
const at = (c: C, x: number, y: number, rot: number, s: number | [number, number], f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); if (typeof s === 'number') c.scale(s, s); else c.scale(s[0], s[1]); f(); c.restore(); };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(5)})`; };
const grain = (c: C, a: number, seed = 5, n = 26000, dark = '#000000', light = '#ffffff') => { const r = mulberry32(seed); for (let i = 0; i < n; i++) { c.fillStyle = ca(r() > 0.5 ? light : dark, a * r()); c.fillRect(r() * W, r() * H, 1 + r() * 1.6, 1 + r() * 1.6); } };
const fr = (x: number) => ((x % 1) + 1) % 1;
const arr = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));

/** Corak risograph: pretzel berpusing dan botol mustard beralun dengan titik halftone. */
const PZ = 'M0 70C-70 70 -118 20 -104 -34C-90 -84 -30 -86 -8 -40C10 0 30 50 62 84M0 70C70 70 118 20 104 -34C90 -84 30 -86 8 -40C-10 0 -30 50 -62 84';
const bg = (c: C) => { full(c, '#f7f0df'); grain(c, 0.1, 6, 40000, '#8a7a5a'); };
let A: HTMLCanvasElement | null = null, B: HTMLCanvasElement | null = null;
const pret = (k: C) => { k.lineCap = 'round'; k.translate(150, 150); k.save(); k.translate(7, 8); ps(k, PZ, '#2b56c4', 40); k.restore(); ps(k, PZ, '#ffc21f', 40); k.globalCompositeOperation = 'source-atop'; for (let y = -14; y < 15; y++) for (let x = -14; x < 15; x++) { const q = Math.max(0, (x + y) * 0.22 + 1.2); if (q > 0.3) el(k, x * 11 + (y % 2) * 5.5, y * 11, Math.min(4.6, q), Math.min(4.6, q), 'rgba(43,86,196,.85)'); } k.globalCompositeOperation = 'source-over'; const r = mulberry32(4); for (const [x, y] of [[-96, -20], [-60, -66], [-20, 62], [30, 64], [96, -30], [58, -68], [88, 22], [-88, 26], [-22, -6], [24, -4], [44, 44], [-46, 46]]) rr(k, x - 6 + r() * 4, y - 6, 12, 12, 3, '#fffdf4'); };
const bot = (k: C) => { k.translate(150, 190); const d = 'M-52 130C-60 60 -60 -10 -46 -46C-38 -66 38 -66 46 -46C60 -10 60 60 52 130C40 142 -40 142 -52 130Z', n = 'M-14 -64L-7 -142L7 -142L14 -64Z'; k.save(); k.translate(7, 8); pf(k, d, '#2b56c4'); pf(k, n, '#2b56c4'); k.restore(); pf(k, d, '#ffc21f'); pf(k, n, '#ffc21f'); k.globalCompositeOperation = 'source-atop'; for (let y = -6; y < 13; y++) for (let x = -6; x < 7; x++) { const q = Math.max(0, x * 0.8 + 1); if (q > 0.3) el(k, x * 11 + (y % 2) * 5.5, y * 11, Math.min(4.8, q), Math.min(4.8, q), 'rgba(43,86,196,.85)'); } k.globalCompositeOperation = 'source-over'; rr(k, -52, 10, 104, 66, 4, '#fffdf4'); ps(k, 'M-34 44C-22 20 -12 66 0 44S22 20 34 44', '#2b56c4', 9); rr(k, -24, -76, 48, 20, 5, '#2b56c4'); };
const draw = (c: C, t: number) => {
  A ??= mk(pret, 300, 300); B ??= mk(bot, 300, 360);
  for (let y = -1; y < 5; y++) { const s = y % 2 ? 1 : -1, o = fr(t) * 480 * s; ps(c, arr(50, (i) => `${i ? 'L' : 'M'}${i * 40} ${y * 270 + 135 + Math.sin((i * 40) / W * TAU * 4 + TAU * t * s) * 15}`).join(''), 'rgba(43,86,196,.18)', 90); for (let x = -2; x < 6; x++) { const px0 = x * 480 + o + (y % 2 ? 120 : 0), py = y * 270 + 135; at(c, px0, py, s * TAU * t + y * 0.7, 1.06, () => c.drawImage(A!, -150, -150, 300, 300)); at(c, px0 + 240, py, 0.3 * wave(t, 2, (y & 1) * 0.5), 0.92, () => c.drawImage(B!, -150, -185, 300, 360)); } }
};
export const C0426PretzelMustard: React.FC = () => <Cv draw={draw} bg={bg} />;
