import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

type C2 = CanvasRenderingContext2D;
/** Canvas deterministik, unit lukisan 1920x1080. */
const Cv: React.FC<{draw: (c: C2) => void}> = ({draw}) => {
  const ref = React.useRef<HTMLCanvasElement>(null), q = typeof window === 'undefined' ? 1 : Math.min(2, window.devicePixelRatio);
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(q, 0, 0, q, 0, 0); c.clearRect(0, 0, W, H); c.save(); c.lineCap = c.lineJoin = 'round'; draw(c); c.restore(); });
  return <canvas ref={ref} width={W * q} height={H * q} style={{position: 'absolute', width: W, height: H}} />;
};
type V3 = [number, number, number];
const mod = (a: number, b = 1) => ((a % b) + b) % b;
const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
/** Smoothstep dari a ke b. */
const sm = (a: number, b: number, x: number) => { const u = clamp((x - a) / (b - a)); return u * u * (3 - 2 * u); };
/** Lukis laluan SVG. */
const P = (c: C2, d: string, f?: string | CanvasGradient | CanvasPattern | null, s?: string | CanvasGradient, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const E = (c: C2, x: number, y: number, rx: number, ry: number, f?: string | CanvasGradient | null, s?: string | CanvasGradient, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const B = (c: C2, x: number, y: number, w: number, h: number, r: number, f?: string | CanvasGradient | CanvasPattern | null, s?: string, lw = 2) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw; c.stroke(); } };
const L = (c: C2, p: number[][], s: string | CanvasGradient, w: number, close = false, f?: string | CanvasGradient) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (w) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const at = (c: C2, x: number, y: number, rot: number, sx: number, sy: number, f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); c.scale(sx, sy); f(); c.restore(); };
const star = (x: number, y: number, R: number, r: number, n = 5, rot = -Math.PI / 2) => 'M' + Array.from({length: n * 2}, (_, i) => { const a = rot + (i * Math.PI) / n, q = i % 2 ? r : R; return `${(x + q * Math.cos(a)).toFixed(1)} ${(y + q * Math.sin(a)).toFixed(1)}`; }).join('L') + 'Z';
const full = (c: C2, f: string | CanvasGradient | CanvasPattern) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
/** Tekstur bintik halus yang pegun. */
const grain = (() => { let o: HTMLCanvasElement | null = null; return (c: C2, a: number, s = 1) => { if (!o) { o = document.createElement('canvas'); o.width = o.height = 256; const g = o.getContext('2d')!, d = g.createImageData(256, 256), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; const p = c.createPattern(o, 'repeat')!; c.scale(s, s); c.fillStyle = p; c.fillRect(0, 0, W / s, H / s); c.restore(); }; })();
const rx = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0], p[1] * k - p[2] * s, p[1] * s + p[2] * k]; };
const ry = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0] * k + p[2] * s, p[1], -p[0] * s + p[2] * k]; };

