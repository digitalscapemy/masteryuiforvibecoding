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
type V3 = [number, number, number];
const mod = (a: number, b = 1) => ((a % b) + b) % b;
const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
/** Smoothstep dari a ke b. */
const sm = (a: number, b: number, x: number) => { const u = clamp((x - a) / (b - a)); return u * u * (3 - 2 * u); };
const arr = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const rgb = (h: string) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const mix = (a: string, b: string, u: number) => { const p = rgb(a), q = rgb(b), v = clamp(u); return '#' + p.map((x, i) => Math.round(x + (q[i] - x) * v).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => { const p = rgb(h); return `rgba(${p[0]},${p[1]},${p[2]},${clamp(a).toFixed(3)})`; };
const stops = (g: CanvasGradient, s: string) => { s.split(',').forEach((q) => { const [o, k, a] = q.trim().split(' '); g.addColorStop(+o, a ? al(k, +a) : k); }); return g; };
const lg = (c: C2, x0: number, y0: number, x1: number, y1: number, s: string) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
const E = (c: C2, x: number, y: number, rx: number, ry: number, f?: string | CanvasGradient | null, s?: string | CanvasGradient, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const L = (c: C2, p: number[][], s: string | CanvasGradient, w: number, close = false, f?: string | CanvasGradient) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (w) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const full = (c: C2, f: string | CanvasGradient | CanvasPattern) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const bake = (f: (c: C2) => void) => { let o: HTMLCanvasElement | null = null; return (c: C2, x = 0, y = 0) => { if (!o) { const q = Math.min(2, window.devicePixelRatio); o = document.createElement('canvas'); o.width = W * q; o.height = H * q; const g = o.getContext('2d', {willReadFrequently: true})!; g.scale(q, q); g.lineCap = g.lineJoin = 'round'; f(g); } c.drawImage(o, x, y, W, H); }; };
/** Tekstur bintik halus yang pegun. */
const grain = (() => { let o: HTMLCanvasElement | null = null; return (c: C2, a: number, s = 1) => { if (!o) { o = document.createElement('canvas'); o.width = o.height = 256; const g = o.getContext('2d')!, d = g.createImageData(256, 256), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; const p = c.createPattern(o, 'repeat')!; c.scale(s, s); c.fillStyle = p; c.fillRect(0, 0, W / s, H / s); c.restore(); }; })();
const rx = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0], p[1] * k - p[2] * s, p[1] * s + p[2] * k]; };
const ry = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0] * k + p[2] * s, p[1], -p[0] * s + p[2] * k]; };

/** sapuan berus akrilik tebal; sapuan muncul dan surut */
const CV = bake((c) => { full(c, '#fbf8f2'); for (let y = 0; y < H; y += 6) for (let x = 0; x < W; x += 6) { c.fillStyle = (x / 6 + y / 6) % 2 ? '#efe9de' : '#ffffff'; c.globalAlpha = 0.75; c.fillRect(x, y, 5, 5); } c.globalAlpha = 1; full(c, lg(c, 0, 0, W, H, '0 #ffffff 0.3,1 #c9b8a0 0.14')); });
export const C0989AcrylicStrokes: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    CV(c); const S = [[-60, 150, 900, 60, 120, '#ff6f5a', 0, -90], [1980, 130, 1120, 190, 110, '#2f7fd0', 0.14, 90], [-40, 960, 800, 1010, 130, '#2f7fd0', 0.5, 70], [1960, 930, 1150, 980, 128, '#ffc62e', 0.34, -80], [-50, 560, 400, 420, 100, '#ffc62e', 0.68, 110], [1970, 560, 1560, 640, 104, '#ff6f5a', 0.82, -100], [700, 1040, 1300, 1060, 62, '#ff9f8a', 0.24, 24], [640, 40, 1240, 52, 58, '#7fc0f0', 0.58, -24]] as [number, number, number, number, number, string, number, number][]; S.forEach(([x0, y0, x1, y1, w, k, p, bn], si) => { const u = mod(t + p), a = sm(0.52, 0.72, u), b = sm(0.02, 0.24, u); if (b <= a + 0.002) return; const r = mulberry32(si * 17 + 3), nx = -(y1 - y0), ny = x1 - x0, ln = Math.hypot(nx, ny), ux = nx / ln, uy = ny / ln, n = Math.round(w / 2.3), pt = (v: number, o: number) => { const e = Math.sin(v * Math.PI) * bn; return [lerp(x0, x1, v) + ux * (o + e), lerp(y0, y1, v) + uy * (o + e)]; }; const strand = (o: number, lw: number, col: string, va: number, vb: number, dx = 0, dy = 0) => { if (vb <= va) return; L(c, arr(23, (j) => { const q = pt(lerp(va, vb, j / 22), o); return [q[0] + dx, q[1] + dy]; }), col, lw); }; const B0 = arr(n, (i) => ({o: (i / (n - 1) - 0.5) * w * 2, e: r() * 0.075, s: r() * 0.05, l: r(), g: r()})); for (const z of B0) if (z.g > 0.06) strand(z.o, 7, '#5a3a3a1c', a + z.s * (a > 0 ? 1 : 0.4), b - z.e * b, 5, 10); for (const z of B0) { if (z.g < 0.05) continue; const ed = Math.abs(z.o) / w, kk = z.l > 0.72 ? mix(k, '#ffffff', 0.22 + z.g * 0.3) : z.l < 0.24 ? mix(k, '#3a1a3a', 0.16 + z.g * 0.12) : mix(k, '#ffffff', z.g * 0.1); strand(z.o + 2 * (z.l - 0.5), ed > 0.9 ? 4 : 6.4, kk, a + z.s * (a > 0 ? 1 : 0.4), b - z.e * b); } for (let i = 0; i < 7; i++) { const z = B0[(i * 11 + 4) % n]; strand(z.o, 2.4, '#ffffff99', lerp(a, b, 0.1 + 0.08 * i), lerp(a, b, 0.4 + 0.07 * i) - z.e * b); } const mv1 = b < 1 && b > 0.01; if (mv1) for (let i = 0; i < n; i += 2) { const z = B0[i], q = pt(b - z.e * b, z.o); E(c, q[0], q[1], 7, 5, mix(k, '#ffffff', 0.4)); } }); grain(c, 0.08);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
