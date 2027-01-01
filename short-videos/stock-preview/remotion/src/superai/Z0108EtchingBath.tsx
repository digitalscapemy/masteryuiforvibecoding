import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Wafer dicelup dalam takungan warna: naik turun, warna filem bertukar. Teknik: iridesen. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sm = (x: number) => { const u = Math.min(1, Math.max(0, x)); return u * u * (3 - 2 * u); };
const os = (t: number, k = 1, ph = 0) => 0.5 - 0.5 * Math.cos(TAU * (k * t + ph));
const fr = (x: number) => ((x % 1) + 1) % 1;
const M = (a: string, b: string, u: number) => { const v = Math.min(1, Math.max(0, u)), p = (s: string, i: number) => parseInt(s.slice(i, i + 2), 16); return '#' + [1, 3, 5].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * v).toString(16).padStart(2, '0')).join(''); };
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: number[][], f?: Paint, s?: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const E = (c: Ctx, x: number, y: number, a: number, b: number, k: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), k, 0, TAU); FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number, f?: Paint, s?: Paint, l = 2) => { c.beginPath(); c.roundRect(x, y, w, h, r); FS(c, f, s, l); };
const Q = (c: Ctx, d: string, f?: Paint, s?: Paint, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, Math.max(0.01, r)); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const G = (c: Ctx, x: number, y: number, r: number, k: string, a = 1) => { const h = (v: number) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0'); c.fillStyle = RG(c, x, y, r, k + h(a), k + h(a * 0.38), k + h(a * 0.1), k + '00'); c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.08) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };

const draw = (c: Ctx, t: number) => {
  BG(c, '#dfe4e8', '#c9d0d8', '#a8b2bd'); G(c, 500, 150, 1000, '#ffffff', 0.9); R(c, 0, 880, W, 220, 0, LG(c, 0, 880, 0, H, '#8f9aa6', '#6a7480')); L(c, [[0, 880], [W, 880]], '#ffffff88', 5); const X = 700, d = sm(os(t)), wy = 330 + 270 * d, LV = 590; L(c, [[X, -20], [X, wy - 236]], '#5a6470', 22); L(c, [[X - 5, -20], [X - 5, wy - 236]], '#c9d2dc', 6); Q(c, `M${X - 150} ${wy - 200}C${X - 150} ${wy - 260} ${X + 150} ${wy - 260} ${X + 150} ${wy - 200}V${wy - 130}H${X + 118}V${wy - 190}C${X + 118} ${wy - 226} ${X - 118} ${wy - 226} ${X - 118} ${wy - 190}V${wy - 130}H${X - 150}Z`, '#5a6470', '#3a424c', 4);
  const TX = X - 410, TW = 820, TB = 900; R(c, TX - 16, LV - 110, TW + 32, TB - LV + 126, 20, '#f2f6fa66', '#ffffffcc', 5); const wafer = () => { c.save(); c.beginPath(); c.arc(X, wy, 212, 0.9 + Math.PI / 2 - 0.9 + 0.14, Math.PI * 2.5 - 0.14); c.closePath(); c.fillStyle = '#8f9ab0'; c.fill(); c.clip(); const ph = t; for (let i = 0; i < 46; i++) { const y = wy - 212 + i * 9.3, h = d * 1.4 + Math.max(0, (wy + 212 - y) / 424) * 0.9 + 0.1 * wave(ph, 1), k = ['#a06ae0', '#4a8ae8', '#3fc4b0', '#8fd85a', '#f0d04a', '#f08a5a', '#d85aa0'], m = fr(h) * 7, a = Math.floor(m); c.fillStyle = M(k[a % 7], k[(a + 1) % 7], m - a); c.fillRect(X - 220, y, 440, 10); } for (let i = -5; i < 6; i++) for (let j = -5; j < 6; j++) { if (Math.hypot(i * 40, j * 40) > 190) continue; R(c, X + i * 40 - 17, wy + j * 40 - 17, 34, 34, 2, '#ffffff1c', '#1a204055', 2); L(c, [[X + i * 40 - 11, wy + j * 40 - 6], [X + i * 40 + 11, wy + j * 40 - 6]], '#1a204044', 3); L(c, [[X + i * 40 - 11, wy + j * 40 + 5], [X + i * 40 + 4, wy + j * 40 + 5]], '#1a204044', 3); } const sx = X - 420 + fr(t) * 840; void sx; c.fillStyle = LG(c, X - 220, wy - 220, X + 220, wy + 220, '#ffffffbb', '#ffffff11', '#ffffff55', '#ffffff00', '#ffffff66'); c.fillRect(X - 220, wy - 220, 440, 440); c.restore(); C(c, X, wy, 210, undefined, '#f4f8ff', 4); }; wafer();
  const sf = (o: number) => A(50, (i) => [TX + (i / 49) * TW, LV + o + 6 * Math.sin(i * 0.4 - TAU * t * 2) + 9 * Math.exp(-(((i - 24.5) / 7) ** 2)) * wave(t, 3)]); P(c, [...sf(0), [TX + TW, TB], [TX, TB]], LG(c, 0, LV, 0, TB, '#7a5ae066', '#4a3ab088', '#2a2470aa')); for (let i = 0; i < 46; i++) { const u = fr(t * (1 + (i % 2)) + i * 0.618), y = TB - u * (TB - LV); C(c, TX + 30 + (i * 137) % (TW - 60) + 9 * Math.sin(u * 12), y, (4 + (i % 5) * 2.4) * Math.sin(u * Math.PI), '#ffffff33', '#ffffffaa', 2); } L(c, sf(0), '#ffffffdd', 6); for (let k = 0; k < 3; k++) { const u = fr(t * 3 + k / 3); E(c, X, LV + 2, 160 + u * 230, 6 + u * 9, 0, undefined, `rgba(255,255,255,${0.6 * (1 - u)})`, 3); } for (let i = 0; i < 9; i++) { const q = cl(1 - d) * 1, u = fr(t * 4 + i * 0.37); if (wy + 180 < LV + 40) C(c, X - 130 + i * 32, wy + 170 * Math.sqrt(1 - ((i - 4) / 6.6) ** 2) + u * u * 130, 6 * (1 - u) * q, '#b8a8ff'); } L(c, [[TX + 24, LV - 70], [TX + 24, TB - 40]], '#ffffff99', 14); R(c, TX - 30, LV - 122, TW + 60, 22, 10, '#ffffff', '#a8b2bd', 3); GR(c, 0.05);
};

export const Z0108EtchingBath: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
