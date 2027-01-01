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
const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const arr = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const rgb = (h: string) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const mix = (a: string, b: string, u: number) => { const p = rgb(a), q = rgb(b), v = clamp(u); return '#' + p.map((x, i) => Math.round(x + (q[i] - x) * v).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => { const p = rgb(h); return `rgba(${p[0]},${p[1]},${p[2]},${clamp(a).toFixed(3)})`; };
const stops = (g: CanvasGradient, s: string) => { s.split(',').forEach((q) => { const [o, k, a] = q.trim().split(' '); g.addColorStop(+o, a ? al(k, +a) : k); }); return g; };
const lg = (c: C2, x0: number, y0: number, x1: number, y1: number, s: string) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
const rg = (c: C2, x: number, y: number, r: number, s: string, fx = x, fy = y) => stops(c.createRadialGradient(fx, fy, 0, x, y, r), s);
/** Lukis laluan SVG. */
const P = (c: C2, d: string, f?: string | CanvasGradient | CanvasPattern | null, s?: string | CanvasGradient, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const E = (c: C2, x: number, y: number, rx: number, ry: number, f?: string | CanvasGradient | null, s?: string | CanvasGradient, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const B = (c: C2, x: number, y: number, w: number, h: number, r: number, f?: string | CanvasGradient | CanvasPattern | null, s?: string, lw = 2) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw; c.stroke(); } };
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

/** jumbai kerajang gergasi tergantung; helai berpusar dan memantul cahaya */
const S = (() => { const r = mulberry32(21); return arr(420, (i) => ({a: r() * TAU, r: Math.sqrt(r()), l: 0.86 + r() * 0.16, g: r(), w: 6 + r() * 9})); })();
export const C0809FoilTasselSpin: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    full(c, lg(c, 0, 0, W, H, '0 #0a1738,0.6 #122a5c,1 #060e24')); soft(c, (o) => { const r = mulberry32(5); for (let i = 0; i < 34; i++) { const x = r() * W, y = r() * H, a = 0.12 + 0.2 * pulse(t, r(), 0.12); E(o, x, y, 26 + r() * 50, 26 + r() * 50, al(i % 3 ? '#f2b544' : '#6fa3ff', a)); } }, 2, 6);
    const X = 1290 + 26 * wave(t, 1), top = 250, sw = wave(t, 1, 0.1);
    P(c, `M1290 -20Q${X} 60 ${X} 130`, null, '#a87418', 12); P(c, `M1290 -20Q${X} 60 ${X} 130`, null, '#ffe39a', 4);
    const spin = TAU * t * 2 + 0.9 * wave(t, 1), tw = 0.7 * wave(t, 1, 0.3);
    S.map((s) => { const a = s.a + spin, a2 = a + tw; return {s, z: Math.cos(a), x0: Math.sin(a) * 74 * s.r, x1: Math.sin(a) * (150 + 50 * s.r), x2: Math.sin(a2) * (290 * (0.5 + 0.5 * s.r) + 20 * wave(t, 3, s.g)) - 60 * sw, a: a2}; }).sort((p, q) => p.z - q.z).forEach(({s, z, x0, x1, x2, a}) => { const gl = Math.pow(Math.max(0, Math.cos(a * 3 + s.g * 9)), 8), k = mix(mix('#5a3606', '#e8ab35', clamp(0.45 + z * 0.4 + (s.g - 0.5) * 0.4)), '#fffbe0', gl * 0.95); c.lineCap = 'butt'; P(c, `M${X + x0} ${top}C${X + x1} ${top + 150} ${X + x2 * 0.9 - 20 * sw} ${top + 460} ${X + x2} ${top + 720 * s.l}`, null, k, s.w * (0.8 + 0.3 * z)); });
    const cap = lg(c, X - 100, 0, X + 100, 0, '0 #6b430c,0.25 #ffe9a8,0.45 #c98d2a,0.68 #fff6d0,1 #6b430c'); P(c, `M${X - 46} 150C${X - 100} 180 ${X - 96} 240 ${X - 92} 276L${X + 92} 276C${X + 96} 240 ${X + 100} 180 ${X + 46} 150Z`, cap); [170, 262].forEach((y, i) => B(c, X - (i ? 98 : 64), y, i ? 196 : 128, 24, 12, cap, '#5a3608', 2)); E(c, X, 134, 40, 40, rg(c, X, 134, 42, '0 #fff6d0,0.4 #e0a53a,1 #6b430c', X - 14, 120));
    for (let i = 0; i < 16; i++) { const r = mulberry32(i + 60), x = X - 260 + r() * 520, y = 320 + r() * 600, a = pulse(t, r(), 0.03); if (a > 0.03) P(c, star(x, y, 46 * a, 5 * a, 4), al('#fff8dc', a)); }
    vig(c, 0.45, '#020614'); grain(c, 0.04);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
