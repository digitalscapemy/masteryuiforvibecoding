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
const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const arr = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const rgb = (h: string) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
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

/** zebra berjalur yang jalurnya jadi pita; jalur mengalir keluar jadi pita */
const HD = 'M160 1100C170 900 150 700 240 520C290 420 330 330 350 250L330 130C340 90 390 110 420 190L440 220C470 200 500 200 520 210L540 110C560 70 610 110 590 190L580 250C680 310 740 400 800 500C850 560 920 600 930 660C936 730 880 770 820 760C760 760 720 720 660 690C610 670 570 660 540 690C500 760 540 900 560 1100Z';
export const C0940ZebraRibbons: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    const PK = '#ff3d8b', IK = '#0f0e14'; full(c, '#fbfaf6'); const n = 27, sh = t * 4, wv = (y: number, x: number, i: number) => y + (38 * Math.sin(TAU * (x / 900 - t * 2 + i * 0.045)) + 17 * Math.sin(TAU * (x / 430 - t * 3 + i * 0.09))) * clamp((x - 520) / 700); const H0 = H / (n - 3); c.save(); for (let i = -2; i < n; i++) { const o = mod(sh, 2), y = (i + o) * H0, id = mod(i - Math.floor(sh / 2 + 1e-9) * 2, 4); if (mod(i, 2)) continue; const p: number[][] = [], q: number[][] = []; for (let x = 480; x <= W + 20; x += 20) { const th = H0 * (0.5 + 0.34 * Math.sin(TAU * (x / 760 - t * 2 + (i + o) * 0.07)) * clamp((x - 700) / 500)) * clamp((x - 470) / 170); p.push([x, wv(y, x, i + o) - th]); q.push([x, wv(y, x, i + o) + th * 0.9]); } L(c, [...p, ...q.reverse()], '', 0, true, id === 0 ? PK : IK); } c.restore(); full(c, lg(c, 1060, 0, W, 0, '0 #fbfaf6 0,0.5 #fbfaf6 0.82,1 #fbfaf6 0.9')); at(c, 20, 30 + 10 * wave(t, 2), 0.012 * wave(t, 1), 1, 1, () => { at(c, 18, 24, 0, 1, 1, () => P(c, HD, '#0f0e1433')); P(c, HD, '#ffffff'); c.save(); c.clip(new Path2D(HD)); const st = (d: (u: number) => number[], w: (u: number) => number, k: string) => { const m = 22, a = arr(m + 1, (i) => d(i / m)), L1: number[][] = [], R1: number[][] = []; a.forEach((p, i) => { const b = a[Math.min(m, i + 1)], z = a[Math.max(0, i - 1)], l = Math.hypot(b[0] - z[0], b[1] - z[1]) || 1, q = w(i / m); L1.push([p[0] - ((b[1] - z[1]) / l) * q, p[1] + ((b[0] - z[0]) / l) * q]); R1.push([p[0] + ((b[1] - z[1]) / l) * q, p[1] - ((b[0] - z[0]) / l) * q]); }); L(c, [...L1, ...R1.reverse()], '', 0, true, k); }; for (let i = -5; i < 16; i++) { const y = 420 + (i + mod(sh, 2) * 0.5) * 66, hl = 1; void hl; st((u) => [120 + u * 560, y + 90 * Math.sin(u * 2.4) - u * 130 + 12 * Math.sin(u * 7 + TAU * t * 2)], (u) => 17 * Math.sin(Math.PI * (0.16 + u * 0.72)) + 6, IK); } for (let i = 0; i < 7; i++) st((u) => [390 + i * 46 + u * (96 + i * 8), 224 + i * 31 + u * (180 - i * 8) + 9 * Math.sin(u * 5 + TAU * t * 2 + i)], (u) => (11 - i * 0.4) * Math.sin(Math.PI * (0.1 + u * 0.8)), IK); for (let i = 0; i < 5; i++) st((u) => [650 + i * 38 - u * 40, 420 + i * 44 + u * (130 - i * 8)], (u) => (10 - i) * Math.sin(Math.PI * (0.08 + u * 0.84)), IK); P(c, 'M800 560C870 600 950 620 950 690C940 790 850 790 800 770C770 720 790 640 800 560Z', IK); c.restore(); P(c, HD, null, IK, 13); E(c, 880, 680, 17, 11, '#3a3848', undefined, 0, 0.6); P(c, `M830 742Q880 ${752 + 3 * wave(t, 3)} 908 716`, null, '#5a5868', 7); const bl = 1 - pulse(t, 0.36, 0.014) - pulse(t, 0.83, 0.014); E(c, 606, 400, 42, 40, '#ffffff'); E(c, 608, 404, 30, 32 * bl + 2, IK); E(c, 618, 392, 10, 10 * bl, '#fff'); P(c, 'M556 372Q600 340 654 392', null, IK, 15); for (let i = 0; i < 4; i++) L(c, [[640 + i * 7, 384 + i * 9], [668 + i * 8, 366 + i * 8]], IK, 6); for (let i = 0; i < 15; i++) { const u = i / 14, x = lerp(430, 190, u), y = lerp(206, 640, u) - 34 * Math.sin(u * 3), a = -2.3 + u * 0.3 + 0.16 * wave(t, 2, u), l = 120 - 24 * u; at(c, x, y, a, 1, 1, () => P(c, `M-10 -26L${l} ${-12 + 9 * wave(t, 3, u)}L${l - 8} ${16 + 9 * wave(t, 3, u)}L-10 26Z`, i % 4 === 1 ? PK : i % 2 ? IK : '#ffffff', IK, 7)); } for (const [d, k] of [['M352 236L338 150C350 130 382 160 402 218Z', PK], ['M532 226L548 136C562 122 584 150 572 208Z', PK]]) P(c, d, k); at(c, 470, 190, -0.06, 1, 1, () => { P(c, 'M-44 20L0 -116L44 20Q0 36 -44 20Z', PK, IK, 10); P(c, 'M-31 -20L-15 -66L30 -22L38 4Z', '#ffffff'); E(c, 0, -120, 19, 19, '#ffffff', IK, 8); }); }); grain(c, 0.05);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
