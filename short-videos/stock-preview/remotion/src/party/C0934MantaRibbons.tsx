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
const arr = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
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
const full = (c: C2, f: string | CanvasGradient | CanvasPattern) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
/** Tekstur bintik halus yang pegun. */
const grain = (() => { let o: HTMLCanvasElement | null = null; return (c: C2, a: number, s = 1) => { if (!o) { o = document.createElement('canvas'); o.width = o.height = 256; const g = o.getContext('2d')!, d = g.createImageData(256, 256), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; const p = c.createPattern(o, 'repeat')!; c.scale(s, s); c.fillStyle = p; c.fillRect(0, 0, W / s, H / s); c.restore(); }; })();
const rx = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0], p[1] * k - p[2] * s, p[1] * s + p[2] * k]; };
const ry = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0] * k + p[2] * s, p[1], -p[0] * s + p[2] * k]; };

/** pari manta berenang membawa pita di ekor; sayap mengepak, pita beralun */
const sp = (c: C2, x: number, y: number, R: number, n: number, k: string, a0: number, w: number) => { const m = Math.ceil(n * 20), at2 = (i: number) => { const u = i / m, a = a0 + u * n * TAU, q = R * (1 - u * 0.92); return [x + q * Math.cos(a), y + q * Math.sin(a)]; }; const p = arr(m + 1, at2); c.lineJoin = 'round'; L(c, p.map((q) => [q[0] + 3, q[1] + 5]), '#04203a44', w); L(c, p, mix(k, '#04203a', 0.25), w); L(c, p.map((q) => [q[0] - w * 0.16, q[1] - w * 0.2]), mix(k, '#ffffff', 0.25), w * 0.5); };
export const C0934MantaRibbons: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    full(c, lg(c, 0, 0, W, H, '0 #e6f4f6,0.5 #bfe0ea,1 #8fc4da')); const WK = ['#4f9fc8', '#7cc0dc', '#a8d8e6', '#2f7fb0', '#ffffff']; for (let j = 0; j < 7; j++) for (let l = 0; l < 4; l++) { const y0 = 40 + j * 170 + l * 15, n = 90, sh = (j % 2 ? 1 : -1) * t; const p = arr(n + 1, (i) => { const x = (i / n) * 2000 - 40; return [x, y0 + 26 * Math.sin(TAU * (x / 640 + sh * 2 + j * 0.3))]; }); L(c, p.map((q) => [q[0] + 2, q[1] + 6]), '#04203a22', 6); L(c, p, WK[(l + j) % 5], 6); } for (let j = 0; j < 7; j++) for (let i = 0; i < 5; i++) { const sh = (j % 2 ? 1 : -1) * t * 1280 * 1, x = mod(i * 640 / 1 + (j % 3) * 210 - sh, 3200) - 400, y = 20 + j * 170 + 26 * Math.sin(TAU * (x / 640 + (j % 2 ? 1 : -1) * t * 2 + j * 0.3)); if (x < -80 || x > 2000) continue; sp(c, x, y - 32, 34, 2.4, WK[(i + j) % 4], Math.PI / 2 + (i % 2) * 0.5, 6); }
    const X = 730 + 40 * wave(t, 1), Y = 560 + 26 * wave(t, 2), A = -0.5 + 0.08 * wave(t, 1, 0.2), fl = wave(t, 3), wy = (u: number) => -fl * 64 * u * u - 26 * wave(t, 3, 0.16) * u * u * u; for (let q = 0; q < 5; q++) { const k = ['#ff6f7f', '#ffc24a', '#5fc8a8', '#a87be8', '#ff9a5a'][q], n = 60, p = arr(n + 1, (i) => { const u = i / n, l = 110 + u * (560 + q * 26), o = (q - 2) * (8 + u * 46) + Math.sin(TAU * (u * 1.5 - t * 3 + q * 0.07)) * 46 * u, ca = Math.cos(A + Math.PI / 2), sa = Math.sin(A + Math.PI / 2); return [X + ca * l - sa * o, Y + sa * l + ca * o]; }); L(c, p.map((z) => [z[0] + 7, z[1] + 15]), '#04203a33', 10); L(c, p, k, 11); L(c, p.map((z) => [z[0] - 2, z[1] - 3]), mix(k, '#ffffff', 0.45), 4); const e = p[n], e0 = p[n - 2]; sp(c, e[0], e[1], 26, 2, k, Math.atan2(e[1] - e0[1], e[0] - e0[0]) - 1.57, 7); }
    at(c, X, Y, A, 1.12, 1.12, () => { const half = (s: number, e: number): string => { const w = (u: number, v: number) => `${(s * u * 380 * (1 - 0.06 * Math.abs(fl))).toFixed(1)} ${(v + wy(u) * 0.55).toFixed(1)}`; void e; return `C${w(0.3, -150)} ${w(0.72, -60)} ${w(1, 40)}C${w(0.7, 24)} ${w(0.4, 70)} ${w(0.16, 130)}`; }; const OUT = `M0 -120${half(1, 0)}L0 150` , OL = `M0 -120${half(-1, 0)}L0 150`; c.save(); c.translate(26, 58 + 14 * fl); P(c, OUT + 'Z', '#04203a33'); P(c, OL + 'Z', '#04203a33'); c.restore(); P(c, OUT + 'Z', '#14406e'); P(c, OL + 'Z', '#14406e'); for (const s of [-1, 1]) { c.save(); c.clip(new Path2D((s > 0 ? OUT : OL) + 'Z')); const KB = ['#1f5a94', '#2f78b8', '#4f9ad0', '#7cc0e4', '#b8e0f0']; for (let i = 0; i < 17; i++) { const u = i / 16, n = 16, p = arr(n + 1, (j) => { const v = j / n, x = s * (20 + v * 370), b = lerp(-118 + v * 60 + v * v * 90, 150 - v * 60 - v * v * 40, u) + wy(v) * 0.55; return [x, b]; }); L(c, p.map((q) => [q[0], q[1] + 4]), '#04203a66', 9); L(c, p, KB[(i + (s > 0 ? 0 : 0)) % 5], 9); L(c, p.map((q) => [q[0], q[1] - 2]), al('#ffffff', 0.35), 3); } c.restore(); for (const [u, v, R, k] of [[0.3, -20, 40, '#ffc24a'], [0.52, 6, 28, '#ff8fa0'], [0.18, 60, 26, '#5fc8a8'], [0.7, 18, 19, '#ffffff']] as [number, number, number, string][]) { const x = s * u * 380, y = v + wy(u) * 0.55; E(c, x, y, R + 5, R + 5, '#14406e'); sp(c, x, y, R, 3.2, k, s > 0 ? 0 : Math.PI, 6.5); } } P(c, OUT, null, '#0c2c50', 9); P(c, OL, null, '#0c2c50', 9); P(c, OUT, null, '#8fd0ee', 4); P(c, OL, null, '#8fd0ee', 4); P(c, 'M-46 -110C-64 -40 -50 90 0 160C50 90 64 -40 46 -110C30 -140 -30 -140 -46 -110Z', '#2f78b8', '#0c2c50', 6); for (let i = 0; i < 6; i++) P(c, `M${-38 + i * 4} ${-86 + i * 34}Q0 ${-64 + i * 34} ${38 - i * 4} ${-86 + i * 34}`, null, i % 2 ? '#b8e0f0' : '#ffc24a', 7); for (const s of [-1, 1]) { P(c, `M${s * 30} -124C${s * 40} -176 ${s * 66} -190 ${s * 60} -214C${s * 30} -204 ${s * 8} -170 ${s * 10} -128Z`, '#4f9ad0', '#0c2c50', 6); E(c, s * 50, -104, 13, 13, '#ffffff', '#0c2c50', 5); E(c, s * 51, -106, 6, 6, '#0c1c30'); } }); grain(c, 0.1);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
