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
const L = (c: C2, p: number[][], s: string | CanvasGradient, w: number, close = false, f?: string | CanvasGradient) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (w) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const at = (c: C2, x: number, y: number, rot: number, sx: number, sy: number, f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); c.scale(sx, sy); f(); c.restore(); };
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
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const bake = (f: (c: C2) => void) => { let o: HTMLCanvasElement | null = null; return (c: C2, x = 0, y = 0) => { if (!o) { const q = Math.min(2, window.devicePixelRatio); o = document.createElement('canvas'); o.width = W * q; o.height = H * q; const g = o.getContext('2d', {willReadFrequently: true})!; g.scale(q, q); g.lineCap = g.lineJoin = 'round'; f(g); } c.drawImage(o, x, y, W, H); }; };
/** Tekstur bintik halus yang pegun. */
const grain = (() => { let o: HTMLCanvasElement | null = null; return (c: C2, a: number, s = 1) => { if (!o) { o = document.createElement('canvas'); o.width = o.height = 256; const g = o.getContext('2d')!, d = g.createImageData(256, 256), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; const p = c.createPattern(o, 'repeat')!; c.scale(s, s); c.fillStyle = p; c.fillRect(0, 0, W / s, H / s); c.restore(); }; })();
const rx = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0], p[1] * k - p[2] * s, p[1] * s + p[2] * k]; };
const ry = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0] * k + p[2] * s, p[1], -p[0] * s + p[2] * k]; };

