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
const rgb = (h: string) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const mix = (a: string, b: string, u: number) => { const p = rgb(a), q = rgb(b), v = clamp(u); return '#' + p.map((x, i) => Math.round(x + (q[i] - x) * v).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => { const p = rgb(h); return `rgba(${p[0]},${p[1]},${p[2]},${clamp(a).toFixed(3)})`; };
const stops = (g: CanvasGradient, s: string) => { s.split(',').forEach((q) => { const [o, k, a] = q.trim().split(' '); g.addColorStop(+o, a ? al(k, +a) : k); }); return g; };
const lg = (c: C2, x0: number, y0: number, x1: number, y1: number, s: string) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
const rg = (c: C2, x: number, y: number, r: number, s: string, fx = x, fy = y) => stops(c.createRadialGradient(fx, fy, 0, x, y, r), s);
/** Lukis laluan SVG. */
const P = (c: C2, d: string, f?: string | CanvasGradient | CanvasPattern | null, s?: string | CanvasGradient, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const E = (c: C2, x: number, y: number, rx: number, ry: number, f?: string | CanvasGradient | null, s?: string | CanvasGradient, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const at = (c: C2, x: number, y: number, rot: number, sx: number, sy: number, f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); c.scale(sx, sy); f(); c.restore(); };
const full = (c: C2, f: string | CanvasGradient | CanvasPattern) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const shadow = (c: C2, x: number, y: number, rx: number, ry: number, a = 0.35, k = '#000000') => at(c, x, y, 0, 1, ry / rx, () => { c.fillStyle = rg(c, 0, 0, rx, `0 ${k} ${a},0.45 ${k} ${a * 0.62},1 ${k} 0`); c.fillRect(-rx, -rx, rx * 2, rx * 2); });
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

/** kalungan daun eucalyptus dan ara atas meja; daun beralun ditiup, cahaya bergerak */
const LN = bake((c) => { full(c, '#efe6d8'); const r = mulberry32(2); for (let i = 0; i < 960; i++) { c.fillStyle = al(i % 2 ? '#ffffff' : '#c9b89c', 0.1 + r() * 0.22); c.fillRect(i * 2, 0, 1.1, H); if (i < 540) { c.fillStyle = al(i % 2 ? '#ffffff' : '#c9b89c', 0.1 + r() * 0.22); c.fillRect(0, i * 2, W, 1.1); } } });
const LV = (() => { const r = mulberry32(37), o: {u: number; d: number; a: number; s: number; k: string; p: number; t: number}[] = []; for (let i = 0; i < 230; i++) { const d = r() * 2 - 1; o.push({u: r(), d, a: r() * TAU, s: 0.55 + r() * 0.75, k: ['#7f9f8c', '#98b5a2', '#6a8a7c', '#b3c8b6', '#5b7a70'][Math.floor(r() * 5)], p: r(), t: r()}); } return o; })();
const ax = (u: number) => [u * 2200 - 140, 360 + 90 * Math.sin(u * TAU * 1.1 + 0.4)];
export const C0836EucalyptusRunner: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    LN(c); soft(c, (o) => { LV.forEach((l) => { const [x, y] = ax(l.u); E(o, x + 22, y + l.d * 120 + 30, 60 * l.s, 44 * l.s, '#3a3020'); }); }, 5, 6, 'source-over', 0.4);
    c.strokeStyle = '#7a6248'; c.lineWidth = 9; for (let q = 0; q < 3; q++) { c.beginPath(); for (let i = 0; i <= 80; i++) { const p = ax(i / 80); c.lineTo(p[0], p[1] + 34 * Math.sin(i * 0.3 + q * 2)); } c.stroke(); }
    const leaf = (l: typeof LV[0]) => { const [x, y] = ax(l.u), g = wave(t, 2, l.p * 0.3 - l.u) * 0.14 + wave(t, 1, l.p) * 0.05, a = (l.d > 0 ? 0.5 : -0.5) * 2.2 + (l.t - 0.5) * 1.5 + g, X = x, Y = y + l.d * 40; at(c, X, Y, a + (l.d > 0 ? 0 : 0), l.s, l.s * (0.92 + g * 0.5), () => { const k = l.k; if (l.t > 0.42) { P(c, 'M0 0L50 0', null, '#8a9a7a', 4); E(c, 96, 0, 54, 46, lg(c, 46, -46, 130, 46, `0 ${mix(k, '#ffffff', 0.35)},0.5 ${k},1 ${mix(k, '#1a2f28', 0.3)}`)); P(c, 'M46 0H142M70 0L94 -28M70 0L94 28M96 0L118 -22M96 0L118 22', null, '#e6f0e455', 2.5); } else { P(c, 'M0 0C50 -40 130 -34 190 6C130 28 50 30 0 0Z', lg(c, 0, -30, 0, 30, `0 ${mix(k, '#ffffff', 0.3)},0.5 ${k},0.52 ${mix(k, '#1a2f28', 0.2)},1 ${k}`)); P(c, 'M0 0Q90 -12 186 6', null, '#e6f0e466', 3); } }); };
    LV.slice(0, 150).forEach(leaf); [[330, 400], [820, 300], [1290, 440], [1700, 330]].forEach(([x, y], i) => { shadow(c, x + 16, y + 22, 84, 74, 0.5, '#2a1a20'); if (i % 2) { E(c, x, y, 62, 62, rg(c, x, y, 66, '0 #b18ac0,0.5 #6b3f7a,1 #2f1738', x - 20, y - 22)); for (let j = 0; j < 9; j++) { const a = (j * TAU) / 9; P(c, `M${x + 12 * Math.cos(a)} ${y + 12 * Math.sin(a)}Q${x + 38 * Math.cos(a + 0.1)} ${y + 38 * Math.sin(a + 0.1)} ${x + 58 * Math.cos(a)} ${y + 58 * Math.sin(a)}`, null, '#d9b8e444', 3); } E(c, x, y, 12, 12, '#8fa37a'); } else { E(c, x, y, 64, 64, rg(c, x, y, 66, '0 #f7ecd8,0.7 #e6d3b0,1 #b89c72', x - 16, y - 18)); E(c, x, y, 50, 50, '#fff8e6'); const fl = 1 + 0.1 * wave(t, 7, i * 0.3) + 0.07 * wave(t, 11, 0.2); soft(c, (o) => E(o, x, y, 190 * fl, 190 * fl, rg(o, x, y, 190 * fl, '0 #ffb640 0.8,1 #ffb640 0')), 0, 8); E(c, x, y, 19 * fl, 19 * fl, rg(c, x, y, 20, '0 #ffffff,0.5 #ffd76a,1 #f08a2a')); } });
    LV.slice(150).forEach(leaf); [[560, 470], [590, 430], [625, 480], [1060, 300], [1095, 340], [1520, 440], [1555, 400], [1560, 460]].forEach(([x, y]) => { E(c, x + 7, y + 10, 20, 20, '#2a1a2044'); E(c, x, y, 20, 20, rg(c, x, y, 21, '0 #ffe0e6,0.4 #c2506a,1 #6a1a34', x - 7, y - 8)); });
    soft(c, (o) => { const g = 60 * wave(t, 1); o.fillStyle = '#2a2436'; for (let i = 0; i < 6; i++) { const x = -260 + i * 420 + g; o.beginPath(); o.moveTo(x, 0); o.lineTo(x + 110, 0); o.lineTo(x + 570, H); o.lineTo(x + 460, H); o.fill(); } for (let i = 0; i < 26; i++) { const r = i * 1.7; E(o, mod(i * 311, W) + g * 1.5 + 20 * wave(t, 2, i * 0.13), mod(i * 197, H), 60 + 30 * Math.sin(r), 26, '#2a2436'); } }, 7, 8, 'source-over', 0.2); full(c, lg(c, 0, 0, W, H, '0 #fff0c9 0.28,0.5 #fff0c9 0,1 #3a2a4a 0.16')); grain(c, 0.05);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
