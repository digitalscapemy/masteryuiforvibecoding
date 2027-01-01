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
const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const rgb = (h: string) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const mix = (a: string, b: string, u: number) => { const p = rgb(a), q = rgb(b), v = clamp(u); return '#' + p.map((x, i) => Math.round(x + (q[i] - x) * v).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => { const p = rgb(h); return `rgba(${p[0]},${p[1]},${p[2]},${clamp(a).toFixed(3)})`; };
/** Lukis laluan SVG. */
const P = (c: C2, d: string, f?: string | CanvasGradient | CanvasPattern | null, s?: string | CanvasGradient, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const E = (c: C2, x: number, y: number, rx: number, ry: number, f?: string | CanvasGradient | null, s?: string | CanvasGradient, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const L = (c: C2, p: number[][], s: string | CanvasGradient, w: number, close = false, f?: string | CanvasGradient) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (w) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const at = (c: C2, x: number, y: number, rot: number, sx: number, sy: number, f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); c.scale(sx, sy); f(); c.restore(); };
const full = (c: C2, f: string | CanvasGradient | CanvasPattern) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const bake = (f: (c: C2) => void) => { let o: HTMLCanvasElement | null = null; return (c: C2, x = 0, y = 0) => { if (!o) { const q = Math.min(2, window.devicePixelRatio); o = document.createElement('canvas'); o.width = W * q; o.height = H * q; const g = o.getContext('2d', {willReadFrequently: true})!; g.scale(q, q); g.lineCap = g.lineJoin = 'round'; f(g); } c.drawImage(o, x, y, W, H); }; };
/** Tekstur bintik halus yang pegun. */
const grain = (() => { let o: HTMLCanvasElement | null = null; return (c: C2, a: number, s = 1) => { if (!o) { o = document.createElement('canvas'); o.width = o.height = 256; const g = o.getContext('2d')!, d = g.createImageData(256, 256), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; const p = c.createPattern(o, 'repeat')!; c.scale(s, s); c.fillStyle = p; c.fillRect(0, 0, W / s, H / s); c.restore(); }; })();
const rx = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0], p[1] * k - p[2] * s, p[1] * s + p[2] * k]; };
const ry = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0] * k + p[2] * s, p[1], -p[0] * s + p[2] * k]; };

