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
const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const arr = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const rgb = (h: string) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const al = (h: string, a: number) => { const p = rgb(h); return `rgba(${p[0]},${p[1]},${p[2]},${clamp(a).toFixed(3)})`; };
const stops = (g: CanvasGradient, s: string) => { s.split(',').forEach((q) => { const [o, k, a] = q.trim().split(' '); g.addColorStop(+o, a ? al(k, +a) : k); }); return g; };
const lg = (c: C2, x0: number, y0: number, x1: number, y1: number, s: string) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
const rg = (c: C2, x: number, y: number, r: number, s: string, fx = x, fy = y) => stops(c.createRadialGradient(fx, fy, 0, x, y, r), s);
/** Lukis laluan SVG. */
const P = (c: C2, d: string, f?: string | CanvasGradient | CanvasPattern | null, s?: string | CanvasGradient, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const E = (c: C2, x: number, y: number, rx: number, ry: number, f?: string | CanvasGradient | null, s?: string | CanvasGradient, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const B = (c: C2, x: number, y: number, w: number, h: number, r: number, f?: string | CanvasGradient | CanvasPattern | null, s?: string, lw = 2) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw; c.stroke(); } };
const L = (c: C2, p: number[][], s: string | CanvasGradient, w: number, close = false, f?: string | CanvasGradient) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (w) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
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

