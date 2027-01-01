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
const arr = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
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
const at = (c: C2, x: number, y: number, rot: number, sx: number, sy: number, f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); c.scale(sx, sy); f(); c.restore(); };
const star = (x: number, y: number, R: number, r: number, n = 5, rot = -Math.PI / 2) => 'M' + Array.from({length: n * 2}, (_, i) => { const a = rot + (i * Math.PI) / n, q = i % 2 ? r : R; return `${(x + q * Math.cos(a)).toFixed(1)} ${(y + q * Math.sin(a)).toFixed(1)}`; }).join('L') + 'Z';
const full = (c: C2, f: string | CanvasGradient | CanvasPattern) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const shadow = (c: C2, x: number, y: number, rx: number, ry: number, a = 0.35, k = '#000000') => at(c, x, y, 0, 1, ry / rx, () => { c.fillStyle = rg(c, 0, 0, rx, `0 ${k} ${a},0.45 ${k} ${a * 0.62},1 ${k} 0`); c.fillRect(-rx, -rx, rx * 2, rx * 2); });
/** Tekstur bintik halus yang pegun. */
const grain = (() => { let o: HTMLCanvasElement | null = null; return (c: C2, a: number, s = 1) => { if (!o) { o = document.createElement('canvas'); o.width = o.height = 256; const g = o.getContext('2d')!, d = g.createImageData(256, 256), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; const p = c.createPattern(o, 'repeat')!; c.scale(s, s); c.fillStyle = p; c.fillRect(0, 0, W / s, H / s); c.restore(); }; })();
const rx = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0], p[1] * k - p[2] * s, p[1] * s + p[2] * k]; };
const ry = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0] * k + p[2] * s, p[1], -p[0] * s + p[2] * k]; };

