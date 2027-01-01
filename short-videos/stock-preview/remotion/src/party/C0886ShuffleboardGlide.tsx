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
/** Lukis laluan SVG. */
const P = (c: C2, d: string, f?: string | CanvasGradient | CanvasPattern | null, s?: string | CanvasGradient, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const E = (c: C2, x: number, y: number, rx: number, ry: number, f?: string | CanvasGradient | null, s?: string | CanvasGradient, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const L = (c: C2, p: number[][], s: string | CanvasGradient, w: number, close = false, f?: string | CanvasGradient) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (w) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const at = (c: C2, x: number, y: number, rot: number, sx: number, sy: number, f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); c.scale(sx, sy); f(); c.restore(); };
const star = (x: number, y: number, R: number, r: number, n = 5, rot = -Math.PI / 2) => 'M' + Array.from({length: n * 2}, (_, i) => { const a = rot + (i * Math.PI) / n, q = i % 2 ? r : R; return `${(x + q * Math.cos(a)).toFixed(1)} ${(y + q * Math.sin(a)).toFixed(1)}`; }).join('L') + 'Z';
const full = (c: C2, f: string | CanvasGradient | CanvasPattern) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const bake = (f: (c: C2) => void) => { let o: HTMLCanvasElement | null = null; return (c: C2, x = 0, y = 0) => { if (!o) { const q = Math.min(2, window.devicePixelRatio); o = document.createElement('canvas'); o.width = W * q; o.height = H * q; const g = o.getContext('2d', {willReadFrequently: true})!; g.scale(q, q); g.lineCap = g.lineJoin = 'round'; f(g); } c.drawImage(o, x, y, W, H); }; };
/** Tekstur bintik halus yang pegun. */
const grain = (() => { let o: HTMLCanvasElement | null = null; return (c: C2, a: number, s = 1) => { if (!o) { o = document.createElement('canvas'); o.width = o.height = 256; const g = o.getContext('2d')!, d = g.createImageData(256, 256), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; const p = c.createPattern(o, 'repeat')!; c.scale(s, s); c.fillStyle = p; c.fillRect(0, 0, W / s, H / s); c.restore(); }; })();
const rx = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0], p[1] * k - p[2] * s, p[1] * s + p[2] * k]; };
const ry = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0] * k + p[2] * s, p[1], -p[0] * s + p[2] * k]; };

