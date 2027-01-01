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
const L = (c: C2, p: number[][], s: string | CanvasGradient, w: number, close = false, f?: string | CanvasGradient) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (w) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const at = (c: C2, x: number, y: number, rot: number, sx: number, sy: number, f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); c.scale(sx, sy); f(); c.restore(); };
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

/** mainan pancing ikan bermagnet berputar; ikan membuka mulut, joran turun */
const KF = ['#ff5a5f', '#ffb52e', '#5fc46a', '#a86bff', '#ff8fc0', '#ff8a3c', '#3fd0c8'];
export const C0889MagnetFishing: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    full(c, lg(c, 0, 0, W, H, '0 #fff3d6,1 #ffdcae')); for (let j = 0; j < 8; j++) for (let i = 0; i < 14; i++) { const x = i * 150 + (j % 2) * 75, y = j * 150 + 20; if ((i + j) % 3 === 0) E(c, x, y, 20, 20, '#ffffff99'); else P(c, star(x, y, 22, 10), '#ffc98a77'); } const X = 960, Y = 540, rot = (TAU / 7) * t * 2, R = 440; soft(c, (o) => E(o, X + 34, Y + 50, R + 56, R + 56, '#7a3f1a'), 6, 6, 'source-over', 0.5); E(c, X, Y, R + 54, R + 54, lg(c, X - R, Y - R, X + R, Y + R, '0 #ff8a8f,0.5 #ef3f4a,1 #a81a2c')); E(c, X, Y, R + 30, R + 30, lg(c, X - R, Y - R, X + R, Y + R, '0 #c22836,1 #ff7a80')); for (let i = 0; i < 28; i++) { const a = (i * TAU) / 28; E(c, X + (R + 42) * Math.cos(a), Y + (R + 42) * Math.sin(a), 7, 7, '#fff3d6'); }
    E(c, X, Y, R, R, rg(c, X, Y, R, '0 #7fd6ff,0.7 #2fa4e8,1 #1a7cc4', X - 120, Y - 140)); at(c, X, Y, rot, 1, 1, () => { for (let i = 0; i < 7; i++) { at(c, 0, 0, (i * TAU) / 7, 1, 1, () => { for (let j = 0; j < 3; j++) P(c, `M${150 + j * 96} ${-52 - j * 24}q16 -18 32 0t32 0`, null, '#ffffff66', 6); }); } }); const fish: {x: number; y: number; a: number; k: string; o: number}[] = []; for (const [n, q, off] of [[14, 348, 0], [7, 205, 0.22]] as const) for (let i = 0; i < n; i++) { const a = (i * TAU) / n + rot + off; fish.push({x: X + q * Math.cos(a), y: Y + q * Math.sin(a), a, k: KF[(n === 7 ? i + 3 : i) % 7], o: Math.pow(Math.max(0, Math.sin(2 * a + (n === 7 ? 1.4 : 0) + TAU * t * 2)), 0.7)}); }
    fish.forEach((f) => { E(c, f.x, f.y, 62, 62, '#125f9a'); E(c, f.x, f.y, 62, 62, null, '#ffffff33', 4); const up = f.o; E(c, f.x + 6 + up * 7, f.y + 8 + up * 9, 51, 51, '#0a3a66aa'); E(c, f.x, f.y, 53, 53, rg(c, f.x, f.y, 56, `0 ${mix(f.k, '#ffffff', 0.5)},0.55 ${f.k},1 ${mix(f.k, '#3a0a2a', 0.4)}`, f.x - 16, f.y - 20)); at(c, f.x, f.y, f.a + Math.PI / 2, 1, 1, () => { const m = 7 + 23 * up; E(c, 0, 4, 31, m + 7, mix(f.k, '#ffffff', 0.35)); E(c, 0, 4, 24, m, '#5a0f22'); E(c, 0, 4, 11, Math.min(11, m * 0.6), '#c9d2dc', '#6a7480', 3); for (const s of [-1, 1]) { E(c, s * 27, -30, 13, 13, '#ffffff', '#00000033', 2); E(c, s * 27 + 2, -31, 6.5, 6.5, '#1a1326'); P(c, `M${s * 46} 8Q${s * 76} ${-4 + 8 * wave(t, 6, 0.1)} ${s * 66} 30Q${s * 54} 32 ${s * 44} 24Z`, mix(f.k, '#3a0a2a', 0.15)); } for (let j = 0; j < 3; j++) P(c, `M${-18 + j * 12} 40q6 8 12 0`, null, '#ffffff88', 3); }); });
    E(c, X + 6, Y + 10, 92, 92, '#0a3a6688'); E(c, X, Y, 92, 92, rg(c, X, Y, 96, '0 #fff6c0,0.5 #ffc93a,1 #d98a12', X - 28, Y - 34)); at(c, X, Y, rot * 1, 1, 1, () => { for (let i = 0; i < 7; i++) at(c, 0, 0, (i * TAU) / 7, 1, 1, () => P(c, 'M0 -34C16 -50 14 -70 0 -80C-14 -70 -16 -50 0 -34Z', '#ff5a5f')); }); E(c, X, Y, 26, 26, '#ffffff');
    [[310, 190, 0.62, 0, '#3fb0ff'], [1640, 250, 2.5, 0.35, '#5fc46a'], [1560, 930, -2.5, 0.68, '#a86bff']].forEach(([x, y, a, p, k]) => { const A = a as number, dip = Math.pow(0.5 + 0.5 * wave(t, 2, p as number), 1.5), sw = 0.05 * wave(t, 3, p as number), ex = (x as number) + 250 * Math.cos(A + sw), ey = (y as number) + 250 * Math.sin(A + sw), mx = ex + (70 + 16 * wave(t, 3, (p as number) + 0.2)) * Math.cos(A), my = ey + 70 * Math.sin(A) + 20 * (1 - dip); const sh = 40 * (1.2 - dip); L(c, [[(x as number) - 190 * Math.cos(A) + sh, (y as number) - 190 * Math.sin(A) + sh * 1.3], [ex + sh, ey + sh * 1.3]], '#3a1a1a44', 19); E(c, mx + sh, my + sh * 1.2, 24, 24, '#3a1a1a44'); L(c, [[(x as number) - 190 * Math.cos(A), (y as number) - 190 * Math.sin(A)], [ex, ey]], mix(k as string, '#1a0a2a', 0.3), 25); L(c, [[(x as number) - 190 * Math.cos(A) - 3, (y as number) - 190 * Math.sin(A) - 5], [ex - 3, ey - 5]], mix(k as string, '#ffffff', 0.35), 11); P(c, `M${ex} ${ey}Q${(ex + mx) / 2} ${(ey + my) / 2 + 26} ${mx} ${my}`, null, '#ffffff', 4); E(c, mx, my, 23, 23, rg(c, mx, my, 24, '0 #ffffff,0.5 #b9c4d0,1 #5a6672', mx - 7, my - 8)); E(c, mx, my, 10, 10, '#ef3f4a'); }); c.save(); c.beginPath(); c.arc(X, Y, R + 54, 0, TAU); c.clip(); c.fillStyle = lg(c, X - R, Y - R, X + R, Y + R, '0 #ffffff 0.28,0.4 #ffffff 0,1 #00103a 0.2'); c.fillRect(X - 520, 0, 1040, H); c.restore(); grain(c, 0.045);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
