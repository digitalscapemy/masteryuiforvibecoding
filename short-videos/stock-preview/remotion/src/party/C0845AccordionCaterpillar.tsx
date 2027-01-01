import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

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
const full = (c: C2, f: string | CanvasGradient | CanvasPattern) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const shadow = (c: C2, x: number, y: number, rx: number, ry: number, a = 0.35, k = '#000000') => at(c, x, y, 0, 1, ry / rx, () => { c.fillStyle = rg(c, 0, 0, rx, `0 ${k} ${a},0.45 ${k} ${a * 0.62},1 ${k} 0`); c.fillRect(-rx, -rx, rx * 2, rx * 2); });
/** Tekstur bintik halus yang pegun. */
const grain = (() => { let o: HTMLCanvasElement | null = null; return (c: C2, a: number, s = 1) => { if (!o) { o = document.createElement('canvas'); o.width = o.height = 256; const g = o.getContext('2d')!, d = g.createImageData(256, 256), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; const p = c.createPattern(o, 'repeat')!; c.scale(s, s); c.fillStyle = p; c.fillRect(0, 0, W / s, H / s); c.restore(); }; })();
const rx = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0], p[1] * k - p[2] * s, p[1] * s + p[2] * k]; };
const ry = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0] * k + p[2] * s, p[1], -p[0] * s + p[2] * k]; };

