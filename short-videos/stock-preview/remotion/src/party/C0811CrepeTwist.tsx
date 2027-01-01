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
const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const rgb = (h: string) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const mix = (a: string, b: string, u: number) => { const p = rgb(a), q = rgb(b), v = clamp(u); return '#' + p.map((x, i) => Math.round(x + (q[i] - x) * v).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => { const p = rgb(h); return `rgba(${p[0]},${p[1]},${p[2]},${clamp(a).toFixed(3)})`; };
const stops = (g: CanvasGradient, s: string) => { s.split(',').forEach((q) => { const [o, k, a] = q.trim().split(' '); g.addColorStop(+o, a ? al(k, +a) : k); }); return g; };
const lg = (c: C2, x0: number, y0: number, x1: number, y1: number, s: string) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
const rg = (c: C2, x: number, y: number, r: number, s: string, fx = x, fy = y) => stops(c.createRadialGradient(fx, fy, 0, x, y, r), s);
const E = (c: C2, x: number, y: number, rx: number, ry: number, f?: string | CanvasGradient | null, s?: string | CanvasGradient, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const L = (c: C2, p: number[][], s: string | CanvasGradient, w: number, close = false, f?: string | CanvasGradient) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (w) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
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

/** pita krep berpintal merentang bingkai; pintalan helix bergerak sepanjang pita */
const RB = [[-80, 120, 2000, 330, 150, '#e63946', 46, 5, 0], [-80, 470, 2000, 90, 190, '#ffc933', 52, 5, 0.3], [-80, 300, 2000, 560, 90, '#2f86eb', 42, 6, 0.6]] as [number, number, number, number, number, string, number, number, number][];
const BK = bake((c) => { full(c, lg(c, 0, 0, 0, H, '0 #5b2b3a,0.5 #a4553f,1 #e8a765')); soft(c, (o) => { const r = mulberry32(12); o.fillStyle = '#3d1f33'; o.fillRect(0, 0, 420, 620); o.fillStyle = '#ffdf9a'; o.fillRect(60, 90, 300, 440); o.fillStyle = '#7b3b35'; o.fillRect(200, 90, 18, 440); o.fillRect(1480, 250, 360, 460); o.fillStyle = '#f5d3a2'; o.fillRect(1510, 280, 300, 400); for (let i = 0; i < 9; i++) E(o, 480 + i * 130, 700 + r() * 60, 60, 74, ['#e63946', '#ffc933', '#2f86eb', '#fff'][i % 4]); o.fillStyle = '#6b2f2a'; o.fillRect(0, 860, W, 220); }, 9, 6); });
export const C0811CrepeTwist: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    BK(c); soft(c, (o) => { const r = mulberry32(31); for (let i = 0; i < 46; i++) { const x = r() * W, y = r() * 640, s = 14 + r() * 36; E(o, x, y, s, s, al(['#ffe3a3', '#ffb36b', '#fff4dc'][i % 3], 0.14 + 0.34 * (0.5 + 0.5 * wave(t, 1 + (i % 3), r())))); } }, 1.5, 5, 'lighter');
    RB.forEach(([x0, y0, x1, y1, sag, k, w, tw, ph]) => { const n = 220, at2 = (u: number) => { const s = sag + 14 * wave(t, 1, ph), x = lerp(x0, x1, u), y = lerp(y0, y1, u) + s * 4 * u * (1 - u), a = TAU * (u * tw + ph) + TAU * t * 2; return {x, y, c: Math.cos(a), s: Math.sin(a)}; };
      soft(c, (o) => { o.strokeStyle = '#1a0812'; o.lineWidth = w * 1.1; o.beginPath(); for (let i = 0; i <= 40; i++) { const q = at2(i / 40); o.lineTo(q.x + 26, q.y + 60); } o.stroke(); }, 6, 8, 'source-over', 0.28);
      for (let i = 0; i < n; i++) { const p = at2(i / n), q = at2((i + 1.25) / n), h = w * 0.5, lit = 0.5 + 0.5 * p.s, e = (1 - Math.abs(p.c)) * 0.5, kk = mix(mix(k, '#1a0812', 0.42), mix(k, '#ffffff', 0.35), lit * 0.75 + e * 0.3), cr = i % 2 ? 0.05 : 0; c.lineCap = 'butt';
        L(c, [[p.x + p.s * 5, p.y - h * p.c], [q.x + q.s * 5, q.y - h * q.c], [q.x - q.s * 5, q.y + h * q.c], [p.x - p.s * 5, p.y + h * p.c]], mix(kk, '#000000', cr), 1, true, mix(kk, '#000000', cr)); }
      for (const s of [-1, 1]) { c.beginPath(); for (let i = 0; i <= n; i++) { const p = at2(i / n); c.lineTo(p.x + s * p.s * 5, p.y - s * (w * 0.5 + (i % 2) * 2.4) * p.c); } c.strokeStyle = al('#ffffff', 0.35); c.lineWidth = 2; c.stroke(); } });
    vig(c, 0.4, '#1a0812'); grain(c, 0.05);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
