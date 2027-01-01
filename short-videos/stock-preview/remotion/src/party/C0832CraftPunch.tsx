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
const al = (h: string, a: number) => { const p = rgb(h); return `rgba(${p[0]},${p[1]},${p[2]},${clamp(a).toFixed(3)})`; };
const stops = (g: CanvasGradient, s: string) => { s.split(',').forEach((q) => { const [o, k, a] = q.trim().split(' '); g.addColorStop(+o, a ? al(k, +a) : k); }); return g; };
const lg = (c: C2, x0: number, y0: number, x1: number, y1: number, s: string) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
const rg = (c: C2, x: number, y: number, r: number, s: string, fx = x, fy = y) => stops(c.createRadialGradient(fx, fy, 0, x, y, r), s);
/** Lukis laluan SVG. */
const P = (c: C2, d: string, f?: string | CanvasGradient | CanvasPattern | null, s?: string | CanvasGradient, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const E = (c: C2, x: number, y: number, rx: number, ry: number, f?: string | CanvasGradient | null, s?: string | CanvasGradient, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const B = (c: C2, x: number, y: number, w: number, h: number, r: number, f?: string | CanvasGradient | CanvasPattern | null, s?: string, lw = 2) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw; c.stroke(); } };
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
/** Tekstur bintik halus yang pegun. */
const grain = (() => { let o: HTMLCanvasElement | null = null; return (c: C2, a: number, s = 1) => { if (!o) { o = document.createElement('canvas'); o.width = o.height = 256; const g = o.getContext('2d')!, d = g.createImageData(256, 256), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; const p = c.createPattern(o, 'repeat')!; c.scale(s, s); c.fillStyle = p; c.fillRect(0, 0, W / s, H / s); c.restore(); }; })();
const rx = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0], p[1] * k - p[2] * s, p[1] * s + p[2] * k]; };
const ry = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0] * k + p[2] * s, p[1], -p[0] * s + p[2] * k]; };

/** penebuk kraf memotong bentuk daun dan bintang dari kertas; menekan, bentuk jatuh */
const LF = 'M0 34C-30 14 -30 -24 0 -44C30 -24 30 14 0 34Z', NN = 12;
const disc = (c: C2, n: number, rot: number, x: number, y: number) => { soft(c, (o) => E(o, x + 16, y + 24, 372, 372, '#7a1f3c'), 5, 5, 'source-over', 0.4); at(c, x, y, rot, 1, 1, () => { const p = new Path2D(); p.arc(0, 0, 368, 0, TAU); for (let i = 0; i < 36; i++) { const a = (i * TAU) / 36; p.moveTo(352 * Math.cos(a) + 7, 352 * Math.sin(a)); p.arc(352 * Math.cos(a), 352 * Math.sin(a), 7, 0, TAU); } for (let i = 0; i < n; i++) { const a = -Math.PI / 2 - (i * TAU) / NN, m = new DOMMatrix().rotate((a * 180) / Math.PI + 90); p.addPath(new Path2D(star(0, -298, 32, 14)), m); p.addPath(new Path2D(LF), m.translate(0, -208)); p.addPath(new Path2D('M0 20C-16 6 -16 -10 0 -22C16 -10 16 6 0 20Z'), m.translate(0, -128)); } c.fillStyle = '#b8426a'; c.save(); c.translate(2, 3); c.globalAlpha = 0.35; c.fill(p, 'evenodd'); c.restore(); c.fillStyle = rg(c, -100, -120, 520, '0 #ffffff,1 #f4e6ea'); c.fill(p, 'evenodd'); E(c, 0, 0, 74, 74, null, '#eccbd6', 3); E(c, 0, 0, 60, 60, null, '#eccbd6', 2); }); };
export const C0832CraftPunch: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    full(c, lg(c, 0, 0, W, H, '0 #f4a7bd,1 #de7d9b')); c.fillStyle = '#ffffff22'; for (let j = 0; j < 19; j++) for (let i = 0; i < 33; i++) E(c, i * 60 + (j % 2) * 30, j * 60, 4, 4, '#ffffff2a');
    const u = mod(t + 0.45), run = clamp(u / 0.8), s = run * NN, n = Math.floor(s), f = s - n, dn = u < 0.8 ? sm(0.05, 0.24, f) * (1 - sm(0.34, 0.5, f)) : 0, done = Math.min(NN, n + (f > 0.24 ? 1 : 0)), rot = (Math.min(NN, n + (u < 0.8 ? sm(0.5, 0.95, f) : 0)) * TAU) / NN, ex = sm(0.82, 0.96, u), X = 960, Y = 560;
    if (ex > 0) { disc(c, NN, rot, X + ex * 1500, Y + ex * 90); disc(c, 0, 0, X - (1 - ex) * 1500, Y); } else disc(c, done, rot, X, Y);
    // kepingan jatuh
    const r = mulberry32(23); for (let i = 0; i < 60; i++) { const x = r() * W, y = r() * H, a = r() * 6; if (Math.hypot(x - X, y - Y) < 420) continue; at(c, x, y, a, 0.8, 0.8, () => { const d = i % 2 ? LF : star(0, 0, 30, 13); at(c, 4, 7, 0, 1, 1, () => P(c, d, '#7a1f3c33')); P(c, d, i % 5 ? '#ffffff' : '#ffe3ea'); }); }
    if (u < 0.8 && f > 0.2 && f < 0.9) { const q = (f - 0.2) / 0.7; [[-1, LF, 360], [1, star(0, 0, 30, 13), 300], [-0.4, LF, 210]].forEach(([d, p, v], i) => at(c, X + (d as number) * q * 340, Y - 250 - Math.sin(q * Math.PI) * 190 - i * 20, q * 5 * (d as number), 1 - q * 0.5, 1 - q * 0.5, () => { c.globalAlpha = 1 - q * q; P(c, p as string, '#ffffff', '#eccbd6', 2); c.globalAlpha = 1; })); }
    // penebuk
    const ly = Y - 262 - ex * 0, sc = 1.06 - dn * 0.06, out = ex > 0 ? -Math.sin(ex * Math.PI) * 130 : 0; soft(c, (o) => B(o, X - 110 + 26 * (1 - dn) + 10, ly - 190 + 40 * (1 - dn) + 20 + out, 220, 330, 60, '#7a1f3c'), 5, 5, 'source-over', 0.42);
    at(c, X, ly + out - (1 - dn) * 16, 0, sc, sc, () => { B(c, -112, -190, 224, 330, 62, lg(c, -112, 0, 112, 0, '0 #2f9d97,0.3 #6fd6cf,0.7 #3fb3ac,1 #1f7a75')); B(c, -92, -60, 184, 180, 40, '#ffffff26'); c.beginPath(); c.roundRect(-58, -40, 116, 150, 18); c.fillStyle = '#123f3d'; c.fill(); const hw = new Path2D(LF); c.fillStyle = '#f4e6ea'; c.save(); c.translate(0, 62); c.fill(hw); c.restore(); P(c, star(0, -4, 27, 12), '#f4e6ea'); const q = 1 - dn * 0.1; E(c, 0, -116, 72 * q, 58 * q, '#123f3d55'); E(c, 0, -122 + dn * 8, 68 * q, 54 * q, rg(c, 0, -122, 74, '0 #fff0c2,0.6 #ffc94d,1 #d9901c', -20, -144)); E(c, -18, -140 + dn * 8, 26, 13, '#ffffff77', undefined, 0, -0.4); });
    grain(c, 0.05); vig(c, 0.2, '#7a1f3c');
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
