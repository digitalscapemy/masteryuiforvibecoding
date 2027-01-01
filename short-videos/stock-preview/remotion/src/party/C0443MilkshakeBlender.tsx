import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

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
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(5)})`; };
const sm = (a: number, b: number, x: number) => { const k = Math.max(0, Math.min(1, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
/** Lukisan piksel: f(p) melukis segi empat pada grid gw×gh. */
const px = (c: C, s: number) => (x: number, y: number, w: number, h: number, f: string) => { c.fillStyle = f; c.fillRect(Math.round(x) * s, Math.round(y) * s, Math.round(w) * s, Math.round(h) * s); };

/** Pixel art: pengisar mengadun milkshake strawberi, gelas terisi dan ceri jatuh di diner. */
const draw = (c: C, t: number) => {
  const s = 8, p = px(c, s), f = Math.floor(t * 80), r = mulberry32(5); p(0, 0, 240, 135, '#ffd9e6'); for (let y = 0; y < 10; y++) for (let x = 0; x < 20; x++) p(x * 12 + (y % 2) * 6 - 6, y * 9, 11, 8, (x + y) % 3 ? '#ffcfe0' : '#ffe6ee'); p(0, 84, 240, 2, '#ff8fb5'); p(0, 86, 240, 4, '#fff6ea'); p(0, 90, 240, 2, '#ff8fb5');
  for (let x = 0; x < 30; x++) for (let y = 0; y < 2; y++) p(x * 8, 92 + y * 8, 8, 8, (x + y) % 2 ? '#3a2a4a' : '#fff6ea'); p(0, 108, 240, 3, '#8ee0cf'); p(0, 111, 240, 24, '#5cc2b0'); for (let x = 0; x < 24; x++) p(x * 10 + 2, 114, 1, 18, '#4aa898'); p(0, 132, 240, 3, '#3a8a7c');
  // tingkap / papan kosong
  p(18, 14, 62, 38, '#3a2a4a'); p(20, 16, 58, 34, '#4a3a6a'); for (let i = 0; i < 20; i++) { const a = [[20 + i * 3, 15], [20 + i * 3, 50]]; for (const q of a) p(q[0], q[1], 2, 2, (i + Math.floor(t * 40)) % 4 < 2 ? '#ffe27a' : '#b0637a'); } p(38, 24, 22, 3, '#ff8fb5'); p(34, 27, 30, 3, '#ffb7cf'); p(37, 30, 24, 10, '#8ee0cf'); p(41, 40, 16, 3, '#fff6ea'); p(48, 19, 3, 5, '#ff4f6a');
  // pengisar
  const jx = (f % 2) * 1, X = 100; p(X - 4, 96, 44, 14, '#3a2a4a'); p(X - 2, 94, 40, 14, '#ff6f9c'); p(X - 2, 94, 40, 2, '#ffa3c2'); p(X + 30, 96, 6, 10, '#d94a7c'); p(X + 13, 99, 10, 6, '#fff6ea'); p(X + 16, 100, 4, 4, t * 4 % 1 < 0.5 ? '#ff4f6a' : '#ffe27a'); p(X + 4, 90, 28, 4, '#3a2a4a');
  const o = X + jx; for (let i = 0; i < 42; i++) { const w = 13 + Math.floor(i * 0.12), y = 89 - i; p(o + 18 - w, y, 1, 1, '#ffffff'); p(o + 18 + w, y, 1, 1, '#d9f2f5'); p(o + 19 - w, y, 2 * w - 1, 1, '#eafcff'); } const sw = (i: number) => Math.round(2.4 * Math.sin(i * 0.9 - TAU * t * 10)); for (let i = 0; i < 30; i++) { const w = 13 + Math.floor(i * 0.12), y = 89 - i; p(o + 19 - w, y, 2 * w - 1, 1, (i + f) % 6 < 3 ? '#ff9cbd' : '#ffb7cf'); p(o + 18 + sw(i) * 3 - 3, y, 6, 1, '#ffe0ea'); } for (let i = 0; i < 2 * 16; i++) p(o + 3 + i, 58 + Math.round(1.6 * Math.sin(i * 0.5 + TAU * t * 8)), 1, 3, '#ffe0ea');
  for (let i = 0; i < 5; i++) { const q = (i * 7 + f * 3) % 26; p(o + 6 + q, 62 + ((i * 11 + f) % 22), 3, 3, i % 2 ? '#e8385c' : '#ff5f7e'); } for (let i = 0; i < 4; i++) p(o + 10 + i * 5, 84 - ((f + i) % 2) * 2, 4, 1, '#c9d5dc'); p(o + 2, 44, 33, 4, '#3a2a4a'); p(o + 12, 41, 13, 3, '#3a2a4a'); p(o + 4, 45, 29, 1, '#6a5a7a'); p(o + 35, 54, 6, 3, '#eafcff'); p(o + 40, 54, 3, 26, '#eafcff'); p(o + 34, 77, 8, 3, '#eafcff'); p(o + 8, 52, 2, 28, '#ffffff');
  for (let i = 0; i < 6; i++) { const u = fr(t * 4 + i / 6), a = i * 1.1; p(o + 18 + Math.cos(a) * 30 * u, 42 - 14 * Math.sin(Math.PI * u), 2, 2, '#ffb7cf'); }
  // gelas
  const G = 176, fl = sm(0.04, 0.42, t) * (1 - sm(0.9, 0.99, t)), h = Math.round(38 * fl); p(G + 6, 104, 20, 4, '#d9f2f5'); p(G + 12, 98, 8, 6, '#eafcff'); for (let i = 0; i < 42; i++) { const w = 9 + Math.floor(i * 0.14), y = 98 - i; p(G + 16 - w, y, 2 * w, 1, i < h ? ((i + Math.floor(t * 20)) % 9 < 3 ? '#ffc4d8' : '#ffa3c2') : '#eafcff'); p(G + 15 - w, y, 1, 1, '#ffffff'); p(G + 16 + w, y, 1, 1, '#c9e8ee'); } p(G + 7, 62, 2, 30, '#ffffff'); p(G + 24, 38, 3, 26, '#ff4f6a'); for (let i = 0; i < 6; i++) p(G + 24, 39 + i * 5, 3, 2, '#ffffff');
  const wc = sm(0.42, 0.52, t) * (1 - sm(0.88, 0.94, t)); [[2, 28, 6], [5, 22, 5], [8, 15, 5], [11, 9, 4]].forEach(([x, w, hh], i) => { if (wc > (i + 0.5) / 4.5) { const y = 56 - i * 4 - hh + 4; p(G + x, y, w, hh, '#fffdf6'); p(G + x, y + hh - 1, w, 1, '#f0dfe6'); } }); const cy = t > 0.5 && t < 0.9 ? Math.min(38, -10 + 900 * (t - 0.5) ** 2 * 10) : -20; if (cy > -12) { p(G + 13, cy - 5, 7, 6, '#e8243f'); p(G + 14, cy - 6, 5, 8, '#e8243f'); p(G + 14, cy - 4, 2, 2, '#ff9aa8'); p(G + 17, cy - 11, 1, 5, '#4f8f3a'); p(G + 18, cy - 12, 2, 1, '#4f8f3a'); }
  if (t > 0.04 && t < 0.42) { for (let y = 0; y < 46 + (38 - h); y++) p(G + 11 + Math.round(Math.sin(y * 0.3 + f) * 0.6), 20 + y, 5, 1, y % 5 < 2 ? '#ffc4d8' : '#ff9cbd'); } for (let i = 0; i < 7; i++) { const u = fr(t * 2 + i / 7); if (t > 0.55 && t < 0.9) { const x = G + 16 + Math.cos(i * 0.9) * 26 * u, y = 36 - 22 * Math.sin(Math.PI * u) + 4; p(x, y, 1, 3, '#ffe27a'); p(x - 1, y + 1, 3, 1, '#ffe27a'); } }
  for (let i = 0; i < 9; i++) { const u = fr(t + r()), x = r() * 236; p(x, 86 - u * 90, 2, 2, ca('#ffffff', 0.75)); }
};
export const C0443MilkshakeBlender: React.FC = () => <Cv draw={draw} />;
