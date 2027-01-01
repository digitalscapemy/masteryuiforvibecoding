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
const L = (c: C2, p: number[][], s: string | CanvasGradient, w: number, close = false, f?: string | CanvasGradient) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (w) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const at = (c: C2, x: number, y: number, rot: number, sx: number, sy: number, f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); c.scale(sx, sy); f(); c.restore(); };
const full = (c: C2, f: string | CanvasGradient | CanvasPattern) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const shadow = (c: C2, x: number, y: number, rx: number, ry: number, a = 0.35, k = '#000000') => at(c, x, y, 0, 1, ry / rx, () => { c.fillStyle = rg(c, 0, 0, rx, `0 ${k} ${a},0.45 ${k} ${a * 0.62},1 ${k} 0`); c.fillRect(-rx, -rx, rx * 2, rx * 2); });
/** Tekstur bintik halus yang pegun. */
const grain = (() => { let o: HTMLCanvasElement | null = null; return (c: C2, a: number, s = 1) => { if (!o) { o = document.createElement('canvas'); o.width = o.height = 256; const g = o.getContext('2d')!, d = g.createImageData(256, 256), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; const p = c.createPattern(o, 'repeat')!; c.scale(s, s); c.fillStyle = p; c.fillRect(0, 0, W / s, H / s); c.restore(); }; })();
const rx = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0], p[1] * k - p[2] * s, p[1] * s + p[2] * k]; };
const ry = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0] * k + p[2] * s, p[1], -p[0] * s + p[2] * k]; };

/** bahagian peniup parti terurai; terpisah dan bercantum semula */