/** bola kristal khemah tilik; kabus berpusar, bintang muncul */
const MT = (() => { const r = mulberry32(47); return arr(90, () => ({a: r() * TAU, q: Math.pow(r(), 0.7), s: 60 + r() * 120, k: Math.floor(r() * 4), v: Math.floor(r() * 2) + 1, p: r()})); })();
export const C0898FortuneOrb: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    full(c, '#150a26'); const X = 960, Y = 480, R = 290; for (let i = 0; i < 22; i++) { const a = i * 88 - 10; P(c, `M960 -260L${a * 1.3 - 290} 1080H${a * 1.3 - 170}Z`, lg(c, 0, 0, 0, 900, i % 2 ? '0 #3a1650,1 #7a2450' : '0 #1a0d30,1 #3a1a4a')); } full(c, rg(c, X, Y, 1000, `0 #7a4fd0 ${(0.42 + 0.06 * wave(t, 2)).toFixed(3)},1 #0a0416 0.5`)); for (const s of [-1, 1]) { P(c, `M${X + s * 960} -20C${X + s * 640} 200 ${X + s * 700} 520 ${X + s * 800} 620C${X + s * 780} 800 ${X + s * 820} 960 ${X + s * 860} 1080H${X + s * 980}V-20Z`, lg(c, X + s * 660, 0, X + s * 960, 0, '0 #a82a5a,0.35 #5a1236,0.6 #8f2450,1 #2a0820')); P(c, `M${X + s * 690} 590Q${X + s * 830} 660 ${X + s * 960} 610`, null, '#e8b84a', 20); L(c, arr(5, (i) => [X + s * (770 + 9 * wave(t, 1, i * 0.1) * i * 0.2), 640 + i * 36]), '#e8b84a', 11); }
    P(c, 'M0 1080V880Q480 800 960 800T1920 880V1080Z', lg(c, 0, 800, 0, 1080, '0 #5a1f6a,0.3 #3a1250,1 #140620')); for (let i = 0; i < 15; i++) P(c, `M${i * 140 - 20} 1080Q${i * 140 + 20 + (i - 7) * -12} 940 ${960 + (i - 7) * 90} 812`, null, i % 2 ? '#8f3a9a33' : '#0a041644', 16); for (let i = 0; i < 33; i++) { const u = i / 32, x = u * W, y = 880 - 80 * 4 * u * (1 - u) * 1.0 + 4; P(c, star(x, y + 14, 12, 5, 4), '#e8b84a'); } const pl = 0.8 + 0.2 * wave(t, 2);
    soft(c, (o) => { E(o, X, 850, 430, 70, '#9a6bff'); E(o, X, Y, R + 90, R + 90, '#7a4fd0'); }, 8, 8, 'lighter', 0.55 * pl); P(c, `M${X - 190} 850C${X - 170} 790 ${X - 120} 770 ${X - 150} 720H${X + 150}C${X + 120} 770 ${X + 170} 790 ${X + 190} 850Q${X} 890 ${X - 190} 850Z`, lg(c, X - 190, 0, X + 190, 0, '0 #6a3f0c,0.3 #ffe49a,0.55 #c9882a,0.8 #ffd97a,1 #5a3208')); for (let i = 0; i < 7; i++) { const x = X - 132 + i * 44; E(c, x, 806 + Math.sin((i / 6) * Math.PI) * 14, 13, 13, rg(c, x - 4, 802, 15, '0 #ffc0e0,0.5 #c8285f,1 #4a0820'), '#ffe9a8', 3); }
    c.save(); c.beginPath(); c.arc(X, Y, R, 0, TAU); c.clip(); full(c, rg(c, X, Y, R, '0 #5a3fd0,0.6 #2a1a80,1 #120838')); soft(c, (o) => { MT.forEach((m) => { const a = m.a + TAU * t * m.v, sw = a + m.q * 2.6, q = m.q * R * 0.92, x = X + q * Math.cos(sw), y = Y + q * Math.sin(sw) * 0.86 + 20 * wave(t, 2, m.p); E(o, x, y, m.s, m.s * 0.6, rg(o, x, y, m.s, `0 ${['#c77dff', '#5fd0ff', '#ff7ac8', '#8f8bff'][m.k]} 0.42,1 ${['#c77dff', '#5fd0ff', '#ff7ac8', '#8f8bff'][m.k]} 0`)); }); }, 1, 5, 'lighter'); c.globalCompositeOperation = 'lighter'; E(c, X, Y, 170, 170, rg(c, X, Y, 170, `0 #ffffff ${(0.75 * pl).toFixed(3)},0.3 #ffd0ff 0.35,1 #c77dff 0`)); const r = mulberry32(8); for (let i = 0; i < 70; i++) { const a = r() * TAU + TAU * t * (1 + (i % 2)), q = Math.sqrt(r()) * R * 0.95, x = X + q * Math.cos(a), y = Y + q * 0.9 * Math.sin(a), g = 0.35 + 0.65 * (0.5 + 0.5 * wave(t, 4 + (i % 3), r())); P(c, star(x, y, (7 + r() * 13) * g, 1.6, 4), al('#ffffff', g)); } c.globalCompositeOperation = 'source-over'; c.restore();
    E(c, X, Y, R, R, rg(c, X, Y, R, '0 #ffffff 0,0.8 #ffffff 0.03,0.93 #c8b0ff 0.25,1 #ffffff 0.65'), '#e6d8ff', 3); P(c, `M${X - 226} ${Y - 60}C${X - 206} ${Y - 170} ${X - 120} ${Y - 226} ${X - 50} ${Y - 236}C${X - 130} ${Y - 190} ${X - 180} ${Y - 130} ${X - 226} ${Y - 60}Z`, '#ffffffaa'); E(c, X + 150, Y + 186, 54, 20, '#ffffff33', undefined, 0, -0.9); for (let i = 0; i < 5; i++) { const x = [170, 330, 1610, 1760, 480][i], h = [150, 110, 130, 90, 74][i], y = 1000 - (i === 4 ? 60 : 0), f = 1 + 0.1 * wave(t, 9, i * 0.3); B(c, x - 30, y - h, 60, h + 30, 9, lg(c, x - 30, 0, x + 30, 0, '0 #b89ad8,0.4 #f6ecff,1 #7a5aa0')); E(c, x, y - h, 30, 8, '#fff6e0'); E(c, x, y - h - 30, 90, 90, rg(c, x, y - h - 30, 90, '0 #ffc86a 0.5,1 #ffc86a 0')); P(c, `M${x} ${y - h - 4}C${x - 17} ${y - h - 22} ${x - 9} ${y - h - 44} ${x + 4 * wave(t, 6, i * 0.2)} ${y - h - 66 * f}C${x + 9} ${y - h - 44} ${x + 17} ${y - h - 22} ${x} ${y - h - 4}Z`, '#ffd97a'); } vig(c, 0.45, '#05020c'); grain(c, 0.05);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
