import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

/** Papan neon pemproses berkaki: kaki menyala berlari keliling. Teknik: neon. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const os = (t: number, k = 1, ph = 0) => 0.5 - 0.5 * Math.cos(TAU * (k * t + ph));
const M = (a: string, b: string, u: number) => { const v = Math.min(1, Math.max(0, u)), p = (s: string, i: number) => parseInt(s.slice(i, i + 2), 16); return '#' + [1, 3, 5].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * v).toString(16).padStart(2, '0')).join(''); };
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number, f?: Paint, s?: Paint, l = 2) => { c.beginPath(); c.roundRect(x, y, w, h, r); FS(c, f, s, l); };
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, Math.max(0.01, r)); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const G = (c: Ctx, x: number, y: number, r: number, k: string, a = 1) => { const h = (v: number) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0'); c.fillStyle = RG(c, x, y, r, k + h(a), k + h(a * 0.38), k + h(a * 0.1), k + '00'); c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
let cc0: HTMLCanvasElement | null = null; const cnc = () => { const q = document.createElement('canvas'); q.width = 1920; q.height = 1080; const g = q.getContext('2d')!; g.fillStyle = '#4a4d55'; g.fillRect(0, 0, 1920, 1080); const r = mulberry32(6); for (let i = 0; i < 900; i++) { const x = r() * 1920, y = r() * 1080, s = 20 + r() * 150, gr = g.createRadialGradient(x, y, 0, x, y, s), a = r() * 0.05; gr.addColorStop(0, r() > 0.5 ? `rgba(255,255,255,${a})` : `rgba(0,0,0,${a * 1.3})`); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(x - s, y - s, 2 * s, 2 * s); } for (let i = 0; i < 700; i++) { g.fillStyle = `rgba(0,0,0,${0.1 + r() * 0.25})`; g.beginPath(); g.arc(r() * 1920, r() * 1080, 0.6 + r() * 2.6, 0, TAU); g.fill(); } return q; };

const draw = (c: Ctx, t: number) => {
  if (!cc0) cc0 = cnc(); c.drawImage(cc0, 0, 0, W, H); for (const x of [0, 640, 1280, 1920]) { L(c, [[x, 0], [x, H]], '#2a2c33', 7); L(c, [[x + 5, 0], [x + 5, H]], '#ffffff12', 2); } L(c, [[0, 540], [W, 540]], '#2a2c33', 7); for (const x of [70, 570, 710, 1210, 1350, 1850]) for (const y of [90, 450, 630, 990]) { C(c, x, y, 15, '#25272d'); C(c, x + 2, y + 3, 10, '#3a3c44'); } const X = 1280, Y = 540, on = 1 - 0.55 * Math.max(pulse(t, 0.47, 0.006), pulse(t, 0.49, 0.004)); c.fillStyle = '#0a0b10aa'; c.fillRect(0, 0, W, H); G(c, X, Y, 760, '#ffc93a', 0.34 * on); G(c, X, Y, 470, '#3a8aff', 0.3 * on); const tb = (p: number[][], k: string, b: number, w = 13) => { b *= on; c.save(); c.translate(13, 19); L(c, p, '#05060a88', w); c.restore(); for (const [q, a] of [[86, 0.045], [54, 0.09], [32, 0.17], [21, 0.3]]) { c.globalAlpha = a * b; L(c, p, k, q); } c.globalAlpha = 1; L(c, p, M('#4f525c', k, 0.2 + 0.8 * b), w); c.globalAlpha = b; L(c, p, '#ffffff', w * 0.42); c.globalAlpha = 1; }; const sq = (r: number, q: number) => { const o: number[][] = []; for (const [sx, sy, a] of [[1, -1, -Math.PI / 2], [1, 1, 0], [-1, 1, Math.PI / 2], [-1, -1, Math.PI]] as const) for (let i = 0; i <= 5; i++) { const h = a + (i / 5) * (Math.PI / 2); o.push([X + sx * (r - q) + Math.cos(h) * q, Y + sy * (r - q) + Math.sin(h) * q]); } return [...o, o[0]]; }; tb(sq(236, 34), '#ffc93a', 1, 15); tb(sq(160, 20), '#3a9aff', 0.72 + 0.28 * wave(t, 2)); const pi: number[][][] = []; for (let s = 0; s < 4; s++) for (let i = 0; i < 6; i++) { const o = -165 + i * 66, a = (q: number) => (s === 0 ? [X + o, Y - q] : s === 1 ? [X + q, Y + o] : s === 2 ? [X - o, Y + q] : [X - q, Y - o]); pi.push([a(262), a(330)]); } pi.forEach((p, i) => { const g = Math.max(0.12, Math.pow(0.5 + 0.5 * Math.cos(TAU * (t * 3 - i / 24)), 5), Math.pow(0.5 + 0.5 * Math.cos(TAU * (t * 3 - i / 24 + 0.5)), 5)); tb(p, i % 2 ? '#3a9aff' : '#ffc93a', g, 13); });
  const g2 = os(t, 2); tb([[X + 22, Y - 92], [X - 44, Y + 12], [X + 6, Y + 12], [X - 20, Y + 94], [X + 50, Y - 18], [X, Y - 18], [X + 22, Y - 92]], '#fff0a0', 0.35 + 0.65 * g2, 11); for (const [x, y] of [[X - 236, Y - 100], [X + 236, Y + 100], [X - 100, Y + 236], [X + 100, Y - 236]]) R(c, x - 9, y - 9, 18, 18, 4, '#15171d', '#6a6e7a', 2);
};

export const Z0142NeonProcessor: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
