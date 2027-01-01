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
const arr = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const rgb = (h: string) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const mix = (a: string, b: string, u: number) => { const p = rgb(a), q = rgb(b), v = clamp(u); return '#' + p.map((x, i) => Math.round(x + (q[i] - x) * v).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => { const p = rgb(h); return `rgba(${p[0]},${p[1]},${p[2]},${clamp(a).toFixed(3)})`; };
const stops = (g: CanvasGradient, s: string) => { s.split(',').forEach((q) => { const [o, k, a] = q.trim().split(' '); g.addColorStop(+o, a ? al(k, +a) : k); }); return g; };
const lg = (c: C2, x0: number, y0: number, x1: number, y1: number, s: string) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
const rg = (c: C2, x: number, y: number, r: number, s: string, fx = x, fy = y) => stops(c.createRadialGradient(fx, fy, 0, x, y, r), s);
const E = (c: C2, x: number, y: number, rx: number, ry: number, f?: string | CanvasGradient | null, s?: string | CanvasGradient, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const L = (c: C2, p: number[][], s: string | CanvasGradient, w: number, close = false, f?: string | CanvasGradient) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (w) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const full = (c: C2, f: string | CanvasGradient | CanvasPattern) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const vig = (c: C2, a: number, k = '#000000', x = W / 2, y = H / 2) => full(c, rg(c, x, y, 1250, `0.4 ${k} 0,1 ${k} ${a}`));
/** Tekstur bintik halus yang pegun. */
const grain = (() => { let o: HTMLCanvasElement | null = null; return (c: C2, a: number, s = 1) => { if (!o) { o = document.createElement('canvas'); o.width = o.height = 256; const g = o.getContext('2d')!, d = g.createImageData(256, 256), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; const p = c.createPattern(o, 'repeat')!; c.scale(s, s); c.fillStyle = p; c.fillRect(0, 0, W / s, H / s); c.restore(); }; })();
const rx = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0], p[1] * k - p[2] * s, p[1] * s + p[2] * k]; };
const ry = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0] * k + p[2] * s, p[1], -p[0] * s + p[2] * k]; };

/** kipas tangan kaca warna; cahaya menyapu, kipas membuka */
type Pn = {d: string; k: string; x: number; y: number};
const CX = 960, CY = 1010, pol = (r: number, a: number) => `${(CX + r * Math.cos(a)).toFixed(1)} ${(CY + r * Math.sin(a)).toFixed(1)}`;
const PN: Pn[] = (() => { const o: Pn[] = [], r = mulberry32(14), N = 13, a0 = Math.PI * 1.06, a1 = Math.PI * 1.94, ring = [170, 360, 560, 730, 860], pal = [['#ffb81f', '#ff8a1f'], ['#d8143c', '#a80f34'], ['#ffcf4a', '#f79a2a'], ['#e0264a', '#b31038'], ['#1d6fd6', '#1a4fae']];
  for (let j = 0; j < 4; j++) for (let i = 0; i < N; i++) { const a = a0 + ((a1 - a0) * i) / N, b = a0 + ((a1 - a0) * (i + 1)) / N, m = (a + b) / 2, R1 = ring[j + 1], bul = j === 3 ? 60 : 0; o.push({d: `M${pol(ring[j], a)}L${pol(R1, a)}Q${pol(R1 + bul + 16, m)} ${pol(R1, b)}L${pol(ring[j], b)}Q${pol(ring[j] + 10, m)} ${pol(ring[j], a)}Z`, k: mix(pal[j + (j === 3 ? 1 : 0)][i % 2], '#ffffff', r() * 0.12), x: CX + ((ring[j] + R1) / 2) * Math.cos(m), y: CY + ((ring[j] + R1) / 2) * Math.sin(m)}); } return o; })();
const BGP: Pn[] = (() => { const o: Pn[] = [], r = mulberry32(25), nx = 13, ny = 8, g = arr(ny + 1, (j) => arr(nx + 1, (i) => [(i / nx) * W + (i && i < nx ? (r() - 0.5) * 84 : 0), (j / ny) * H + (j && j < ny ? (r() - 0.5) * 70 : 0)])), pal = ['#1b8a7a', '#26a08a', '#1d7fa0', '#2c6fb0', '#57b894', '#7fd0b4']; for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const q = [g[j][i], g[j][i + 1], g[j + 1][i + 1], g[j + 1][i]], t2 = r() > 0.5 ? [[0, 1, 2], [0, 2, 3]] : [[0, 1, 3], [1, 2, 3]]; t2.forEach((w) => o.push({d: 'M' + w.map((v) => q[v].map((z) => z.toFixed(1)).join(' ')).join('L') + 'Z', k: pal[Math.floor(r() * 6)], x: (q[w[0]][0] + q[w[1]][0] + q[w[2]][0]) / 3, y: (q[w[0]][1] + q[w[1]][1] + q[w[2]][1]) / 3})); } return o; })();
export const C0820FanStainedGlass: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    full(c, '#0a0d14'); const pane = (q: Pn, i: number) => { const d = (q.x + q.y * 0.7) / 2700, l = 0.34 + 0.5 * pulse(t, d * 0.8 + 0.1, 0.15) + 0.34 * pulse(t, d * 0.8 + 0.6, 0.11) + 0.07 * wave(t, 2, i * 0.37), k = mix(mix(q.k, '#06060f', 0.45), mix(q.k, '#ffe9a0', 0.2), l * 1.15); c.fillStyle = rg(c, q.x - 20, q.y - 20, 150, `0 ${mix(k, '#ffffff', 0.16 * l)},1 ${mix(k, '#000010', 0.16)}`); const p = new Path2D(q.d); c.fill(p); };
    BGP.forEach(pane); c.strokeStyle = '#11141c'; c.lineWidth = 9; BGP.forEach((q) => c.stroke(new Path2D(q.d))); PN.forEach(pane); PN.forEach((q) => { c.strokeStyle = '#11141c'; c.lineWidth = 11; c.stroke(new Path2D(q.d)); }); PN.forEach((q) => { c.strokeStyle = '#6c7484'; c.lineWidth = 2; c.stroke(new Path2D(q.d)); });
    for (let i = 0; i < 13; i++) { const a = Math.PI * 1.06 + (Math.PI * 0.88 * (i + 0.5)) / 13; const x = CX + 650 * Math.cos(a), y = CY + 650 * Math.sin(a), l = 0.5 + 0.5 * pulse(t, ((x + y * 0.7) / 2700) * 0.8 + 0.1, 0.15); E(c, x, y, 25, 25, rg(c, x - 6, y - 6, 28, `0 #ffffff,0.5 ${mix('#7fe3ff', '#ffffff', l * 0.4)},1 #1d6fd6`), '#11141c', 8); }
    E(c, CX, CY, 176, 176, rg(c, CX, CY - 60, 180, '0 #ffe59a,0.6 #f79a2a,1 #a8480f'), '#11141c', 12); E(c, CX, CY, 88, 88, rg(c, CX, CY - 30, 90, '0 #8fd6ff,1 #1a4fae'), '#11141c', 10);
    c.save(); c.globalCompositeOperation = 'lighter'; for (let i = 0; i < 3; i++) { const g = -500 + mod(t + i / 3) * 3000, a = 0.12 * Math.sin(mod(t + i / 3) * Math.PI); c.fillStyle = lg(c, g - 190, 0, g + 190, 130, `0 #fff0c0 0,0.5 #fff0c0 ${a.toFixed(3)},1 #fff0c0 0`); c.fillRect(0, 0, W, H); } c.restore(); vig(c, 0.45); grain(c, 0.07);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
