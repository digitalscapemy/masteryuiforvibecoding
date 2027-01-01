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
const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
/** Smoothstep dari a ke b. */
const sm = (a: number, b: number, x: number) => { const u = clamp((x - a) / (b - a)); return u * u * (3 - 2 * u); };
const rgb = (h: string) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const mix = (a: string, b: string, u: number) => { const p = rgb(a), q = rgb(b), v = clamp(u); return '#' + p.map((x, i) => Math.round(x + (q[i] - x) * v).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => { const p = rgb(h); return `rgba(${p[0]},${p[1]},${p[2]},${clamp(a).toFixed(3)})`; };
const stops = (g: CanvasGradient, s: string) => { s.split(',').forEach((q) => { const [o, k, a] = q.trim().split(' '); g.addColorStop(+o, a ? al(k, +a) : k); }); return g; };
const rg = (c: C2, x: number, y: number, r: number, s: string, fx = x, fy = y) => stops(c.createRadialGradient(fx, fy, 0, x, y, r), s);
const E = (c: C2, x: number, y: number, rx: number, ry: number, f?: string | CanvasGradient | null, s?: string | CanvasGradient, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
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
const rx = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0], p[1] * k - p[2] * s, p[1] * s + p[2] * k]; };
const ry = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0] * k + p[2] * s, p[1], -p[0] * s + p[2] * k]; };

/** kepingan tangram jadi arnab, ikan, rumah; kepingan bergerak menyusun semula */
const Q2 = Math.SQRT2, SHP: number[][][] = [[[0, 0], [4, 0], [2, 2]], [[0, 0], [4, 0], [2, 2]], [[0, 0], [2 * Q2, 0], [Q2, Q2]], [[0, 0], [2, 0], [1, 1]], [[0, 0], [2, 0], [1, 1]], [[0, 0], [Q2, 0], [Q2, Q2], [0, Q2]], [[0, 0], [2, 0], [3, 1], [1, 1]]], KT = ['#e8503f', '#2f6fb5', '#f2b134', '#3fa796', '#f07aa0', '#7a5cc0', '#f28a3c'];
type Pl = [number, number, number, number, number]; const FG: Pl[][] = [
  [[0, 0, 4, 0, 1], [0, 4, 0, 0, 1], [2, 4, 4, 2, 1], [4, 0, 4, 2, 1], [3, 3, 1, 3, 1], [2, 2, 3, 1, 1], [0, 4, 2, 4, -1]],
  [[3, 3, 3, 7, 1], [3, 7, 3, 3, 1], [4.414, 8.414, 1.586, 8.414, 1], [3, -1, 3, 1, 1], [6, 4, 6, 6, 1], [2, 2, 3, 1, 1], [3, 1, 3, -1, 1]],
  [[4, 2, 0, 2, 1], [0, 2, 4, 2, 1], [5.414, 0.586, 5.414, 3.414, 1], [5.414, 2, 5.414, 0, 1], [5.414, 4, 5.414, 2, 1], [3, 1, 2, 0, 1], [2, 4, 4, 4, -1]]];
const CF = FG.map((f) => { let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; f.forEach((p, i) => pts(p, i).forEach(([x, y]) => { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); })); return [(x0 + x1) / 2, (y0 + y1) / 2]; }); function pts(p: Pl, i: number) { const a = Math.atan2(p[3] - p[1], p[2] - p[0]); return SHP[i].map(([x, y]) => { const v = y * p[4]; return [p[0] + x * Math.cos(a) - v * Math.sin(a), p[1] + x * Math.sin(a) + v * Math.cos(a)]; }); } const CEN = SHP.map((s) => [s.reduce((a, b) => a + b[0], 0) / s.length, s.reduce((a, b) => a + b[1], 0) / s.length]);
const ST = FG.map((f, g) => f.map((p, i) => { const q = pts(p, i), m = [q.reduce((a, b) => a + b[0], 0) / q.length, q.reduce((a, b) => a + b[1], 0) / q.length]; return {x: m[0] - CF[g][0], y: m[1] - CF[g][1], a: Math.atan2(p[3] - p[1], p[2] - p[0]), f: p[4]}; }));
export const C0900TangramMorph: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    full(c, '#f5ecdd'); c.fillStyle = '#eadcc6'; for (let j = 0; j < 19; j++) for (let i = 0; i < 33; i++) E(c, 30 + i * 60, 30 + j * 60, 3.4, 3.4, '#e2d2b8'); const S = [104, 84, 96], X = 700, Y = 540, u = t * 3, g = Math.floor(u + 1e-9) % 3, f = u - Math.floor(u + 1e-9); const IT = SHP.map((sh, i) => { const A = ST[g][i], B2 = ST[(g + 1) % 3][i], e = sm(0.42 + i * 0.035, 0.74 + i * 0.035, f), da = mod(B2.a - A.a + Math.PI, TAU) - Math.PI, lf = Math.sin(e * Math.PI), s = lerp(S[g], S[(g + 1) % 3], e), bo = g === 1 && e < 0.01 ? 6 * wave(t, 12) : g === 2 && e < 0.01 ? 9 * wave(t, 6, A.x * -0.06) : 0; return {i, x: X + lerp(A.x * S[g], B2.x * S[(g + 1) % 3], e) + lf * 60 * Math.cos(i * 2.2), y: Y + lerp(A.y * S[g], B2.y * S[(g + 1) % 3], e) - lf * (50 + i * 12) + bo, a: A.a + da * e + (i % 2 ? 1 : -1) * 0, fl: lerp(A.f, B2.f, e), s: s * (1 + lf * 0.1), lf, sh}; });
    const dr = (q: typeof IT[0], o: C2, k: string | CanvasGradient) => at(o, q.x, q.y, q.a, q.s, q.s * (Math.abs(q.fl) < 0.04 ? 0.04 : q.fl), () => { o.beginPath(); q.sh.forEach(([x, y], j) => { const px = (x - CEN[q.i][0]) * 0.985, py = (y - CEN[q.i][1]) * 0.985; if (j) o.lineTo(px, py); else o.moveTo(px, py); }); o.closePath(); o.fillStyle = k; o.fill(); }); soft(c, (o) => IT.forEach((q) => { o.save(); o.translate(10 + q.lf * 26, 16 + q.lf * 44); dr(q, o, '#5a3a1a'); o.restore(); }), 2.5, 4, 'source-over', 0.4); [...IT].sort((a, b) => a.lf - b.lf).forEach((q) => { c.save(); c.translate(0, 5); dr(q, c, mix(KT[q.i], '#1a0a2a', 0.35)); c.restore(); dr(q, c, KT[q.i]); }); grain(c, 0.08); vig(c, 0.14, '#5a3a1a');
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