/** gondola roda ria naik melepasi pandangan; gondola naik berturutan, bandar di bawah */
const CT = bake((c) => { full(c, lg(c, 0, 0, 0, H, '0 #4a3a8a,0.35 #c8588a,0.62 #ff9a5f,0.8 #ffd08a,1 #f2a878')); E(c, 1330, 660, 480, 480, rg(c, 1330, 660, 480, '0 #fff6d0,0.14 #ffe9a8,0.16 #ffd08a 0.6,1 #ff9a5f 0')); const r = mulberry32(9); for (let l = 0; l < 4; l++) { let x = -40; const k = ['#d98a86', '#b0637f', '#7a4274', '#43295c'][l], b = [800, 860, 930, 1010][l]; while (x < W) { const w = 40 + r() * 80, h = (70 + r() * 190) * (0.7 + l * 0.12); c.fillStyle = lg(c, 0, b - h, 0, b + 100, `0 ${k},1 ${mix(k, '#ffb07a', 0.45)}`); c.fillRect(x, b - h, w, h + 300); if (r() > 0.6) { c.fillRect(x + w * 0.3, b - h - 26, w * 0.4, 28); c.fillRect(x + w * 0.48, b - h - 74, 4, 60); } if (l > 1) for (let j = 0; j < 12; j++) for (let i = 0; i < 5; i++) if (r() > 0.55) { c.fillStyle = al('#ffe09a', 0.75); c.fillRect(x + 8 + i * (w / 5.4), b - h + 14 + j * 24, 7, 10); } x += w + r() * 16; } } for (let i = 0; i < 5; i++) { soft(c, (o) => E(o, 200 + i * 430, 120 + (i * 97) % 260, 300, 20, '#ffd9c0'), 5, 6, 'source-over', 0.5); } });
const gond = (c: C2, k: string, lean: number) => { at(c, 0, 0, lean, 1, 1, () => { c.translate(0, 98); P(c, 'M-70 -64Q0 -130 70 -64', null, '#5a3a5a', 12); L(c, [[0, 0], [0, -96]], '#5a3a5a', 12); P(c, 'M-128 -60Q0 -118 128 -60L138 -34H-138Z', lg(c, -138, 0, 138, 0, `0 ${mix(k, '#2a1040', 0.3)},0.35 ${mix(k, '#ffffff', 0.4)},1 ${mix(k, '#2a1040', 0.45)}`)); c.fillStyle = '#5a3a5a'; [-118, -44, 30, 106].forEach((x) => c.fillRect(x, -36, 11, 120)); c.fillStyle = lg(c, -118, 0, 118, 0, '0 #ffe2b8 0.5,0.5 #ffffff 0.15,1 #ffd0a0 0.55'); c.fillRect(-112, -36, 224, 108); P(c, 'M-132 70H132L118 170Q0 206 -118 170Z', lg(c, -132, 0, 132, 0, `0 ${mix(k, '#2a1040', 0.3)},0.3 ${mix(k, '#ffffff', 0.3)},0.6 ${k},1 ${mix(k, '#2a1040', 0.5)}`)); P(c, 'M-129 92H129L126 108H-126Z', '#fff0d4'); P(c, star(0, 142, 24, 11), '#fff0d4'); }); };
export const C0854GondolaClimb: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    CT(c); const C: [number, number] = [-900, 640], n = 20, K = ['#e8483f', '#f2b33d', '#3f9fb8', '#f4e6d0']; const rt = (TAU / 5) * t; const spoke = (off: number, R: number, k: string, w: number) => { for (let i = 0; i < n * 2; i++) { const a = (i * TAU) / (n * 2) - rt; if (Math.cos(a) < 0.5) continue; L(c, [[C[0] + off, C[1]], [C[0] + off + R * Math.cos(a), C[1] + R * Math.sin(a)]], k, w); } for (const q of [R, R * 0.9]) E(c, C[0] + off, C[1], q, q, null, k, w * 2); for (let i = 0; i < n * 4; i++) { const a = (i * TAU) / (n * 4) - rt, b = a + TAU / (n * 8), d = a + TAU / (n * 4); if (Math.cos(a) < 0.5) continue; L(c, [[C[0] + off + R * Math.cos(a), C[1] + R * Math.sin(a)], [C[0] + off + R * 0.9 * Math.cos(b), C[1] + R * 0.9 * Math.sin(b)], [C[0] + off + R * Math.cos(d), C[1] + R * Math.sin(d)]], k, w * 0.9); } }; spoke(120, 1640, '#a8607f', 5);
    for (const [q, s] of [[1755, 0.62], [1560, 1.12]] as const) { if (s > 1) spoke(0, 1620, '#4f2f5c', 8); for (let i = 0; i < n; i++) { const a = (i * TAU) / n - rt + (s < 1 ? TAU / n / 2 : 0), x = C[0] + (s > 1 ? 60 : 120) + (q + (s > 1 ? 0 : 0)) * Math.cos(a), y = C[1] + q * Math.sin(a); if (Math.cos(a) < 0.55) continue; at(c, x, y, 0, s * 1.15, s * 1.15, () => gond(c, mix(K[i % 4], '#ff9a7a', s < 1 ? 0.35 : 0), 0.06 * wave(t, 2, (i % 4) / 4))); E(c, x, y, 15 * s, 15 * s, '#ffe0a8', '#4f2f5c', 5); } }
    for (let i = 0; i < n * 2; i++) { const a = (i * TAU) / (n * 2) - rt; if (Math.cos(a) < 0.5) continue; const x = C[0] + 1620 * Math.cos(a), y = C[1] + 1620 * Math.sin(a), o = 0.5 + 0.5 * wave(t, 6, i / 4); E(c, x, y, 30, 30, rg(c, x, y, 30, `0 #ffe9a8 ${o.toFixed(3)},1 #ffb35a 0`)); E(c, x, y, 7, 7, mix('#ffb35a', '#ffffff', o)); } full(c, rg(c, 1330, 660, 1000, '0 #ffd08a 0.3,1 #ff9a5f 0')); for (let i = 0; i < 7; i++) { const u = mod(t + i / 7), x = 900 + u * 1100, y = 250 + 60 * Math.sin(i * 2) + 26 * wave(t, 2, i / 7), f = 9 * wave(t, 12, i / 5); P(c, `M${x - 20} ${y - f}Q${x - 8} ${y - 8} ${x} ${y}Q${x + 8} ${y - 8} ${x + 20} ${y - f}`, null, al('#4a2a5a', Math.sin(u * Math.PI)), 3.5); } grain(c, 0.06); vig(c, 0.3, '#2a1040');
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