/** props foto misai, cermin mata, bow atas batang; melompat naik bergilir */
const INK = '#1b1230', o = (c: C2, d: string, f: string) => P(c, d, f, INK, 9);
const PR: ((c: C2) => void)[] = [
  (c) => { o(c, 'M0 -20C-30 -60 -90 -50 -110 -10C-130 22 -170 10 -176 -16C-196 40 -130 70 -80 56C-40 46 -14 24 0 6C14 24 40 46 80 56C130 70 196 40 176 -16C170 10 130 22 110 -10C90 -50 30 -60 0 -20Z', '#3b2a63'); P(c, 'M-90 -22C-70 -40 -40 -40 -24 -22', null, '#9d86d8', 7); },
  (c) => { for (const s of [-1, 1]) { o(c, star(s * 88, 0, 92, 52, 8), '#00b8d9'); E(c, s * 88, 0, 44, 44, '#fffbe8', INK, 8); P(c, `M${s * 88 - 20} -16L${s * 88 + 6} -30`, null, '#00b8d9', 9); } o(c, 'M-26 -6Q0 -26 26 -6L24 8Q0 -8 -24 8Z', '#ff3d8b'); },
  (c) => { o(c, 'M-10 0C-60 -80 -150 -90 -164 -60L-164 60C-150 90 -60 80 -10 0Z', '#ff3d8b'); o(c, 'M10 0C60 -80 150 -90 164 -60L164 60C150 90 60 80 10 0Z', '#ff3d8b'); for (const s of [-1, 1]) [[70, 0], [118, -36], [118, 36]].forEach(([x, y]) => E(c, s * x, y, 13, 13, '#fffbe8')); B(c, -32, -38, 64, 76, 20, '#ffd60a', INK, 9); },
  (c) => { o(c, 'M-140 70L-160 -60L-82 0L0 -96L82 0L160 -60L140 70Z', '#ffd60a'); [[-160, -66], [0, -104], [160, -66]].forEach(([x, y], i) => E(c, x, y, 18, 18, ['#00b8d9', '#ff3d8b', '#00b8d9'][i], INK, 8)); B(c, -140, 50, 280, 40, 8, '#ff3d8b', INK, 9); },
  (c) => { o(c, 'M-150 -96H150Q176 -96 176 -70V30Q176 56 150 56H-20L-70 110L-76 56H-150Q-176 56 -176 30V-70Q-176 -96 -150 -96Z', '#fffbe8'); [-70, 0, 70].forEach((x, i) => P(c, star(x, -20, 30, 13), ['#ff3d8b', '#ffd60a', '#00b8d9'][i], INK, 6)); }];
export const C0814PhotoPropSticks: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    full(c, '#ffd60a'); for (let i = 0; i < 20; i++) { const a = (i * TAU) / 20 + (TAU / 20) * 2 * t; if (i % 2) P(c, `M960 1150L${960 + 1900 * Math.cos(a)} ${1150 + 1900 * Math.sin(a)}L${960 + 1900 * Math.cos(a + TAU / 20)} ${1150 + 1900 * Math.sin(a + TAU / 20)}Z`, '#ffb800'); }
    c.fillStyle = '#ff7a1a'; c.beginPath(); for (let y = 0; y < 30; y++) for (let x = 0; x < 62; x++) { const q = 15 * clamp((y * 38 - 380) / 760); if (q > 0.8) { const X = x * 32 + (y % 2) * 16, Y = 20 + y * 38; c.moveTo(X + q, Y); c.arc(X, Y, q, 0, TAU); } } c.fill();
    PR.forEach((f, i) => { const u = mod(t * 2 - i * 0.13), up = sm(0, 0.1, u) * (1 - sm(0.62, 0.74, u)), ov = up + 0.16 * Math.sin(Math.min(1, u / 0.22) * Math.PI * 2) * (u < 0.22 ? 1 : 0) * 0.6, x = 250 + i * 355, y = 1180 - ov * (i % 2 ? 560 : 690), a = wave(t, 4, i * 0.2) * 0.09 * up;
      at(c, x, 1300, a, 1, 1, () => { const Y = y - 1300; c.fillStyle = '#1b123055'; B(c, 10, Y + 44, 26, 1000, 10, '#1b123044'); B(c, -12, Y + 30, 24, 1000, 10, '#ffe9c4', INK, 8); at(c, 16, Y + 16, 0, 1.12, 1.12, () => { c.globalAlpha = 0.22; f(c); c.globalAlpha = 1; }); at(c, 0, Y, 0, 1.12, 1.12, () => f(c)); });
      if (u < 0.2) { const q = u / 0.2; for (let j = 0; j < 9; j++) { const b = Math.PI + (j * Math.PI) / 8, r0 = 190 + q * 60, r1 = r0 + 70 * (1 - q); L(c, [[x + r0 * Math.cos(b), y + r0 * Math.sin(b)], [x + r1 * Math.cos(b), y + r1 * Math.sin(b)]], INK, 11 * (1 - q) + 0.1); } } });
    grain(c, 0.05);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
