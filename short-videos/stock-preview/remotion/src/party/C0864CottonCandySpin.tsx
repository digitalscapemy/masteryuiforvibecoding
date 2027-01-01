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
const mod = (a: number, b = 1) => ((a % b) + b) % b;
const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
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
const L = (c: C2, p: number[][], s: string | CanvasGradient, w: number, close = false, f?: string | CanvasGradient) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (w) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const at = (c: C2, x: number, y: number, rot: number, sx: number, sy: number, f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); c.scale(sx, sy); f(); c.restore(); };
const star = (x: number, y: number, R: number, r: number, n = 5, rot = -Math.PI / 2) => 'M' + Array.from({length: n * 2}, (_, i) => { const a = rot + (i * Math.PI) / n, q = i % 2 ? r : R; return `${(x + q * Math.cos(a)).toFixed(1)} ${(y + q * Math.sin(a)).toFixed(1)}`; }).join('L') + 'Z';
const full = (c: C2, f: string | CanvasGradient | CanvasPattern) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const shadow = (c: C2, x: number, y: number, rx: number, ry: number, a = 0.35, k = '#000000') => at(c, x, y, 0, 1, ry / rx, () => { c.fillStyle = rg(c, 0, 0, rx, `0 ${k} ${a},0.45 ${k} ${a * 0.62},1 ${k} 0`); c.fillRect(-rx, -rx, rx * 2, rx * 2); });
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