/** cakera meluncur atas meja shuffleboard; cakera meluncur dan berlanggar */
const puck = (c: C2, x: number, y: number, k: string, a: number, s = 1) => at(c, x, y, a, s, s, () => { E(c, 0, 0, 66, 66, '#26221f'); E(c, 0, 0, 60, 60, '#d9d2c4'); E(c, 0, 0, 60, 60, null, '#8a8478', 3); E(c, 0, 0, 44, 44, k); E(c, 0, 0, 44, 44, null, '#26221f', 4); E(c, 0, 0, 27, 27, mix(k, '#ffffff', 0.3)); P(c, star(0, 0, 21, 9), '#f7efdc'); P(c, 'M-50 -24A56 56 0 0 1 -18 -52', null, '#ffffffcc', 6); });
const BD = bake((c) => { full(c, '#26221f'); const KS = ['#d99a5a', '#cf8d4c', '#e0a566', '#c98544']; for (let i = 0; i < 9; i++) { c.fillStyle = KS[(i * 3) % 4]; c.fillRect(0, 110 + i * 96, W, 94); const r = mulberry32(i + 2); for (let j = 0; j < 9; j++) P(c, `M0 ${118 + i * 96 + r() * 80}C500 ${118 + i * 96 + r() * 80} 1300 ${118 + i * 96 + r() * 80} 1920 ${118 + i * 96 + r() * 80}`, null, '#8a4f2444', 2.4); } const Y0 = 110, Y1 = 972; [[260, '#e8622e'], [520, '#2f8a62'], [780, '#26221f']].forEach(([x, k]) => { c.fillStyle = k as string; c.fillRect(+x, Y0, 9, Y1 - Y0); }); P(c, `M0 541L260 ${Y0}V${Y1}Z`, '#e8622e33', '#e8622e', 9); for (let i = 0; i < 7; i++) P(c, star(130 + i * 0, 200, 0.1, 0.1), '#000'); E(c, 130, 541, 52, 52, null, '#e8622e', 9); P(c, star(130, 541, 34, 15), '#e8622e'); P(c, star(390, 541, 46, 20), '#2f8a62'); P(c, star(650, 541, 46, 20), '#26221f'); for (let i = 0; i < 5; i++) P(c, `M${1020 + i * 90} 541l34 -40v24h40v32h-40v24Z`, '#26221f2e'); c.fillStyle = '#e8622e'; c.fillRect(0, 62, W, 30); c.fillRect(0, 990, W, 30); c.fillStyle = '#f7efdc'; c.fillRect(0, 92, W, 9); c.fillRect(0, 981, W, 9); const r = mulberry32(5); for (let i = 0; i < 2600; i++) { c.fillStyle = al('#fff6e0', 0.35); c.fillRect(r() * W, 110 + r() * 862, 2.2, 2.2); } });
export const C0886ShuffleboardGlide: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    BD(c); type Pk = {x: number; y: number; k: string; a: number}; const out: Pk[] = [], hits: number[][] = []; const ez = (u: number) => 1 - (1 - clamp(u)) ** 2; const SH = [[0.02, 300, '#2f8a62', '#e8622e', 560, 1], [0.27, 760, '#e8622e', '#2f8a62', 430, -1], [0.52, 480, '#2f8a62', '#e8622e', 690, -1], [0.77, 860, '#e8622e', '#2f8a62', 330, 1]] as [number, number, string, string, number, number][];
    SH.forEach(([p0, y, ka, kb, xb, s], i) => { const u = mod(t - p0), px = (q: number) => xb + 116 + 1500 * (1 - q), hit = 0.1, e = ez(u / 0.17), xh = xb + 126; if (u < 0.5) { const un = clamp(u / hit); const ax = u < hit ? lerp(2040, xh, un) : xh + 24 - ez((u - hit) / 0.1) * 60, ay = u < hit ? y : y - s * ez((u - hit) / 0.16) * 120; const fo = sm(0.42, 0.5, u); out.push({x: ax - fo * 2200 * 0 + fo * 0, y: ay, k: ka, a: u * 30 + (u < hit ? 0 : ez((u - hit) / 0.2) * 3)}); if (fo > 0) out[out.length - 1].x = ax - fo * (ax + 90); } void px; void e; const ub = mod(t - p0 + 0.32); const arrv = ez(clamp(ub / 0.2)); let bx = lerp(2040, xb, arrv), by = y + s * 34; if (ub > 0.32 + hit) { const f = ez((ub - 0.32 - hit) / 0.22); bx = xb - f * (xb + 120); by += s * f * 90; } if (ub < 0.72) out.push({x: bx, y: by, k: kb, a: ub * 14}); if (u > hit && u < hit + 0.05) hits.push([xb + 62, y + s * 16, (u - hit) / 0.05, i]); });
    out.forEach((q) => E(c, q.x + 13, q.y + 18, 68, 68, '#3a1e0c66')); out.forEach((q) => puck(c, q.x, q.y, q.k, q.a)); hits.forEach(([x, y, u]) => { for (let j = 0; j < 12; j++) { const a = (j * TAU) / 12, d = 40 + u * 120; L(c, [[x + d * Math.cos(a), y + d * Math.sin(a)], [x + (d + 42 * (1 - u)) * Math.cos(a), y + (d + 42 * (1 - u)) * Math.sin(a)]], '#26221f', 11 * (1 - u) + 0.1); } P(c, star(x, y, 76 * (1 - u), 30 * (1 - u), 9), '#f7efdc', '#26221f', 5); }); c.globalCompositeOperation = 'multiply'; full(c, lg(c, 0, 0, W, 0, '0 #f2dcb8,0.5 #ffffff,1 #e8c9a0')); c.globalCompositeOperation = 'source-over'; grain(c, 0.15);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
