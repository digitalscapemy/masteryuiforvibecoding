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
/** Lukis laluan SVG. */
const P = (c: C2, d: string, f?: string | CanvasGradient | CanvasPattern | null, s?: string | CanvasGradient, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const E = (c: C2, x: number, y: number, rx: number, ry: number, f?: string | CanvasGradient | null, s?: string | CanvasGradient, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const B = (c: C2, x: number, y: number, w: number, h: number, r: number, f?: string | CanvasGradient | CanvasPattern | null, s?: string, lw = 2) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw; c.stroke(); } };
const L = (c: C2, p: number[][], s: string | CanvasGradient, w: number, close = false, f?: string | CanvasGradient) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (w) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const at = (c: C2, x: number, y: number, rot: number, sx: number, sy: number, f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); c.scale(sx, sy); f(); c.restore(); };
const full = (c: C2, f: string | CanvasGradient | CanvasPattern) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
/** Tekstur bintik halus yang pegun. */
const grain = (() => { let o: HTMLCanvasElement | null = null; return (c: C2, a: number, s = 1) => { if (!o) { o = document.createElement('canvas'); o.width = o.height = 256; const g = o.getContext('2d')!, d = g.createImageData(256, 256), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; const p = c.createPattern(o, 'repeat')!; c.scale(s, s); c.fillStyle = p; c.fillRect(0, 0, W / s, H / s); c.restore(); }; })();
const rx = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0], p[1] * k - p[2] * s, p[1] * s + p[2] * k]; };
const ry = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0] * k + p[2] * s, p[1], -p[0] * s + p[2] * k]; };

/** burung puffin menari tap di tebing; kaki mengetuk bergilir, kepala berpusing */

