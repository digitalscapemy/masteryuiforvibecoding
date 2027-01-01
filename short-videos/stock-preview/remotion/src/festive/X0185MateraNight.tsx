import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const mix = (a: string, b: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
const rg = <T,>(s: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const Cv: React.FC<{t: number; draw: (c: CanvasRenderingContext2D, t: number) => void}> = ({t, draw}) => {
  const ref = useRef<HTMLCanvasElement>(null), d = typeof window === 'undefined' ? 1 : window.devicePixelRatio || 1;
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, W, H); draw(c, t);
  });
  return <canvas ref={ref} width={W * d} height={H * d} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />;
};

type HB = {x: number; y: number; w: number; h: number; c: number; w0: {x: number; y: number; k: number; p: number; a: boolean}[]; rf: number};
const HB0 = (() => { const r = mulberry32(51), o: HB[] = []; for (let row = 0; row < 13; row++) { const v = row / 12, s = 0.5 + v * 0.95, by = 470 + v * 640; let x = -40 + r() * 30; while (x < W + 40) { const w = (54 + r() * 60) * s, hill = -150 * Math.exp(-(((x - 1040) / 520) ** 2)) * (1 - v) - 50 * Math.sin(x / 300) * (1 - v), h = (58 + r() * 46) * s, y = by + hill + (r() - 0.5) * 26 * s, n = 1 + Math.floor(r() * 3); o.push({x, y, w, h, c: r(), rf: r(), w0: seq(n).map((i) => ({x: w * ((i + 0.5) / n) + (r() - 0.5) * 6, y: h * (0.35 + r() * 0.35), k: r(), p: 2 + Math.floor(r() * 4), a: r() > 0.5}))}); x += w * (0.84 + r() * 0.14); } } return o; })();
const draw = (c: CanvasRenderingContext2D, t: number) => {
  let g = c.createLinearGradient(0, 0, 0, 700); g.addColorStop(0, '#0f1c4c'); g.addColorStop(0.55, '#2f4a90'); g.addColorStop(1, '#8a86b4'); c.fillStyle = g; c.fillRect(0, 0, W, H); rg(3, 130, (r, i) => { c.fillStyle = `rgba(255,255,255,${0.25 + 0.6 * (0.5 + 0.5 * wave(t, 1 + (i % 4), r()))})`; c.beginPath(); c.arc(r() * W, r() * 400, 0.8 + r() * 1.8, 0, TAU); c.fill(); return 0; });
  const on = (x: number, y: number, k: number) => { const q = mod(t + 0.35), d = Math.hypot(x - 1040, (y - 420) * 1.2) / 1450; return ss(0.03 + d * 0.36 + k * 0.08, 0.07 + d * 0.36 + k * 0.08, q) * (1 - ss(0.74 + d * 0.1 + k * 0.08, 0.8 + d * 0.1 + k * 0.08, q)); };
  c.fillStyle = '#3f4470'; c.beginPath(); c.moveTo(1000, 340); c.lineTo(1000, 190); c.lineTo(1006, 190); c.lineTo(1006, 160); c.lineTo(1050, 160); c.lineTo(1050, 190); c.lineTo(1056, 190); c.lineTo(1056, 260); c.lineTo(1170, 260); c.lineTo(1200, 230); c.lineTo(1230, 260); c.lineTo(1230, 360); c.fill(); c.beginPath(); c.moveTo(1004, 160); c.lineTo(1028, 104); c.lineTo(1052, 160); c.fill(); const tl = on(1030, 300, 0); for (const [x, y] of [[1028, 180], [1028, 226], [1200, 290]]) { c.fillStyle = `rgba(255,214,120,${0.15 + 0.85 * tl})`; c.beginPath(); c.roundRect(x - 7, y - 13, 14, 24, 7); c.fill(); }
  const row = HB0; const gl: [number, number, number, number][] = [];
  for (const b of row) { const v = cl((b.y - 300) / 760), sh = 0.5 + 0.5 * v, L = on(b.x + b.w / 2, b.y, 0.5), base = mix(mix('#5f5f8c', '#8a7a86', b.c), mix('#c9a06a', '#e6c48a', b.c), L * 0.62); const yt = b.y - b.h; c.fillStyle = mix(base, '#1f2450', 0.36 - 0.2 * L); c.fillRect(b.x + b.w * 0.7, yt, b.w * 0.3 + 1, b.h + 120); c.fillStyle = base; c.fillRect(b.x, yt, b.w * 0.72, b.h + 120); if (b.rf > 0.5) { c.fillStyle = mix('#7a5a6a', '#c98a5a', L * 0.5); c.beginPath(); c.moveTo(b.x - 4, yt); c.lineTo(b.x + b.w * 0.36, yt - b.h * 0.24); c.lineTo(b.x + b.w * 0.72 + 2, yt); c.fill(); c.fillStyle = 'rgba(240,244,255,.75)'; c.beginPath(); c.moveTo(b.x - 4, yt); c.lineTo(b.x + b.w * 0.36, yt - b.h * 0.26); c.lineTo(b.x + b.w * 0.5, yt - b.h * 0.15); c.lineTo(b.x + b.w * 0.36, yt - b.h * 0.16); c.fill(); } else { c.fillStyle = 'rgba(236,240,255,.8)'; c.fillRect(b.x - 2, yt - 4 * sh, b.w + 4, 5 * sh); } if (b.c > 0.82) { c.fillStyle = '#6a5a70'; c.fillRect(b.x + b.w * 0.5, yt - b.h * 0.34, 9 * sh, b.h * 0.3); }
    for (const w of b.w0) { const X = b.x + w.x, Y = yt + w.y, k = on(X, Y, w.k) * (0.78 + 0.22 * wave(t, w.p, w.k)), ww = 6.4 * sh * (w.a ? 1 : 0.9), hh = 11 * sh; c.fillStyle = mix('#2a2c54', k > 0.5 ? '#ffe29a' : '#f2b45a', k); if (w.a) { c.beginPath(); c.roundRect(X - ww, Y - hh, ww * 2, hh * 2, [ww, ww, 0, 0]); c.fill(); } else c.fillRect(X - ww, Y - hh * 0.8, ww * 2, hh * 1.7); if (k > 0.1 && w.k > 0.35) gl.push([X, Y, 30 * sh, k]); } }
  for (let i = 0; i < 90; i++) { const r = mulberry32(i + 900), u = i / 89, k = Math.floor(i / 30), q = (i % 30) / 29, x = k % 2 ? 1500 - q * 1200 : 260 + q * 1300, y = [600, 780, 990][k] + 46 * Math.sin(q * 5 + k) + (k % 2 ? q : 1 - q) * 50, l = on(x, y, r()); void u; c.fillStyle = '#2a2444'; c.fillRect(x - 1.5, y, 3, 20); c.fillStyle = mix('#4a4a70', '#fff3c4', l); c.beginPath(); c.arc(x, y, 4.6, 0, TAU); c.fill(); gl.push([x, y, 46, l]); }
  c.globalCompositeOperation = 'lighter'; for (const [x, y, r, k] of gl) { c.fillStyle = `rgba(255,170,70,${0.05 * k})`; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); c.fillStyle = `rgba(255,190,90,${0.09 * k})`; c.beginPath(); c.arc(x, y, r * 0.5, 0, TAU); c.fill(); } c.globalCompositeOperation = 'source-over'; g = c.createLinearGradient(0, 820, 0, H); g.addColorStop(0, 'rgba(15,20,60,0)'); g.addColorStop(1, 'rgba(15,20,60,.55)'); c.fillStyle = g; c.fillRect(0, 820, W, 260); rg(8, 110, (r, i) => { c.fillStyle = `rgba(255,255,255,${0.4 + 0.5 * r()})`; c.beginPath(); c.arc(r() * W + 24 * wave(t, 1, r()), mod(r() + t * (1 + (i % 2))) * 1120 - 20, 1.4 + r() * 3, 0, TAU); c.fill(); return 0; });
};
export const X0185MateraNight: React.FC = () => {
  const t = useT();

  return <AbsoluteFill style={{background: '#0f1c4c'}}><Cv t={t} draw={draw} /></AbsoluteFill>;
};
