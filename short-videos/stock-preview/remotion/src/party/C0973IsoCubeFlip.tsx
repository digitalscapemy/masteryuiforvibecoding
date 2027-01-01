import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

type C2 = CanvasRenderingContext2D;
/** Canvas deterministik, unit lukisan 1920x1080. */
const Cv: React.FC<{draw: (c: C2) => void}> = ({draw}) => {
  const ref = React.useRef<HTMLCanvasElement>(null), q = typeof window === 'undefined' ? 1 : Math.min(2, window.devicePixelRatio);
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(q, 0, 0, q, 0, 0); c.clearRect(0, 0, W, H); c.save(); c.lineCap = c.lineJoin = 'round'; draw(c); c.restore(); });
  return <canvas ref={ref} width={W * q} height={H * q} style={{position: 'absolute', width: W, height: H}} />;
};
const mod = (a: number, b = 1) => ((a % b) + b) % b;
const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
/** Smoothstep dari a ke b. */
const sm = (a: number, b: number, x: number) => { const u = clamp((x - a) / (b - a)); return u * u * (3 - 2 * u); };
const rgb = (h: string) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const mix = (a: string, b: string, u: number) => { const p = rgb(a), q = rgb(b), v = clamp(u); return '#' + p.map((x, i) => Math.round(x + (q[i] - x) * v).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => { const p = rgb(h); return `rgba(${p[0]},${p[1]},${p[2]},${clamp(a).toFixed(3)})`; };
const L = (c: C2, p: number[][], s: string | CanvasGradient, w: number, close = false, f?: string | CanvasGradient) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (w) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const full = (c: C2, f: string | CanvasGradient | CanvasPattern) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
/** Tekstur bintik halus yang pegun. */
const grain = (() => { let o: HTMLCanvasElement | null = null; return (c: C2, a: number, s = 1) => { if (!o) { o = document.createElement('canvas'); o.width = o.height = 256; const g = o.getContext('2d')!, d = g.createImageData(256, 256), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; const p = c.createPattern(o, 'repeat')!; c.scale(s, s); c.fillStyle = p; c.fillRect(0, 0, W / s, H / s); c.restore(); }; })();

/** kiub ilusi berubah arah; muka bertukar warna bergelombang */

export const C0973IsoCubeFlip: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    full(c, '#4a0f2e'); const R = 92, dx = R * 1.732, dy = R * 1.5, KS = ['#5a1232', '#c42a5a', '#ff5f8a', '#ff8f4a', '#ffc27a'], tone = (v: number) => { const u = clamp(v) * 3.999, i = Math.floor(u); return mix(KS[i], KS[i + 1], u - i); }; for (let j = -1; j < 10; j++) for (let i = -1; i < 14; i++) { const x = i * dx + (j % 2 ? dx / 2 : 0), y = j * dy, d = x / 1500 + y / 2100 + 0.06 * Math.sin(y / 190), v = mod(t * 3 - d) * 3, k0 = Math.floor(v), e = sm(0.25, 0.85, v - k0), ph = (k0 + e) / 3, pop = Math.sin(e * Math.PI); for (let f = 0; f < 3; f++) { const a = -Math.PI / 2 + (f * TAU) / 3, g = (q: number, s: number) => [x + R * s * Math.cos(q), y + R * s * Math.sin(q)], s = 1 - 0.07 * pop, k = tone(0.5 + 0.5 * Math.cos(TAU * (ph + f / 3))), p = [[x, y], g(a - Math.PI / 3, 1), g(a, 1), g(a + Math.PI / 3, 1)], mx = (p[1][0] + p[3][0]) / 2, my = (p[1][1] + p[3][1]) / 2, z = p.map((q) => [mx + (q[0] - mx) * s, my + (q[1] - my) * s]); L(c, z, '', 0, true, k); const n = z.map((q) => [mx + (q[0] - mx) * 0.56, my + (q[1] - my) * 0.56]); L(c, n, '', 0, true, tone(0.5 + 0.5 * Math.cos(TAU * (ph + f / 3 + 0.12)))); L(c, [z[1], z[2], z[3]], al('#ffe6d0', 0.28), 2.5); } } grain(c, 0.075);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
