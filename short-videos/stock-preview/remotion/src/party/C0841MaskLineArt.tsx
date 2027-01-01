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
/** Smoothstep dari a ke b. */
const sm = (a: number, b: number, x: number) => { const u = clamp((x - a) / (b - a)); return u * u * (3 - 2 * u); };
const rgb = (h: string) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const al = (h: string, a: number) => { const p = rgb(h); return `rgba(${p[0]},${p[1]},${p[2]},${clamp(a).toFixed(3)})`; };
const stops = (g: CanvasGradient, s: string) => { s.split(',').forEach((q) => { const [o, k, a] = q.trim().split(' '); g.addColorStop(+o, a ? al(k, +a) : k); }); return g; };
const lg = (c: C2, x0: number, y0: number, x1: number, y1: number, s: string) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
const rg = (c: C2, x: number, y: number, r: number, s: string, fx = x, fy = y) => stops(c.createRadialGradient(fx, fy, 0, x, y, r), s);
/** Lukis laluan SVG. */
const P = (c: C2, d: string, f?: string | CanvasGradient | CanvasPattern | null, s?: string | CanvasGradient, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const E = (c: C2, x: number, y: number, rx: number, ry: number, f?: string | CanvasGradient | null, s?: string | CanvasGradient, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const star = (x: number, y: number, R: number, r: number, n = 5, rot = -Math.PI / 2) => 'M' + Array.from({length: n * 2}, (_, i) => { const a = rot + (i * Math.PI) / n, q = i % 2 ? r : R; return `${(x + q * Math.cos(a)).toFixed(1)} ${(y + q * Math.sin(a)).toFixed(1)}`; }).join('L') + 'Z';
const full = (c: C2, f: string | CanvasGradient | CanvasPattern) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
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

/** topeng masquerade satu garisan; garisan melukis diri */
const D1 = 'M120 690C220 560 260 600 330 520C300 380 200 330 210 230C220 150 330 190 400 290C450 360 480 420 520 470C560 420 590 360 640 290C710 190 820 150 830 230C840 330 740 380 710 520C860 500 910 590 850 660C790 730 640 700 570 620C550 596 490 596 470 620C400 700 250 730 190 660C130 590 180 500 330 520C380 530 420 560 440 590C400 620 320 620 290 580C310 545 380 540 440 590C470 560 570 560 600 590C660 540 730 545 750 580C720 620 640 620 600 590C620 560 660 530 710 520C760 440 900 420 960 330C1000 270 960 220 920 250C880 280 920 330 980 320C1060 300 1120 200 1220 220', LEN = 5600;
const D2 = 'M520 620C500 760 640 780 700 830C790 900 900 820 1000 860C1040 880 1100 900 1160 880C1210 800 1320 790 1380 850C1420 800 1520 780 1560 850C1590 910 1520 980 1440 950C1410 940 1390 920 1370 920C1350 920 1330 950 1290 970C1200 1000 1130 950 1160 880';
export const C0841MaskLineArt: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    full(c, '#0b0b0e'); full(c, rg(c, 620, 500, 900, '0 #2b2214 0.8,1 #0b0b0e 0')); const r = mulberry32(3); for (let i = 0; i < 46; i++) { const x = r() * W, y = r() * H, a = 0.15 + 0.5 * pulse(t, r(), 0.08); E(c, x, y, 1.8, 1.8, al('#e9c877', a)); }
    const u = mod(t + 0.52), inn = sm(0, 0.5, u), out = sm(0.68, 1, u), g = lg(c, 100, 200, 1300, 900, '0 #fff0be,0.35 #d9a441,0.7 #ffe9a6,1 #b07a22'); const ln = (d: string, L0: number, o: C2, w: number, k: string | CanvasGradient) => { o.save(); o.setLineDash([Math.max(0.001, (inn - out) * L0), L0 * 2]); o.lineDashOffset = -out * L0; if (inn - out > 0.001) P(o, d, null, k, w); o.restore(); };
    c.save(); c.translate(70, 30 + 10 * wave(t, 1)); soft(c, (o) => { ln(D1, LEN, o, 20, '#e0a840'); }, 7, 4, 'lighter', 0.55); ln(D1, LEN, c, 7, g); c.globalAlpha = 0.0; ln(D2, 3000, c, 5, g); c.restore();
    const p = document.createElementNS('http://www.w3.org/2000/svg', 'path'); p.setAttribute('d', D1); const TL = p.getTotalLength(), hd = inn < 1 ? inn * LEN : out * LEN; if (hd < TL && hd > 1) { const q = p.getPointAtLength(hd), x = q.x + 70, y = q.y + 30 + 10 * wave(t, 1); c.globalCompositeOperation = 'lighter'; E(c, x, y, 70, 70, rg(c, x, y, 70, '0 #fff0be 0.9,0.25 #e0a840 0.45,1 #e0a840 0')); c.globalCompositeOperation = 'source-over'; P(c, star(x, y, 40, 4, 4, t * TAU), '#fffbe8'); for (let i = 0; i < 16; i++) { const v = mod(i / 16 + t * 8), a = i * 2.4; E(c, x + Math.cos(a) * v * 90, y + Math.sin(a) * v * 70 + v * v * 60, 3.2 * (1 - v), 3.2 * (1 - v), '#ffe9a6'); } } grain(c, 0.05);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
