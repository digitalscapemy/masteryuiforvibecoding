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
const lg = (c: C2, x0: number, y0: number, x1: number, y1: number, s: string) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
const full = (c: C2, f: string | CanvasGradient | CanvasPattern) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
/** Tekstur bintik halus yang pegun. */
const grain = (() => { let o: HTMLCanvasElement | null = null; return (c: C2, a: number, s = 1) => { if (!o) { o = document.createElement('canvas'); o.width = o.height = 256; const g = o.getContext('2d')!, d = g.createImageData(256, 256), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; const p = c.createPattern(o, 'repeat')!; c.scale(s, s); c.fillStyle = p; c.fillRect(0, 0, W / s, H / s); c.restore(); }; })();

/** lapisan kertas beralun bertingkat; setiap lapisan bergerak berlawanan */

export const C0970PaperLayersFlow: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    full(c, '#fff4e6'); const N = 9, KS = ['#ffe6cf', '#ffd3b5', '#ffb9a0', '#ff9a94', '#f27c94', '#d9639c', '#b24fa0', '#8a3f9c', '#5f2f86']; for (let l = 0; l < N; l++) { const d = l % 2 ? 1 : -1, n = 120, pp = arr(n, (i) => { const a = (i / n) * TAU, q = 1 + 0.1 * Math.sin(a * 3 + l * 1.3 + TAU * t * d) + 0.07 * Math.sin(a * 5 - l * 0.9 - TAU * t * d) + 0.045 * Math.sin(a * 2 + l * 2.1 + TAU * t * 2 * d); return [960 + (430 + l * 84) * q * Math.cos(a), 540 + (235 + l * 50) * q * Math.sin(a)]; }), pa = (dx: number, dy: number) => { c.beginPath(); c.rect(-60, -60, W + 120, H + 120); pp.forEach((p, i) => { const e = pp[(i + 1) % n], mx = (p[0] + e[0]) / 2 + dx, my = (p[1] + e[1]) / 2 + dy; if (!i) { const z = pp[n - 1]; c.moveTo((p[0] + z[0]) / 2 + dx, (p[1] + z[1]) / 2 + dy); } c.quadraticCurveTo(p[0] + dx, p[1] + dy, mx, my); }); c.closePath(); }; for (const [o, w, a] of [[16, 46, 0.045], [13, 30, 0.06], [10, 16, 0.09], [6, 6, 0.12]]) { pa(o * 0.5, o); c.strokeStyle = al('#3a0f3a', a); c.lineWidth = w; c.stroke(); } pa(0, 0); c.fillStyle = lg(c, 0, 0, W, H, `0 ${mix(KS[l], '#ffffff', 0.14)},1 ${mix(KS[l], '#3a0f5a', 0.1)}`); c.fill('evenodd'); pa(-1.5, -2); c.strokeStyle = al('#ffffff', 0.5); c.lineWidth = 2.5; c.stroke(); } grain(c, 0.11);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
