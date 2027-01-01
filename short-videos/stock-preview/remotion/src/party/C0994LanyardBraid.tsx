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
const rgb = (h: string) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const mix = (a: string, b: string, u: number) => { const p = rgb(a), q = rgb(b), v = clamp(u); return '#' + p.map((x, i) => Math.round(x + (q[i] - x) * v).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => { const p = rgb(h); return `rgba(${p[0]},${p[1]},${p[2]},${clamp(a).toFixed(3)})`; };
const stops = (g: CanvasGradient, s: string) => { s.split(',').forEach((q) => { const [o, k, a] = q.trim().split(' '); g.addColorStop(+o, a ? al(k, +a) : k); }); return g; };
const lg = (c: C2, x0: number, y0: number, x1: number, y1: number, s: string) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
const rg = (c: C2, x: number, y: number, r: number, s: string, fx = x, fy = y) => stops(c.createRadialGradient(fx, fy, 0, x, y, r), s);
const L = (c: C2, p: number[][], s: string | CanvasGradient, w: number, close = false, f?: string | CanvasGradient) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (w) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const full = (c: C2, f: string | CanvasGradient | CanvasPattern) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const vig = (c: C2, a: number, k = '#000000', x = W / 2, y = H / 2) => full(c, rg(c, x, y, 1250, `0.4 ${k} 0,1 ${k} ${a}`));
/** Tekstur bintik halus yang pegun. */
const grain = (() => { let o: HTMLCanvasElement | null = null; return (c: C2, a: number, s = 1) => { if (!o) { o = document.createElement('canvas'); o.width = o.height = 256; const g = o.getContext('2d')!, d = g.createImageData(256, 256), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; const p = c.createPattern(o, 'repeat')!; c.scale(s, s); c.fillStyle = p; c.fillRect(0, 0, W / s, H / s); c.restore(); }; })();

/** anyaman tali plastik boondoggle; tali berkilat menyilang dan bergerak naik */

export const C0994LanyardBraid: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    full(c, lg(c, 0, 0, W, 0, '0 #4a0c2a,0.5 #6a1438,1 #4a0c2a')); const N = 5, CW0 = W / N, PR = [['#f0384a', '#ffc845', '#ffffff'], ['#ff7ab4', '#fff0e4', '#e8307a'], ['#ffc845', '#c9184a', '#ff9ac4'], ['#f0384a', '#ff9ac4', '#ffc845'], ['#ff7ab4', '#ffc845', '#c9184a']], P0 = 480, A = 104, w = 92; for (let q = 0; q < N; q++) { const x = q * CW0 + CW0 / 2, d = q % 2 ? 1 : -1, f = (y: number, k: number) => { const a = TAU * (y / P0 - d * t * 2 + k / 3 + q * 0.17); return [x + A * Math.sin(a), y, Math.sin(2 * a)]; }, st = 15, sg: {z: number; p: number[][]; k: string}[] = []; L(c, [[x + 12, -20], [x + 12, H + 20]], '#1a021055', A * 2 + w + 26); for (let k = 0; k < 3; k++) for (let y = -60; y < H + 60; y += st) { const p = [-0.35, 0.35, 1, 1.35].map((u) => f(y + u * st, k)); sg.push({z: (p[0][2] + p[3][2]) / 2, p, k: PR[q][k]}); } sg.sort((a, b2) => a.z - b2.z); c.lineCap = 'butt'; for (const g of sg) { const n = g.p.length, dx = g.p[n - 1][0] - g.p[0][0], dy = g.p[n - 1][1] - g.p[0][1], l = Math.hypot(dx, dy), ux = -dy / l, uy = dx / l, e = 0.5 + 0.5 * g.z, bk = mix('#2a0418', g.k, 0.5 + 0.5 * e), ln = (o: number, lw: number, kk: string) => L(c, [[g.p[0][0] + ux * o, g.p[0][1] + uy * o], [g.p[n - 1][0] + ux * o, g.p[n - 1][1] + uy * o]], kk, lw); ln(0, w + 7, mix(bk, '#2a0418', 0.78)); ln(0, w, mix(bk, '#2a0418', 0.42)); ln(3, w * 0.8, mix(bk, '#2a0418', 0.16)); ln(6, w * 0.58, bk); ln(13, w * 0.3, mix(bk, '#ffffff', 0.3)); ln(20, w * 0.11, mix(bk, '#ffffff', 0.6 + 0.35 * e)); ln(-w * 0.36, w * 0.06, mix(bk, '#ffffff', 0.2)); } c.lineCap = 'round'; } vig(c, 0.3, '#1a0210', 1150); grain(c, 0.045);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