/** mainan air tekan butang dengan gelang; gelang berpusar dalam air masuk ke pacak */
const RK = ['#ff4f7a', '#ffc93a', '#5fd06a', '#ff8a3c', '#a86bff'], RGS = (() => { const r = mulberry32(37); return arr(20, (i) => ({p: r(), v: 1 + Math.floor(r() * 2), x: (r() - 0.5) * 2, w: 2 + Math.floor(r() * 4), k: RK[i % 5], q: r(), s: r() * 6})); })();
export const C0896WaterRingToy: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    full(c, lg(c, 0, 0, W, H, '0 #ffe9c2,0.6 #ffd0a8,1 #f7a8a0')); for (let i = 0; i < 9; i++) for (let j = 0; j < 6; j++) { const x = i * 240 + (j % 2) * 120, y = j * 200 + 20; P(c, j % 2 ? star(x, y, 26, 11, 4, t * TAU * 0 + 0.4) : `M${x - 30} ${y}q15 -24 30 0t30 0`, j % 2 ? '#ffffff88' : null, '#ffffff88', j % 2 ? 0 : 7); } const X = 1250, Y = 500, A = 0.05 * wave(t, 1); shadow(c, X + 40, 1000, 480, 60, 0.4, '#7a2a3a'); const pr = Math.pow(Math.max(0, wave(t, 3, 0.1)), 3);
    at(c, X, Y, A, 1, 1, () => { const body = lg(c, -380, -440, 380, 500, '0 #7ff0e2,0.3 #2cc4b8,0.7 #14988f,1 #0b6a68'); B(c, -366, -430, 740, 930, 130, '#0b5a5a'); B(c, -380, -444, 740, 920, 130, body); B(c, -356, -424, 690, 60, 50, '#ffffff44'); B(c, -310, -376, 600, 640, 70, '#0b5a5a'); B(c, -296, -362, 572, 612, 58, '#fff3d6'); c.save(); c.beginPath(); c.roundRect(-284, -350, 548, 588, 48); c.clip(); c.fillStyle = lg(c, 0, -350, 0, 240, '0 #d6f8ff,0.12 #8fdcf4,0.6 #4fb8e6,1 #2a86c4'); c.fillRect(-284, -350, 548, 588); P(c, `M-284 -300Q-150 ${-318 + 14 * wave(t, 3)} 0 -300T264 -300V-350H-284Z`, '#eefcff'); for (let i = 0; i < 6; i++) P(c, `M${-240 + i * 100 + 20 * wave(t, 1, i / 6)} -300h46l-70 560h-60Z`, '#ffffff1c'); P(c, 'M-284 240C-200 170 -120 200 -60 190C20 176 90 206 264 176V240Z', '#ffe08a'); P(c, 'M-250 200C-264 150 -240 130 -236 90C-226 130 -210 140 -220 200Z', '#ff7a9a'); P(c, `M210 190C${200 + 9 * wave(t, 2)} 130 ${224 + 12 * wave(t, 2, 0.1)} 90 ${212 + 16 * wave(t, 2, 0.2)} 40`, null, '#3fb86a', 11);
      const PG = [[-150, 190, 150], [-10, 186, 210], [130, 184, 150]]; PG.forEach(([x, y, h]) => { B(c, x - 7, y - h, 14, h, 7, lg(c, x - 7, 0, x + 7, 0, '0 #fff6d8,0.5 #ffffff,1 #d8b87a')); E(c, x, y - h, 13, 13, '#ff4f7a'); E(c, x, y, 38, 11, '#fff6d8'); }); const jet = (x: number) => { for (let i = 0; i < 16; i++) { const q = mulberry32(i + 3), u = mod(t * 6 + q()), R = (3 + q() * 11) * Math.max(0.25, pr); E(c, x + (q() - 0.5) * 120 * u + 9 * Math.sin(u * 9 + i), 180 - u * 440, R, R, '#ffffff2a', '#ffffffcc', 2.6); } }; jet(210); jet(-210); const ring = (x: number, y: number, a: number, w: number, k: string, half?: number) => at(c, x, y, a, 1, 1, () => { c.lineWidth = 12; const h = Math.max(4, 30 * Math.abs(w)); c.beginPath(); if (half === undefined) c.ellipse(0, 0, 32, h, 0, 0, TAU); else c.ellipse(0, 0, 32, h, 0, half ? 0 : Math.PI, half ? Math.PI : TAU); c.strokeStyle = mix(k, '#2a1040', 0.3); c.stroke(); c.lineWidth = 7.5; c.strokeStyle = k; c.stroke(); c.lineWidth = 2.6; c.strokeStyle = '#ffffffaa'; c.beginPath(); c.ellipse(-2, -2, 32, h, 0, Math.PI, 4.4); c.stroke(); });
      [[0, 2], [1, 3], [2, 2]].forEach(([p, m]) => { const [x, y] = PG[p]; for (let j = 0; j < m; j++) { const yy = y - 12 - j * 17; ring(x, yy, 0.03 * wave(t, 3, j * 0.2), 0.22, RK[(p * 2 + j) % 5], 0); c.fillStyle = '#ffffff'; c.fillRect(x - 6, yy - 18, 12, 22); ring(x, yy, 0.03 * wave(t, 3, j * 0.2), 0.22, RK[(p * 2 + j) % 5], 1); } }); RGS.forEach((g, i) => { const u = mod(t * g.v + g.p), up = u < 0.42 ? sm(0, 0.42, u) : 1 - sm(0.42, 1, u), side = i % 2 ? 1 : -1, x = side * (210 - 150 * Math.sin(up * Math.PI * 0.5) * (0.6 + g.q * 0.8)) + 60 * g.x * up + 22 * Math.sin(u * 14 + g.s), y = 172 - up * (300 + g.q * 130); ring(x, y, u * TAU * g.w * side * 0.5 + g.s * (1 - Math.abs(2 * u - 1)), 0.25 + 0.75 * Math.abs(Math.cos(u * TAU * g.w * 0.5 + g.s)) * Math.min(1, up * 3 + 0.05), g.k); }); c.fillStyle = lg(c, -284, -350, 264, 240, '0 #ffffff 0.42,0.3 #ffffff 0.1,0.32 #ffffff 0,1 #ffffff 0.06'); c.fillRect(-284, -350, 548, 590); c.restore(); for (const s of [-1, 1]) { const q = s > 0 ? pr : Math.pow(Math.max(0, wave(t, 3, 0.22)), 3); E(c, s * 210 - 10, 370, 78, 78, '#0b5a5a'); E(c, s * 210 - 10, 362 + q * 9, 68, 68, rg(c, s * 210 - 10, 362, 72, '0 #ffb0c4,0.5 #ff4f7a,1 #b81a4a', s * 210 - 32, 334)); E(c, s * 210 - 30, 334 + q * 9, 20, 12, '#ffffff99', undefined, 0, -0.5); } for (let i = 0; i < 3; i++) P(c, star(-70 + i * 60, 366, 21, 9), ['#ffc93a', '#ffffff', '#ffc93a'][i]); }); grain(c, 0.045);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
