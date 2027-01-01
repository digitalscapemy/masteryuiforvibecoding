import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W, wave} from '../lib';

/** Hablur kuarza bergetar memberi denyut: hablur melentur, gelombang keluar. Teknik: lutsinar hablur. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const sm = (x: number) => { const u = Math.min(1, Math.max(0, x)); return u * u * (3 - 2 * u); };
const fr = (x: number) => ((x % 1) + 1) % 1;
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
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };

const draw = (c: Ctx, t: number) => {
  BG(c, '#0d0b18', '#171228', '#08070f'); const X = 700, Y = 540, am = 15 * wave(t, 8), pu = 0.5 + 0.5 * wave(t, 8); G(c, X, Y, 720, '#7a5ad8', 0.3); for (let k = 0; k < 7; k++) { const u = (k + fr(t * 8)) / 7, r = 160 + u * 900, e = Math.pow(1 - u, 1.4) * Math.min(1, u * 8); for (const d of [-1, 1]) { c.beginPath(); c.arc(X, Y, r, d > 0 ? -0.75 : Math.PI - 0.75, d > 0 ? 0.75 : Math.PI + 0.75); c.strokeStyle = `rgba(200,180,255,${0.55 * e})`; c.lineWidth = 2 + 7 * e; c.stroke(); } } const wv = A(160, (i) => { const x = 1000 + i * 5.9, u = i / 159; return [x, Y + 92 * Math.sin(u * TAU * 4 - TAU * t * 8) * sm(u * 5)]; }); L(c, wv, '#b8a0ff22', 24); L(c, wv, '#b8a0ff66', 10); L(c, wv, '#ffffff', 4); const e0 = wv[159]; void e0;
  const bd = (y: number) => am * (1 - ((y - Y) / 250) ** 2) * (y < Y ? 1 : 1), hw = [92, 46], pt = (x: number, y: number) => [X + x + bd(y) * (1 + Math.abs(x) / 400), y]; const fc = (x0: number, x1: number, k: string[]) => { const a = A(24, (i) => pt(x0, Y - 250 + i * (500 / 23))), b = A(24, (i) => pt(x1, Y + 250 - i * (500 / 23))); P(c, [...a, ...b], LG(c, X + x0, Y - 250, X + x1, Y + 250, ...k), '#ffffff99', 2.5); }; void hw; P(c, [pt(-120, Y - 250), pt(-46, Y - 340), pt(0, Y - 392), pt(-20, Y - 250)], LG(c, X - 120, Y - 390, X, Y - 250, '#f4eeff99', '#a890e066'), '#ffffffbb', 2.5); P(c, [pt(-20, Y - 250), pt(0, Y - 392), pt(70, Y - 330), pt(120, Y - 250)], LG(c, X, Y - 390, X + 120, Y - 250, '#ffffffaa', '#7a62c466'), '#ffffffbb', 2.5); fc(-120, -20, ['#e6dcff66', '#8f78d044', '#d0c0ff66', '#6a54b044']); fc(-20, 120, ['#ffffff77', '#b4a0ec33', '#7a62c455', '#e6dcff77']); P(c, [pt(-120, Y + 250), pt(-50, Y + 330), pt(6, Y + 372), pt(-20, Y + 250)], '#8f78d055', '#ffffffbb', 2.5); P(c, [pt(-20, Y + 250), pt(6, Y + 372), pt(76, Y + 318), pt(120, Y + 250)], '#c8b8f455', '#ffffffbb', 2.5); for (let i = 0; i < 9; i++) { const y = Y - 210 + i * 52, l = 24 + (i * 37) % 60; L(c, [pt(-96 + (i * 29) % 60, y), pt(-96 + (i * 29) % 60 + l, y + 20)], '#ffffff33', 3); } L(c, A(12, (i) => pt(-98, Y - 200 + i * 30)), '#ffffffcc', 7); L(c, A(8, (i) => pt(92, Y - 20 + i * 28)), '#ffffff88', 5); G(c, X + am, Y, 210, '#e6dcff', 0.5 * pu); G(c, X + am, Y, 90, '#ffffff', 0.5 * pu);
  for (const d of [-1, 1]) { Q(c, `M${X + d * 128} ${Y + 180}C${X + d * 200} ${Y + 240} ${X + d * 190} ${Y + 360} ${X + d * 120} ${H + 20}`, undefined, '#4a3a18', 20); Q(c, `M${X + d * 128} ${Y + 180}C${X + d * 200} ${Y + 240} ${X + d * 190} ${Y + 360} ${X + d * 120} ${H + 20}`, undefined, '#e6bc5a', 11); T(c, X + d * 124 + bd(Y + 180), Y + 180, 0, 1, () => { R(c, d < 0 ? -12 : -22, -34, 34, 68, 8, LG(c, -20, 0, 20, 0, '#fff0b8', '#c9962e'), '#4a3a18', 3); }); const u = fr(t * 8 + (d > 0 ? 0.5 : 0)); G(c, X + d * (128 + 50 * Math.sin(u * 3)), Y + 180 + (1 - u) * 340, 46, '#ffe08a', 0.9 * Math.sin(u * Math.PI)); } E(c, X, 1068, 300, 30, 0, '#1a1526'); for (let i = 0; i < 44; i++) { const u = fr(t + i * 0.618), a = i * 2.4; C(c, X + Math.cos(a) * (190 + u * 320), Y + Math.sin(a) * (260 + u * 160), 2.6 * Math.sin(u * Math.PI), '#e6dcffbb'); }
};

export const Z0146QuartzOscillator: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
