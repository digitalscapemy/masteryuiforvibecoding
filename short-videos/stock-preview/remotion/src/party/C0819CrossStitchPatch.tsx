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
/** Smoothstep dari a ke b. */
const sm = (a: number, b: number, x: number) => { const u = clamp((x - a) / (b - a)); return u * u * (3 - 2 * u); };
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
const full = (c: C2, f: string | CanvasGradient | CanvasPattern) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const vig = (c: C2, a: number, k = '#000000', x = W / 2, y = H / 2) => full(c, rg(c, x, y, 1250, `0.4 ${k} 0,1 ${k} ${a}`));
/** Lukis f pada resolusi rendah + kabur, kemudian besarkan: glow / bayang / fokus lembut yang murah. */
const soft = (c: C2, f: (o: C2) => void, blur = 3, q = 4, op: GlobalCompositeOperation = 'source-over', a = 1) => {
  const o = document.createElement('canvas'); o.width = W / q; o.height = H / q; const x = o.getContext('2d', {willReadFrequently: true})!; x.scale(1 / q, 1 / q); x.lineCap = x.lineJoin = 'round'; f(x);
  c.save(); c.globalCompositeOperation = op; c.globalAlpha = a; c.imageSmoothingQuality = 'high';
  if (blur) { const b = document.createElement('canvas'); b.width = o.width; b.height = o.height; const y = b.getContext('2d', {willReadFrequently: true})!; y.filter = `blur(${blur}px)`; y.drawImage(o, 0, 0); c.drawImage(b, 0, 0, W, H); } else c.drawImage(o, 0, 0, W, H);
  c.restore();
};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const bake = (f: (c: C2) => void) => { let o: HTMLCanvasElement | null = null; return (c: C2, x = 0, y = 0) => { if (!o) { const q = Math.min(2, window.devicePixelRatio); o = document.createElement('canvas'); o.width = W * q; o.height = H * q; const g = o.getContext('2d', {willReadFrequently: true})!; g.scale(q, q); g.lineCap = g.lineJoin = 'round'; f(g); } c.drawImage(o, x, y, W, H); }; };
/** Tekstur bintik halus yang pegun. */
const grain = (() => { let o: HTMLCanvasElement | null = null; return (c: C2, a: number, s = 1) => { if (!o) { o = document.createElement('canvas'); o.width = o.height = 256; const g = o.getContext('2d')!, d = g.createImageData(256, 256), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; const p = c.createPattern(o, 'repeat')!; c.scale(s, s); c.fillStyle = p; c.fillRect(0, 0, W / s, H / s); c.restore(); }; })();
const rx = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0], p[1] * k - p[2] * s, p[1] * s + p[2] * k]; };
const ry = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0] * k + p[2] * s, p[1], -p[0] * s + p[2] * k]; };

