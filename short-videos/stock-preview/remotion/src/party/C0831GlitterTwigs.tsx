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
const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const rgb = (h: string) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const mix = (a: string, b: string, u: number) => { const p = rgb(a), q = rgb(b), v = clamp(u); return '#' + p.map((x, i) => Math.round(x + (q[i] - x) * v).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => { const p = rgb(h); return `rgba(${p[0]},${p[1]},${p[2]},${clamp(a).toFixed(3)})`; };
const stops = (g: CanvasGradient, s: string) => { s.split(',').forEach((q) => { const [o, k, a] = q.trim().split(' '); g.addColorStop(+o, a ? al(k, +a) : k); }); return g; };
const lg = (c: C2, x0: number, y0: number, x1: number, y1: number, s: string) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
const rg = (c: C2, x: number, y: number, r: number, s: string, fx = x, fy = y) => stops(c.createRadialGradient(fx, fy, 0, x, y, r), s);
/** Lukis laluan SVG. */
const P = (c: C2, d: string, f?: string | CanvasGradient | CanvasPattern | null, s?: string | CanvasGradient, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const E = (c: C2, x: number, y: number, rx: number, ry: number, f?: string | CanvasGradient | null, s?: string | CanvasGradient, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const L = (c: C2, p: number[][], s: string | CanvasGradient, w: number, close = false, f?: string | CanvasGradient) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (w) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const at = (c: C2, x: number, y: number, rot: number, sx: number, sy: number, f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); c.scale(sx, sy); f(); c.restore(); };
const star = (x: number, y: number, R: number, r: number, n = 5, rot = -Math.PI / 2) => 'M' + Array.from({length: n * 2}, (_, i) => { const a = rot + (i * Math.PI) / n, q = i % 2 ? r : R; return `${(x + q * Math.cos(a)).toFixed(1)} ${(y + q * Math.sin(a)).toFixed(1)}`; }).join('L') + 'Z';
const full = (c: C2, f: string | CanvasGradient | CanvasPattern) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const vig = (c: C2, a: number, k = '#000000', x = W / 2, y = H / 2) => full(c, rg(c, x, y, 1250, `0.4 ${k} 0,1 ${k} ${a}`));
/** Lukis f pada resolusi rendah + kabur, kemudian besarkan: glow / bayang / fokus lembut yang murah. */
const soft = (c: C2, f: (o: C2) => void, blur = 3, q = 4, op: GlobalCompositeOperation = 'source-over', a = 1) => {
  const o = document.createElement('canvas'); o.width = W / q; o.height = H / q; const x = o.getContext('2d', {willReadFrequently: true})!; x.scale(1 / q, 1 / q); x.lineCap = x.lineJoin = 'round'; f(x);
  c.save(); c.globalCompositeOperation = op; c.globalAlpha = a; c.imageSmoothingQuality = 'high';
  if (blur) { const b = document.createElement('canvas'); b.width = o.width; b.height = o.height; const y = b.getContext('2d', {willReadFrequently: true})!; y.filter = `blur(${blur}px)`; y.drawImage(o, 0, 0); c.drawImage(b, 0, 0, W, H); } else c.drawImage(o, 0, 0, W, H);
  c.restore();
};
/** Tekstur bintik halus yang pegun. */
const grain = (() => { let o: HTMLCanvasElement | null = null; return (c: C2, a: number, s = 1) => { if (!o) { o = document.createElement('canvas'); o.width = o.height = 256; const g = o.getContext('2d')!, d = g.createImageData(256, 256), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; const p = c.createPattern(o, 'repeat')!; c.scale(s, s); c.fillStyle = p; c.fillRect(0, 0, W / s, H / s); c.restore(); }; })();
const rx = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0], p[1] * k - p[2] * s, p[1] * s + p[2] * k]; };
const ry = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0] * k + p[2] * s, p[1], -p[0] * s + p[2] * k]; };