/** ulat hiasan kertas akordion; mengengsot mengembang dan mengecut */
const LF = (c: C2, x: number, y: number, s: number, a: number, k: string) => at(c, x, y, a, s, s, () => { P(c, 'M14 20C80 -60 260 -80 400 20C260 110 90 100 14 20Z', '#1f4a3055'); P(c, 'M0 0C70 -90 250 -110 390 0C300 -4 120 -4 0 0Z', mix(k, '#ffffff', 0.14)); P(c, 'M0 0C80 84 250 90 390 0C300 -4 120 -4 0 0Z', mix(k, '#123a24', 0.14)); for (let i = 1; i < 7; i++) P(c, `M${i * 52} -2L${i * 52 + 34} ${-46 + i * 3}M${i * 52} -2L${i * 52 + 34} ${44 - i * 3}`, null, '#ffffff33', 3); });
export const C0845AccordionCaterpillar: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    full(c, lg(c, 0, 0, 0, H, '0 #fdf1d4,0.6 #e9f0c6,1 #b9d993')); E(c, 1500, 250, 130, 130, '#ffd76a'); E(c, 1500, 250, 176, 176, '#ffd76a44'); const SC = 2400, sh = t * SC; [[200, 560, 0.9, -0.5, '#a5cf7f'], [900, 600, 1, -0.9, '#b5d98d'], [1500, 570, 0.9, -0.3, '#a5cf7f'], [2100, 620, 1, -0.7, '#b5d98d']].forEach(([x, y, s, a, k]) => LF(c, mod(+x - sh * 0.5 + 400, SC / 2 * 1) - 400, +y, +s, +a, k as string)); [[300, 560, 1, -1.1, '#9cc974'], [1000, 590, 0.9, -0.6, '#a9d284']].forEach(([x, y, s, a, k]) => LF(c, mod(+x - sh * 0.5 + 400, 1200) + 800, +y, +s, +a, k as string));
    P(c, 'M0 820C500 790 1300 850 1920 810V1080H0Z', '#7fb35f'); P(c, 'M0 850C500 820 1300 880 1920 840V1080H0Z', '#5f9a4c'); for (let i = 0; i < 9; i++) LF(c, mod(i * 267 - sh + 500, SC) - 450, 960 + (i % 3) * 34, 0.95, -0.12 + (i % 3) * 0.1, ['#4f8a44', '#6aa853', '#3f7a3c'][i % 3]);
    // badan akordion
    const n = 54, GY = 850, sp = (u: number) => { const q = TAU * (u * 1.5 - t * 4), w = Math.sin(q); return {d: 1 + 0.42 * Math.cos(q), h: Math.max(0, w) * 130}; }; let X = 430; const pts: number[][] = []; for (let i = 0; i <= n; i++) { const s = sp(i / n); pts.push([X, GY - 86 - s.h * Math.sin((i / n) * Math.PI * 0.9 + 0.1)]); X += 17 * s.d; } const off = 1390 - pts[n][0]; pts.forEach((p) => { p[0] += off; }); const PK = ['#7cc35a', '#ffd04a', '#ff8fb0']; pts.forEach((p, i) => { if (i % 6 === 2) shadow(c, p[0], GY + 24, 90, 15, 0.35 - (GY - 86 - p[1]) * 0.0014, '#17401f'); });
    for (let i = 0; i < n; i++) if (i % 7 === 3) { const p = pts[i], up = Math.max(0, GY - 86 - p[1]); for (const s of [-1, 1]) { const fx = p[0] + s * 13 + 9 * wave(t, 4, i / 9), fy = Math.min(GY + 16, p[1] + 110 + 8); L(c, [[p[0] + s * 8, p[1] + 60], [fx, fy]], '#3f5a2a', 9); E(c, fx + 7, fy + 2, 15, 9, '#ff7a4a'); } void up; }
    for (let i = 0; i < n; i++) { const a = pts[i], b = pts[i + 1], r0 = i % 2 ? 84 : 58, r1 = i % 2 ? 58 : 84, e = Math.min(1, (i + 4) / 9), k = PK[Math.floor(i / 6) % 3], ang = Math.atan2(b[1] - a[1], b[0] - a[0]), nx = -Math.sin(ang), ny = Math.cos(ang), q = (p: number[], r: number, s: number) => [p[0] + nx * r * s * e, p[1] + ny * r * s * e]; const sq = [q(a, r0, -1), q(b, r1, -1), q(b, r1, 1), q(a, r0, 1)]; L(c, sq, '', 0, true, lg(c, 0, a[1] - 84, 0, a[1] + 84, i % 2 ? `0 ${mix(k, '#ffffff', 0.4)},0.5 ${k},1 ${mix(k, '#1a3a24', 0.42)}` : `0 ${mix(k, '#ffffff', 0.12)},0.5 ${mix(k, '#1a3a24', 0.2)},1 ${mix(k, '#1a3a24', 0.55)}`)); L(c, [sq[0], sq[3]], '#ffffff44', 1.6); }
    const h = pts[n], bl = pulse(t, 0.3, 0.012) + pulse(t, 0.8, 0.012); at(c, h[0] + 58, h[1] - 34 + 5 * wave(t, 4), 0.06 * wave(t, 4, 0.2), 1, 1, () => { for (const s of [-1, 1]) { const w = 14 * wave(t, 4, 0.1 * s); P(c, `M${s * 30} -90Q${s * 40} -150 ${s * 66 + w} -176`, null, '#3f5a2a', 8); E(c, s * 66 + w, -182, 17, 17, s > 0 ? '#ff8fb0' : '#ffd04a'); } E(c, 6, 8, 108, 108, '#17401f44'); E(c, 0, 0, 106, 106, rg(c, 0, 0, 112, '0 #ffe89a,0.7 #ffd04a,1 #e0a52a', -36, -40)); for (const s of [-1, 1]) { E(c, 14 + s * 36, -14, 17, 23 * (1 - bl) + 1.5, '#2a2440'); E(c, 20 + s * 36, -22, 6, 7 * (1 - bl), '#ffffff'); E(c, 14 + s * 62, 22, 17, 11, '#ff8fb088'); } P(c, 'M-10 22Q14 50 38 22', null, '#2a2440', 7); at(c, -14, -104, -0.2, 1, 1, () => { P(c, 'M-44 10L0 -96L44 10Q0 26 -44 10Z', '#4f8fe0'); P(c, 'M-28 -28L-8 -76L22 -44L32 -18Z', '#ffffff55'); E(c, 0, -98, 15, 15, '#ff7a4a'); }); }); grain(c, 0.07);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