/** corak rama-rama pesta dijahit silang dalam gelung kayu; petak jahitan muncul baris demi baris, jarum bergerak */
const MP = ['..1.............', '...1............', '....1...222.....', '....1.2233322...', '.....122334332..', '.....1.23344332.', '......12334554332'.slice(0, 16), '......1233455432', '......1223445432', '......1122344322', '......112223322.', '......11..222...', '......1122233...', '......1223443...', '......1223443...', '.......122333...', '.......11222....', '........122.....', '.........2......'];
const KK = ['', '#3a2a24', '#c8283c', '#ef6a4a', '#f7c04a', '#2f8f6b'], CELLS = (() => { const o: [number, number, number][] = []; MP.forEach((r, y) => [...r].forEach((q, x) => { if (q !== '.') { o.push([x + 0, y, +q]); o.push([-x + 11, y, +q]); } })); for (let i = -9; i < 30; i++) { if (Math.abs(((i + 90) % 4) - 1.5) < 1) { o.push([i, 23, 5]); o.push([i, -5, 5]); } if ((i + 90) % 4 === 0) { o.push([i, 24, 2]); o.push([i, -6, 2]); } } return [...new Map(o.map((q) => [`${q[0]},${q[1]}`, q])).values()].filter((q) => Math.hypot(q[0] - 5.5, q[1] - 9) < 17.5).sort((a, b) => a[1] - b[1] || (a[1] % 2 ? b[0] - a[0] : a[0] - b[0])); })();
const LIN = bake((c) => { full(c, '#8c6a4a'); const r = mulberry32(3); for (let i = 0; i < 12; i++) { const y = i * 92; c.fillStyle = mix('#7d5a3c', '#a27c58', r()); c.fillRect(0, y, W, 90); for (let j = 0; j < 9; j++) P(c, `M0 ${y + r() * 88}C600 ${y + r() * 88} 1200 ${y + r() * 88} 1920 ${y + r() * 88}`, null, '#5a3c2422', 3); } soft(c, (o) => E(o, 710, 580, 480, 480, '#1e0f06'), 7, 5, 'source-over', 0.5); c.save(); c.beginPath(); c.arc(680, 540, 458, 0, TAU); c.clip(); full(c, '#efe5d2'); c.lineWidth = 3.4; for (let i = 0; i < 240; i++) { c.strokeStyle = i % 2 ? '#ffffff88' : '#cdbd9e88'; c.beginPath(); c.moveTo(i * 5 + 200, 60); c.lineTo(i * 5 + 200, 1020); c.stroke(); c.beginPath(); c.moveTo(200, i * 5 + 60); c.lineTo(1160, i * 5 + 60); c.stroke(); } c.restore(); });
export const C0819CrossStitchPatch: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    LIN(c); const X = 680 - 5.5 * 23, Y = 540 - 9 * 23, S = 23, n = CELLS.length, v = mod(t + 0.8), p = n * (sm(0, 1, clamp(v / 0.8)) * 0.3 + 0.7 * clamp(v / 0.8)) * (1 - sm(0.88, 0.99, v));
    const back = v > 0.86; CELLS.forEach(([x, y, k], i) => { const a = clamp(p - i); if (!a) return; const q = X + x * S, w = Y + y * S, h = S * 0.43; for (const s of [1, -1]) { const g = s > 0 ? clamp(a * 2) : clamp(a * 2 - 1); if (!g) continue; const p0 = [q - h, w - h * s], p1 = [q - h + 2 * h * g, w - h * s + 2 * h * s * g]; L(c, [[p0[0] + 1.5, p0[1] + 2.5], [p1[0] + 1.5, p1[1] + 2.5]], '#4a301844', 9); L(c, [p0, p1], mix(KK[k], '#2a1010', 0.2), 8.4); L(c, [p0, p1], KK[k], 6); L(c, [[p0[0] + 1, p0[1] - 1.5], [p1[0] - 1, p1[1] - 1.5]], mix(KK[k], '#ffffff', 0.35), 1.8); } });
    c.lineWidth = 34; c.strokeStyle = lg(c, 220, 80, 1140, 1000, '0 #e8bd82,0.5 #b98448,1 #8a5a2b'); c.beginPath(); c.arc(680, 540, 472, 0, TAU); c.stroke(); c.lineWidth = 4; c.strokeStyle = '#fbe0b4'; c.beginPath(); c.arc(680, 540, 484, 3.3, 5.3); c.stroke(); c.strokeStyle = '#6a421c'; c.beginPath(); c.arc(680, 540, 455, 0, TAU); c.stroke(); B(c, 644, 30, 72, 30, 8, '#d9b04a', '#7a5614', 3); B(c, 668, 12, 24, 66, 6, '#f2d37a', '#7a5614', 3);
    const ci = CELLS[Math.min(n - 1, Math.floor(p))], stab = Math.abs(Math.sin(p * Math.PI)), nx = X + ci[0] * S + 12, ny = Y + ci[1] * S - 12 - stab * 26, kk = KK[ci[2]], lx = nx, ly = ny; if (!back || p > 0.01) { P(c, `M${X + ci[0] * S} ${Y + ci[1] * S}C${lx + 60} ${ly + 90} ${lx + 250} ${ly + 30} ${lx + 128} ${ly - 118}`, null, kk, 4.5); at(c, lx, ly, -0.72, 1, 1, () => { P(c, 'M0 0L168 -7Q184 0 168 7Z', lg(c, 0, -7, 0, 7, '0 #ffffff,0.5 #b7bfc6,1 #77818a')); E(c, 160, 0, 9, 2.4, '#4a5056'); }); }
    [['#c8283c', 1420, 850], ['#2f8f6b', 1580, 930], ['#f7c04a', 1740, 850]].forEach(([k, x, y]) => at(c, +x, +y, 0.3, 1, 1, () => { B(c, -66, -34, 150, 90, 26, '#1e0f0644'); B(c, -76, -46, 150, 88, 26, k as string); for (let i = 0; i < 9; i++) P(c, `M-66 ${-36 + i * 9}Q0 ${-44 + i * 10} 66 ${-36 + i * 9}`, null, i % 2 ? '#ffffff33' : '#00000022', 3); B(c, -30, -50, 54, 96, 6, '#f3ead8'); B(c, -30, -14, 54, 8, 0, k as string); }));
    grain(c, 0.05); vig(c, 0.3, '#1e0f06');
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
