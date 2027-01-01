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

/** pinata kaktus berumbai tergantung; berayun, gula-gula tercicir */
const BD = 'M-92 330C-112 200 -112 60 -106 -130C-104 -270 104 -270 106 -130C112 60 112 200 92 330Z', AL = 'M-90 150C-210 160 -262 110 -262 20V-40C-262 -96 -178 -96 -178 -40V10C-178 50 -150 62 -92 56Z', AR = 'M90 90C200 100 256 54 256 -30V-90C256 -146 172 -146 172 -90V-44C172 -6 150 4 92 0Z';
const WL = bake((c) => { full(c, lg(c, 0, 0, W, H, '0 #f4b26a,0.55 #e58f52,1 #c76a3e')); const r = mulberry32(8); soft(c, (o) => { for (let i = 0; i < 90; i++) E(o, r() * W, r() * H, 60 + r() * 160, 30 + r() * 60, al(i % 2 ? '#ffd9a0' : '#a84e2c', 0.1 + r() * 0.1)); }, 8, 6); B(c, 90, 420, 330, 800, 165, '#8a3f2a'); B(c, 112, 444, 286, 800, 143, '#1f7f86'); for (let i = 0; i < 4; i++) c.fillRect(0, 0, 0, 0); c.strokeStyle = '#14626a'; c.lineWidth = 6; c.beginPath(); c.moveTo(255, 450); c.lineTo(255, 1080); c.stroke(); [620, 820].forEach((y) => c.strokeRect(150, y, 76, 150)); [620, 820].forEach((y) => c.strokeRect(284, y, 76, 150)); E(c, 236, 800, 9, 9, '#f2c14e'); c.fillStyle = '#a8522f'; c.fillRect(0, 1000, W, 80); for (let i = 0; i < 13; i++) { c.strokeStyle = '#8a3f2466'; c.lineWidth = 4; c.strokeRect(i * 160 - 40, 1000, 160, 80); } });
const fringe = (c: C2, d: string, y0: number, y1: number, t: number, ph: number, pal: string[]) => { c.save(); c.clip(new Path2D(d)); let n = 0; for (let y = y1; y > y0 - 40; y -= 22) { const k = pal[mod(n++, pal.length)], l = lg(c, -270, 0, 270, 0, `0 ${mix(k, '#0a2a1a', 0.35)},0.35 ${mix(k, '#ffffff', 0.18)},1 ${mix(k, '#0a2a1a', 0.4)}`); c.fillStyle = l; c.beginPath(); for (let x = -280; x < 280; x += 11) { const s = 4 * Math.sin(TAU * (t * 2 + x / 260 + y / 340 + ph)) + 2 * Math.sin(x * 1.7 + y), h = 33 + 5 * Math.sin(x * 3.1 + y * 0.7); c.moveTo(x, y - 14); c.lineTo(x + 10, y - 14); c.lineTo(x + 9 + s, y + h - 14); c.lineTo(x + 1 + s, y + h - 14); } c.fill(); c.fillStyle = '#0a2a1a22'; c.fillRect(-280, y - 14, 560, 3); } c.restore(); };
export const C0851CactusPinata: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    WL(c); const px = 1270, a = 0.15 * wave(t, 2) + 0.03 * wave(t, 5, 0.2), L0 = 300, sc = 1.12; soft(c, (o) => { o.translate(150, 90); o.translate(px, -60); o.rotate(a); o.strokeStyle = '#6a2a18'; o.lineWidth = 8; L(o, [[0, 0], [0, L0]], '#6a2a18', 8); o.translate(0, L0 + 290); o.scale(sc, sc); [BD, AL, AR].forEach((d) => P(o, d, '#6a2a18')); }, 5, 5, 'source-over', 0.42);
    const K = ['#ff5f8f', '#ffc93a', '#3fb0e8', '#fff3dc', '#8f5fd8'], r = mulberry32(21); const candy = (x: number, y: number, rot: number, k: string, s: number) => at(c, x, y, rot, s, s, () => { P(c, 'M-22 0L-48 -18L-44 0L-48 18Z', mix(k, '#ffffff', 0.3)); P(c, 'M22 0L48 -18L44 0L48 18Z', mix(k, '#ffffff', 0.3)); E(c, 0, 0, 25, 19, rg(c, 0, 0, 27, `0 ${mix(k, '#ffffff', 0.5)},0.6 ${k},1 ${mix(k, '#3a1020', 0.3)}`, -8, -8)); P(c, 'M-12 -15Q0 0 -12 15M8 -17Q20 0 8 17', null, '#ffffffaa', 4); });
    at(c, px, -60, a, 1, 1, () => { P(c, `M0 0V${L0 + 34}`, null, '#8a5a2a', 11); P(c, `M0 0V${L0 + 34}`, null, '#e0b070', 4); c.translate(0, L0 + 290); c.scale(sc, sc); const G = ['#3fae5a', '#57c96e', '#2f9a4c']; fringe(c, AL, -110, 170, t, 0, G); fringe(c, AR, -160, 120, t, 0.3, G); fringe(c, BD, -240, 300, t, 0.1, G); [[0, -236, 1.15], [-220, -84, 0.72], [214, -134, 0.72]].forEach(([x, y, s]) => at(c, x, y, 0.1 * wave(t, 2, 0.2), s, s, () => { for (let i = 0; i < 9; i++) at(c, 0, 0, (i - 4) * 0.36, 1, 1, () => P(c, 'M0 6C-24 -14 -22 -58 0 -72C22 -58 24 -14 0 6Z', i % 2 ? '#ff5f8f' : '#ff8fb2', '#c2336444', 2)); E(c, 0, -2, 18, 14, '#ffc93a'); })); B(c, -104, 262, 208, 66, 12, lg(c, -104, 0, 104, 0, '0 #c9346a,0.35 #ff8fb2,1 #b02a5a')); for (let i = 0; i < 6; i++) P(c, `M${-88 + i * 35} 312l17 -34l17 34Z`, '#ffc93a'); });
    for (let i = 0; i < 9; i++) { const q = r(), v = r(), u = mod(t * 2 + q) / 0.62; if (u > 1) continue; const x = px + (v - 0.5) * 160 + (v - 0.5) * 300 * u, y = 740 + u * u * 300; c.globalAlpha = 1 - sm(0.9, 1, u); candy(x, y, v * 6 + u * 7, K[i % 5], 0.75 * sm(0, 0.12, u)); c.globalAlpha = 1; } const r2 = mulberry32(5); for (let i = 0; i < 15; i++) { const x = 960 + r2() * 640, y = 1022 + r2() * 40; shadow(c, x + 6, y + 15, 44, 9, 0.4, '#4a1a0c'); candy(x, y, r2() * 6, K[i % 5], 0.66 + r2() * 0.2); } full(c, lg(c, 0, 0, W, H, '0 #fff0c0 0.3,0.5 #fff0c0 0,1 #5a1a2a 0.22')); grain(c, 0.07);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
