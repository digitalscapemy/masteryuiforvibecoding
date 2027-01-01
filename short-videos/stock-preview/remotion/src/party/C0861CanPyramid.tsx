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
const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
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
const at = (c: C2, x: number, y: number, rot: number, sx: number, sy: number, f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); c.scale(sx, sy); f(); c.restore(); };
const star = (x: number, y: number, R: number, r: number, n = 5, rot = -Math.PI / 2) => 'M' + Array.from({length: n * 2}, (_, i) => { const a = rot + (i * Math.PI) / n, q = i % 2 ? r : R; return `${(x + q * Math.cos(a)).toFixed(1)} ${(y + q * Math.sin(a)).toFixed(1)}`; }).join('L') + 'Z';
const full = (c: C2, f: string | CanvasGradient | CanvasPattern) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const shadow = (c: C2, x: number, y: number, rx: number, ry: number, a = 0.35, k = '#000000') => at(c, x, y, 0, 1, ry / rx, () => { c.fillStyle = rg(c, 0, 0, rx, `0 ${k} ${a},0.45 ${k} ${a * 0.62},1 ${k} 0`); c.fillRect(-rx, -rx, rx * 2, rx * 2); });
const vig = (c: C2, a: number, k = '#000000', x = W / 2, y = H / 2) => full(c, rg(c, x, y, 1250, `0.4 ${k} 0,1 ${k} ${a}`));
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const bake = (f: (c: C2) => void) => { let o: HTMLCanvasElement | null = null; return (c: C2, x = 0, y = 0) => { if (!o) { const q = Math.min(2, window.devicePixelRatio); o = document.createElement('canvas'); o.width = W * q; o.height = H * q; const g = o.getContext('2d', {willReadFrequently: true})!; g.scale(q, q); g.lineCap = g.lineJoin = 'round'; f(g); } c.drawImage(o, x, y, W, H); }; };
/** Tekstur bintik halus yang pegun. */
const grain = (() => { let o: HTMLCanvasElement | null = null; return (c: C2, a: number, s = 1) => { if (!o) { o = document.createElement('canvas'); o.width = o.height = 256; const g = o.getContext('2d')!, d = g.createImageData(256, 256), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; const p = c.createPattern(o, 'repeat')!; c.scale(s, s); c.fillStyle = p; c.fillRect(0, 0, W / s, H / s); c.restore(); }; })();
const rx = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0], p[1] * k - p[2] * s, p[1] * s + p[2] * k]; };
const ry = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0] * k + p[2] * s, p[1], -p[0] * s + p[2] * k]; };

