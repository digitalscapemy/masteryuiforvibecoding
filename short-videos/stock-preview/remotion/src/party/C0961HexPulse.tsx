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
const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const arr = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const rgb = (h: string) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const mix = (a: string, b: string, u: number) => { const p = rgb(a), q = rgb(b), v = clamp(u); return '#' + p.map((x, i) => Math.round(x + (q[i] - x) * v).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => { const p = rgb(h); return `rgba(${p[0]},${p[1]},${p[2]},${clamp(a).toFixed(3)})`; };
const stops = (g: CanvasGradient, s: string) => { s.split(',').forEach((q) => { const [o, k, a] = q.trim().split(' '); g.addColorStop(+o, a ? al(k, +a) : k); }); return g; };
const rg = (c: C2, x: number, y: number, r: number, s: string, fx = x, fy = y) => stops(c.createRadialGradient(fx, fy, 0, x, y, r), s);
const L = (c: C2, p: number[][], s: string | CanvasGradient, w: number, close = false, f?: string | CanvasGradient) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (w) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const full = (c: C2, f: string | CanvasGradient | CanvasPattern) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const vig = (c: C2, a: number, k = '#000000', x = W / 2, y = H / 2) => full(c, rg(c, x, y, 1250, `0.4 ${k} 0,1 ${k} ${a}`));
/** Tekstur bintik halus yang pegun. */
const grain = (() => { let o: HTMLCanvasElement | null = null; return (c: C2, a: number, s = 1) => { if (!o) { o = document.createElement('canvas'); o.width = o.height = 256; const g = o.getContext('2d')!, d = g.createImageData(256, 256), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; const p = c.createPattern(o, 'repeat')!; c.scale(s, s); c.fillStyle = p; c.fillRect(0, 0, W / s, H / s); c.restore(); }; })();

/** sel heksagon timbul tenggelam; gelombang tinggi dari pusat */

export const C0961HexPulse: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    full(c, '#1a0f3a'); const R = 50, dx = R * 1.732, dy = R * 1.5 * 0.62, hx = (q: number) => arr(6, (i) => [q * Math.cos((i * Math.PI) / 3 + Math.PI / 6), q * 0.62 * Math.sin((i * Math.PI) / 3 + Math.PI / 6)]), O = hx(R - 2.5), I = hx(R * 0.66); for (let j = -1; j < 31; j++) for (let i = -1; i < 25; i++) { const x = i * dx + (j % 2 ? dx / 2 : 0), y = j * dy, d = Math.hypot(x - 960, (y - 560) / 0.62) / 1000, w = Math.sin(TAU * (d * 2.2 - t * 2)), w2 = Math.sin(TAU * (x / 1500 - y / 1900 + t)), h = (0.5 + 0.5 * w) * 105 * Math.exp(-d * 0.35) + 20 * w2 + 24, k = mix('#6a2fd0', '#1fc8b8', clamp(0.5 + 0.42 * w + 0.16 * w2)), yt = y - h; const fc = (a: number, b: number, q: number) => { const p = O[a], s = O[b]; L(c, [[x + p[0], yt + p[1]], [x + s[0], yt + s[1]], [x + s[0], y + s[1] + 60], [x + p[0], y + p[1] + 60]], '', 0, true, mix(k, '#12082e', q)); }; fc(0, 1, 0.66); fc(1, 2, 0.45); fc(2, 3, 0.45); fc(5, 0, 0.66); L(c, O.map((p) => [x + p[0], yt + p[1]]), '', 0, true, mix(k, '#ffffff', 0.12 + 0.16 * (0.5 + 0.5 * w))); L(c, I.map((p) => [x + p[0], yt + p[1]]), '', 0, true, mix(k, '#12082e', 0.16)); L(c, [O[3], O[4], O[5]].map((p) => [x + p[0], yt + p[1]]), al('#ffffff', 0.34 + 0.3 * Math.max(0, w)), 3); } vig(c, 0.35, '#0a0420', 1150); grain(c, 0.045);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