/** ranting perak berkerlip dalam pasu kaca; ranting bergoyang, kristal berkilau */
type Tw = {x: number; y: number; a: number; l: number; w: number; d: number; p: number; c: number}; const TW: Tw[] = (() => { const o: Tw[] = [], r = mulberry32(77); const go = (p: number, a: number, l: number, w: number, d: number) => { const i = o.length; o.push({x: 0, y: 0, a, l, w, d, p, c: r()}); if (d > 5) return; const n = d < 1 ? 2 : r() > 0.35 ? 2 : 1; for (let k = 0; k < n; k++) go(i, a + (k ? 1 : -1) * (0.16 + r() * 0.36) + (r() - 0.5) * 0.1, l * (0.72 + r() * 0.16), w * 0.68, d + 1); if (d > 0 && r() > 0.5) go(i, a + (r() - 0.5) * 1.5, l * 0.5, w * 0.5, d + 2); }; for (let i = 0; i < 7; i++) go(-1, -Math.PI / 2 + (i - 3) * 0.15, 190 + r() * 60, 9, 0); return o; })();
export const C0831GlitterTwigs: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    full(c, lg(c, 0, 0, W, H, '0 #050b1e,0.6 #0f2450,1 #0a1534')); soft(c, (o) => { const r = mulberry32(15); for (let i = 0; i < 60; i++) { const x = r() * W, y = r() * H, q = 18 + r() * 62, a = 0.1 + 0.3 * (0.5 + 0.5 * wave(t, 1 + (i % 2), r())); E(o, x, y, q, q, al(['#7fb8ff', '#cfe6ff', '#ffd9a0', '#5f86e0'][i % 4], a)); } }, 1.6, 5, 'lighter');
    c.fillStyle = lg(c, 0, 890, 0, H, '0 #1c3566,1 #050b1e'); c.fillRect(0, 890, W, 190); soft(c, (o) => { E(o, 1330, 905, 330, 26, '#9fcaff66'); E(o, 1330, 1000, 120, 90, '#9fcaff33'); }, 5, 6, 'lighter');
    const pos = TW.map(() => [0, 0, 0]), pt: number[][] = []; TW.forEach((b, i) => { const q = b.p < 0 ? [1330 + (i % 5) * 7 - 14, 860, 0] : pos[b.p], a = b.a + q[2] * 0.6 + 0.012 * (b.d + 1) * wave(t, 1, b.c * 0.2) + 0.006 * b.d * wave(t, 3, b.c), x = q[0] + Math.cos(a) * b.l, y = q[1] + Math.sin(a) * b.l; pos[i] = [x, y, a - b.a]; L(c, [[q[0], q[1]], [x, y]], '#3c4b70', b.w + 2); L(c, [[q[0] - b.w * 0.2, q[1]], [x - b.w * 0.2, y]], mix('#8fa4cc', '#eef5ff', b.c), b.w); const m = Math.floor(b.l / 9); for (let j = 0; j < m; j++) { const u = j / m, g = pulse(t * 1, mod(b.c * 7 + j * 0.37), 0.05), s = 1.6 + 5 * g; E(c, lerp(q[0], x, u) + Math.sin(j * 7) * b.w * 0.5, lerp(q[1], y, u) + Math.cos(j * 5) * b.w * 0.4, s, s, al('#ffffff', 0.5 + 0.5 * g)); } if (b.d > 3) pt.push([x, y, b.c, b.d]); });
    pt.forEach(([x, y, k], i) => { const sw = wave(t, 2, k) * 0.12, l = 20 + k * 26, ex = x + Math.sin(sw) * l, ey = y + l; L(c, [[x, y], [ex, ey]], '#cfe0ff88', 1.4); const s = 7 + k * 8; at(c, ex, ey, sw, s / 10, s / 10, () => { P(c, 'M0 -10L9 2L0 20L-9 2Z', lg(c, -9, -8, 9, 16, '0 #ffffff,0.45 #a9ccff,0.55 #5f8fe0,1 #e6f2ff')); P(c, 'M0 -10L0 20M-9 2L9 2', null, '#ffffff99', 0.8); }); const g = pulse(t, mod(k * 5 + i * 0.13), 0.035); if (g > 0.08) P(c, star(ex, ey, 54 * g, 4 * g, 4), al('#ffffff', g)); });
    const V = 'M1232 640C1250 720 1216 800 1222 900Q1224 930 1260 932H1400Q1436 930 1438 900C1444 800 1410 720 1428 640Z'; P(c, V, lg(c, 1220, 0, 1440, 0, '0 #cfe6ff 0.5,0.12 #ffffff 0.1,0.5 #6f9ae0 0.16,0.85 #ffffff 0.1,1 #cfe6ff 0.55'), '#e6f2ffcc', 4); P(c, 'M1230 780Q1330 800 1430 780L1438 900Q1436 926 1400 926H1260Q1224 926 1222 900Z', '#7fb0ff3a'); P(c, 'M1256 670C1266 740 1244 810 1248 890', null, '#ffffffaa', 9); E(c, 1330, 640, 98, 15, null, '#e6f2ffcc', 4); vig(c, 0.45, '#020614', 1200, 520); grain(c, 0.045);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