/** renda zigzag dan butang dalam barisan; jalur meluncur berlawanan */
const FB = bake((c) => { full(c, '#f6ecd8'); for (let y = 0; y < H; y += 4) { c.fillStyle = y % 8 ? '#e9dcc0' : '#fffaf0'; c.globalAlpha = 0.5; c.fillRect(0, y, W, 2); } for (let x = 0; x < W; x += 4) { c.fillStyle = x % 8 ? '#e2d4b6' : '#fffaf0'; c.fillRect(x, 0, 1.6, H); } c.globalAlpha = 1; const r = mulberry32(3); for (let i = 0; i < 400; i++) L(c, [[r() * W, r() * H], [r() * W, r() * H]].map((p, j, q) => (j ? [q[0][0] + 20 + r() * 30, q[0][1] + (r() - 0.5) * 6] : p)), '#d2c09a55', 2); });
export const C0969RickrackTrims: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    FB(c); const zig = (y: number, k: string, w: number, A: number, P0: number, sh: number) => { const n = Math.ceil(W / P0) + 3, o = mod(sh) * P0, d = (dy: number) => { let s = `M${o - P0 * 2} ${y + dy}`; for (let i = 0; i < n * 2; i++) { const x = o - P0 * 2 + i * (P0 / 2); s += `C${x + P0 * 0.18} ${y + dy + (i % 2 ? A : -A)} ${x + P0 * 0.32} ${y + dy + (i % 2 ? A : -A)} ${x + P0 / 2} ${y + dy}`; } return s; }; P(c, d(9), null, '#5a3a2a33', w + 2); P(c, d(0), null, mix(k, '#3a1a2a', 0.22), w); P(c, d(-2), null, k, w - 6); P(c, d(-w * 0.2), null, al('#ffffff', 0.35), 3); P(c, d(w * 0.16), null, al('#3a1a2a', 0.2), 3); c.setLineDash([9, 11]); c.lineCap = 'butt'; P(c, d(0), null, al('#ffffff', 0.8), 3); c.setLineDash([]); c.lineCap = 'round'; }, st = (y: number, k: string, sh: number) => { for (let i = -2; i < 51; i++) { const x = i * 40 + mod(sh) * 40; L(c, [[x + 1, y + 3], [x + 23, y + 3]], '#5a3a2a33', 6); L(c, [[x, y], [x + 22, y]], k, 6); } }, btn = (y: number, sh: number, ks: string[]) => { const S0 = 120, per = S0 * ks.length; for (let i = -ks.length; i < 17 + ks.length; i++) { const x = i * S0 + mod(sh) * per, k = ks[mod(i, ks.length)]; if (x < -80 || x > W + 80) continue; E(c, x + 4, y + 9, 41, 41, '#5a3a2a44'); at(c, x, y, mod(i, ks.length) * 0.9, 1, 1, () => { E(c, 0, 0, 40, 40, mix(k, '#2a1020', 0.2)); E(c, 0, -2, 38, 38, k); E(c, 0, 0, 28, 28, mix(k, '#2a1020', 0.14)); E(c, 0, 1, 26, 26, mix(k, '#ffffff', 0.1)); for (const a of [-1, 1]) for (const b of [-1, 1]) E(c, a * 8, b * 8, 4.4, 4.4, mix(k, '#1a0a1a', 0.6)); L(c, [[-8, -8], [8, 8]], '#fff6e0', 4); L(c, [[8, -8], [-8, 8]], '#fff6e0', 4); }); c.beginPath(); c.arc(x, y - 1, 33, 3.6, 4.9); c.strokeStyle = '#ffffff99'; c.lineWidth = 5; c.stroke(); } }, lace = (y: number, sh: number) => { const P0 = 80; c.fillStyle = '#5a3a2a22'; c.fillRect(0, y - 30, W, 44); c.fillStyle = '#ffffff'; c.fillRect(0, y - 36, W, 40); for (let i = -1; i < 26; i++) { const x = i * P0 + mod(sh) * P0; E(c, x + 3, y + 10, 41, 40, '#5a3a2a22'); E(c, x, y + 4, 41, 40, '#ffffff'); } for (let i = -1; i < 26; i++) { const x = i * P0 + mod(sh) * P0; for (let q = 0; q < 5; q++) { const a = (q / 4) * Math.PI; E(c, x + 27 * Math.cos(a), y + 8 + 25 * Math.sin(a), 5, 5, '#e0cfae'); } E(c, x, y + 8, 9, 9, '#e0cfae'); E(c, x + P0 / 2, y - 16, 7, 9, '#e0cfae'); E(c, x, y - 16, 5, 6, '#e0cfae'); } L(c, [[0, y - 32], [W, y - 32]], '#d9c49a', 2.5); }; zig(62, '#d9303f', 30, 46, 120, t * 3); st(134, '#2f5fb0', -t * 4); btn(206, t, ['#2f5fb0', '#fff6e4', '#d9303f', '#8fb8e0']); st(278, '#d9303f', -t * 4); zig(350, '#2f5fb0', 24, 40, 96, -t * 4); zig(350, '#fff6e4', 14, 40, 96, -t * 4 + 0.5); lace(466, t * 4); zig(590, '#d9303f', 34, 54, 160, -t * 2); btn(706, -t, ['#d9303f', '#8fb8e0', '#fff6e4', '#2f5fb0']); st(780, '#2f5fb0', t * 4); zig(848, '#8fb8e0', 26, 40, 120, t * 3); lace(950, -t * 4); zig(1046, '#2f5fb0', 28, 42, 120, t * 3); grain(c, 0.07);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