/** bola kain menjatuhkan piramid tin; tin terpelanting kemudian tersusun semula */
const CW = 128, CHh = 158, FX = 640, FY = 860, PS = [[-1, 0], [0, 0], [1, 0], [-0.5, 1], [0.5, 1], [0, 2]], KC = ['#e0403a', '#2f6fc0', '#f2b83a', '#2f6fc0', '#e0403a', '#2a9a7a'];
const can = (c: C2, k: string, i: number) => { B(c, -58, -76, 116, 152, 8, lg(c, -58, 0, 58, 0, '0 #6a7480,0.2 #eef3f6,0.5 #a9b4bd,0.75 #d5dde2,1 #5a646e')); c.fillStyle = lg(c, -58, 0, 58, 0, `0 ${mix(k, '#1a0a20', 0.45)},0.24 ${mix(k, '#ffffff', 0.4)},0.5 ${k},1 ${mix(k, '#1a0a20', 0.5)}`); c.fillRect(-58, -54, 116, 110); if (i % 2) P(c, star(0, 0, 38, 17), '#fff3d8'); else { E(c, 0, 0, 36, 36, '#fff3d8'); E(c, 0, 0, 20, 20, k); } for (const y of [-66, 64]) { c.fillStyle = '#00000022'; c.fillRect(-58, y, 116, 4); } E(c, 0, -76, 58, 13, lg(c, -58, 0, 58, 0, '0 #8a949e,0.4 #ffffff,1 #7a848e'), '#5a646e', 2); E(c, 0, -76, 45, 8, '#a9b4bd'); };
const WL = bake((c) => { for (let i = 0; i < 15; i++) { c.fillStyle = i % 2 ? '#f3dcb4' : '#e6b25c'; c.fillRect(i * 132, 0, 132, 860); } full(c, lg(c, 0, 0, 0, H, '0 #5a2a10 0.45,0.3 #5a2a10 0.05,0.75 #5a2a10 0.25,1 #5a2a10 0.4')); c.fillStyle = lg(c, 0, 850, 0, H, '0 #c98a4a,0.14 #a8682e,1 #6a3a16'); c.fillRect(0, 850, W, 230); const r = mulberry32(3); for (let i = 0; i < 46; i++) P(c, `M0 ${870 + r() * 210}C600 ${870 + r() * 210} 1300 ${870 + r() * 210} 1920 ${870 + r() * 210}`, null, '#4a240e33', 2); c.fillStyle = '#ffe0a8'; c.fillRect(0, 850, W, 5); });
export const C0861CanPyramid: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    WL(c); const T = Math.floor(t * 110 + 1e-6) / 110, u = mod(T + 0.93), jt = mulberry32(Math.floor(T * 110) % 110 + 5), hit = 0.16, r = mulberry32(12); type Cn = {x: number; y: number; a: number; i: number; s: number}; const cs: Cn[] = PS.map(([a, b], i) => { const hx = FX + a * (CW + 6), hy = FY - 76 - b * (CHh - 4), vx = (a * 0.9 + 0.55 + (r() - 0.3) * 0.5) * 1250, vy = -(700 + b * 420 + r() * 500), w = (r() - 0.35) * 16, d = u - hit, back = 0.56 + i * 0.055; let x = hx, y = hy, an = 0; if (d > 0 && u < back + 0.05) { const g = d * 3.4; let yy = hy + vy * g + 1500 * g * g; const gr = FY - 60; let tt = g; if (yy > gr) { const disc = (-vy + Math.sqrt(vy * vy + 4 * 1500 * (gr - hy))) / 3000; tt = disc + (g - disc) * 0.0; yy = gr - Math.abs(Math.sin(Math.min(1, (g - disc) * 2.2) * Math.PI)) * 60; } x = clamp(hx + vx * tt * 0.5, 130, 1180 + i * 20); an = Math.round((w * tt) / (Math.PI / 2)) * (Math.PI / 2) * sm(0, 0.3, g) + (yy < gr - 2 ? w * tt * 0.2 : 0); y = yy; if (u > back) { const q = (u - back) / 0.05; x = lerp(x, hx, q); y = lerp(y, hy, q) - Math.sin(q * Math.PI) * 240; an = lerp(an, 0, q); } } return {x: x + (jt() - 0.5) * 2.4, y: y + (jt() - 0.5) * 2, a: an + (jt() - 0.5) * 0.012, i, s: 1}; });
    cs.forEach((q) => shadow(c, q.x + 20, FY + 6, 84, 15, clamp(0.45 - (FY - 76 - q.y) * 0.0008, 0.06, 0.45), '#2a0e04')); cs.forEach((q) => at(c, q.x, q.y, q.a, 1, 1, () => can(c, KC[q.i], q.i)));
    const b = u < hit ? u / hit : 1 + (u - hit) * 5, bx = b < 1 ? lerp(-140, FX - 160, b) : FX - 160 - (b - 1) * 190, by = b < 1 ? 560 - Math.sin(b * Math.PI) * 190 + b * 130 : Math.min(FY - 46, 690 + (b - 1) * (b - 1) * 900); if (b < 3.4) { const vx = Math.min(1, 3.4 - b); shadow(c, bx + 14, FY + 6, 60 * vx, 11, 0.35, '#2a0e04'); at(c, bx, by, b * 3, vx, vx, () => { E(c, 0, 0, 54, 50, rg(c, 0, 0, 58, '0 #ffb36a,0.6 #e8702a,1 #8a3410', -18, -20)); P(c, 'M-50 -10Q0 24 50 -10M-10 -48Q20 0 -6 48', null, '#fff0d4', 5); c.setLineDash([7, 8]); P(c, 'M-50 -18Q0 14 50 -18', null, '#8a3410', 3); c.setLineDash([]); }); }
    if (u > hit - 0.012 && u < hit + 0.055) { const q = (u - hit + 0.012) / 0.067; P(c, star(FX - 90, 690, 170 * (0.5 + q * 0.5), 80 * (1 - q), 11, q), al('#fff6d8', 1 - q)); P(c, star(FX - 90, 690, 100 * (0.5 + q * 0.5), 44 * (1 - q), 11, q), al('#ffb52a', 1 - q)); } grain(c, 0.07); vig(c, 0.35, '#2a0e04');
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
