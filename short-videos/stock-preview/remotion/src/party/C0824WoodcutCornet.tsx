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
const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
const arr = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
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

/** hon kertas kon gergasi memancar sinar; sinar berputar, garis bunyi keluar */
const HC = (() => { const r = mulberry32(11); return arr(90, () => [r(), r(), r()]); })();
export const C0824WoodcutCornet: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    full(c, '#f0e2c4'); const ox = 760, oy = 560; // sinar berukir
    c.save(); c.beginPath(); c.rect(50, 50, W - 100, H - 100); c.clip(); full(c, '#f0e2c4'); for (let i = 0; i < 28; i++) { const a = ((i + 0.5) * TAU) / 28 + (TAU / 28) * 2 * t, w = TAU / 28 / 2.1; const q = (r: number, b: number) => `${ox + r * Math.cos(b)} ${oy + r * Math.sin(b)}`; P(c, `M${q(300, a)}L${q(1700, a - w)}L${q(1700, a + w)}Z`, i % 2 ? '#1c1613' : '#c5372c'); for (let j = 0; j < 7; j++) { const r0 = 360 + j * 170 + (i % 2) * 40; P(c, `M${q(r0, a - w * 0.5)}L${q(r0 + 90, a)}L${q(r0, a + w * 0.5)}L${q(r0 + 24, a)}Z`, '#f0e2c4'); } }
    E(c, ox, oy, 320, 320, '#f0e2c4', '#1c1613', 12); c.restore(); const bt = Math.pow(0.5 + 0.5 * wave(t, 4), 2);
    at(c, 560, 640, -0.32, 1 + bt * 0.035, 1 - bt * 0.02, () => { // kon hon
      const O = 'M-470 26L330 -250C420 -130 420 130 330 250Z'; P(c, O, '#1c1613', '#1c1613', 26); P(c, O, '#f0e2c4'); c.save(); c.clip(new Path2D(O)); for (let i = 0; i < 9; i++) { const u = mod(i / 9 + t * 1), x = -470 + u * 900; c.beginPath(); c.moveTo(x, -320); c.lineTo(x + 190, 320); c.lineTo(x + 240, 320); c.lineTo(x + 50, -320); c.fillStyle = '#c5372c'; c.fill(); }
      c.strokeStyle = '#1c1613'; for (let i = 0; i < 62; i++) { const u = i / 61, y = lerp(20, 255, u); c.lineWidth = 2 + u * 7; c.beginPath(); c.moveTo(lerp(-430, 40, u * 0.8), lerp(28, y * 0.55, u)); c.lineTo(400, y); if (i > 16) c.stroke(); } c.restore(); P(c, O, null, '#1c1613', 12);
      E(c, 332, 0, 78, 252, '#1c1613'); E(c, 340, 0, 56, 218, '#c5372c'); for (let i = 0; i < 22; i++) { const a = (i / 22) * TAU; L(c, [[340 + 54 * Math.cos(a), 214 * Math.sin(a)], [330 + 20 * Math.cos(a), 80 * Math.sin(a)]], '#1c1613', 5); } E(c, 330, 0, 18, 76, '#1c1613'); B(c, -540, 4, 92, 46, 14, '#1c1613'); B(c, -526, 14, 60, 10, 5, '#f0e2c4'); P(c, star(40, -40, 66, 28), '#f0e2c4', '#1c1613', 9); });
    const dir = -0.32; for (let i = 0; i < 4; i++) { const u = mod(t * 4 + i / 4), d = 430 + u * 560; c.strokeStyle = '#1c1613'; c.lineWidth = 15 * (1 - u) + 0.1; c.beginPath(); c.arc(560, 640, d, dir - 0.34, dir + 0.34); c.stroke(); }
    for (let i = 0; i < 14; i++) { const [a, b, g] = HC[i], u = mod(t * 2 + a), d = 460 + u * 820, an = dir + (b - 0.5) * 0.85, s = 36 * Math.sin(u * Math.PI) * (0.7 + g * 0.6), x = 560 + d * Math.cos(an), y = 640 + d * Math.sin(an) + u * u * 120; P(c, star(x, y, s, s * 0.42, 5, a * 6 + t * TAU), i % 2 ? '#c5372c' : '#f0e2c4', '#1c1613', 7); }
    c.fillStyle = '#f0e2c4'; HC.forEach(([x, y, r]) => c.fillRect(x * W, y * H, 10 + r * 36, 2.4)); c.lineWidth = 16; c.strokeStyle = '#1c1613'; c.strokeRect(50, 50, W - 100, H - 100); c.lineWidth = 4; c.strokeRect(72, 72, W - 144, H - 144); B(c, 1186, 372, 620, 336, 0, '#1c1613'); B(c, 1200, 386, 592, 308, 0, '#f0e2c4'); c.lineWidth = 5; c.strokeStyle = '#c5372c'; c.strokeRect(1218, 404, 556, 272); [[1218, 404], [1774, 404], [1218, 676], [1774, 676]].forEach(([x, y]) => P(c, star(x, y, 30, 13), '#c5372c', '#1c1613', 5)); grain(c, 0.12);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
