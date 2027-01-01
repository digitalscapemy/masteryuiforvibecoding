import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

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
const rgb = (h: string) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const mix = (a: string, b: string, u: number) => { const p = rgb(a), q = rgb(b), v = clamp(u); return '#' + p.map((x, i) => Math.round(x + (q[i] - x) * v).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => { const p = rgb(h); return `rgba(${p[0]},${p[1]},${p[2]},${clamp(a).toFixed(3)})`; };
const stops = (g: CanvasGradient, s: string) => { s.split(',').forEach((q) => { const [o, k, a] = q.trim().split(' '); g.addColorStop(+o, a ? al(k, +a) : k); }); return g; };
const lg = (c: C2, x0: number, y0: number, x1: number, y1: number, s: string) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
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

/** stoking berjalan menari tap; melompat berpasangan */
const SOCK = 'M-44 -250H44V-90C44 -50 60 -34 96 -26C140 -16 150 30 120 44C90 54 20 50 -10 44C-44 36 -50 0 -48 -40Z', KP = [['#e8463f', '#fff3dc', '#2f5f58'], ['#2f7f68', '#f7c84a', '#fff3dc'], ['#33406f', '#ff8a6a', '#fff3dc'], ['#f2a83a', '#a82f4a', '#fff3dc']];
const KN = KP.map(([a, b, d], n) => { let o: HTMLCanvasElement | null = null; return () => { if (o) return o; o = document.createElement('canvas'); o.width = 440; o.height = 640; const g = o.getContext('2d')!; g.scale(2, 2); for (let j = 0; j < 54; j++) for (let i = 0; i < 28; i++) { let k = a; if (n === 0) k = j % 12 < 4 ? b : j % 12 === 6 ? d : a; else if (n === 1) k = Math.abs(((i + 40) % 8) - 4) + Math.abs((j % 12) - 6) < 4 ? b : Math.abs(((i + 40) % 8) - 4) + Math.abs((j % 12) - 6) === 4 ? d : a; else if (n === 2) k = (i + Math.floor(j / 3) * 4) % 8 < 2 && j % 6 < 3 ? b : j % 12 === 9 ? d : a; else k = (j % 10 < 5) !== (i % 10 < 5) ? b : a; if (j < 9) k = i % 2 ? d : mix(d, '#000000', 0.1); if (j > 43 && i > 15) k = d; const x = i * 8, y = j * 6; g.strokeStyle = mix(k, '#1a0a1a', 0.16); g.lineWidth = 4.4; g.lineCap = 'round'; g.beginPath(); g.moveTo(x + 0.5, y); g.lineTo(x + 4, y + 6.5); g.lineTo(x + 7.5, y); g.stroke(); g.strokeStyle = k; g.lineWidth = 3; g.stroke(); } return o; }; });
export const C0921DancingSocks: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    full(c, lg(c, 0, 0, 0, 640, '0 #f9e6c8,1 #f2cfa4')); for (let i = 0; i < 20; i++) { c.fillStyle = '#ffffff33'; c.fillRect(i * 100, 0, 48, 620); } c.fillStyle = '#fff6e6'; c.fillRect(0, 590, W, 50); c.fillStyle = '#d9b48a'; c.fillRect(0, 636, W, 7); for (let i = 0; i < 7; i++) { const y = 643 + i * 30 + i * i * 6, h = 34 + i * 13, r = mulberry32(i + 3); c.fillStyle = ['#b9794a', '#c78a58', '#ad6e40'][i % 3]; c.fillRect(0, y, W, h + 4); for (let j = 0; j < 6; j++) P(c, `M0 ${y + r() * h}Q900 ${y + r() * h} 1920 ${y + r() * h}`, null, '#6a3a1c33', 2.5); for (let j = 0; j < 4; j++) { const x = (j * 520 + i * 190) % 1920; c.fillStyle = '#6a3a1c77'; c.fillRect(x, y, 3, h); } c.fillStyle = '#6a3a1c88'; c.fillRect(0, y, W, 3); } c.fillStyle = lg(c, 0, 643, 0, 760, '0 #5a2a10 0.3,1 #5a2a10 0'); c.fillRect(0, 643, W, 120);
    const draw1 = (x: number, y: number, s: number, n: number, ph: number, dir: number, hh: number) => { const u = mod(t * 6 + ph), on = u < 0.5, jy = on ? Math.sin(u * TAU) * hh : 0, tp = on ? 0 : Math.pow(Math.sin((u - 0.5) * TAU), 2), bend = 0.1 * wave(t, 3, ph) + 0.05 * wave(t, 6, ph), sq = 1 - 0.1 * Math.exp(-mod(u - 0.5) * 12); E(c, x + 30 * dir * s, y + 48 * s, (100 - jy * 0.25) * s, 13 * s, al('#4a200c', 0.42 - jy * 0.0015)); at(c, x, y - jy * s, 0, dir * s, s * sq, () => { c.translate(-20, 44); c.rotate(-0.42 * tp + (on ? 0.14 * Math.cos(u * TAU) : 0)); c.translate(20, -44); c.transform(1, 0, bend, 1, 0, 0); const sh = lg(c, -50, 0, 60, 0, '0 #1a0a1a 0.3,0.35 #ffffff 0.16,1 #1a0a1a 0.32'); c.save(); c.clip(new Path2D(SOCK)); c.drawImage(KN[n](), -66, -254, 220, 320); c.fillStyle = sh; c.fillRect(-70, -260, 240, 330); c.restore(); P(c, SOCK, null, mix(KP[n][0], '#1a0a1a', 0.45), 4); P(c, 'M-44 -250Q0 -262 44 -250Q0 -236 -44 -250Z', mix(KP[n][2], '#1a0a1a', 0.45)); const bl = 1 - pulse(t, mod(0.25 + ph * 0.7), 0.013); for (const q of [-10, 26]) { E(c, q, -130, 13, 15 * bl + 1, '#ffffff', '#2a1426', 3); E(c, q + 4, -129, 6, 8 * bl + 0.5, '#2a1426'); } P(c, 'M-4 -102Q9 -86 24 -102', null, '#2a1426', 5); E(c, -24, -106, 9, 6, '#ff8a9a99'); E(c, 40, -106, 7, 6, '#ff8a9a99'); }); if (u > 0.5 && u < 0.68) { const g = (u - 0.5) / 0.18; for (const q of [-1, 1]) for (let j = 0; j < 2; j++) L(c, [[x + q * (90 + g * 30 + j * 10) * s, y + (34 - j * 20) * s], [x + q * (116 + g * 34 + j * 10) * s, y + (28 - j * 28) * s]], al('#fff6e6', 1 - g), 6); } }; const row = (X: number, y: number, s: number, n: number, p: number, d: number) => { const dx = 44 * wave(t, 1, p); draw1(X - 78 * s + dx, y, s, n, p, d, 96); draw1(X + 78 * s + dx, y + 14 * s, s, n, p + 0.5, d, 96); }; row(330, 770, 0.94, 3, 0.1, 1); row(960, 750, 0.9, 2, 0.35, -1); row(1590, 770, 0.94, 1, 0.6, -1); row(640, 950, 1.2, 0, 0, 1); row(1330, 955, 1.2, 1, 0.25, -1); grain(c, 0.055);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
