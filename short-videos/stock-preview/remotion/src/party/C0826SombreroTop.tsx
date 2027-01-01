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

/** topi jerami lebar bersulam dari atas; berputar perlahan, pompom berayun di tepi */
const TL = bake((c) => { full(c, '#e9dcc3'); for (let j = 0; j < 6; j++) for (let i = 0; i < 10; i++) at(c, 96 + i * 194, 54 + j * 194, 0, 1, 1, () => { B(c, -94, -94, 188, 188, 4, mix('#f7efdd', '#efe3ca', ((i * 7 + j * 3) % 5) / 5)); for (let q = 0; q < 4; q++) at(c, 0, 0, (q * TAU) / 4, 1, 1, () => { P(c, 'M0 0C26 -22 26 -56 0 -76C-26 -56 -26 -22 0 0Z', '#2a7fa8'); P(c, 'M94 94L94 40A54 54 0 0 0 40 94Z', '#d8963a'); at(c, 0, 0, TAU / 8, 1, 1, () => P(c, 'M0 -10C14 -24 14 -44 0 -58C-14 -44 -14 -24 0 -10Z', '#7fb7c9')); }); E(c, 0, 0, 13, 13, '#d8963a'); }); full(c, '#3a1f1022'); });
const HAT = bake((c) => at(c, 960, 540, 0, 1, 1, () => { const R = 440; E(c, 0, 0, R, R, rg(c, 0, 0, R, '0 #e8b860,0.5 #f0ca78,0.86 #d59a3e,1 #b9782a')); for (let i = 1; i < 26; i++) E(c, 0, 0, i * 17, i * 17, null, i % 2 ? '#a86a2433' : '#fff0c033', 3); for (let i = 0; i < 160; i++) { const a = (i * TAU) / 160; L(c, [[180 * Math.cos(a), 180 * Math.sin(a)], [R * Math.cos(a + 0.05), R * Math.sin(a + 0.05)]], '#a86a2422', 2); } [[R - 16, 30, '#c4202e'], [R - 48, 12, '#13a39b'], [R - 66, 6, '#fff3d4'], [232, 14, '#13a39b'], [214, 8, '#c4202e']].forEach(([r, w, k]) => E(c, 0, 0, +r, +r, null, k as string, +w)); for (let i = 0; i < 24; i++) { const a = (i * TAU) / 24; at(c, 0, 0, a, 1, 1, () => { if (i % 3 === 0) { for (let p = 0; p < 6; p++) at(c, 0, -312, (p * TAU) / 6, 1, 1, () => P(c, 'M0 0C20 -14 20 -42 0 -52C-20 -42 -20 -14 0 0Z', i % 2 ? '#c4202e' : '#e8447a')); E(c, 0, -312, 14, 14, '#ffe27a'); } else P(c, `M0 -268C${i % 3 === 1 ? 34 : -34} -290 ${i % 3 === 1 ? 30 : -30} -334 0 -356C${i % 3 === 1 ? 8 : -8} -326 ${i % 3 === 1 ? 6 : -6} -296 0 -268Z`, '#13a39b'); P(c, 'M-22 -424L0 -440L22 -424L0 -408Z', '#fff3d4'); }); } }));
export const C0826SombreroTop: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    TL(c); const A = (TAU / 8) * 2 * t, X = 960, Y = 540; soft(c, (o) => E(o, X + 40, Y + 60, 462, 462, '#2a1206'), 8, 5, 'source-over', 0.55);
    for (let i = 0; i < 32; i++) { const a = (i * TAU) / 32 + A, s = 0.09 + 0.05 * wave(t, 4, i / 8), x = X + 452 * Math.cos(a), y = Y + 452 * Math.sin(a), x2 = X + 498 * Math.cos(a - s), y2 = Y + 498 * Math.sin(a - s), k = ['#c4202e', '#ffc93a', '#13a39b', '#e8447a'][i % 4]; E(c, x2 + 10, y2 + 15, 24, 24, '#2a120644'); L(c, [[x, y], [x2, y2]], '#7a3a14', 4); E(c, x2, y2, 24, 24, rg(c, x2, y2, 26, `0 ${mix(k, '#ffffff', 0.45)},0.6 ${k},1 ${mix(k, '#2a0a10', 0.35)}`, x2 - 8, y2 - 9)); for (let j = 0; j < 12; j++) { const b = (j * TAU) / 12 + i; L(c, [[x2 + 14 * Math.cos(b), y2 + 14 * Math.sin(b)], [x2 + 29 * Math.cos(b), y2 + 29 * Math.sin(b)]], k, 4); } }
    c.save(); c.translate(X, Y); c.rotate(A); c.translate(-X, -Y); HAT(c); c.restore();
    c.save(); c.beginPath(); c.arc(X, Y, 441, 0, TAU); c.clip(); c.fillStyle = lg(c, X - 440, Y - 440, X + 440, Y + 440, '0 #fff6d0 0.4,0.45 #fff6d0 0,0.6 #2a0a00 0,1 #2a0a00 0.42'); c.fillRect(500, 80, 920, 920); c.restore();
    soft(c, (o) => E(o, X + 26, Y + 38, 176, 176, '#2a1206'), 5, 4, 'source-over', 0.6); E(c, X, Y, 178, 178, rg(c, X, Y, 182, '0 #fbe0a0,0.5 #e9b95c,1 #a8671f', X - 60, Y - 66)); at(c, X, Y, A, 1, 1, () => { for (let i = 0; i < 8; i++) at(c, 0, 0, (i * TAU) / 8, 1, 1, () => { P(c, 'M0 -60C34 -86 34 -130 0 -158C-34 -130 -34 -86 0 -60Z', i % 2 ? '#c4202e' : '#13a39b'); P(c, 'M0 -74C14 -92 14 -120 0 -138C-14 -120 -14 -92 0 -74Z', '#ffe27a'); }); E(c, 0, 0, 52, 52, '#c4202e', '#fff3d4', 7); P(c, star(0, 0, 36, 15, 8), '#ffe27a'); }); E(c, X - 54, Y - 62, 74, 52, '#ffffff22', undefined, 0, -0.7);
    grain(c, 0.06); vig(c, 0.35, '#2a1206');
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
