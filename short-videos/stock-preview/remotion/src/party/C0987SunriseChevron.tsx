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
/** Lukis laluan SVG. */
const P = (c: C2, d: string, f?: string | CanvasGradient | CanvasPattern | null, s?: string | CanvasGradient, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const E = (c: C2, x: number, y: number, rx: number, ry: number, f?: string | CanvasGradient | null, s?: string | CanvasGradient, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const L = (c: C2, p: number[][], s: string | CanvasGradient, w: number, close = false, f?: string | CanvasGradient) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (w) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const at = (c: C2, x: number, y: number, rot: number, sx: number, sy: number, f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); c.scale(sx, sy); f(); c.restore(); };
const full = (c: C2, f: string | CanvasGradient | CanvasPattern) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
/** Tekstur bintik halus yang pegun. */
const grain = (() => { let o: HTMLCanvasElement | null = null; return (c: C2, a: number, s = 1) => { if (!o) { o = document.createElement('canvas'); o.width = o.height = 256; const g = o.getContext('2d')!, d = g.createImageData(256, 256), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; const p = c.createPattern(o, 'repeat')!; c.scale(s, s); c.fillStyle = p; c.fillRect(0, 0, W / s, H / s); c.restore(); }; })();
const rx = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0], p[1] * k - p[2] * s, p[1] * s + p[2] * k]; };
const ry = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0] * k + p[2] * s, p[1], -p[0] * s + p[2] * k]; };

/** sinar dan chevron bertingkat naik; chevron bergerak ke atas */

export const C0987SunriseChevron: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    full(c, '#f8e6bd'); const X = 960, SY = 560; for (let i = 0; i < 36; i++) { const a = (i / 36) * TAU + (TAU / 36) * 2 * t; if (i % 2) P(c, `M${X} ${SY}L${X + 1500 * Math.cos(a)} ${SY + 1500 * Math.sin(a)}L${X + 1500 * Math.cos(a + TAU / 36)} ${SY + 1500 * Math.sin(a + TAU / 36)}Z`, '#f5d898'); } const SK = ['#7a3a1e', '#c9502a', '#ee8434', '#f4b23e', '#fbe2a0']; for (let i = 0; i < 5; i++) E(c, X, SY, 330 - i * 52 + 7 * wave(t, 2, i * 0.12), 330 - i * 52 + 7 * wave(t, 2, i * 0.12), SK[i]); const KS = ['#7a3a1e', '#c9502a', '#ee8434', '#f4b23e', '#f8e6bd'], TH = 62, per = TH * 5, sh = mod(t * 2) * per, N = 15; c.save(); c.beginPath(); c.moveTo(-10, 850); c.lineTo(X, 520); c.lineTo(W + 10, 850); c.lineTo(W + 10, H + 10); c.lineTo(-10, H + 10); c.closePath(); c.clip(); for (let i = -6; i < N + 6; i++) { const y = 520 + i * TH - sh + per, q = 1; void q; L(c, [[-10, y + 330], [X, y], [W + 10, y + 330], [W + 10, y + 330 + TH + 1], [X, y + TH + 1], [-10, y + 330 + TH + 1]], '', 0, true, KS[mod(i, 5)]); } c.restore(); L(c, [[-10, 850], [X, 520], [W + 10, 850]], '#5a2814', 12); for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { const x = X + s * (560 + i * 120), y = 430 + i * 60 + 10 * wave(t, 2, i * 0.15), R = 34 - i * 3; for (let q = 0; q < 8; q++) at(c, x, y, (q * TAU) / 8 + s * TAU * t * 0.25 * 1, 1, 1, () => E(c, 0, -R * 0.9, R * 0.32, R * 0.55, i % 2 ? '#c9502a' : '#ee8434')); E(c, x, y, R * 0.42, R * 0.42, '#f4b23e', '#7a3a1e', 4); } grain(c, 0.14);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
