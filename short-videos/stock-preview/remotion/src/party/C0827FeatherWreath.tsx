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
const mod = (a: number, b = 1) => ((a % b) + b) % b;
const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const arr = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const rgb = (h: string) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const mix = (a: string, b: string, u: number) => { const p = rgb(a), q = rgb(b), v = clamp(u); return '#' + p.map((x, i) => Math.round(x + (q[i] - x) * v).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => { const p = rgb(h); return `rgba(${p[0]},${p[1]},${p[2]},${clamp(a).toFixed(3)})`; };
const stops = (g: CanvasGradient, s: string) => { s.split(',').forEach((q) => { const [o, k, a] = q.trim().split(' '); g.addColorStop(+o, a ? al(k, +a) : k); }); return g; };
const lg = (c: C2, x0: number, y0: number, x1: number, y1: number, s: string) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
const rg = (c: C2, x: number, y: number, r: number, s: string, fx = x, fy = y) => stops(c.createRadialGradient(fx, fy, 0, x, y, r), s);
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
/** Tekstur bintik halus yang pegun. */
const grain = (() => { let o: HTMLCanvasElement | null = null; return (c: C2, a: number, s = 1) => { if (!o) { o = document.createElement('canvas'); o.width = o.height = 256; const g = o.getContext('2d')!, d = g.createImageData(256, 256), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; const p = c.createPattern(o, 'repeat')!; c.scale(s, s); c.fillStyle = p; c.fillRect(0, 0, W / s, H / s); c.restore(); }; })();

/** lingkaran bulu halus berputar; bulu bergetar ditiup */
const FS = (() => { const r = mulberry32(61); return arr(330, (i) => ({a: (i / 330) * TAU * 3 + r() * 0.1, l: 120 + r() * 120, d: (r() - 0.5) * 2.5, o: 330 + (r() - 0.5) * 70, k: r(), p: Math.floor(r() * 3) + 1, h: r()})).sort((a, b) => a.h - b.h); })();
export const C0827FeatherWreath: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    full(c, '#0b0509'); for (let i = 0; i < 16; i++) { c.fillStyle = lg(c, i * 130 - 60, 0, i * 130 + 70, 0, '0 #000000 0.6,0.5 #3a1024 0.55,1 #000000 0.6'); c.fillRect(i * 130 - 60, 0, 131, H); } full(c, rg(c, 960, 480, 820, `0 #7a1f4a ${(0.5 + 0.08 * wave(t, 1)).toFixed(3)},1 #0b0509 0`)); soft(c, (o) => { o.strokeStyle = '#000000'; o.lineWidth = 230; o.beginPath(); o.arc(978, 580, 360, 0, TAU); o.stroke(); }, 9, 8, 'source-over', 0.6);
    FS.forEach((f) => { const a = f.a, g = wave(t, 2, a / TAU * 2) * 0.16 + wave(t, 4, f.k) * 0.05, x = 960 + f.o * Math.cos(a) * 1.0, y = 540 + f.o * Math.sin(a), dir = a + f.d * 0.75 + g, L0 = f.l, k0 = mix('#4a0628', '#ff5aa8', f.h * 0.75 + f.k * 0.3 - 0.05), lit = clamp(0.4 - Math.sin(a) * 0.45 - Math.cos(a) * 0.15 + (f.k - 0.5) * 0.7), k = mix(mix(k0, '#2a0418', 0.35), mix(k0, '#ffd0e6', 0.35), lit), n = 17, cu = (f.k - 0.5) * 60; c.lineCap = 'round';
      const cs = Math.cos(dir), sn = Math.sin(dir); c.strokeStyle = al(k, 0.8); c.lineWidth = 3.4; c.beginPath(); for (let i = 0; i < n; i++) { const u = i / (n - 1), px = u * L0, py = cu * u * u, w = (34 * Math.sin(Math.PI * (0.18 + u * 0.8)) + 5) * (1 + 0.18 * wave(t, 4, u + f.k)); for (const s of [-1, 1]) { const ex = px + w * 0.75, ey = py + s * w; c.moveTo(x + px * cs - py * sn, y + px * sn + py * cs); c.quadraticCurveTo(x + (px + w * 0.15) * cs - (py + s * w * 0.6) * sn, y + (px + w * 0.15) * sn + (py + s * w * 0.6) * cs, x + ex * cs - ey * sn, y + ex * sn + ey * cs); } } c.stroke(); c.strokeStyle = al(mix(k, '#ffffff', 0.4), 0.7); c.lineWidth = 2; c.beginPath(); c.moveTo(x, y); c.lineTo(x + L0 * cs - cu * sn, y + L0 * sn + cu * cs); c.stroke(); });
    const r = mulberry32(5); for (let i = 0; i < 26; i++) { const u = mod(r() + t), x = r() * W + 60 * wave(t, 1, r()), y = u * 1160 - 40, a = Math.sin(u * Math.PI), q = r() * 6; at(c, x, y, q + wave(t, 2, r()) * 0.8, a * 0.6, a * 0.6, () => { c.strokeStyle = al('#ff7ab8', 0.55); c.lineWidth = 3; c.beginPath(); for (let j = 0; j < 9; j++) { c.moveTo(j * 7, 0); c.lineTo(j * 7 + 9, 13); c.moveTo(j * 7, 0); c.lineTo(j * 7 + 9, -13); } c.stroke(); }); }
    grain(c, 0.05); vig(c, 0.5);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
