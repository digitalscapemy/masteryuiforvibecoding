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
const rgb = (h: string) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const al = (h: string, a: number) => { const p = rgb(h); return `rgba(${p[0]},${p[1]},${p[2]},${clamp(a).toFixed(3)})`; };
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

/** nanas berfon kepala; mengangguk, gelombang bunyi */
const IK = '#1c1033', BDY = 'M0 -250C130 -250 190 -140 190 10C190 170 120 280 0 280C-120 280 -190 170 -190 10C-190 -140 -130 -250 0 -250Z';
export const C0923PineappleHeadphones: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    const bt = mod(t * 8), th = sm(0, 0.16, bt) * Math.exp(-Math.max(0, bt - 0.16) * 5.5), nd = wave(t, 4); full(c, '#ff3fa0'); const X = 660, Y = 610; for (let i = 0; i < 6; i++) { const u = (i + mod(t * 4)) / 6, R = 230 + u * 1500; E(c, X, Y - 40, R, R, null, i % 2 ? '#ff6fb8' : '#ff6fb8', 80 + u * 40); } c.fillStyle = '#ffd400'; c.beginPath(); for (let y = 0; y < 34; y++) for (let x = 0; x < 60; x++) { const px = x * 34 + (y % 2) * 17, py = y * 33, d = (px - 900) / 1020 + (py - 540) / 2600, q = 17 * clamp(d + 0.03 * Math.sin(TAU * (t * 4 - px / 500))); if (q > 1) { c.moveTo(px + q, py); c.arc(px, py, q, 0, TAU); } } c.fill(); P(c, star(X, Y - 30, 500 + 26 * th, 400 + 20 * th, 22, 0.14 * wave(t, 1)), '#22d3ee', IK, 12); E(c, X + 22, 960, 260, 26, '#1c103355');
    at(c, X, 930, 0.07 * nd, 1 + th * 0.02, 1 - th * 0.03, () => { c.translate(0, -310); for (let i = 0; i < 13; i++) { const s = i % 2 ? 1 : -1, l = Math.floor((12 - i) / 2), a = s * (0.16 + l * 0.17) + 0.05 * wave(t, 4, l * 0.06), h = 330 - l * 30; at(c, s * l * 8, -222, a, 1, 1, () => { P(c, `M-34 20C-50 -${h * 0.4} -20 -${h * 0.8} 0 -${h}C20 -${h * 0.8} 50 -${h * 0.4} 34 20Z`, i % 3 ? '#16b364' : '#0e8f5a', IK, 9); P(c, `M0 10V-${h * 0.72}`, null, '#8ff0a8', 6); }); } P(c, BDY, '#ffc81f', IK, 13); c.save(); c.clip(new Path2D(BDY)); for (let j = -5; j < 8; j++) for (let i = -4; i < 5; i++) { const x = i * 78 + (j % 2 ? 39 : 0), y = j * 46 - 10, bx = x * (1 - Math.abs(x) / 900); P(c, `M${bx} ${y - 42}L${bx + 36} ${y}L${bx} ${y + 42}L${bx - 36} ${y}Z`, null, '#e88a0a', 7); E(c, bx, y, 7, 7, '#e88a0a'); } P(c, 'M70 -260C200 -160 190 160 40 290H220V-260Z', '#ff8a1f66'); c.restore(); P(c, 'M-146 -90C-130 -160 -90 -200 -50 -214', null, '#fff8d0', 15); P(c, BDY, null, IK, 13);
      P(c, 'M-196 -36C-206 -330 206 -330 196 -36', null, IK, 46); P(c, 'M-196 -36C-206 -330 206 -330 196 -36', null, '#ffffff', 23); P(c, 'M-120 -226C-70 -262 0 -268 60 -258', null, '#22d3ee', 9); for (const s of [-1, 1]) { const p = 1 + th * 0.07; at(c, s * 206, 0, 0, p, p, () => { B(c, -44, -86, 88, 172, 40, '#ff3fa0', IK, 12); B(c, s > 0 ? 8 : -46, -66, 38, 132, 18, '#ffffff', IK, 9); P(c, `M${-s * 22} -56V50`, null, '#ffb0dc', 10); }); } const gl = mod(t * 2) * 360 - 190; for (const s of [-1, 1]) { const q = `M${s * 14} -50H${s * 126}L${s * 116} 24Q${s * 70} 52 ${s * 26} 24Z`; P(c, q, IK, IK, 12); c.save(); c.clip(new Path2D(q)); P(c, `M${gl - 50} 60l60 -130h44l-60 130Z`, '#22d3eecc'); P(c, `M${gl + 24} 60l60 -130h16l-60 130Z`, '#ffffffcc'); c.restore(); } L(c, [[-18, -42], [18, -42]], IK, 13); P(c, `M-56 90Q0 ${136 + 20 * th} 56 90Q0 ${112} -56 90Z`, '#ffffff', IK, 9); });
    for (const s of [-1, 1]) for (let i = 0; i < 3; i++) { const u = mod(t * 8 + i / 3), r = 60 + u * 130, x = X + s * 250; c.strokeStyle = al(IK, 1 - u); c.lineWidth = 15 * (1 - u) + 2; c.beginPath(); c.arc(x, 620, r, s > 0 ? -0.7 : Math.PI - 0.7, s > 0 ? 0.7 : Math.PI + 0.7); c.stroke(); } for (let i = 0; i < 5; i++) { const x = [1230, 1420, 1640, 1790, 1540][i], y = [840, 950, 850, 960, 1010][i] - 24 * Math.abs(wave(t, 4, i * 0.13)); at(c, x, y, 0.2 * wave(t, 4, i * 0.2), 1.1, 1.1, () => { E(c, -20, 0, 24, 18, i % 2 ? '#22d3ee' : '#ffffff', IK, 8, -0.3); L(c, [[1, -8], [1, -84]], IK, 9); P(c, 'M1 -84Q42 -66 34 -30Q30 -54 1 -58Z', IK); }); } grain(c, 0.06);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