/** gula kapas berputar atas mesin; benang gula membelit */
const PF = (() => { const r = mulberry32(25); return arr(150, () => { const v = r(), a = r() * TAU; return {a, v, q: 0.55 + r() * 0.5, s: 46 + r() * 62, k: r()}; }); })(), SR = (() => { const r = mulberry32(91); return arr(260, () => ({a: r() * TAU, v: r(), l: 0.5 + r() * 1.3, q: 0.8 + r() * 0.32, k: r(), d: (r() - 0.5) * 0.14})); })();
export const C0864CottonCandySpin: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    full(c, lg(c, 0, 0, W, H, '0 #dff3fb,0.55 #fbe3ef,1 #f9cfe0')); soft(c, (o) => { const r = mulberry32(4); for (let i = 0; i < 26; i++) E(o, r() * W, r() * 900, 40 + r() * 90, 40 + r() * 90, al(['#ffffff', '#bfe6f7', '#ffc2da'][i % 3], 0.22 + 0.2 * wave(t, 1, r()))); }, 3, 6); const X = 1240, CY = 430, rad = (v: number) => 268 * Math.pow(Math.sin(Math.PI * clamp(0.07 + v * 0.88)), 0.62) * (1.04 - 0.3 * v), sp = TAU * t * 1;
    shadow(c, X, 1010, 620, 60, 0.28, '#a84a78'); P(c, `M${X - 520} 800C${X - 500} 930 ${X - 380} 1000 ${X - 260} 1010H${X + 260}C${X + 380} 1000 ${X + 500} 930 ${X + 520} 800Z`, lg(c, X - 520, 0, X + 520, 0, '0 #8fc8de,0.25 #f2fbff,0.55 #bfe2ee,1 #6fa8c4')); P(c, `M${X - 300} 1006H${X + 300}V1080H${X - 300}Z`, lg(c, X - 300, 0, X + 300, 0, '0 #ff8fb5,0.35 #ffd0e0,1 #e0658f')); E(c, X, 800, 520, 104, '#e6f5fa', '#8fc0d4', 6); E(c, X, 806, 470, 84, lg(c, 0, 720, 0, 890, '0 #7fb0c6,1 #cfe9f3'));
    for (let i = 0; i < 70; i++) { const s = SR[i], a = s.a - TAU * t * (2 + (i % 2)), q = 0.55 + 0.42 * mod(s.v + t * 2), z = Math.sin(a); c.strokeStyle = al(i % 3 ? '#ffb3cf' : '#ffffff', 0.55 * Math.sin(mod(s.v + t * 2) * Math.PI)); c.lineWidth = 2.6; c.beginPath(); c.ellipse(X, 806, 470 * q, 82 * q, 0, a, a + 0.9); c.stroke(); void z; } E(c, X, 800, 96, 24, '#b9c6d0'); c.fillStyle = lg(c, X - 90, 0, X + 90, 0, '0 #7a8894,0.3 #f0f5f8,0.6 #a8b4be,1 #5f6c78'); c.fillRect(X - 90, 756, 180, 44); E(c, X, 756, 90, 22, '#e6edf2', '#8a98a4', 3); for (let i = 0; i < 12; i++) { const a = (i * TAU) / 12 + TAU * t * 4; if (Math.sin(a) > 0) B(c, X + 88 * Math.cos(a) - 3, 770 + 18 * Math.sin(a), 6, 18, 2, '#4a5864'); }
    // benang gula ke atas
    for (let i = 70; i < 120; i++) { const s = SR[i], u = mod(s.v + t * 2), a = s.a + TAU * t * 2 + u * 3, r0 = lerp(430, 190, u), y = lerp(800, 640 - s.k * 260, u * u), x = X + r0 * Math.cos(a), o = Math.sin(u * Math.PI); c.strokeStyle = al('#ff9fc2', 0.7 * o); c.lineWidth = 2.4; c.beginPath(); for (let j = 0; j < 9; j++) { const w = a - j * 0.07, q = r0 + j * 7; c.lineTo(X + q * Math.cos(w), y + j * 9 + 40 * Math.sin(w)); } c.stroke(); void x; }
    P(c, `M${X - 11} 560L${X - 3} 790H${X + 3}L${X + 11} 560Z`, lg(c, X - 11, 0, X + 11, 0, '0 #d8b98a,0.5 #fff6e2,1 #b8925a')); const bl = PF.map((p) => { const a = p.a + sp, R = rad(p.v) * p.q; return {x: X + R * Math.cos(a), y: CY - 250 + p.v * 480, z: Math.sin(a), s: p.s * (0.9 + 0.1 * Math.sin(a)), k: p.k, v: p.v}; }).sort((a, b) => a.z - b.z);
    soft(c, (o) => bl.forEach((p) => { const k = mix(mix('#f28db4', '#ffd3e4', clamp(0.55 + p.z * 0.35 - (p.x - X) / 620 - p.v * 0.3)), '#bfe4ff', p.k > 0.8 ? 0.65 : 0); E(o, p.x, p.y, p.s, p.s * 0.82, rg(o, p.x, p.y, p.s, `0 ${k} 1,0.65 ${k} 0.9,1 ${k} 0`, p.x - p.s * 0.2, p.y - p.s * 0.25)); }), 0.8, 3); SR.forEach((s, i) => { const R = rad(s.v) * s.q * 1.05, a = s.a + sp, mid = Math.sin(a + s.l / 2); if (mid < -0.25) return; const k = i % 5 === 0 ? '#ffffff' : i % 7 === 0 ? '#a8dcff' : ['#ffdbe8', '#f27ba8', '#ffc0d6'][i % 3]; c.strokeStyle = al(k, 0.5 * clamp(mid + 0.3)); c.lineWidth = 2 + s.k * 2; c.beginPath(); for (let j = 0; j <= 10; j++) { const w = a + (s.l * j) / 10; c.lineTo(X + R * Math.cos(w), CY - 250 + s.v * 480 + 20 * Math.sin(w) + s.d * 260 * (j / 10)); } c.stroke(); });
    const r = mulberry32(8); for (let i = 0; i < 26; i++) { const u = mod(r() + t), x = X + (r() - 0.5) * 900, y = 820 - u * 700, a = Math.sin(u * Math.PI) * (0.5 + 0.5 * wave(t, 4, r())); P(c, star(x, y, 15 * a, 2.4, 4), '#ffffff'); } grain(c, 0.04);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