export const C0840BlowerAnatomy: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    full(c, lg(c, 0, 0, W, H, '0 #eef0f4,1 #d5d9e2')); c.fillStyle = '#9aa3b833'; for (let j = 0; j < 27; j++) for (let i = 0; i < 48; i++) c.fillRect(i * 40 + 18, j * 40 + 18, 4, 4);
    const ex = 1 - sm(0.1, 0.3, t) * (1 - sm(0.78, 0.96, t)), un = sm(0.36, 0.5, t) * (1 - sm(0.6, 0.74, t)), Y = 470, bz = ex < 0.01 ? 2.2 * wave(t, 30) * un : 0, y = Y + bz, x0 = 330 - 60 * ex;
    c.setLineDash([18, 12]); L(c, [[120, Y], [1800, Y]], al('#6b7590', 0.25 + 0.5 * ex), 3); c.setLineDash([]); at(c, 960, Y, 0, 1.1, 1.1, () => { c.translate(-960, -Y); const cyl = (x: number, w: number, h: number, k: string, r = 10) => { shadow(c, x + w / 2, Y + 250, w * 0.62, 20, 0.2, '#2a3350'); B(c, x, y - h / 2, w, h, r, lg(c, 0, y - h / 2, 0, y + h / 2, `0 ${mix(k, '#1a1030', 0.25)},0.28 ${mix(k, '#ffffff', 0.55)},0.5 ${k},1 ${mix(k, '#1a1030', 0.42)}`)); };
    const pX = [x0, x0 + 190 + 60 * ex, x0 + 340 + 210 * ex, x0 + 560 + 430 * ex, x0 + 590 + 480 * ex];
    cyl(pX[0], 180, 54, '#fff6e6', 14); cyl(pX[0] + 150, 46, 74, '#e8eaf0', 8); // pemipit suara
    cyl(pX[1], 130, 62, '#9fb0cc', 8); for (let i = 0; i < 5; i++) { c.fillStyle = '#4a5a7a66'; c.fillRect(pX[1] + 20 + i * 22, y - 31, 5, 62); } B(c, pX[1] + 24, y - 6 + 4 * wave(t, 30) * (un + 0.15), 82, 7, 3, '#ffcf4a');
    cyl(pX[2], 230, 96, '#e63b3b', 12); c.save(); c.beginPath(); c.roundRect(pX[2], y - 48, 230, 96, 12); c.clip(); for (let i = -1; i < 6; i++) P(c, `M${pX[2] + i * 56} ${y + 50}l46 -100h22l-46 100Z`, '#ffcf4aee'); c.fillStyle = '#ffffff55'; c.fillRect(pX[2], y - 34, 230, 13); c.restore();
    // lidah kertas bergulung + spring
    const len = 640 * un + 40, R0 = 92 * (1 - un * 0.66), cx = pX[3] + len, strip = 44; shadow(c, cx, Y + 250, 90 + len * 0.1, 20, 0.2, '#2a3350'); for (let i = 0; i < Math.ceil(len / 34); i++) { const a = pX[3] + i * 34, w = Math.min(34, pX[3] + len - a) + 1; c.fillStyle = lg(c, 0, y - strip, 0, y + strip, i % 2 ? '0 #c9931a,0.3 #ffe69a,1 #d99c1c' : '0 #b52b2b,0.3 #ff8a7a,1 #c02f2f'); c.fillRect(a, y - strip + 8, w, strip * 2 - 16); }
    c.save(); for (let s = 0; s < 200; s++) { const a = (s / 200) * TAU * 3.2, r = R0 * (1 - s / 245), a1 = ((s + 1.3) / 200) * TAU * 3.2, r1 = R0 * (1 - (s + 1.3) / 245); const q = (b: number, e: number) => [cx + Math.sin(b) * e, y + R0 - 36 * (1 - un) - R0 + (strip - 8) - R0 + R0 - Math.cos(b) * e * -1 - (R0 - 0)]; L(c, [q(a, r), q(a1, r1)], Math.floor(s / 9) % 2 ? '#f2b33d' : '#e63b3b', 15); L(c, [q(a, r - 3), q(a1, r1 - 3)], '#ffffff66', 2.5); } c.restore();
    // bulu hujung + klip
    const fx = ex > 0.02 ? pX[4] + 260 : cx + R0 * 0.2, mixF = ex > 0.02 ? 1 : 1; const fa = (ex > 0.02 ? wave(t, 2) * 0.12 : wave(t, 12) * 0.1) + 0.1; const FX = lerp(cx, pX[4] + 250, ex), FY = lerp(y - R0 * 0.9, Y, ex); void fx; void mixF; for (const [o, k] of [[-0.35, '#58c4d9'], [0, '#ff8fb5'], [0.35, '#8f6bff']] as [number, string][]) at(c, FX, FY, fa + o - 0.35 * (1 - ex), 0.9, 0.9, () => { for (let i = 0; i < 26; i++) { const u = i / 25, w = 34 * Math.sin(Math.PI * (0.1 + u * 0.88)); for (const s of [-1, 1]) P(c, `M${u * 190} 0Q${u * 190 + 12} ${s * w * 0.7} ${u * 190 + 30} ${s * w}`, null, mix(k, '#ffffff', u * 0.4), 7); } L(c, [[0, 0], [205, 0]], '#ffffffcc', 3.5); }); E(c, FX, FY, 15, 15, '#9fb0cc', '#5a6a8a', 4);
    if (ex > 0.02) { c.globalAlpha = ex; [pX[0] + 90, pX[1] + 65, pX[2] + 115, pX[3] + 40, FX + 60].forEach((x, i) => { const up = i % 2 ? 1 : -1, y1 = Y + up * 130, y2 = Y + up * 215; L(c, [[x, y1], [x, y2], [x + 70, y2]], '#3f4a68', 4); E(c, x, y1, 9, 9, '#e63b3b'); B(c, x + 82, y2 - 22, 120, 14, 7, '#3f4a68'); B(c, x + 82, y2 + 2, 76, 10, 5, '#9aa3b8'); }); c.globalAlpha = 1; } }); grain(c, 0.045);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
