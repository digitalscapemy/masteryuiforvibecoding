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
const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const arr = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const rgb = (h: string) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const mix = (a: string, b: string, u: number) => { const p = rgb(a), q = rgb(b), v = clamp(u); return '#' + p.map((x, i) => Math.round(x + (q[i] - x) * v).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => { const p = rgb(h); return `rgba(${p[0]},${p[1]},${p[2]},${clamp(a).toFixed(3)})`; };
/** Lukis laluan SVG. */
const P = (c: C2, d: string, f?: string | CanvasGradient | CanvasPattern | null, s?: string | CanvasGradient, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const E = (c: C2, x: number, y: number, rx: number, ry: number, f?: string | CanvasGradient | null, s?: string | CanvasGradient, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const at = (c: C2, x: number, y: number, rot: number, sx: number, sy: number, f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); c.scale(sx, sy); f(); c.restore(); };
const full = (c: C2, f: string | CanvasGradient | CanvasPattern) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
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

/** topi lebar berbunga untuk parti taman; tepi beralun, kelopak gugur */
const wash = (c: C2, d: string, k: string, a: number, sd: number) => { const r = mulberry32(sd); for (let i = 0; i < 5; i++) at(c, (r() - 0.5) * 12, (r() - 0.5) * 12, (r() - 0.5) * 0.012, 1, 1, () => P(c, d, al(k, a / 3))); P(c, d, null, al(mix(k, '#402030', 0.3), a * 0.5), 2.5); };
const rose = (c: C2, x: number, y: number, R: number, k: string, rot: number, sd: number) => at(c, x, y, rot, R / 100, R / 100, () => { for (let l = 0; l < 4; l++) { const n = [7, 6, 5, 3][l], q = [70, 50, 32, 14][l]; for (let i = 0; i < n; i++) { const a = (i * TAU) / n + l * 0.7; wash(c, `M${Math.cos(a - 0.6) * q * 0.5} ${Math.sin(a - 0.6) * q * 0.5}C${Math.cos(a - 0.7) * q * 1.5} ${Math.sin(a - 0.7) * q * 1.5} ${Math.cos(a + 0.7) * q * 1.5} ${Math.sin(a + 0.7) * q * 1.5} ${Math.cos(a + 0.6) * q * 0.5} ${Math.sin(a + 0.6) * q * 0.5}Z`, mix(k, '#8a1f3f', l * 0.16), 0.62, sd + l * 9 + i); } } });
const PAPER = bake((c) => { full(c, '#fbf6ec'); const r = mulberry32(51); soft(c, (o) => { [['#f3c6cf', 420, 520, 480], ['#cfe0c6', 980, 760, 420], ['#f7e0b8', 900, 260, 360], ['#d9e6ee', 260, 220, 300]].forEach(([k, x, y, R]) => { for (let i = 0; i < 6; i++) E(o, +x + (r() - 0.5) * 220, +y + (r() - 0.5) * 180, +R * (0.5 + r() * 0.5), +R * (0.35 + r() * 0.35), al(k as string, 0.28)); }); }, 9, 6); for (let i = 0; i < 90; i++) E(c, r() * W, r() * H, 1 + r() * 7, 1 + r() * 7, al(['#e58a9c', '#9fbf95', '#e8c070'][i % 3], 0.12 + r() * 0.18)); });
export const C0825AscotHat: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    PAPER(c); const f = (p: number) => wave(t, 1, p), br = (k: number, s: number) => { const n = 72, o: number[][] = []; for (let i = 0; i < n; i++) { const a = (i * TAU) / n, w = 1 + 0.05 * Math.sin(3 * a + TAU * t) + 0.035 * Math.sin(5 * a - TAU * t * 2); o.push([700 + Math.cos(a) * 520 * w * s, 640 + Math.sin(a) * 196 * w * s + k + 26 * Math.sin(2 * a + TAU * t)]); } return 'M' + o.map((p) => p.map((q) => q.toFixed(1)).join(' ')).join('L') + 'Z'; };
    soft(c, (o) => P(o, br(70, 0.96), '#8a7a90'), 7, 6, 'source-over', 0.3); wash(c, br(0, 1), '#f1d3b6', 1.0, 3); wash(c, br(6, 0.9), '#e6b992', 0.42, 8); for (let i = 1; i < 6; i++) P(c, br(2, 1 - i * 0.09), null, al('#b07a52', 0.25), 2.5);
    P(c, 'M436 610C430 400 520 300 700 300C880 300 970 400 964 610C900 690 500 690 436 610Z', '#fbf0de'); wash(c, 'M436 610C430 400 520 300 700 300C880 300 970 400 964 610C900 690 500 690 436 610Z', '#eec6a2', 1.0, 21); wash(c, 'M760 306C900 320 966 420 962 606C920 660 840 672 790 674C860 560 850 400 760 306Z', '#c98f66', 0.55, 25); for (let i = 0; i < 6; i++) P(c, `M${446 + i * 3} ${560 - i * 44}Q700 ${640 - i * 50} ${956 - i * 3} ${560 - i * 44}`, null, al('#b07a52', 0.22), 2.5);
    const rb = (s: number, l: number, p: number) => { const a = arr(24, (i) => { const u = i / 23; return [950 + u * l, 590 + s * u * 90 + Math.sin(TAU * (u * 1.3 - t * 2 + p)) * 46 * u]; }); return 'M' + a.map((q) => q.join(' ')).join('L') + 'L' + [...a].reverse().map((q, i) => `${q[0] - (i ? 0 : 40)} ${q[1] + 52 - (i === 23 ? 10 : 0)}`).join('L') + 'Z'; }; wash(c, rb(1.1, 420, 0), '#7ea07c', 0.95, 31); wash(c, rb(0.1, 340, 0.3), '#94b58f', 0.95, 35); wash(c, 'M434 560Q700 690 966 560L964 618Q700 760 436 618Z', '#86a983', 1.1, 41);
    [[480, 560, -0.9], [560, 500, -1.5], [820, 690, 0.9], [420, 660, -2.4], [700, 560, -0.3], [870, 600, 0.2]].forEach(([x, y, a], i) => at(c, x, y, a + f(i * 0.17) * 0.09, 1, 1, () => { wash(c, 'M0 0C40 -40 60 -110 0 -170C-60 -110 -40 -40 0 0Z', i % 2 ? '#7ea07c' : '#a9c29b', 0.95, 50 + i); P(c, 'M0 0L0 -150', null, al('#4f6f4c', 0.5), 2.5); }));
    rose(c, 560, 640, 170, '#e9899c', f(0) * 0.06, 60); rose(c, 745, 676, 140, '#f6c3b4', f(0.3) * 0.07, 80); rose(c, 420, 580, 112, '#f8dcc0', f(0.6) * 0.07, 100); rose(c, 890, 640, 104, '#d9627e', f(0.8) * 0.07, 120);
    const r = mulberry32(77); for (let i = 0; i < 16; i++) { const u = mod(r() + t), x = 760 + u * 1100 + r() * 100, y = 380 + r() * 420 + 90 * Math.sin(TAU * (u * 1.5 + r())) + u * 160, a = Math.sin(u * Math.PI), q = r(); at(c, x, y, TAU * (u * 2 + q), 0.5 * a, 0.5 * a * (0.5 + 0.5 * Math.cos(TAU * (u * 3 + q))), () => wash(c, 'M0 0C50 -20 60 -70 0 -90C-60 -70 -50 -20 0 0Z', i % 2 ? '#e9899c' : '#f6c3b4', 0.95, 200 + i)); }
    grain(c, 0.09);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