export const C0901PuffinTapDance: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    full(c, lg(c, 0, 0, 0, H, '0 #9fd4e8,0.55 #dff1ee,0.56 #4f9dbd,1 #2f7396')); E(c, 1500, 240, 110, 110, '#fff6dc'); for (let i = 0; i < 5; i++) { const x = mod(i * 470 + t * 2350, 2350) - 260, y = 110 + (i * 97) % 220; B(c, x, y, 250, 36, 18, '#ffffffcc'); B(c, x + 50, y - 26, 130, 50, 25, '#ffffffcc'); } for (let j = 0; j < 5; j++) { const y = 615 + j * 44; let d = `M-60 1080V${y}`; const s = mod((j % 2 ? 1 : -1) * t * 480, 240); for (let i = -2; i < 11; i++) d += `q60 ${-15 - j * 3} 120 0t120 0`; P(c, `M${-540 + s} 1080V${y}` + d.slice(d.indexOf('q')) + 'V1080Z', mix('#5fb0cc', '#235f82', j / 4)); } P(c, 'M0 720L180 640L260 700L330 1080H0ZM1920 690L1760 610L1690 690L1620 1080H1920Z', '#5d6f7f'); P(c, 'M0 720L180 640L260 700L200 712L120 690L60 740L0 760ZM1920 690L1760 610L1690 690L1750 700L1830 680L1920 740Z', '#8fbf7a'); P(c, 'M130 900L320 836H1600L1790 900L1740 1080H180Z', '#6c7f8f'); P(c, 'M130 900L320 836H1600L1790 900L1700 916L1560 900L1400 922L1200 902L1000 924L780 904L560 922L360 902L220 918Z', '#9fcf86'); for (let i = 0; i < 9; i++) P(c, `M${260 + i * 170} 930l60 20l-20 50l-70 -10Z`, '#5d6f7f'); for (let i = 0; i < 16; i++) { const x = 240 + i * 96, y = 880 + 12 * Math.sin(i * 2); for (let p = 0; p < 5; p++) E(c, x + 8 * Math.cos(p * 1.257), y + 8 * Math.sin(p * 1.257), 5.5, 5.5, i % 2 ? '#ffffff' : '#ffc9dc'); E(c, x, y, 4.5, 4.5, '#f2b53a'); }
    const bird = (ph: number, k: string) => { const b = Math.abs(wave(t, 6, ph)), sw = wave(t, 3, ph), tl = 0.09 * sw, f = (s: number) => Math.max(0, s * wave(t, 6, ph)); for (const s of [-1, 1]) { const up = f(s) * 52, x = s * 44 + s * up * 0.5; L(c, [[s * 34, -66], [x, -12 - up]], '#e8702a', 15); at(c, x, -up, -s * up * 0.009, 1, 1, () => P(c, 'M-22 -12Q0 -24 20 -12L50 4Q52 14 42 14H-20Q-36 12 -22 -12Z', '#ff8a3c')); } at(c, 0, -50 - b * 16, tl, 1, 1, () => { for (const s of [-1, 1]) at(c, s * 92, -200, s * (-0.5 - 0.5 * Math.max(0, s * sw)) - 0.1 * s, s, 1, () => P(c, 'M-12 -10C40 0 76 60 70 130C40 124 -10 80 -20 30Z', '#22303f')); P(c, 'M0 -330C80 -330 118 -250 118 -150C118 -40 70 16 0 16C-70 16 -118 -40 -118 -150C-118 -250 -80 -330 0 -330Z', '#2b3b4c'); P(c, 'M0 -250C56 -250 84 -190 84 -130C84 -40 50 8 0 8C-50 8 -84 -40 -84 -130C-84 -190 -56 -250 0 -250Z', '#fbfdfc'); at(c, 0, -318, 0.12 * sw, 1, 1, () => { E(c, 0, 0, 92, 84, '#2b3b4c'); P(c, 'M-80 6C-84 -50 -30 -66 0 -36C30 -66 84 -50 80 6C74 54 30 66 0 62C-30 66 -74 54 -80 6Z', '#fbfdfc'); for (const s of [-1, 1]) { P(c, `M${s * 40} -32L${s * 58} 2L${s * 24} 2Z`, '#8fa3b0'); E(c, s * 41, -12, 10, 11 * (1 - pulse(t, mod(0.4 + ph * 0.3), 0.012)) + 1, '#1a2530'); E(c, s * 41 + 3, -16, 3.4, 3.4, '#fff'); E(c, s * 60, 20, 14, 9, '#ffb3a0aa'); } at(c, 0, 0, 0, 1.35, 1.35, () => { P(c, 'M-30 2Q0 -30 30 2Q26 46 0 74Q-26 46 -30 2Z', '#ff8a3c'); P(c, 'M-28 6Q0 -18 28 6L24 20Q0 0 -24 20Z', '#3d5a80'); P(c, 'M-23 24Q0 8 23 24L18 36Q0 22 -18 36Z', '#ffd25e'); L(c, [[-20, 34], [0, 42], [20, 34]], '#c9501e', 3); }); at(c, 0, 50, 0, 1, 1, () => { B(c, -62, -132, 124, 16, 8, k); B(c, -42, -204, 84, 78, 8, k); c.fillStyle = '#ffffff55'; c.fillRect(-42, -146, 84, 14); }); }); P(c, 'M0 -214L-46 -238V-190ZM0 -214L46 -238V-190Z', k); E(c, 0, -214, 12, 12, mix(k, '#ffffff', 0.35)); }); for (const s of [-1, 1]) { const q = mod(6 * t + ph + (s > 0 ? 0.5 : 0)); if (q < 0.25) for (let j = 0; j < 3; j++) L(c, [[s * 74 + s * (j * 14 + q * 90), -6 - j * 14], [s * 74 + s * (j * 14 + q * 90 + 26), -12 - j * 20]], al('#ffffff', 1 - q * 4), 6); } };
    [[520, 0.9, 0.5, '#d9485f'], [1400, 0.9, 0.5, '#f2a93a'], [960, 1.12, 0, '#3f8fb8']].forEach(([x, s, p, k]) => { const X = (x as number) + 30 * wave(t, 3, p as number); E(c, X, 902 + (s === 1.12 ? 34 : 0), 120 * (s as number), 17, '#3a5a4a55'); at(c, X, 900 + (s === 1.12 ? 34 : 0), 0, s as number, s as number, () => bird(p as number, k as string)); }); grain(c, 0.045);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
