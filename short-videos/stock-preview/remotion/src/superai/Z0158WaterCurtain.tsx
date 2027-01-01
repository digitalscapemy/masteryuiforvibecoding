import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Tirai air penyejuk pada dinding berlubang: air mengalir, kabus. Teknik: simulasi air. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const M = (a: string, b: string, u: number) => { const v = Math.min(1, Math.max(0, u)), p = (s: string, i: number) => parseInt(s.slice(i, i + 2), 16); return '#' + [1, 3, 5].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * v).toString(16).padStart(2, '0')).join(''); };
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: number[][], f?: Paint, s?: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const E = (c: Ctx, x: number, y: number, a: number, b: number, k: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), k, 0, TAU); FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number, f?: Paint, s?: Paint, l = 2) => { c.beginPath(); c.roundRect(x, y, w, h, r); FS(c, f, s, l); };
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, Math.max(0.01, r)); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const G = (c: Ctx, x: number, y: number, r: number, k: string, a = 1) => { const h = (v: number) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0'); c.fillStyle = RG(c, x, y, r, k + h(a), k + h(a * 0.38), k + h(a * 0.1), k + '00'); c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.08) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };
const rP = mulberry32(37), STR1 = A(360, () => ({x: rP() * 1060, p: rP(), s: 2 + Math.floor(rP() * 3), l: 60 + rP() * 240, w: 1 + rP() * 5, a: 0.1 + rP() * 0.4}));

const draw = (c: Ctx, t: number) => {
  BG(c, '#d3dedd', '#bccbca', '#a6b8b8'); for (let i = 0; i < 7; i++) for (let j = 0; j < 4; j++) { const x = 1190 + i * 300 - (j % 2) * 150, y = j * 250; R(c, x + 3, y + 3, 294, 244, 3, LG(c, x, y, x + 294, y + 244, M('#c9d6d4', '#bccac9', fr(i * 0.37 + j * 0.2)), '#aebfbe')); for (const [a, b] of [[26, 26], [268, 26], [26, 218], [268, 218]]) C(c, x + a, y + b, 8, '#8ea3a2'); } const X0 = 70, WW = 1060, Y0 = 70, YB = 900; R(c, X0 - 50, Y0 - 50, WW + 100, YB - Y0 + 90, 8, '#7f9796'); R(c, X0, Y0, WW, YB - Y0, 4, LG(c, 0, Y0, 0, YB, '#1f6a70', '#164f58', '#0f3d48')); const Z = 53; for (let j = 0; j < 16; j++) for (let i = 0; i < 20; i++) { const x = X0 + 26 + i * Z + (j % 2) * 26, y = Y0 + 34 + j * Z; if (x > X0 + WW - 12) continue; P(c, A(6, (k) => [x + Math.cos(k * 1.047 + 0.52) * 21, y + Math.sin(k * 1.047 + 0.52) * 21]), M('#08262e', '#2f9aa0', 0.5 + 0.5 * Math.sin(i * 0.4 + j * 0.3 - TAU * t)), '#3f9098', 3); } c.save(); c.beginPath(); c.rect(X0, Y0, WW, YB - Y0 + 12); c.clip(); c.fillStyle = LG(c, 0, Y0, 0, YB, '#a8f0f033', '#7fe0e81c', '#c8ffff44'); c.fillRect(X0, Y0, WW, YB - Y0); for (let k = 0; k < 9; k++) { const x0 = X0 + 60 + k * 120 + 26 * wave(t, 1, k * 0.17); c.fillStyle = LG(c, x0 - 60, 0, x0 + 60, 0, '#ffffff00', '#e8ffff44', '#ffffff00'); c.fillRect(x0 - 60, Y0, 120, YB - Y0); } for (const s of STR1) { const u = fr(t * s.s + s.p), y = Y0 - s.l + u * (YB - Y0 + s.l), x = X0 + s.x + 4 * Math.sin(y * 0.012 + s.p * 9); c.strokeStyle = LG(c, 0, y, 0, y + s.l, '#ffffff00', `rgba(235,255,255,${s.a})`, `rgba(255,255,255,${s.a * 1.7})`); c.lineWidth = s.w; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 2, y + s.l); c.stroke(); } for (let i = 0; i < 7; i++) { const u = fr(t * 2 + i / 7), y = Y0 + u * (YB - Y0); L(c, A(40, (j) => [X0 + j * 27.2, y + 10 * Math.sin(j * 0.5 + i * 2)]), `rgba(235,255,255,${0.2 * Math.sin(u * Math.PI)})`, 12); } c.restore(); R(c, X0 - 20, Y0 - 34, WW + 40, 44, 22, LG(c, 0, Y0 - 34, 0, Y0 + 10, '#f2f8f8', '#8ea3a2'), '#5f7776', 4); for (let i = 0; i < 26; i++) R(c, X0 + 16 + i * 41, Y0 + 2, 20, 12, 3, '#5f7776');
  P(c, [[-20, 900], [W + 20, 900], [W + 20, H + 20], [-20, H + 20]], LG(c, 0, 900, 0, H, '#3f9aa6', '#1f6674')); for (let i = 0; i < 60; i++) { const y = 912 + Math.pow((i * 0.618) % 1, 1.3) * 160, x = (i * 331) % W + 30 * wave(t, 1, i * 0.13); L(c, [[x, y], [x + 40 + (i % 5) * 24, y]], '#c8f8f833', 3 + (y - 900) * 0.02); } for (let i = 0; i < 26; i++) { const u = fr(t * 3 + i * 0.618), x = X0 + (i * 167) % WW; E(c, x, 912 + (i % 4) * 9, u * 130, u * 20, 0, undefined, `rgba(240,255,255,${0.7 * (1 - u)})`, 4 * (1 - u) + 0.5); } for (let i = 0; i < 90; i++) { const u = fr(t * 4 + i * 0.618), x = X0 + (i * 97) % WW, a = -1.57 + ((i * 37) % 100 - 50) / 60; C(c, x + Math.cos(a) * u * 90, 902 + Math.sin(a) * u * 110 + 130 * u * u, 4.5 * (1 - u), '#ffffffcc'); } for (let i = 0; i < 16; i++) { const u = fr(t + i * 0.618); G(c, X0 - 40 + (i * 211) % (WW + 300) + u * 120, 890 - u * 130, 90 + u * 120, '#f2ffff', 0.3 * Math.sin(u * Math.PI)); } GR(c, 0.06);
};

export const Z0158WaterCurtain: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
