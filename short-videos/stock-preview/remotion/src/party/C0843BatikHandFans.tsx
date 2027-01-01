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
const rgb = (h: string) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const al = (h: string, a: number) => { const p = rgb(h); return `rgba(${p[0]},${p[1]},${p[2]},${clamp(a).toFixed(3)})`; };
const stops = (g: CanvasGradient, s: string) => { s.split(',').forEach((q) => { const [o, k, a] = q.trim().split(' '); g.addColorStop(+o, a ? al(k, +a) : k); }); return g; };
const lg = (c: C2, x0: number, y0: number, x1: number, y1: number, s: string) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
const rg = (c: C2, x: number, y: number, r: number, s: string, fx = x, fy = y) => stops(c.createRadialGradient(fx, fy, 0, x, y, r), s);
/** Lukis laluan SVG. */
const P = (c: C2, d: string, f?: string | CanvasGradient | CanvasPattern | null, s?: string | CanvasGradient, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const E = (c: C2, x: number, y: number, rx: number, ry: number, f?: string | CanvasGradient | null, s?: string | CanvasGradient, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const B = (c: C2, x: number, y: number, w: number, h: number, r: number, f?: string | CanvasGradient | CanvasPattern | null, s?: string, lw = 2) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw; c.stroke(); } };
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

/** kipas tangan bermotif batik; kipas mengibas bergilir */
const CR = bake((c) => { full(c, '#16234f'); const r = mulberry32(12); for (let i = 0; i < 240; i++) { let x = r() * W, y = r() * H, a = r() * TAU; c.beginPath(); c.moveTo(x, y); for (let j = 0; j < 12; j++) { a += (r() - 0.5) * 0.9; x += Math.cos(a) * 34; y += Math.sin(a) * 34; c.lineTo(x, y); } c.strokeStyle = al('#6f86c9', 0.12 + r() * 0.2); c.lineWidth = 0.8 + r() * 1.6; c.stroke(); } for (let j = 0; j < 8; j++) for (let i = 0; i < 13; i++) { const x = i * 160 + (j % 2) * 80, y = j * 150; for (let p = 0; p < 4; p++) at(c, x, y, (p * TAU) / 4 + TAU / 8, 1, 1, () => { P(c, 'M0 -8C14 -26 14 -46 0 -60C-14 -46 -14 -26 0 -8Z', '#25387a', '#4b62ae', 2); }); E(c, x, y, 6, 6, '#c98a4a'); [[80, 0], [0, 75]].forEach(([a, b]) => E(c, x + a, y + b, 3, 3, '#8fa3dd')); } });
const PET = 'M0 0C-34 -18 -40 -62 0 -84C40 -62 34 -18 0 0Z'; const MOT = (k: string, k2: string, bg: string, n: number) => { let o: HTMLCanvasElement | null = null; return () => { if (o) return o; const q = 2; o = document.createElement('canvas'); o.width = o.height = 620 * q; const c = o.getContext('2d')!; c.scale(q, q); c.lineCap = c.lineJoin = 'round'; c.fillStyle = bg; c.fillRect(0, 0, 620, 620); const r = mulberry32(n); const fl = (x: number, y: number, s: number, a: number) => at(c, x, y, a, s, s, () => { for (let i = 0; i < 8; i++) at(c, 0, 0, (i * TAU) / 8, 1, 1, () => { P(c, PET, i % 2 ? k : k2, '#fdf3dc', 4); P(c, 'M0 -14V-62M0 -34L-12 -50M0 -34L12 -50', null, '#fdf3dc', 2.4); }); E(c, 0, 0, 17, 17, '#fdf3dc'); for (let i = 0; i < 7; i++) E(c, 9 * Math.cos(i), 9 * Math.sin(i), 2.4, 2.4, k); }); fl(310, 300, 1.55, 0); for (let i = 0; i < 9; i++) { const a = (i * TAU) / 9 + n, x = 310 + 212 * Math.cos(a), y = 300 + 212 * Math.sin(a); P(c, `M${310 + 120 * Math.cos(a - 0.3)} ${300 + 120 * Math.sin(a - 0.3)}Q${310 + 190 * Math.cos(a - 0.5)} ${300 + 190 * Math.sin(a - 0.5)} ${x} ${y}`, null, '#fdf3dc', 4); fl(x, y, 0.55, a); } for (let i = 0; i < 420; i++) { const x = r() * 620, y = r() * 620; E(c, x, y, 2.2, 2.2, '#fdf3dc99'); } return o; }; };
const FN = [[960, 560, 1.25, 0, MOT('#a8562a', '#d98b46', '#3a1f16', 1)], [420, 380, 0.95, 0.2, MOT('#2f4fae', '#7d9be8', '#f6e7c8', 2)], [1500, 380, 0.95, 0.4, MOT('#b8323e', '#ec8a6a', '#f6e7c8', 3)], [330, 900, 0.8, 0.6, MOT('#c98a2a', '#f2c86a', '#1e4a46', 4)], [1600, 900, 0.8, 0.8, MOT('#7a3f8a', '#c795d6', '#fbeedd', 5)]] as [number, number, number, number, () => HTMLCanvasElement][];
export const C0843BatikHandFans: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    CR(c); const BD = 'M0 40C-120 40 -230 -40 -230 -170C-230 -300 -120 -372 0 -372C120 -372 230 -300 230 -170C230 -40 120 40 0 40Z'; FN.slice().reverse().forEach(([x, y, s, ph, im]) => { const w = wave(t, 3, ph), a = w * 0.2, sq = 0.94 + 0.06 * Math.cos(TAU * (3 * t + ph)); soft(c, (o) => at(o, x + 24, y + 260 * s + 36, a, s, s, () => at(o, 0, -260, 0, sq, 1, () => P(o, BD, '#050a20'))), 5, 6, 'source-over', 0.5);
      at(c, x, y + 260 * s, a, s, s, () => { c.translate(0, -260); c.scale(sq, 1); B(c, -15, 20, 30, 250, 15, lg(c, -15, 0, 15, 0, '0 #7a4a22,0.4 #e0a868,1 #5f3616')); c.save(); c.clip(new Path2D(BD)); c.drawImage(im(), -310, -470, 620, 620); for (let i = -6; i < 7; i++) { c.strokeStyle = '#00000018'; c.lineWidth = 5; c.beginPath(); c.moveTo(0, 60); c.lineTo(i * 62, -400); c.stroke(); } c.fillStyle = lg(c, -230, -372, 230, 40, `0 #ffffff ${(0.16 + 0.12 * w).toFixed(3)},0.5 #ffffff 0,1 #000000 0.28`); c.fillRect(-240, -380, 480, 430); c.restore(); P(c, BD, null, '#7a4a22', 15); P(c, BD, null, '#e0a868', 6); B(c, -32, 10, 64, 54, 12, lg(c, -32, 0, 32, 0, '0 #7a4a22,0.4 #e9b67a,1 #5f3616')); E(c, 0, 246, 7, 7, '#16234f'); P(c, `M0 250Q${20 + 20 * w} 290 ${-10 - 40 * w} 330`, null, '#c8324a', 6); }); }); grain(c, 0.06); vig(c, 0.35, '#050a20');
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
