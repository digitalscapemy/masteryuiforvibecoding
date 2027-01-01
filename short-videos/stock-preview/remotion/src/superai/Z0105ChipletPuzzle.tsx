import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W} from '../lib';

/** Ciplet meluncur masuk ke pakej: empat kepingan berkumpul dan berpisah. Teknik: flat grafik. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const sm = (x: number) => { const u = Math.min(1, Math.max(0, x)); return u * u * (3 - 2 * u); };
const mx = (a: number, b: number, u: number) => a + (b - a) * u;
const os = (t: number, k = 1, ph = 0) => 0.5 - 0.5 * Math.cos(TAU * (k * t + ph));
const fr = (x: number) => ((x % 1) + 1) % 1;
const M = (a: string, b: string, u: number) => { const v = Math.min(1, Math.max(0, u)), p = (s: string, i: number) => parseInt(s.slice(i, i + 2), 16); return '#' + [1, 3, 5].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * v).toString(16).padStart(2, '0')).join(''); };
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number, f?: Paint, s?: Paint, l = 2) => { c.beginPath(); c.roundRect(x, y, w, h, r); FS(c, f, s, l); };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };

const draw = (c: Ctx, t: number) => {
  BG(c, '#ff7f66', '#f76c55'); for (let i = 0; i < 16; i++) for (let j = 0; j < 9; j++) { const x = 60 + i * 120, y = 60 + j * 120; L(c, [[x - 9, y], [x + 9, y]], '#ffffff33', 4); L(c, [[x, y - 9], [x, y + 9]], '#ffffff33', 4); } const X = 960, Y = 540, o = sm(os(t, 1) * 1.5 - 0.25), S0 = 330; R(c, X - S0 - 46 + 16, Y - S0 - 46 + 22, (S0 + 46) * 2, (S0 + 46) * 2, 30, '#b8402e66'); R(c, X - S0 - 46, Y - S0 - 46, (S0 + 46) * 2, (S0 + 46) * 2, 30, '#1f2f5c'); for (let i = 0; i < 22; i++) for (const d of [-1, 1]) { R(c, X - 340 + i * 31, Y + d * (S0 + 30) - 6, 17, 12, 3, '#ffd98a'); R(c, X + d * (S0 + 30) - 6, Y - 340 + i * 31, 12, 17, 3, '#ffd98a'); } R(c, X - S0, Y - S0, S0 * 2, S0 * 2, 16, '#2c4078'); for (let i = 0; i < 13; i++) { L(c, [[X - 300 + i * 50, Y - S0 + 20], [X - 300 + i * 50, Y + S0 - 20]], '#3f559466', 3); L(c, [[X - S0 + 20, Y - 300 + i * 50], [X + S0 - 20, Y - 300 + i * 50]], '#3f559466', 3); }
  const D: [number, number, string, string, (q: number) => void][] = [[-1, -1, '#fff3df', '#ff7f66', (q) => { for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) R(c, -106 + i * 55, -106 + j * 55, 46, 46, 8, M('#ffb8a4', '#ff5a3c', q * os(t, 3, (i + j) * 0.13))); }], [1, -1, '#ffd15c', '#1f2f5c', (q) => { for (let i = 0; i < 6; i++) R(c, -110, -110 + i * 38, 220 * (0.45 + 0.55 * mx(0.5, os(t, 2, i * 0.17), q)), 24, 6, '#1f2f5c'); }], [-1, 1, '#7fd8cc', '#1f2f5c', (q) => { for (let i = 0; i < 3; i++) C(c, 0, 0, 34 + i * 36, undefined, M('#4fa89c', '#ffffff', q * os(t, 3, -i * 0.2)), 14); C(c, 0, 0, 14, '#1f2f5c'); }], [1, 1, '#b8a4ff', '#1f2f5c', (q) => { const p = A(60, (i) => [-110 + i * 3.73, 54 * Math.sin(i * 0.25 - TAU * t * 3) * (0.4 + 0.6 * q)]); L(c, p, '#1f2f5c', 11); L(c, p.map((z) => [z[0], -z[1]]), '#ffffff', 11); }]];
  D.forEach(([dx, dy, k, k2, ins], i) => { const e = sm(o * 1.25 - i * 0.07), off = (1 - e), x = X + dx * (156 + off * 400), y = Y + dy * (156 + off * 130), ro = off * 0.5 * dx * dy; T(c, x + 10 + off * 20, y + 14 + off * 34, ro, 1, () => R(c, -148, -148, 296, 296, 20, '#0f1a3a55')); T(c, x, y, ro, 1, () => { R(c, -148, -148, 296, 296, 20, k); const kn = (px: number, py: number, out: boolean) => C(c, px, py, 30, out ? k : '#2c4078'); if (i === 0) { kn(160, 0, true); kn(0, 160, true); } if (i === 1) { kn(-148, 0, false); kn(0, 160, true); } if (i === 2) { kn(0, -148, false); kn(160, 0, true); } if (i === 3) { kn(0, -148, false); kn(-148, 0, false); } R(c, -124, -124, 248, 248, 12, undefined, k2 + '33', 4); ins(e); }); }); const z = sm((o - 0.85) * 8); for (let k = 0; k < 2; k++) { const u = fr(t * 2 + k / 2); R(c, X - S0 - 46 - u * 80, Y - S0 - 46 - u * 80, (S0 + 46 + u * 80) * 2, (S0 + 46 + u * 80) * 2, 30 + u * 40, undefined, `rgba(255,255,255,${(1 - u) * z * 0.8})`, 9 * (1 - u) + 1); }
};

export const Z0105ChipletPuzzle: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
